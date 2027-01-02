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
    BY_SLUG: (slug: string) => `/api/product/${encodeURIComponent(slug)}`,
    REVIEWS: (slug: string) => `/api/product/${encodeURIComponent(slug)}/review`,
  },
  FAVOURITE: {
    IDS: "/api/favourite/ids",
    BY_PRODUCT: (productId: string) => `/api/favourite/${encodeURIComponent(productId)}`, // POST saves, DELETE removes
  },
  CART: {
    GET: "/api/cart",
    ADD_ITEM: "/api/cart/item",
    MERGE: "/api/cart/merge",
  },
  SUBSCRIBER: "/api/subscriber",
} as const;
