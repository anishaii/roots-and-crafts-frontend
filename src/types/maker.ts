import type { Photo } from "./photo";

export interface Maker {
  _id: string;
  name: string;
  slug: string;
  role: string; // "Potter"
  village: string;
  region: string;
  photo: Photo;
  skills: string[];
  yearsOfExperience: number;
  intro: string;
  story: string[]; // paragraphs
  workshopSteps: { title: string; caption: string; photo: Photo }[];
  isFeatured: boolean;
  checkedAt: string | null; // the day the shop checked this maker
  craft: { _id: string; name: string; slug: string };
}
