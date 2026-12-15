export type ID = string;

export interface Product {
  id: ID;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  category: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  /** Primary image, rendered with a plain <img> for clean autocapture. */
  image: string;
  /** Additional gallery images. */
  images: string[];
  colors?: string[];
  sizes?: string[];
  badge?: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant?: string;
}

export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string; language?: string };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  date: string;
  readingMinutes: number;
  author: Author;
  tags: string[];
  content: ContentBlock[];
}

export interface GalleryItem {
  id: ID;
  title: string;
  category: string;
  src: string;
  width: number;
  height: number;
  author: string;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface NavGroup {
  label: string;
  links: NavLink[];
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthly: number;
  annual: number;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  cta: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
}
