"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  handleAddToCart,
  handleGetCart,
  handleMergeCart,
  handlePreviewCart,
  handleRemoveCartItem,
  handleSetCartGift,
  handleUpdateCartItem,
  type CartResult,
} from "../actions/cart-action";
import {
  clearBrowserCart,
  countBrowserCart,
  isBrowserCartGift,
  onBrowserCartChange,
  quantityInBrowserCart,
  readBrowserCart,
  removeBrowserCartItem,
  setBrowserCartGift,
  setBrowserCartItem,
  writeBrowserCart,
} from "../browser-cart";
import { useAuth } from "./AuthContext";
import type { Cart } from "@/types/cart";

interface Buyable {
  _id: string;
  name: string;
  stock: number;
}

interface CartContextProps {
  cart: Cart | null; // null until it is loaded
  count: number; // pieces in the cart, for the number in the header
  // The answer of each says if it worked. loginExpired: the shopper has to log in again.
  refresh: () => Promise<CartResult>;
  // "add" puts this many more in the cart; "atLeast" makes sure this many are in it (Buy now)
  addToCart: (product: Buyable, quantity: number, mode: "add" | "atLeast") => Promise<CartResult>;
  setQuantity: (productId: string, quantity: number) => Promise<CartResult>;
  removeItem: (productId: string) => Promise<CartResult>;
  setGift: (isGift: boolean) => Promise<CartResult>;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

const FAILED: CartResult = { success: false, message: "Something went wrong. Please try again." };
const EMPTY: Cart = {
  items: [],
  isGift: false,
  itemCount: 0,
  itemsTotal: 0,
  estimatedDelivery: 0,
  total: 0,
  freeStandardFrom: 0,
  canCheckout: false,
};
const VISITOR = "visitor";

// The cart of a visitor: the backend adds the names, prices and totals to what is in the browser.
async function loadBrowserCart(): Promise<CartResult> {
  const items = readBrowserCart();
  if (items.length === 0) return { success: true, message: "", data: EMPTY };
  const sent = JSON.stringify(items);
  const result = await handlePreviewCart(items, isBrowserCartGift());
  // The backend leaves out what is no longer for sale and lowers a quantity that is too high.
  // Keep the browser the same, unless it was changed in the meantime.
  if (result.data && JSON.stringify(readBrowserCart()) === sent) {
    const kept = result.data.items.map(({ product, quantity }) => ({ productId: product._id, quantity }));
    if (JSON.stringify(kept) !== sent) writeBrowserCart(kept);
  }
  return result;
}

// After log in, what was put in the cart before goes to the account.
async function loadSavedCart(): Promise<CartResult> {
  const items = readBrowserCart();
  if (items.length === 0) return handleGetCart();
  const result = await handleMergeCart(items, isBrowserCartGift() || undefined);
  if (result.success) clearBrowserCart();
  return result;
}

// Logged-in shoppers have their cart in the backend, visitors have it in the browser.
export function CartProvider({ children }: { children: ReactNode }) {
  const { user, setUser } = useAuth();
  const owner = user?._id ?? VISITOR;
  const isVisitor = owner === VISITOR;
  // the owner is kept with the cart, so nobody sees the cart of the person who was logged in before
  const [loaded, setLoaded] = useState<{ owner: string; cart: Cart } | null>(null);
  const loading = useRef<{ owner: string; promise: Promise<CartResult> } | null>(null);
  const browserCount = useSyncExternalStore(onBrowserCartChange, countBrowserCart, () => 0);
  const cart = loaded?.owner === owner ? loaded.cart : null;

  // waits for the answer and shows the new cart
  const show = useCallback(
    async (request: Promise<CartResult>): Promise<CartResult> => {
      const result = await request.catch(() => FAILED);
      if (result.data) setLoaded({ owner, cart: result.data });
      if (result.loginExpired) setUser(null); // the cart in the browser takes over until the next log in
      return result;
    },
    [owner, setUser],
  );

  const refresh = useCallback(() => {
    // the header and the cart page can ask at the same moment: one request is enough
    if (loading.current?.owner === owner) return loading.current.promise;
    const promise = show(owner === VISITOR ? loadBrowserCart() : loadSavedCart()).finally(() => {
      if (loading.current?.promise === promise) loading.current = null;
    });
    loading.current = { owner, promise };
    return promise;
  }, [owner, show]);

  // For a visitor the number in the header comes from the browser, so only the cart page loads their cart.
  useEffect(() => {
    if (owner !== VISITOR) refresh();
  }, [owner, refresh]);

  const addAsVisitor = (product: Buyable, quantity: number, mode: "add" | "atLeast"): CartResult => {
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
    if (isVisitor) return addAsVisitor(product, quantity, mode);
    const item = { productId: product._id, quantity };
    const result = await show(mode === "add" ? handleAddToCart(item) : handleMergeCart([item]));
    if (result.loginExpired) return addAsVisitor(product, quantity, mode);
    if (result.data?.notAdded?.includes(product._id)) {
      return { success: false, message: `${product.name} is out of stock` };
    }
    return result;
  };

  const setQuantity: CartContextProps["setQuantity"] = async (productId, quantity) => {
    if (!isVisitor) return show(handleUpdateCartItem({ productId, quantity }));
    setBrowserCartItem({ productId, quantity });
    return show(loadBrowserCart());
  };

  const removeItem: CartContextProps["removeItem"] = async (productId) => {
    if (!isVisitor) return show(handleRemoveCartItem(productId));
    removeBrowserCartItem(productId);
    return show(loadBrowserCart());
  };

  const setGift: CartContextProps["setGift"] = async (isGift) => {
    if (!isVisitor) return show(handleSetCartGift(isGift));
    setBrowserCartGift(isGift);
    return show(loadBrowserCart());
  };

  const count = isVisitor ? browserCount : (cart?.itemCount ?? 0);

  return (
    <CartContext.Provider value={{ cart, count, refresh, addToCart, setQuantity, removeItem, setGift }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
