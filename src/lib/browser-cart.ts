import type { CartItem } from "@/types/cart";

// The cart of a visitor who is not logged in. It is kept in the browser, and after log in
// CartContext moves it to the account.
const KEY = "roots_crafts_cart";
const CHANGED = "roots-crafts-cart"; // event, so the number in the header follows
const MAX_ITEMS = 50; // different crafts, the same as in the backend

export function readBrowserCart(): CartItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (item) =>
        typeof item?.productId === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1 &&
        item.quantity <= 99,
    );
  } catch {
    return []; // unreadable, or the browser does not allow saving
  }
}

// false when the browser does not allow saving
function write(items: CartItem[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(CHANGED));
    return true;
  } catch {
    return false;
  }
}

export const clearBrowserCart = () => write([]);

// Puts a craft in the cart with this quantity. Returns a message when that is not possible.
export function setBrowserCartItem({ productId, quantity }: CartItem): string | null {
  const items = readBrowserCart();
  const item = items.find((other) => other.productId === productId);
  if (item) item.quantity = quantity;
  else if (items.length >= MAX_ITEMS) return `A cart can hold at most ${MAX_ITEMS} different crafts`;
  else items.push({ productId, quantity });
  return write(items) ? null : "Your browser does not allow saving a cart. Log in to use one.";
}

export const quantityInBrowserCart = (productId: string) =>
  readBrowserCart().find((item) => item.productId === productId)?.quantity ?? 0;

export const countBrowserCart = () => readBrowserCart().reduce((sum, item) => sum + item.quantity, 0);

export function onBrowserCartChange(callback: () => void) {
  window.addEventListener(CHANGED, callback);
  window.addEventListener("storage", callback); // changed in another tab
  return () => {
    window.removeEventListener(CHANGED, callback);
    window.removeEventListener("storage", callback);
  };
}
