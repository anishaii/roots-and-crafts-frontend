import { cache } from "react";
import { getFavouriteIds } from "./api/favourite";
import { getTokenCookie } from "./cookies";

// The products with a red heart. Empty for visitors.
// "cache": the header and the page both need them, one request is enough.
export const loadFavouriteIds = cache(async (): Promise<string[]> => {
  if (!(await getTokenCookie())) return [];
  try {
    return (await getFavouriteIds()).data;
  } catch {
    return []; // the hearts are then empty, which is better than no page
  }
});
