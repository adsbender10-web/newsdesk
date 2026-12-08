import type { ImageAsset } from "@/lib/content/types";
import list from "./image-list.json";

/** Entries with "by" are Unsplash photographs (see PHOTOS.md); the rest are placeholders. */
export const images: ImageAsset[] = list.map(({ id, alt, by }) => ({
  id,
  alt: by ? alt : `Placeholder for a photograph: ${alt.toLowerCase()}`,
  src: `/images/${id}.jpg`,
  width: 1600,
  height: 900,
  credit: by ? `${by} / Unsplash` : "Placeholder image",
}));
