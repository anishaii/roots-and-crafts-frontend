import { getFavouriteIds } from "./api/favourite";
import { getTokenCookie } from "./cookies";

// The products with a red heart. Empty for visitors.
export async function loadFavouriteIds(): Promise<string[]> {
  if (!(await getTokenCookie())) return [];
  try {
    return (await getFavouriteIds()).data;
  } catch {
    return []; // the hearts are then empty, which is better than no page
  }
}
