import { ROUTES } from "./routes";
import type { ProductFilters } from "@/types/product";

// What the shopper picked in the catalogue. All of it is in the page address, for example
// /catalogue?craft=pottery,dhaka&maxPrice=3000&sort=price_asc, so the back button and shared links work.
export interface CatalogueQuery {
  search: string;
  crafts: string[]; // slugs
  regions: string[];
  goodsFor: string[];
  minPrice?: number;
  maxPrice?: number;
  sort: SortValue;
  page: number;
}

export const SORTS = [
  { value: "popular", label: "Popular" },
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
] as const;
export type SortValue = (typeof SORTS)[number]["value"];

export const NO_FILTERS = {
  search: "",
  crafts: [],
  regions: [],
  goodsFor: [],
  minPrice: undefined,
  maxPrice: undefined,
} satisfies Partial<CatalogueQuery>;

const PRICE_STEP = 500;
const MAX_SEARCH_LENGTH = 100; // the backend takes no more

// the price slider runs from 0 to the dearest craft, rounded up
export const priceRange = (filters: ProductFilters) => ({
  min: 0,
  max: Math.max(PRICE_STEP, Math.ceil(filters.maxPrice / PRICE_STEP) * PRICE_STEP),
  step: PRICE_STEP,
});

type SearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)?.trim() ?? "";

const list = (value: string | string[] | undefined, allowed: string[]) => {
  const picked = [value ?? []].flat().flatMap((part) => part.split(","));
  return allowed.filter((item) => picked.includes(item));
};

const wholeNumber = (value: string | string[] | undefined) => {
  const text = first(value);
  return /^\d{1,7}$/.test(text) ? Number(text) : undefined;
};

// Anyone can type anything in the address. Whatever the shop does not know is left out.
export function readQuery(params: SearchParams, filters: ProductFilters): CatalogueQuery {
  const { min, max } = priceRange(filters);
  let minPrice = wholeNumber(params.minPrice);
  let maxPrice = wholeNumber(params.maxPrice);
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }
  // the ends of the slider mean "no limit"
  if (minPrice !== undefined && (minPrice <= min || minPrice >= max)) minPrice = undefined;
  if (maxPrice !== undefined && maxPrice >= max) maxPrice = undefined;

  return {
    search: first(params.search).slice(0, MAX_SEARCH_LENGTH),
    crafts: list(
      params.craft,
      filters.crafts.map((craft) => craft.slug),
    ),
    regions: list(params.region, filters.regions),
    goodsFor: list(params.goodsFor, filters.goodsFor),
    minPrice,
    maxPrice,
    sort: SORTS.find((sort) => sort.value === first(params.sort))?.value ?? "popular",
    page: Math.max(1, wholeNumber(params.page) ?? 1),
  };
}

// Used for the page address and for the request to the backend: both have the same names.
export const toParams = (query: CatalogueQuery) => ({
  search: query.search || undefined,
  craft: query.crafts.join(",") || undefined,
  region: query.regions.join(",") || undefined,
  goodsFor: query.goodsFor.join(",") || undefined,
  minPrice: query.minPrice,
  maxPrice: query.maxPrice,
  sort: query.sort === "popular" ? undefined : query.sort,
  page: query.page === 1 ? undefined : query.page,
});

export function toHref(query: CatalogueQuery): string {
  const params = Object.entries(toParams(query))
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `${name}=${encodeURIComponent(String(value)).replaceAll("%2C", ",")}`);
  return params.length ? `${ROUTES.catalogue}?${params.join("&")}` : ROUTES.catalogue;
}
