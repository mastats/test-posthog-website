import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Info,
  Layers,
  MousePointerClick,
  Sparkles,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "../copy-button";

export const metadata: Metadata = {
  title: "Introduction",
  description:
    "What the Nebula demo site is, why it is packed with varied elements, and how that maps onto product-analytics autocapture.",
};

const TREE = `app/
├── page.tsx            # Home
├── store/              # Commerce + product funnels
├── dashboard/          # Charts, tables, widgets
├── gallery/            # Image-heavy grids & lightboxes
├── autocapture-lab/    # The full click-tracking matrix
├── playground/         # Every interactive component
└── docs/               # You are here`;

export default function IntroductionPage() {
  return (
    <article className="animate-fade-in-up">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "/docs" },
          { label: "Introduction" },
        ]}
        className="mb-4"
      />

      <Badge variant="primary" className="mb-3">
        <Sparkles className="h-3.5 w-3.5" />
        Getting Started
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Introduction
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Nebula is a fictional creative platform. It sells nothing. It exists for
        one purpose: to give product-analytics tools a rich, varied surface to
        track.
      </p>

      {/* On this page */}
      <nav
        aria-label="On this page"
        className="mt-8 rounded-lg border bg-card p-4 text-sm"
      >
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          On this page
        </p>
        <ul className="grid gap-1.5 sm:grid-cols-2">
          <li>
            <a
              href="#what"
              data-attr="docs-toc-what"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              What is Nebula?
            </a>
          </li>
          <li>
            <a
              href="#why"
              data-attr="docs-toc-why"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Why so many elements?
            </a>
          </li>
          <li>
            <a
              href="#structure"
              data-attr="docs-toc-structure"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Site structure
            </a>
          </li>
          <li>
            <a
              href="#next"
              data-attr="docs-toc-next"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Where to go next
            </a>
          </li>
        </ul>
      </nav>

      <div className="mt-10 space-y-10">
        <section id="what" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            What is Nebula?
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            It is a multi-page{" "}
            <a
              href="https://nextjs.org/docs/app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js
            </a>{" "}
            application built with the App Router, TypeScript and Tailwind CSS.
            Every page is deliberately dense with the kinds of elements an
            analytics product cares about: buttons, links, forms, images, media,
            modals, iframes, nested layouts and complete funnels.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Think of it as a test harness you can click through. Nothing is real,
            so you can be as reckless as you like.
          </p>
        </section>

        <section id="why" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            Why so many elements?
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Autocapture and session tools behave differently across element
            types. A plain{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              &lt;button&gt;
            </code>{" "}
            is captured differently from a{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              &lt;div role=&quot;button&quot;&gt;
            </code>
            , a cross-origin iframe, or a lazy-loaded image. The more variety on
            the page, the more you can observe.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: MousePointerClick,
                title: "Clickables",
                body: "Buttons, links and clickable divs in every permutation.",
              },
              {
                icon: Layers,
                title: "Structure",
                body: "Nested layouts and same-origin iframes — pages within pages.",
              },
              {
                icon: Info,
                title: "Edge cases",
                body: "Dead clicks, rage-click targets and masked fields.",
              },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-lg border bg-card p-4">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="mt-3 text-sm font-semibold">{f.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{f.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="structure" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">Site structure</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Routes are organized by the kind of surface they exercise. This docs
            section is itself a demonstration of nested layouts — a persistent
            sidebar wrapping independent pages.
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="font-mono text-xs text-muted-foreground">
                app/ directory
              </span>
              <CopyButton code={TREE} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{TREE}</code>
            </pre>
          </figure>
        </section>

        <section id="next" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            Where to go next
          </h2>
          <Alert
            variant="info"
            icon={<Info className="h-4 w-4 text-primary" />}
            title="No tracking is wired up yet"
            className="mt-3"
          >
            This repository ships without any analytics library. Add one with the
            setup wizard, then read{" "}
            <Link href="/docs/autocapture">Autocapture</Link> to understand what
            gets captured and how to opt out.
          </Alert>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/docs/installation"
              data-attr="intro-cta-installation"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
            >
              Install locally
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/autocapture-lab"
              data-attr="intro-cta-lab"
              className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              Jump to the Lab
            </Link>
          </div>
        </section>
      </div>

      {/* Prev / Next */}
      <nav
        aria-label="Pagination"
        className="mt-14 grid gap-4 border-t pt-6 sm:grid-cols-2"
      >
        <Link
          href="/docs"
          data-attr="docs-prev"
          className="group flex flex-col rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </span>
          <span className="mt-1 font-medium">Overview</span>
        </Link>
        <Link
          href="/docs/installation"
          data-attr="docs-next"
          className="group flex flex-col rounded-lg border p-4 text-right transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center justify-end gap-1 text-xs text-muted-foreground">
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1 font-medium">Installation</span>
        </Link>
      </nav>
    </article>
  );
}
