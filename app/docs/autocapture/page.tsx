import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  Lock,
  MousePointerClick,
  Share2,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { CopyButton } from "../copy-button";

export const metadata: Metadata = {
  title: "Autocapture",
  description:
    "How click tracking works on this site: the data-attr naming convention and excluding sensitive fields with ph-no-capture.",
};

const DATA_ATTR = `// Autocapture records the click no matter what. The data-attr
// just gives the event a stable, human-friendly name that
// survives copy changes and refactors.
<button type="button" data-attr="checkout-place-order">
  Place order
</button>

<a href="/pricing" data-attr="nav-view-pricing">
  View pricing
</a>`;

const NO_CAPTURE = `// Wrap anything sensitive so its contents are never captured —
// not the keystrokes, not the values, not the element text.
<div className="ph-no-capture">
  <label htmlFor="card">Card number</label>
  <input id="card" name="card" inputMode="numeric" autoComplete="off" />
</div>`;

const MASK_ALL = `// You can also mask all inputs globally and opt specific
// fields back in, depending on your tool's configuration.
{
  autocapture: true,
  mask_all_text: false,
  mask_all_element_attributes: false,
}`;

export default function AutocapturePage() {
  return (
    <article className="animate-fade-in-up">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "/docs" },
          { label: "Autocapture" },
        ]}
        className="mb-4"
      />

      <Badge variant="primary" className="mb-3">
        <MousePointerClick className="h-3.5 w-3.5" />
        Guides
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Autocapture
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Autocapture records interactions from the DOM without you tagging each
        element. Here is how it behaves on this site, and how to keep sensitive
        data out of it.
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
            { id: "how", label: "How click tracking works" },
            { id: "data-attr", label: "The data-attr convention" },
            { id: "targets", label: "Live targets" },
            { id: "no-capture", label: "Excluding sensitive data" },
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
        <section id="how" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            How click tracking works
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            When someone clicks, the library walks up from the clicked node and
            records the element and its ancestors — tag name, text, CSS classes,
            and a handful of attributes. Page views, link clicks, form
            submissions and input changes are captured the same way. That is why
            this site favours <strong className="text-foreground">real
            semantic elements</strong>: a{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              &lt;button&gt;
            </code>
            , an{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              &lt;a&gt;
            </code>{" "}
            or a native{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              &lt;input&gt;
            </code>{" "}
            produces cleaner, more reliable events than a styled{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              &lt;div&gt;
            </code>
            .
          </p>
        </section>

        <section id="data-attr" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            The <code className="font-mono">data-attr</code> convention
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Autocapture works with zero configuration, but element text and
            classes change over time. Adding a stable{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              data-attr
            </code>{" "}
            — the default attribute the tool looks for — gives important actions
            a durable name. Across this site, key actions use kebab-case values
            like{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              checkout-place-order
            </code>
            .
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="font-mono text-xs text-muted-foreground">tsx</span>
              <CopyButton code={DATA_ATTR} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{DATA_ATTR}</code>
            </pre>
          </figure>
        </section>

        <section id="targets" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">Live targets</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Real, named elements you can click right now. Each has a distinct{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              data-attr
            </code>{" "}
            so you can tell them apart in your events list. Icon-only buttons
            carry an{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              aria-label
            </code>
            .
          </p>

          <div className="mt-5 rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-attr="demo-primary-action"
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to cart
              </button>
              <button
                type="button"
                data-attr="demo-secondary-action"
                className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                Learn more
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Save to favourites"
                data-attr="demo-icon-favourite"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Heart className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Share"
                data-attr="demo-icon-share"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Share2 className="h-4 w-4" />
              </button>
              <Link
                href="/store"
                data-attr="demo-text-link"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                A tracked link
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-5 text-xs text-muted-foreground">
              Want the exhaustive matrix — nested targets, dead clicks, rage
              clicks and clickable divs?
            </p>
            <Link
              href="/autocapture-lab"
              data-attr="autocapture-open-lab"
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Open the Autocapture Lab
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section id="no-capture" className="scroll-mt-24">
          <h2 className="text-xl font-semibold tracking-tight">
            Excluding sensitive data
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Autocapture should never record passwords, card numbers or other
            secrets. Wrap sensitive regions in an element whose class list
            includes{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              ph-no-capture
            </code>
            . Everything inside it — text, attributes and input values — is
            ignored.
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="font-mono text-xs text-muted-foreground">tsx</span>
              <CopyButton code={NO_CAPTURE} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{NO_CAPTURE}</code>
            </pre>
          </figure>

          {/* Live demonstration of an excluded region. */}
          <div className="ph-no-capture mt-6 rounded-xl border border-dashed bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Lock className="h-4 w-4 text-muted-foreground" />
              Payment details
              <Badge variant="outline">ph-no-capture</Badge>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="demo-card">Card number</Label>
                <Input
                  id="demo-card"
                  name="card"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="4242 4242 4242 4242"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="demo-exp">Expiry</Label>
                <Input
                  id="demo-exp"
                  name="exp"
                  autoComplete="off"
                  placeholder="MM / YY"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="demo-cvc">CVC</Label>
                <Input
                  id="demo-cvc"
                  name="cvc"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="123"
                  className="mt-1.5"
                />
              </div>
            </div>
          </div>

          <Alert
            variant="warning"
            icon={<ShieldCheck className="h-4 w-4 text-warning" />}
            title="This block is excluded from capture"
            className="mt-5"
          >
            The fields above sit inside a{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              ph-no-capture
            </code>{" "}
            wrapper, so their values and keystrokes are never recorded. They are
            inert demo inputs — nothing is submitted or stored.
          </Alert>

          <p className="mt-6 leading-relaxed text-muted-foreground">
            You can also mask text globally and opt specific fields back in,
            depending on your tool&rsquo;s configuration.
          </p>

          <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
            <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Eye className="h-3.5 w-3.5" />
                config
              </span>
              <CopyButton code={MASK_ALL} />
            </figcaption>
            <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
              <code className="font-mono">{MASK_ALL}</code>
            </pre>
          </figure>
        </section>
      </div>

      <nav
        aria-label="Pagination"
        className="mt-14 grid gap-4 border-t pt-6 sm:grid-cols-2"
      >
        <Link
          href="/docs/quickstart"
          data-attr="docs-prev"
          className="group flex flex-col rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </span>
          <span className="mt-1 font-medium">Quickstart</span>
        </Link>
        <Link
          href="/docs/components"
          data-attr="docs-next"
          className="group flex flex-col rounded-lg border p-4 text-right transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center justify-end gap-1 text-xs text-muted-foreground">
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1 font-medium">Components</span>
        </Link>
      </nav>
    </article>
  );
}
