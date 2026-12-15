import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Accordion } from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { faqs } from "@/data/site";
import { CopyButton } from "../copy-button";

const OPT_OUT = `// Let a visitor opt out of capture entirely.
analytics.opt_out_capturing();

// …and check or reverse it later.
analytics.has_opted_out_capturing();
analytics.opt_in_capturing();`;

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to the questions people ask most about the Nebula demo site and how its data is handled.",
};

export default function FaqPage() {
  const items = faqs.map((f, i) => ({
    title: f.question,
    content: f.answer,
    defaultOpen: i === 0,
  }));

  return (
    <article className="animate-fade-in-up">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "/docs" },
          { label: "FAQ" },
        ]}
        className="mb-4"
      />

      <Badge variant="primary" className="mb-3">
        <HelpCircle className="h-3.5 w-3.5" />
        Help
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Frequently asked questions
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        The short answers. Each row expands — a classic autocapture target worth
        clicking through.
      </p>

      <div className="mt-10">
        <Accordion items={items} type="single" />
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          How do I stop being tracked?
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Once an analytics library is installed, a visitor can opt out at any
          time. The exact call depends on your tool, but it usually looks like
          this.
        </p>

        <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
          <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
            <span className="font-mono text-xs text-muted-foreground">
              javascript
            </span>
            <CopyButton code={OPT_OUT} />
          </figcaption>
          <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
            <code className="font-mono">{OPT_OUT}</code>
          </pre>
        </figure>

        <Alert
          variant="info"
          icon={<ShieldCheck className="h-4 w-4 text-primary" />}
          title="Nothing is tracked here yet"
          className="mt-5"
        >
          This repository ships without any analytics library, so there is
          nothing to opt out of today. Sensitive fields in the checkout flow are
          already wrapped so they stay excluded once a tool is added.
        </Alert>
      </section>

      <div className="mt-10 rounded-xl border bg-muted/30 p-6">
        <h2 className="text-lg font-semibold">Still have a question?</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          This is a demo, so there is no real support desk — but these links are
          here to be tracked like any other.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="mailto:hello@example.com?subject=Nebula%20demo"
            data-attr="faq-email-support"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            <Mail className="h-4 w-4" />
            Email us
          </a>
          <Link
            href="/contact"
            data-attr="faq-contact-form"
            className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
          >
            <MessageCircle className="h-4 w-4" />
            Open the contact form
          </Link>
          <Link
            href="/docs/introduction"
            data-attr="faq-read-intro"
            className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-muted"
          >
            Read the introduction
          </Link>
        </div>
      </div>

      <nav
        aria-label="Pagination"
        className="mt-14 grid gap-4 border-t pt-6 sm:grid-cols-2"
      >
        <Link
          href="/docs/theming"
          data-attr="docs-prev"
          className="group flex flex-col rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </span>
          <span className="mt-1 font-medium">Theming</span>
        </Link>
        <Link
          href="/docs"
          data-attr="docs-next"
          className="group flex flex-col rounded-lg border p-4 text-right transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center justify-end gap-1 text-xs text-muted-foreground">
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1 font-medium">Back to overview</span>
        </Link>
      </nav>
    </article>
  );
}
