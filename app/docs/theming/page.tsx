import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Moon,
  Palette,
  Sun,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "../copy-button";

export const metadata: Metadata = {
  title: "Theming",
  description:
    "How the design tokens work — HSL CSS variables mapped into Tailwind, and the class-based dark mode that switches them automatically.",
};

const TOKENS_CSS = `:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 10%;
  --primary: 255 83% 60%;
  --primary-foreground: 0 0% 100%;
  --muted: 240 6% 96%;
  --muted-foreground: 240 4% 44%;
  --border: 240 6% 90%;
  /* …success, warning, destructive, accent, card… */
}

.dark {
  --background: 240 10% 6%;
  --foreground: 0 0% 96%;
  --primary: 255 85% 68%;
  /* every token is redefined for dark mode */
}`;

const TAILWIND_USAGE = `// Never hardcode a hex value — reference the token.
<div className="bg-card text-card-foreground border-border">
  <button className="bg-primary text-primary-foreground">
    Save
  </button>
  <p className="text-muted-foreground">Secondary copy</p>
</div>`;

const THEME_HOOK = `"use client";
import { useTheme } from "@/components/providers/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme} data-attr="toggle-theme">
      {theme === "dark" ? "Light" : "Dark"} mode
    </button>
  );
}`;

const swatches = [
  { name: "primary", className: "bg-primary", light: false },
  { name: "accent", className: "bg-accent", light: false },
  { name: "foreground", className: "bg-foreground", light: false },
  { name: "background", className: "bg-background border", light: true },
  { name: "card", className: "bg-card border", light: true },
  { name: "muted", className: "bg-muted", light: true },
  { name: "secondary", className: "bg-secondary", light: true },
  { name: "success", className: "bg-success", light: false },
  { name: "warning", className: "bg-warning", light: true },
  { name: "destructive", className: "bg-destructive", light: false },
  { name: "border", className: "bg-border", light: true },
  { name: "ring", className: "bg-ring", light: false },
];

export default function ThemingPage() {
  return (
    <article className="animate-fade-in-up">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "/docs" },
          { label: "Theming" },
        ]}
        className="mb-4"
      />

      <Badge variant="primary" className="mb-3">
        <Palette className="h-3.5 w-3.5" />
        Guides
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Theming</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Colour is driven entirely by CSS variables. Tailwind maps each one to a
        semantic utility, and a single class flips the whole site between light
        and dark.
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
            { id: "tokens", label: "Design tokens" },
            { id: "palette", label: "The palette" },
            { id: "usage", label: "Using tokens" },
            { id: "dark", label: "Dark mode" },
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
        <section id="tokens" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">Design tokens</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Each colour is stored as HSL channels in a CSS variable on{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              :root
            </code>
            , then redefined under the{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              .dark
            </code>{" "}
            class. Storing raw channels (rather than full colours) lets utilities
            add opacity, like{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              bg-primary/10
            </code>
            .
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="font-mono text-xs text-muted-foreground">
                globals.css
              </span>
              <CopyButton code={TOKENS_CSS} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{TOKENS_CSS}</code>
            </pre>
          </figure>
        </section>

        <section id="palette" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">The palette</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            These swatches read live from the tokens. Toggle the theme from the
            navbar and watch every one update at once.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {swatches.map((s) => (
              <div
                key={s.name}
                className="overflow-hidden rounded-lg border bg-card shadow-sm"
              >
                <div className={`h-16 w-full ${s.className}`} />
                <div className="p-3">
                  <p className="font-mono text-xs font-medium">{s.name}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                    --{s.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="usage" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">Using tokens</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Reference the semantic utility, never a literal colour. The pairing
            of a surface token with its{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              -foreground
            </code>{" "}
            keeps contrast correct in both themes.
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="font-mono text-xs text-muted-foreground">tsx</span>
              <CopyButton code={TAILWIND_USAGE} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{TAILWIND_USAGE}</code>
            </pre>
          </figure>

          <Alert
            variant="warning"
            icon={<AlertTriangle className="h-4 w-4 text-warning" />}
            title="Never hardcode hex values"
            className="mt-5"
          >
            A literal like{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              #7c3aed
            </code>{" "}
            will not adapt to dark mode and breaks visual consistency. Always
            reach for a token utility such as{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              bg-primary
            </code>{" "}
            or{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              text-muted-foreground
            </code>
            .
          </Alert>
        </section>

        <section id="dark" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">Dark mode</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Dark mode is class-based. A{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              .dark
            </code>{" "}
            class on{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              &lt;html&gt;
            </code>{" "}
            swaps the token values. The preference is saved to{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              localStorage
            </code>{" "}
            and, on a first visit, falls back to the system{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              prefers-color-scheme
            </code>
            . A small inline script applies it before first paint to avoid a
            flash.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-lg border bg-card p-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Sun className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Light</p>
                <p className="text-xs text-muted-foreground">
                  The default <code className="font-mono">:root</code> tokens.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border bg-card p-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-foreground text-background">
                <Moon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Dark</p>
                <p className="text-xs text-muted-foreground">
                  Values under the <code className="font-mono">.dark</code> class.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 leading-relaxed text-muted-foreground">
            Read or set the theme anywhere with the{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              useTheme
            </code>{" "}
            hook — the navbar toggle uses exactly this.
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="font-mono text-xs text-muted-foreground">tsx</span>
              <CopyButton code={THEME_HOOK} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{THEME_HOOK}</code>
            </pre>
          </figure>
        </section>
      </div>

      <nav
        aria-label="Pagination"
        className="mt-14 grid gap-4 border-t pt-6 sm:grid-cols-2"
      >
        <Link
          href="/docs/components"
          data-attr="docs-prev"
          className="group flex flex-col rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </span>
          <span className="mt-1 font-medium">Components</span>
        </Link>
        <Link
          href="/docs/faq"
          data-attr="docs-next"
          className="group flex flex-col rounded-lg border p-4 text-right transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center justify-end gap-1 text-xs text-muted-foreground">
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1 font-medium">FAQ</span>
        </Link>
      </nav>
    </article>
  );
}
