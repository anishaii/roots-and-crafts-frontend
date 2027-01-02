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

// everything that can be picked in the filters of the catalogue
export interface ProductFilters {
  crafts: { name: string; slug: string }[];
  regions: string[];
  goodsFor: string[];
  minPrice: number;
  maxPrice: number;
}
