import type { NavGroup, NavLink } from "@/lib/types";

export const primaryNav: NavLink[] = [
  { label: "Store", href: "/store" },
  { label: "Gallery", href: "/gallery" },
  { label: "Media", href: "/media" },
  { label: "Playground", href: "/playground" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Pricing", href: "/pricing" },
];

export const moreNav: NavLink[] = [
  { label: "Blog", href: "/blog", description: "Articles, guides & changelog" },
  { label: "Docs", href: "/docs", description: "Nested, multi-page documentation" },
  { label: "Forms", href: "/forms", description: "Every input type & validation" },
  {
    label: "Autocapture Lab",
    href: "/autocapture-lab",
    description: "The click-tracking test matrix",
  },
  { label: "Account", href: "/account", description: "Profile, settings & tabs" },
  { label: "Contact", href: "/contact", description: "Form, map & office info" },
  { label: "Search", href: "/search", description: "Filters & autocomplete" },
  { label: "About", href: "/about", description: "What this test site is for" },
];

export const footerNav: NavGroup[] = [
  {
    label: "Product",
    links: [
      { label: "Store", href: "/store" },
      { label: "Gallery", href: "/gallery" },
      { label: "Media", href: "/media" },
      { label: "Playground", href: "/playground" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Docs", href: "/docs" },
      { label: "Forms", href: "/forms" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Autocapture Lab", href: "/autocapture-lab" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/about#careers" },
      { label: "Account", href: "/account" },
    ],
  },
  {
    label: "Elsewhere",
    links: [
      { label: "PostHog", href: "https://posthog.com", external: true },
      { label: "Next.js", href: "https://nextjs.org", external: true },
      { label: "Netlify", href: "https://www.netlify.com", external: true },
      { label: "GitHub", href: "https://github.com", external: true },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Privacy", href: "/about#privacy" },
  { label: "Terms", href: "/about#terms" },
  { label: "Cookies", href: "/about#cookies" },
];
