"use server";

import { getErrorMessage } from "../api/error";
import { getReviews } from "../api/review";
import type { ActionResult } from "@/types/api";
import type { Review } from "@/types/review";

export async function handleGetReviews(slug: string, page: number): Promise<ActionResult<Review[]>> {
  try {
    const result = await getReviews(slug, page);
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "The reviews could not be loaded") };
  }
}
