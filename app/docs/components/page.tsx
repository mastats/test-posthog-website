import type { Metadata } from "next";
import Link from "next/link";
import {
  Blocks,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  BarChart3,
  FileText,
  Boxes,
  ArrowRight,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { CopyButton } from "../copy-button";

export const metadata: Metadata = {
  title: "Components",
  description:
    "A tour of the shared UI kit powering this demo — buttons, forms, overlays, data display and charts, all importable from a single surface.",
};

const IMPORT = `import { Button, Card, Modal, DataTable, BarChart } from "@/components/ui";

export function Example() {
  return (
    <Card className="p-6">
      <Button variant="primary" data-attr="example-save">
        Save changes
      </Button>
    </Card>
  );
}`;

const categories = [
  {
    icon: LayoutGrid,
    title: "Actions & layout",
    body: "Button, Card, Badge, Alert, Separator, Avatar, Breadcrumbs, Tabs, Accordion.",
  },
  {
    icon: FileText,
    title: "Forms & inputs",
    body: "Input, Textarea, Select, Checkbox, Radio, Switch, Slider, StarRating, Field.",
  },
  {
    icon: Boxes,
    title: "Overlays",
    body: "Modal, Drawer, Dropdown, Tooltip, Popover, Carousel — all portal-rendered.",
  },
  {
    icon: BarChart3,
    title: "Data display",
    body: "Table, DataTable, Pagination, Progress, StatCard, BarChart, LineChart, DonutChart, Sparkline.",
  },
];

const reference = [
  {
    group: "Actions",
    name: "Button",
    desc: "Variants, sizes, icon-only. Renders a real <button>.",
  },
  {
    group: "Actions",
    name: "Dropdown",
    desc: "Menu of links and actions, rendered in a portal.",
  },
  {
    group: "Layout",
    name: "Card",
    desc: "Header, title, description, content and footer slots.",
  },
  {
    group: "Layout",
    name: "Tabs / Accordion",
    desc: "Line or pill tabs; single or multiple accordion.",
  },
  {
    group: "Forms",
    name: "Input / Textarea",
    desc: "Styled native fields that autocapture reads directly.",
  },
  {
    group: "Forms",
    name: "Switch",
    desc: "Controlled toggle with onCheckedChange.",
  },
  {
    group: "Forms",
    name: "StarRating",
    desc: "Interactive or read-only rating widget.",
  },
  {
    group: "Overlays",
    name: "Modal / Drawer",
    desc: "Controlled dialogs with sizes and sides.",
  },
  {
    group: "Overlays",
    name: "Tooltip / Popover",
    desc: "Hover and click overlays anchored to a trigger.",
  },
  {
    group: "Data",
    name: "DataTable",
    desc: "Sortable, paginated table with custom cell renderers.",
  },
  {
    group: "Data",
    name: "StatCard",
    desc: "Metric tile with label, value, delta and trend.",
  },
  {
    group: "Charts",
    name: "BarChart / LineChart",
    desc: "Lightweight SVG charts with a shared colour set.",
  },
  {
    group: "Charts",
    name: "DonutChart / Sparkline",
    desc: "Compact visualizations for dashboards and cards.",
  },
];

export default function ComponentsPage() {
  return (
    <article className="animate-fade-in-up">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "/docs" },
          { label: "Components" },
        ]}
        className="mb-4"
      />

      <Badge variant="primary" className="mb-3">
        <Blocks className="h-3.5 w-3.5" />
        Guides
      </Badge>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Components
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        A shared UI kit sits behind every page. It favours real semantic
        elements so interactions are easy to capture, and it is themed entirely
        with design tokens.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          Import from a single surface
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Everything is re-exported from{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
            @/components/ui
          </code>
          , so a single import line reaches the whole kit.
        </p>
        <figure className="mt-5 overflow-hidden rounded-lg border bg-muted/40">
          <figcaption className="flex items-center justify-between gap-3 border-b bg-muted/60 px-4 py-2">
            <span className="font-mono text-xs text-muted-foreground">tsx</span>
            <CopyButton code={IMPORT} />
          </figcaption>
          <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
            <code className="font-mono">{IMPORT}</code>
          </pre>
        </figure>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">By category</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="rounded-xl border bg-card p-5 shadow-sm">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Reference</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          A selection of the kit. Hover a row to highlight it. See every
          component live in the{" "}
          <Link href="/playground">Playground</Link>.
        </p>

        <div className="mt-5 overflow-hidden rounded-xl border">
          <Table>
            <THead>
              <TR>
                <TH>Category</TH>
                <TH>Component</TH>
                <TH>Description</TH>
              </TR>
            </THead>
            <TBody>
              {reference.map((r) => (
                <TR key={r.name}>
                  <TD>
                    <Badge variant="secondary">{r.group}</Badge>
                  </TD>
                  <TD className="font-mono text-xs">{r.name}</TD>
                  <TD className="text-muted-foreground">{r.desc}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </div>

        <Alert
          variant="info"
          icon={<Blocks className="h-4 w-4 text-primary" />}
          title="Consume, do not duplicate"
          className="mt-6"
        >
          Pages import these shared components rather than re-implementing them,
          which keeps the captured DOM consistent across the whole site.
        </Alert>

        <div className="mt-6">
          <Link
            href="/playground"
            data-attr="components-open-playground"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            <LayoutGrid className="h-4 w-4" />
            Open the Playground
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <nav
        aria-label="Pagination"
        className="mt-14 grid gap-4 border-t pt-6 sm:grid-cols-2"
      >
        <Link
          href="/docs/autocapture"
          data-attr="docs-prev"
          className="group flex flex-col rounded-lg border p-4 transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </span>
          <span className="mt-1 font-medium">Autocapture</span>
        </Link>
        <Link
          href="/docs/theming"
          data-attr="docs-next"
          className="group flex flex-col rounded-lg border p-4 text-right transition-colors hover:border-primary/40 hover:bg-muted/40"
        >
          <span className="inline-flex items-center justify-end gap-1 text-xs text-muted-foreground">
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1 font-medium">Theming</span>
        </Link>
      </nav>
    </article>
  );
}
