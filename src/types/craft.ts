import type { Photo } from "./photo";

export interface Craft {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  image: Photo;
}
