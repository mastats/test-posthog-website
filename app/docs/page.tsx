import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Download,
  HelpCircle,
  MousePointerClick,
  Palette,
  Rocket,
  Sparkles,
  Zap,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Guides for the Nebula demo site — a rich surface built to exercise product-analytics autocapture and web analytics.",
};

const sections = [
  {
    href: "/docs/introduction",
    icon: Sparkles,
    title: "Introduction",
    description:
      "What Nebula is, why it exists, and how it maps onto the things an analytics tool captures.",
    group: "Getting Started",
  },
  {
    href: "/docs/installation",
    icon: Download,
    title: "Installation",
    description:
      "Prerequisites, cloning the repo, installing dependencies and running the dev server.",
    group: "Getting Started",
  },
  {
    href: "/docs/quickstart",
    icon: Zap,
    title: "Quickstart",
    description:
      "From a blank project to captured events in a few minutes using your analytics setup wizard.",
    group: "Getting Started",
  },
  {
    href: "/docs/autocapture",
    icon: MousePointerClick,
    title: "Autocapture",
    description:
      "How click tracking works, the data-attr convention, and masking sensitive fields with ph-no-capture.",
    group: "Guides",
  },
  {
    href: "/docs/components",
    icon: Blocks,
    title: "Components",
    description:
      "A tour of the shared UI kit — buttons, forms, overlays, tables and charts you can click through.",
    group: "Guides",
  },
  {
    href: "/docs/theming",
    icon: Palette,
    title: "Theming",
    description:
      "The CSS-variable design tokens, Tailwind mapping and how automatic dark mode is wired up.",
    group: "Guides",
  },
  {
    href: "/docs/faq",
    icon: HelpCircle,
    title: "FAQ",
    description:
      "Answers to the questions people ask most about this demo and how its data is handled.",
    group: "Help",
  },
] as const;

const externalLinks = [
  {
    href: "https://nextjs.org/docs/app",
    label: "Next.js App Router",
  },
  {
    href: "https://tailwindcss.com/docs",
    label: "Tailwind CSS",
  },
  {
    href: "https://www.typescriptlang.org/docs/",
    label: "TypeScript handbook",
  },
];

export default function DocsIndexPage() {
  return (
    <div className="animate-fade-in-up">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Docs" }]}
        className="mb-4"
      />

      <Badge variant="primary" className="mb-3">
        <Rocket className="h-3.5 w-3.5" />
        Documentation
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Nebula docs
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Everything you need to run this demo and understand how it is built to
        be <span className="font-medium text-foreground">tracked</span>. Pick a
        guide below, or use the search in the sidebar.
      </p>

      <Alert
        variant="info"
        icon={<Sparkles className="h-4 w-4 text-primary" />}
        title="No analytics library is installed yet"
        className="mt-6"
      >
        That is intentional. Add one with your setup wizard, then revisit any
        page and watch the events roll in. Start with the{" "}
        <Link href="/docs/quickstart">Quickstart</Link>.
      </Alert>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {sections.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.href}
              href={s.href}
              data-attr={`docs-card-${s.href.split("/").pop()}`}
              className="group flex flex-col rounded-xl border bg-card p-6 shadow-sm transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <Badge variant="outline">{s.group}</Badge>
              </div>
              <h2 className="mt-4 text-lg font-semibold">{s.title}</h2>
              <p className="mt-1.5 flex-1 text-sm text-muted-foreground">
                {s.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Read guide
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 rounded-xl border bg-muted/30 p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          External references
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {externalLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              data-attr="docs-external-reference"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border bg-card px-3 py-2 text-sm font-medium shadow-sm transition-colors hover:border-primary/40"
              )}
            >
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
