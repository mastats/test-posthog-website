import type { Author, BlogPost } from "@/lib/types";

const authors: Record<string, Author> = {
  ada: { name: "Ada Reyes", role: "Head of Design", avatar: "/avatars/a01.svg" },
  milo: { name: "Milo Kline", role: "Engineer", avatar: "/avatars/a02.svg" },
  june: { name: "June Tran", role: "Product", avatar: "/avatars/a03.svg" },
  sol: { name: "Sol Levine", role: "Developer Advocate", avatar: "/avatars/a04.svg" },
};

export const blogTags = [
  "All",
  "Product",
  "Engineering",
  "Design",
  "Analytics",
  "Changelog",
] as const;

export const blogPosts: BlogPost[] = [
  {
    slug: "designing-for-observability",
    title: "Designing interfaces for observability",
    excerpt:
      "Every click is a signal. Here's how we structure UI so product analytics tells a clear story — without instrumenting a thousand custom events by hand.",
    cover: "/blog/b01.svg",
    date: "2025-11-02",
    readingMinutes: 7,
    author: authors.ada,
    tags: ["Design", "Analytics"],
    content: [
      {
        type: "paragraph",
        text: "When a product team can't answer 'what did people actually do?', the problem usually isn't the analytics tool — it's the interface. Buttons without labels, divs that behave like links, and modals that swallow context all make behavioral data noisier than it needs to be.",
      },
      { type: "heading", text: "Name things like you'll query them later" },
      {
        type: "paragraph",
        text: "Autocapture reads the DOM: element tags, text, classes, and attributes. If your primary action is an icon-only button with no accessible name, your funnel will be full of anonymous clicks. Give interactive elements stable text or an aria-label and the data labels itself.",
      },
      {
        type: "list",
        items: [
          "Prefer real <button> and <a> elements over clickable <div>s.",
          "Give icon-only controls an aria-label.",
          "Add a data attribute when you need a stable identifier across copy changes.",
        ],
      },
      {
        type: "quote",
        text: "The best instrumentation is the interface you already shipped — described well enough to read back.",
        cite: "Ada Reyes",
      },
      {
        type: "image",
        src: "/blog/b02.svg",
        alt: "Abstract gradient artwork",
        caption: "A tidy DOM is a readable dataset.",
      },
      {
        type: "paragraph",
        text: "Do this consistently and most of your dashboards build themselves from autocapture, leaving custom events for the handful of moments that truly deserve them.",
      },
    ],
  },
  {
    slug: "spa-pageviews-done-right",
    title: "Single-page apps and the pageview problem",
    excerpt:
      "Client-side routing is great for users and tricky for analytics. A short tour of why SPA pageviews get miscounted and how modern tools fix it.",
    cover: "/blog/b02.svg",
    date: "2025-10-18",
    readingMinutes: 6,
    author: authors.milo,
    tags: ["Engineering", "Analytics"],
    content: [
      {
        type: "paragraph",
        text: "In a traditional website, every navigation is a full page load, so counting pageviews is easy. In a single-page app, the first load is real and every navigation after it is just the framework swapping components — no new document, no automatic pageview.",
      },
      { type: "heading", text: "Listen to the router, not the browser" },
      {
        type: "paragraph",
        text: "The fix is to capture a pageview whenever the route changes. Frameworks expose this through router events or hooks; wire a tiny listener and you get accurate counts for both the initial load and every client-side transition.",
      },
      {
        type: "code",
        language: "ts",
        code: "// pseudo-code\nrouter.onChange((url) => analytics.capture('$pageview', { url }))",
      },
      {
        type: "paragraph",
        text: "This site mixes real navigations and client-side ones on purpose, so you can watch how each is counted.",
      },
    ],
  },
  {
    slug: "the-anatomy-of-a-click",
    title: "The anatomy of a tracked click",
    excerpt:
      "What actually gets recorded when someone taps a button? We break down the element chain, text, and attributes that make a click legible.",
    cover: "/blog/b03.svg",
    date: "2025-09-29",
    readingMinutes: 5,
    author: authors.sol,
    tags: ["Analytics", "Engineering"],
    content: [
      {
        type: "paragraph",
        text: "A single click carries more context than you might expect: the element you hit, its parents, the text it contained, and any attributes along the way. Together these form an 'element chain' that uniquely identifies the control.",
      },
      {
        type: "list",
        items: [
          "Tag name and hierarchy (button inside a card inside a section).",
          "Visible text content, trimmed and truncated.",
          "Stable attributes like id, name, and data-* hooks.",
        ],
      },
      {
        type: "paragraph",
        text: "The Autocapture Lab on this site lays out every permutation side by side so you can see how each one is described.",
      },
    ],
  },
  {
    slug: "session-replay-without-the-creep",
    title: "Session replay without the creep factor",
    excerpt:
      "Replay is a superpower for understanding UX — and a responsibility. A practical guide to masking sensitive inputs by default.",
    cover: "/blog/b04.svg",
    date: "2025-09-10",
    readingMinutes: 8,
    author: authors.june,
    tags: ["Product", "Analytics"],
    content: [
      {
        type: "paragraph",
        text: "Session replay reconstructs what a user saw and did. Used well, it turns vague bug reports into obvious fixes. Used carelessly, it captures things it never should.",
      },
      { type: "heading", text: "Mask first, reveal deliberately" },
      {
        type: "paragraph",
        text: "Sensible defaults mask text in inputs and let you opt specific elements out of capture entirely. The checkout flow on this site marks its card fields as non-capturable so you can confirm the behavior yourself.",
      },
      {
        type: "quote",
        text: "Treat replay like a camera in your product: point it at the experience, not at the person.",
      },
    ],
  },
  {
    slug: "feature-flags-for-calm-launches",
    title: "Feature flags for calm launches",
    excerpt:
      "Ship to 1%, watch the graphs, then roll forward. How flags turn scary releases into boring ones.",
    cover: "/blog/b05.svg",
    date: "2025-08-22",
    readingMinutes: 6,
    author: authors.milo,
    tags: ["Engineering", "Product"],
    content: [
      {
        type: "paragraph",
        text: "A feature flag is just a remotely controlled boolean, but it changes how teams ship. Instead of a big-bang release, you expose a change to a sliver of traffic, measure, and expand.",
      },
      {
        type: "list",
        items: [
          "Decouple deploy from release.",
          "Target by cohort, percentage, or property.",
          "Kill instantly if the graphs turn red.",
        ],
      },
    ],
  },
  {
    slug: "changelog-autumn",
    title: "Changelog: a calmer, faster Nebula",
    excerpt:
      "New gallery lightbox, a redesigned dashboard, keyboard shortcuts, and a dozen small fixes.",
    cover: "/blog/b06.svg",
    date: "2025-08-01",
    readingMinutes: 3,
    author: authors.june,
    tags: ["Changelog", "Product"],
    content: [
      { type: "heading", text: "New" },
      {
        type: "list",
        items: [
          "A faster gallery lightbox with keyboard navigation.",
          "A redesigned dashboard with embeddable widgets.",
          "Command palette and more keyboard shortcuts.",
        ],
      },
      { type: "heading", text: "Fixed" },
      {
        type: "list",
        items: [
          "Theme now persists correctly across tabs.",
          "Cart totals update instantly on quantity change.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
