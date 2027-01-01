"use server";

import { getErrorMessage, isLoginExpired } from "../api/error";
import { addFavourite, removeFavourite } from "../api/favourite";
import { clearAuthCookies } from "../cookies";
import type { ActionResult } from "@/types/api";

export async function handleSetFavourite(
  productId: string,
  saved: boolean,
): Promise<ActionResult & { loginExpired?: boolean }> {
  try {
    const result = saved ? await addFavourite(productId) : await removeFavourite(productId);
    return { success: true, message: result.message };
  } catch (error) {
    if (isLoginExpired(error)) {
      await clearAuthCookies();
      return { success: false, message: "Please log in again", loginExpired: true };
    }
    return { success: false, message: getErrorMessage(error, "Your favourites could not be changed") };
  }
}
