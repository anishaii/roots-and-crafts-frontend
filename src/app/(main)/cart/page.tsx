import type { Metadata } from "next";
import { loadFavouriteIds } from "@/lib/favourites";
import CartView from "./_components/CartView";

export const metadata: Metadata = { title: "Your cart" };

// Open to everyone: the cart of a visitor is in the browser, so it is loaded there.
export default async function CartPage() {
  return <CartView favouriteIds={await loadFavouriteIds()} />;
}
