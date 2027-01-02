// Every backend path in one place (see README.md in roots-and-crafts-backend).
export const API = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    ME: "/api/auth/me",
  },
  CRAFT: {
    LIST: "/api/craft",
  },
  PRODUCT: {
    LIST: "/api/product",
    FILTERS: "/api/product/filters",
    BY_SLUG: (slug: string) => `/api/product/${encodeURIComponent(slug)}`,
  },
  FAVOURITE: {
    IDS: "/api/favourite/ids",
    BY_PRODUCT: (productId: string) => `/api/favourite/${encodeURIComponent(productId)}`, // POST saves, DELETE removes
  },
  SUBSCRIBER: "/api/subscriber",
} as const;
