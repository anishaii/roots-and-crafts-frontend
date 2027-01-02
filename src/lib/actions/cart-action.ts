"use server";

import { addCartItem, getCart, mergeCart, previewCart, removeCartItem, setCartGift, updateCartItem } from "../api/cart";
import { getErrorMessage, isLoginExpired } from "../api/error";
import { getSuggestions } from "../api/product";
import { clearAuthCookies } from "../cookies";
import type { ActionResult, ApiResponse } from "@/types/api";
import type { Cart, CartItem } from "@/types/cart";
import type { ProductCard } from "@/types/product";

export type CartResult = ActionResult<Cart> & { loginExpired?: boolean };

async function run(request: Promise<ApiResponse<Cart>>): Promise<CartResult> {
  try {
    const { message, data } = await request;
    return { success: true, message, data };
  } catch (error) {
    if (isLoginExpired(error)) {
      await clearAuthCookies();
      return { success: false, message: "Please log in again", loginExpired: true };
    }
    return { success: false, message: getErrorMessage(error, "Your cart could not be changed") };
  }
}

// The cart that is saved with the account of a logged-in shopper. Every answer holds the whole cart.
export const handleGetCart = async () => run(getCart());
export const handleAddToCart = async (item: CartItem) => run(addCartItem(item));
export const handleUpdateCartItem = async (item: CartItem) => run(updateCartItem(item));
export const handleRemoveCartItem = async (productId: string) => run(removeCartItem(productId));
export const handleSetCartGift = async (isGift: boolean) => run(setCartGift(isGift));
export const handleMergeCart = async (items: CartItem[], isGift?: boolean) => run(mergeCart(items, isGift));

// the cart of a visitor
export const handlePreviewCart = async (items: CartItem[], isGift: boolean) => run(previewCart(items, isGift));

// "You may also like". An empty list simply hides that part of the page.
export async function handleGetSuggestions(productIds: string[]): Promise<ProductCard[]> {
  try {
    return (await getSuggestions(productIds)).data;
  } catch {
    return [];
  }
}
