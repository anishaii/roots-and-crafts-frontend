import type { Photo } from "./photo";

export interface Craft {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image: Photo;
}
