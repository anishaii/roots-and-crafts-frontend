"use server";

import { addCartItem, getCart, mergeCart } from "../api/cart";
import { getErrorMessage, isLoginExpired } from "../api/error";
import { clearAuthCookies } from "../cookies";
import type { ActionResult, ApiResponse } from "@/types/api";
import type { Cart, CartItem } from "@/types/cart";

export type CartResult = ActionResult<Cart> & { loginExpired?: boolean };

// the cart that is saved with the account of a logged-in shopper
async function run(request: Promise<ApiResponse<Cart>>): Promise<CartResult> {
  try {
    const { message, data } = await request;
    return { success: true, message, data: { itemCount: data.itemCount, notAdded: data.notAdded } };
  } catch (error) {
    if (isLoginExpired(error)) {
      await clearAuthCookies();
      return { success: false, message: "Please log in again", loginExpired: true };
    }
    return { success: false, message: getErrorMessage(error, "Your cart could not be changed") };
  }
}

export const handleGetCart = async () => run(getCart());
export const handleAddToCart = async (item: CartItem) => run(addCartItem(item));
export const handleMergeCart = async (items: CartItem[]) => run(mergeCart(items));
