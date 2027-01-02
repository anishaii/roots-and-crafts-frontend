import type { Photo } from "./photo";

export interface Craft {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image: Photo;
  place: { name: string; note: string; latitude: number; longitude: number }; // name: "Palpa, Nepal"
  story: CraftStory | null;
}

export interface CraftStory {
  title: string;
  intro: string;
  paragraphs: string[];
  photo: Photo;
  caption: string;
  sources: string[]; // web addresses
}

// everything the story page shows
export interface CraftDetail extends Craft {
  readingMinutes: number | null;
  nextStory: { slug: string; title: string } | null;
  featuredMaker: { name: string; slug: string; role: string; village: string; photo: Photo } | null;
}
