"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { handleAddToCart, handleGetCart, handleMergeCart, type CartResult } from "../actions/cart-action";
import {
  clearBrowserCart,
  countBrowserCart,
  onBrowserCartChange,
  quantityInBrowserCart,
  readBrowserCart,
  setBrowserCartItem,
} from "../browser-cart";
import { useAuth } from "./AuthContext";
import type { ActionResult } from "@/types/api";

interface Buyable {
  _id: string;
  name: string;
  stock: number;
}

interface CartContextProps {
  count: number; // pieces in the cart, for the number in the header
  // "add" puts this many more in the cart; "atLeast" makes sure this many are in it (Buy now)
  addToCart: (product: Buyable, quantity: number, mode: "add" | "atLeast") => Promise<ActionResult>;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

const FAILED: CartResult = { success: false, message: "Something went wrong. Please try again." };

// Logged-in shoppers have their cart in the backend, visitors have it in the browser.
export function CartProvider({ children }: { children: ReactNode }) {
  const { user, setUser } = useAuth();
  const userId = user?._id;
  const [savedCount, setSavedCount] = useState(0);
  const browserCount = useSyncExternalStore(onBrowserCartChange, countBrowserCart, () => 0);

  // after log in, what was put in the cart before goes to the account
  useEffect(() => {
    if (!userId) return;
    let current = true;
    const load = async () => {
      const items = readBrowserCart();
      const result = await (items.length > 0 ? handleMergeCart(items) : handleGetCart());
      if (!result.success || !result.data) return;
      if (items.length > 0) clearBrowserCart();
      if (current) setSavedCount(result.data.itemCount);
    };
    load().catch(() => {}); // only the number in the header is missing then
    return () => {
      current = false;
    };
  }, [userId]);

  const addAsVisitor = (product: Buyable, quantity: number, mode: "add" | "atLeast"): ActionResult => {
    const inCart = quantityInBrowserCart(product._id);
    const wanted = mode === "add" ? inCart + quantity : Math.max(inCart, quantity);
    if (wanted > Math.min(product.stock, 99)) {
      const message =
        product.stock < 99 ? `Only ${product.stock} of ${product.name} in stock` : "You can buy at most 99";
      return { success: false, message: inCart ? `${message}, and ${inCart} in your cart` : message };
    }
    const problem = setBrowserCartItem({ productId: product._id, quantity: wanted });
    return problem ? { success: false, message: problem } : { success: true, message: "Added to cart" };
  };

  const addToCart: CartContextProps["addToCart"] = async (product, quantity, mode) => {
    if (!user) return addAsVisitor(product, quantity, mode);
    const item = { productId: product._id, quantity };
    const result = await (mode === "add" ? handleAddToCart(item) : handleMergeCart([item])).catch(() => FAILED);
    if (result.loginExpired) {
      setUser(null); // the cart in the browser takes over until the next log in
      return addAsVisitor(product, quantity, mode);
    }
    if (!result.success || !result.data) return { success: false, message: result.message };
    setSavedCount(result.data.itemCount);
    if (result.data.notAdded?.includes(product._id)) {
      return { success: false, message: `${product.name} is out of stock` };
    }
    return { success: true, message: result.message };
  };

  return (
    <CartContext.Provider value={{ count: user ? savedCount : browserCount, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
