// Every backend path in one place (see README.md in roots-and-crafts-backend).
export const API = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    ME: "/api/auth/me",
  },
  CRAFT: {
    LIST: "/api/craft",
    BY_SLUG: (slug: string) => `/api/craft/${encodeURIComponent(slug)}`,
  },
  MAKER: {
    BY_SLUG: (slug: string) => `/api/maker/${encodeURIComponent(slug)}`,
  },
  PRODUCT: {
    LIST: "/api/product",
    FILTERS: "/api/product/filters",
    SUGGESTIONS: "/api/product/suggestions",
    BY_SLUG: (slug: string) => `/api/product/${encodeURIComponent(slug)}`,
    REVIEWS: (slug: string) => `/api/product/${encodeURIComponent(slug)}/review`,
  },
  FAVOURITE: {
    LIST: "/api/favourite",
    IDS: "/api/favourite/ids",
    BY_PRODUCT: (productId: string) => `/api/favourite/${encodeURIComponent(productId)}`, // POST saves, DELETE removes
  },
  CART: {
    GET: "/api/cart", // PATCH changes isGift
    ADD_ITEM: "/api/cart/item",
    BY_PRODUCT: (productId: string) => `/api/cart/item/${encodeURIComponent(productId)}`, // PATCH quantity, DELETE
    MERGE: "/api/cart/merge",
    PREVIEW: "/api/cart/preview",
  },
  SUBSCRIBER: "/api/subscriber",
} as const;
