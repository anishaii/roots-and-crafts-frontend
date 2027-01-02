import type { ProductCard } from "./product";

// one line of a cart, as the backend takes it
export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartLine {
  product: ProductCard & { stock: number };
  quantity: number;
  lineTotal: number;
  // unavailable: no longer sold. out_of_stock: none left. low_stock: fewer left than the shopper wants.
  problem: "unavailable" | "out_of_stock" | "low_stock" | null;
}

// The backend works out every total, so the website never calculates a price.
export interface Cart {
  items: CartLine[];
  isGift: boolean;
  itemCount: number;
  itemsTotal: number;
  estimatedDelivery: number;
  total: number;
  freeStandardFrom: number;
  canCheckout: boolean;
  notAdded?: string[]; // product ids, only after a merge or a preview
}
