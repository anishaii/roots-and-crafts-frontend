// the search box on the catalogue page
export const CATALOGUE_SEARCH_ID = "search";

// Every page address in one place.
export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  catalogue: "/catalogue",
  catalogueSearch: `/catalogue#${CATALOGUE_SEARCH_ID}`,
  craftInCatalogue: (slug: string) => `/catalogue?craft=${encodeURIComponent(slug)}`,
  product: (slug: string) => `/products/${encodeURIComponent(slug)}`,
  maker: (slug: string) => `/makers/${encodeURIComponent(slug)}`,
  craftStories: "/craft-stories",
  craftStory: (slug: string) => `/craft-stories/${encodeURIComponent(slug)}`,
  ourStory: "/our-story",
  contact: "/contact",
  howWeWork: "/how-we-work",
  delivery: "/delivery",
  returns: "/returns",
  cart: "/cart",
  checkout: "/checkout",
  favourites: "/favourites",
} as const;

// Who can open which page. proxy.ts reads these lists. A page that is in neither list is open to everyone.
export const PUBLIC_ONLY_ROUTES: string[] = [ROUTES.login, ROUTES.register]; // logged-in users go to the home page
export const PROTECTED_ROUTES: string[] = [ROUTES.favourites, ROUTES.checkout]; // visitors go to the log in page
