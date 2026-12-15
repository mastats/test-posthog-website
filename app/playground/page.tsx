import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Layers,
  MousePointerClick,
  SlidersHorizontal,
  Sparkles,
  Wand2,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Component Playground",
  description:
    "Every interactive component in one place — overlays, inputs, data display and motion. A rich surface for autocapture and session replay.",
};

const pages = [
  {
    href: "/playground/overlays",
    icon: Layers,
    title: "Overlays",
    description:
      "Modals, confirm dialogs, drawers from every side, dropdown menus, tooltips, popovers, toasts and a right-click context menu — all rendered through portals.",
    tags: ["Modal", "Drawer", "Dropdown", "Tooltip", "Popover", "Toast"],
    attr: "playground-open-overlays",
  },
  {
    href: "/playground/inputs",
    icon: SlidersHorizontal,
    title: "Inputs & forms",
    description:
      "Text fields, selects, checkboxes, radios, switches, sliders, star ratings, file uploads and validated multi-step forms with success toasts.",
    tags: ["Input", "Select", "Switch", "Slider", "Form"],
    attr: "playground-open-inputs",
  },
  {
    href: "/playground/data-display",
    icon: BarChart3,
    title: "Data display",
    description:
      "Tables and sortable data tables, badges, avatars, stat cards, progress, tabs, accordions, pagination and bar / line / donut charts.",
    tags: ["DataTable", "Tabs", "Accordion", "Charts", "Stats"],
    attr: "playground-open-data-display",
  },
  {
    href: "/playground/motion",
    icon: Wand2,
    title: "Motion & canvas",
    description:
      "Carousels, animated counters, skeletons, spinners, hover and reveal transitions, plus an interactive canvas to stress-test rage- and dead-click detection.",
    tags: ["Carousel", "Canvas", "Skeleton", "Transitions"],
    attr: "playground-open-motion",
  },
];

export default function PlaygroundPage() {
  return (
    <>
      <PageHeader
        title="Component Playground"
        description="Four pages packed with every interactive component the design system ships — each one a deliberate target for autocapture, heatmaps and session replay."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Playground" }]}
        actions={
          <Link
            href="/autocapture-lab"
            className={cn(buttonVariants({ variant: "outline" }))}
            data-attr="playground-goto-lab"
          >
            <MousePointerClick className="h-4 w-4" />
            Autocapture Lab
          </Link>
        }
      />

      <Section>
        <div className="mb-8 flex items-center gap-2">
          <Badge variant="primary">
            <Sparkles className="h-3.5 w-3.5" />
            Pick a surface
          </Badge>
          <span className="text-sm text-muted-foreground">
            Four themed pages, dozens of clickable elements.
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {pages.map((p) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.href}
                href={p.href}
                data-attr={p.attr}
                className="group flex flex-col rounded-xl border bg-card p-6 shadow-sm transition-colors hover:border-primary/40"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-1.5 flex-1 text-sm text-muted-foreground">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </Section>
    </>
  );
}
