import type { FaqItem, PricingPlan, Testimonial } from "@/lib/types";

export const siteConfig = {
  name: "Nebula",
  tagline: "The all-in-one creative platform",
  description:
    "A rich, multi-page demo site built to exercise product analytics — autocapture, web analytics, session replay, heatmaps, funnels and more.",
  url: "https://example.com",
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For individuals exploring the platform.",
    monthly: 0,
    annual: 0,
    features: [
      "Up to 3 projects",
      "Community support",
      "1 GB asset storage",
      "Basic analytics",
    ],
    cta: "Start for free",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For professionals who ship every week.",
    monthly: 24,
    annual: 19,
    highlighted: true,
    badge: "Most popular",
    features: [
      "Unlimited projects",
      "Priority support",
      "100 GB asset storage",
      "Advanced analytics",
      "Custom domains",
      "Team roles",
    ],
    cta: "Start 14-day trial",
  },
  {
    id: "scale",
    name: "Scale",
    description: "For teams that need control and scale.",
    monthly: 79,
    annual: 65,
    features: [
      "Everything in Pro",
      "SSO & SAML",
      "1 TB asset storage",
      "Audit logs",
      "Dedicated success manager",
      "99.9% uptime SLA",
    ],
    cta: "Contact sales",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Is this a real product?",
    answer:
      "No — Nebula is a fictional brand. This site exists only to give product-analytics tools a rich, varied surface to track.",
  },
  {
    question: "Why are there so many different elements?",
    answer:
      "Autocapture and session tools behave differently across buttons, links, forms, images, iframes and modals. The more variety, the more you can observe.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Yes. In a real app you could upgrade or downgrade at any time, and changes would be prorated to your billing cycle.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "This is a demo, so nothing is actually charged. The checkout flow is here to model a realistic conversion funnel.",
  },
  {
    question: "How is my data handled?",
    answer:
      "No analytics tool is installed yet. When one is added, sensitive fields in the checkout flow are marked so they can be excluded from capture.",
  },
  {
    question: "Which frameworks does it use?",
    answer:
      "Next.js with the App Router, TypeScript and Tailwind CSS — deployed as a standard server-rendered site.",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "We replaced three tools with one and finally understand how people move through our product.",
    author: "Priya N.",
    role: "VP Product, Fathom",
    avatar: "/avatars/a05.svg",
    rating: 5,
  },
  {
    quote:
      "The dashboard alone paid for itself. Setup took an afternoon, not a sprint.",
    author: "Deon P.",
    role: "Founder, Lumen",
    avatar: "/avatars/a06.svg",
    rating: 5,
  },
  {
    quote:
      "Clean components, sensible defaults, and it just works in the dark.",
    author: "Rafa C.",
    role: "Design Lead, Orbit",
    avatar: "/avatars/a07.svg",
    rating: 4,
  },
  {
    quote:
      "Our funnel finally matches reality. No more guessing where people drop off.",
    author: "Etta B.",
    role: "Growth, Meridian",
    avatar: "/avatars/a08.svg",
    rating: 5,
  },
];

export const stats = [
  { label: "Creators", value: "48k+" },
  { label: "Assets shipped", value: "1.2M" },
  { label: "Countries", value: "140" },
  { label: "Uptime", value: "99.9%" },
];

export const trustedBy = [
  "Fathom",
  "Lumen",
  "Orbit",
  "Meridian",
  "Vertex",
  "Halcyon",
  "Northwind",
  "Quartz",
];

export const team = [
  {
    name: "Ada Reyes",
    role: "Head of Design",
    avatar: "/avatars/a01.svg",
    bio: "Leads the design system and brand.",
  },
  {
    name: "Milo Kline",
    role: "Principal Engineer",
    avatar: "/avatars/a02.svg",
    bio: "Keeps the platform fast and boring.",
  },
  {
    name: "June Tran",
    role: "Head of Product",
    avatar: "/avatars/a03.svg",
    bio: "Obsessed with the first five minutes.",
  },
  {
    name: "Sol Levine",
    role: "Developer Advocate",
    avatar: "/avatars/a04.svg",
    bio: "Writes the docs and the demos.",
  },
];

export interface DocsNavItem {
  label: string;
  href: string;
}
export interface DocsNavSection {
  title: string;
  items: DocsNavItem[];
}

export const docsNav: DocsNavSection[] = [
  {
    title: "Getting Started",
    items: [
      { label: "Introduction", href: "/docs/introduction" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Quickstart", href: "/docs/quickstart" },
    ],
  },
  {
    title: "Guides",
    items: [
      { label: "Autocapture", href: "/docs/autocapture" },
      { label: "Components", href: "/docs/components" },
      { label: "Theming", href: "/docs/theming" },
    ],
  },
  {
    title: "Help",
    items: [{ label: "FAQ", href: "/docs/faq" }],
  },
];
