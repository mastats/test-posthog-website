import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Download,
  Terminal,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "../copy-button";

export const metadata: Metadata = {
  title: "Installation",
  description:
    "Prerequisites, cloning the Nebula repo, installing dependencies and starting the local dev server.",
};

const CLONE = `git clone https://github.com/your-org/nebula-demo.git
cd nebula-demo`;

const INSTALL = `npm install`;

const DEV = `npm run dev
# → ready on http://localhost:3000`;

const ENV = `# .env.local — not required to run the demo.
# Your analytics setup wizard adds its own keys here later.
NEXT_PUBLIC_SITE_URL=http://localhost:3000`;

const BUILD = `npm run build
npm run start`;

export default function InstallationPage() {
  return (
    <article className="animate-fade-in-up">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "/docs" },
          { label: "Installation" },
        ]}
        className="mb-4"
      />

      <Badge variant="primary" className="mb-3">
        <Download className="h-3.5 w-3.5" />
        Getting Started
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Installation
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Get the demo running locally in under five minutes. It is a standard
        Next.js app — if you have shipped one before, nothing here will surprise
        you.
      </p>

      <nav
        aria-label="On this page"
        className="mt-8 rounded-lg border bg-card p-4 text-sm"
      >
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          On this page
        </p>
        <ul className="grid gap-1.5 sm:grid-cols-2">
          {[
            { id: "prerequisites", label: "Prerequisites" },
            { id: "clone", label: "Clone & install" },
            { id: "run", label: "Run the dev server" },
            { id: "env", label: "Environment variables" },
            { id: "production", label: "Production build" },
          ].map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                data-attr={`docs-toc-${i.id}`}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 space-y-10">
        <section id="prerequisites" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">Prerequisites</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>
                <strong className="font-medium text-foreground">
                  Node.js 18.18 or newer.
                </strong>{" "}
                The repo pins a version in{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                  .nvmrc
                </code>
                .
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>
                <strong className="font-medium text-foreground">npm.</strong> Any
                recent version works; yarn or pnpm are fine too.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>
                <strong className="font-medium text-foreground">Git.</strong> To
                clone the repository.
              </span>
            </li>
          </ul>

          <Alert
            variant="warning"
            icon={<AlertTriangle className="h-4 w-4 text-warning" />}
            title="Use the pinned Node version"
            className="mt-5"
          >
            If you use nvm, run{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              nvm use
            </code>{" "}
            in the project root to match the version in{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              .nvmrc
            </code>
            . Older Node versions will fail to build.
          </Alert>
        </section>

        <section id="clone" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            Clone &amp; install
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Clone the repository and install dependencies.
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Terminal className="h-3.5 w-3.5" />
                bash
              </span>
              <CopyButton code={CLONE} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{CLONE}</code>
            </pre>
          </figure>

          <figure className="mt-4 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Terminal className="h-3.5 w-3.5" />
                bash
              </span>
              <CopyButton code={INSTALL} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{INSTALL}</code>
            </pre>
          </figure>
        </section>

        <section id="run" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            Run the dev server
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Start the development server and open the printed URL in your
            browser.
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Terminal className="h-3.5 w-3.5" />
                bash
              </span>
              <CopyButton code={DEV} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{DEV}</code>
            </pre>
          </figure>
        </section>

        <section id="env" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            Environment variables
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The demo runs with zero configuration. You only need environment
            variables once you add an analytics library — the setup wizard writes
            its own keys into{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              .env.local
            </code>
            .
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="font-mono text-xs text-muted-foreground">
                .env.local
              </span>
              <CopyButton code={ENV} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{ENV}</code>
            </pre>
          </figure>
        </section>

        <section id="production" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            Production build
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Build an optimized bundle and serve it. This is also how the site is
            deployed.
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Terminal className="h-3.5 w-3.5" />
                bash
              </span>
              <CopyButton code={BUILD} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{BUILD}</code>
            </pre>
          </figure>
        </section>
      </div>

      <nav
        aria-label="Pagination"
        className="mt-14 grid gap-4 border-t pt-6 sm:grid-cols-2"
      >
        <Link
          href="/docs/introduction"
          data-attr="docs-prev"
          className="group flex flex-col rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </span>
          <span className="mt-1 font-medium">Introduction</span>
        </Link>
        <Link
          href="/docs/quickstart"
          data-attr="docs-next"
          className="group flex flex-col rounded-lg border p-4 text-right transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center justify-end gap-1 text-xs text-muted-foreground">
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1 font-medium">Quickstart</span>
        </Link>
      </nav>
    </article>
  );
}
