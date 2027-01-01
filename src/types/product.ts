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
