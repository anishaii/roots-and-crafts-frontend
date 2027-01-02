// one line of a cart, as the backend takes it
export interface CartItem {
  productId: string;
  quantity: number;
}

// The backend's answer has more, for the cart page.
export interface Cart {
  itemCount: number;
  notAdded?: string[]; // product ids, only after a merge
}
