import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  MousePointerClick,
  Wand2,
  Zap,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "../copy-button";

export const metadata: Metadata = {
  title: "Quickstart",
  description:
    "From a running demo to captured events in a few minutes — install the app, add analytics with the setup wizard, then click around.",
};

const RUN = `npm install && npm run dev`;

const SNIPPET = `// A typical tracked action on this site: a real <button>
// with a stable data-attr the analytics tool keys on.
<button type="button" data-attr="hero-browse-store">
  Browse the store
</button>`;

const steps = [
  {
    title: "Run the demo",
    body: "Install dependencies and start the dev server. The site works with no configuration at all.",
    code: RUN,
  },
  {
    title: "Add analytics with the wizard",
    body: "Run your product-analytics setup wizard. It injects the snippet into the root layout and writes keys to .env.local — no manual edits needed.",
    code: null,
  },
  {
    title: "Click everything",
    body: "Open any page and interact. Autocapture records clicks, inputs and page views automatically, with no per-element instrumentation.",
    code: null,
  },
];

export default function QuickstartPage() {
  return (
    <article className="animate-fade-in-up">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "/docs" },
          { label: "Quickstart" },
        ]}
        className="mb-4"
      />

      <Badge variant="primary" className="mb-3">
        <Zap className="h-3.5 w-3.5" />
        Getting Started
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Quickstart
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Three steps from a blank checkout to a stream of captured events. No
        instrumentation code required.
      </p>

      <ol className="mt-10 space-y-6">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="relative rounded-xl border bg-card p-6 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold">{step.title}</h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {step.body}
                </p>
                {step.code ? (
                  <figure className="mt-4 overflow-hidden rounded-lg border bg-muted/40">
                    <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        bash
                      </span>
                      <CopyButton code={step.code} />
                    </figcaption>
                    <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
                      <code className="font-mono">{step.code}</code>
                    </pre>
                  </figure>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <Alert
        variant="success"
        icon={<CheckCircle2 className="h-4 w-4 text-success" />}
        title="That is the whole setup"
        className="mt-8"
      >
        Because autocapture reads the DOM, you do not have to tag every element.
        You only add a stable{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
          data-attr
        </code>{" "}
        where you want a durable, rename-proof event name.
      </Alert>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          What a tracked action looks like
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          You rarely write tracking calls by hand. A plain button like this is
          captured automatically — the{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
            data-attr
          </code>{" "}
          just gives the event a friendly, stable name.
        </p>
        <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
          <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
            <span className="font-mono text-xs text-muted-foreground">tsx</span>
            <CopyButton code={SNIPPET} />
          </figcaption>
          <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
            <code className="font-mono">{SNIPPET}</code>
          </pre>
        </figure>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/docs/autocapture"
            data-attr="quickstart-cta-autocapture"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            <MousePointerClick className="h-4 w-4" />
            How autocapture works
          </Link>
          <Link
            href="/playground"
            data-attr="quickstart-cta-playground"
            className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
          >
            <Wand2 className="h-4 w-4" />
            Try the Playground
          </Link>
        </div>
      </section>

      <nav
        aria-label="Pagination"
        className="mt-14 grid gap-4 border-t pt-6 sm:grid-cols-2"
      >
        <Link
          href="/docs/installation"
          data-attr="docs-prev"
          className="group flex flex-col rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </span>
          <span className="mt-1 font-medium">Installation</span>
        </Link>
        <Link
          href="/docs/autocapture"
          data-attr="docs-next"
          className="group flex flex-col rounded-lg border p-4 text-right transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center justify-end gap-1 text-xs text-muted-foreground">
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1 font-medium">Autocapture</span>
        </Link>
      </nav>
    </article>
  );
}
