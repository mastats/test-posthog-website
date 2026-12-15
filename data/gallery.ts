import type { GalleryItem } from "@/lib/types";

export const galleryCategories = [
  "All",
  "Abstract",
  "Gradient",
  "Geometric",
  "Space",
  "Minimal",
  "Nature",
] as const;

const dims: [number, number][] = [
  [800, 1000], [800, 600], [800, 800], [800, 1100], [800, 560], [800, 900],
  [800, 620], [800, 760], [800, 1000], [800, 600], [800, 840], [800, 600],
  [800, 1120], [800, 700], [800, 600], [800, 920],
];

const titles = [
  "Event Horizon", "Chromatic Drift", "Tessellate", "Deep Field", "Soft Fold",
  "Aurora Bloom", "Prism Study", "Quiet Signal", "Nebula No. 9", "Flat Horizon",
  "Magnetic", "Null State", "Supernova", "Paper Planes", "Monochrome", "Starfall",
];

const cats = [
  "Space", "Gradient", "Geometric", "Space", "Minimal", "Abstract",
  "Geometric", "Minimal", "Space", "Minimal", "Abstract", "Minimal",
  "Space", "Nature", "Minimal", "Abstract",
];

const authors = [
  "Ada R.", "Milo K.", "June T.", "Sol L.", "Dax P.", "Nova V.",
  "Ravi C.", "Etta B.", "Fox O.", "Kit W.",
];

export const galleryItems: GalleryItem[] = dims.map(([w, h], i) => ({
  id: `g-${i + 1}`,
  title: titles[i],
  category: cats[i],
  src: `/gallery/${String(i + 1).padStart(2, "0")}.svg`,
  width: w,
  height: h,
  author: authors[i % authors.length],
}));
