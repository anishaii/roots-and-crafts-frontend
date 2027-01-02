import type { Photo } from "./photo";

// what a product card needs
export interface ProductCard {
  _id: string;
  name: string;
  slug: string;
  price: number;
  photos: Photo[];
  maker: { _id: string; name: string; slug: string; village: string; region: string };
}

// everything the product page shows
export interface ProductDetail extends ProductCard {
  photos: ProductPhoto[];
  stock: number;
  craft: { _id: string; name: string; slug: string; story?: { title: string } | null };
  maker: ProductCard["maker"] & { photo: Photo; intro: string };
  size: string;
  material: string;
  finish: string;
  aftercare: string[];
  timeTaken: string; // "4-5 days"
  originText: string;
  isHandmadeVerified: boolean;
  authenticityNote: string;
  ratingAverage: number;
  reviewCount: number;
}

export interface ProductPhoto extends Photo {
  view: "main" | "above" | "closeup";
}

// everything that can be picked in the filters of the catalogue
export interface ProductFilters {
  crafts: { name: string; slug: string }[];
  regions: string[];
  goodsFor: string[];
  minPrice: number;
  maxPrice: number;
}
