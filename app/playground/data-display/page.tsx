"use client";

import * as React from "react";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Eye,
  Info,
  LayoutDashboard,
  Package,
  RefreshCw,
  RotateCcw,
  Settings,
  ShoppingCart,
  Truck,
  Users,
  XCircle,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeading } from "@/components/layout/section";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  type BadgeVariant,
  Button,
  Card,
  Carousel,
  type Column,
  DataTable,
  Pagination,
  Progress,
  Separator,
  Skeleton,
  Sparkline,
  StatCard,
  Tabs,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { galleryItems } from "@/data/gallery";
import { cn, formatDate, formatPrice } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Sample data                                                               */
/* -------------------------------------------------------------------------- */

type OrderStatus = "Paid" | "Shipped" | "Pending" | "Refunded";

interface Order {
  id: string;
  customer: string;
  status: OrderStatus;
  total: number;
  date: string;
}

const orders: Order[] = [
  { id: "NB-1042", customer: "Ada Rowe", status: "Paid", total: 128.0, date: "2026-11-28" },
  { id: "NB-1041", customer: "Milo Kline", status: "Shipped", total: 64.5, date: "2026-11-27" },
  { id: "NB-1040", customer: "June Tanaka", status: "Pending", total: 312.25, date: "2026-11-27" },
  { id: "NB-1039", customer: "Sol Marin", status: "Refunded", total: 89.99, date: "2026-11-25" },
  { id: "NB-1038", customer: "Dax Pryor", status: "Paid", total: 54.0, date: "2026-11-24" },
  { id: "NB-1037", customer: "Nova Vega", status: "Paid", total: 420.0, date: "2026-11-23" },
  { id: "NB-1036", customer: "Ravi Chandra", status: "Shipped", total: 158.75, date: "2026-11-22" },
  { id: "NB-1035", customer: "Etta Boone", status: "Pending", total: 27.5, date: "2026-11-21" },
  { id: "NB-1034", customer: "Fox Odell", status: "Paid", total: 199.0, date: "2026-11-20" },
  { id: "NB-1033", customer: "Kit Walsh", status: "Refunded", total: 76.4, date: "2026-11-19" },
  { id: "NB-1032", customer: "Iris Penn", status: "Paid", total: 243.1, date: "2026-11-18" },
  { id: "NB-1031", customer: "Theo Nash", status: "Shipped", total: 61.2, date: "2026-11-17" },
];

function statusVariant(s: OrderStatus): BadgeVariant {
  switch (s) {
    case "Paid":
      return "success";
    case "Shipped":
      return "primary";
    case "Pending":
      return "warning";
    case "Refunded":
      return "destructive";
  }
}

const badgeVariants: BadgeVariant[] = [
  "default",
  "primary",
  "secondary",
  "outline",
  "success",
  "warning",
  "destructive",
];

const timelineItems = [
  { icon: ShoppingCart, title: "Order placed", time: "09:24", desc: "Customer completed checkout on the web store.", tone: "primary" as const },
  { icon: CreditCard, title: "Payment captured", time: "09:24", desc: "$128.00 authorized and captured via card.", tone: "success" as const },
  { icon: Package, title: "Packed", time: "11:02", desc: "Items picked and packed in warehouse 3.", tone: "primary" as const },
  { icon: Truck, title: "Shipped", time: "14:47", desc: "Handed to the carrier, tracking NB-88213.", tone: "primary" as const },
  { icon: CheckCircle2, title: "Delivered", time: "—", desc: "Estimated delivery in 2 business days.", tone: "muted" as const },
];

const steps = ["Cart", "Shipping", "Payment", "Review"];

/* -------------------------------------------------------------------------- */
/*  Small local helper                                                        */
/* -------------------------------------------------------------------------- */

function DemoCard({
  title,
  description,
  action,
  className,
  children,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className={cn("flex flex-col p-5 sm:p-6", className)}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{title}</h3>
          {description ? (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className="flex-1">{children}</div>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function DataDisplayPage() {
  const { toast } = useToast();

  const [page, setPage] = React.useState(3);
  const [step, setStep] = React.useState(1);
  const [prog, setProg] = React.useState(0);
  const [loading, setLoading] = React.useState(false);

  // animate the progress bar up on mount
  React.useEffect(() => {
    const t = window.setTimeout(() => setProg(82), 400);
    return () => window.clearTimeout(t);
  }, []);

  const replayProgress = () => {
    setProg(0);
    window.setTimeout(() => setProg(82), 150);
  };

  const reloadSkeleton = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1400);
  };

  const orderColumns: Column<Order>[] = [
    { key: "id", header: "Order", sortable: true, className: "font-medium" },
    { key: "customer", header: "Customer", sortable: true },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => r.status,
      render: (r) => <Badge variant={statusVariant(r.status)}>{r.status}</Badge>,
    },
    {
      key: "total",
      header: "Total",
      sortable: true,
      align: "right",
      sortValue: (r) => r.total,
      render: (r) => <span className="font-medium">{formatPrice(r.total)}</span>,
    },
    {
      key: "date",
      header: "Date",
      sortable: true,
      sortValue: (r) => new Date(r.date).getTime(),
      render: (r) => formatDate(r.date),
      className: "text-muted-foreground",
    },
  ];

  return (
    <>
      <PageHeader
        title="Data display"
        description="Tables, tabs, carousels, badges, alerts, timelines and more — every read-only surface autocapture and heatmaps care about, in one place."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Playground", href: "/playground" },
          { label: "Data display" },
        ]}
      />

      {/* ----------------------------------------------------------------- */}
      {/*  Overview stat cards                                               */}
      {/* ----------------------------------------------------------------- */}
      <Section>
        <SectionHeading
          eyebrow="Overview"
          title="Key metrics"
          description="Stat cards with an embedded sparkline and a trend delta."
          className="mb-8"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Revenue"
            value="$48.2k"
            delta="12.4%"
            trend="up"
            icon={<CreditCard className="h-4 w-4" />}
            hint={
              <Sparkline
                data={[12, 18, 15, 22, 28, 25, 34, 40]}
                width={150}
                height={30}
                color="hsl(var(--success))"
                className="mt-1"
              />
            }
          />
          <StatCard
            label="Orders"
            value="1,284"
            delta="4.1%"
            trend="up"
            icon={<ShoppingCart className="h-4 w-4" />}
            hint={
              <Sparkline
                data={[40, 38, 44, 42, 50, 48, 55, 61]}
                width={150}
                height={30}
                className="mt-1"
              />
            }
          />
          <StatCard
            label="Customers"
            value="8,902"
            delta="2.0%"
            trend="up"
            icon={<Users className="h-4 w-4" />}
            hint={
              <Sparkline
                data={[20, 24, 23, 27, 26, 30, 33, 36]}
                width={150}
                height={30}
                className="mt-1"
              />
            }
          />
          <StatCard
            label="Page views"
            value="312k"
            delta="6.8%"
            trend="down"
            icon={<Eye className="h-4 w-4" />}
            hint={
              <Sparkline
                data={[60, 58, 55, 57, 50, 48, 44, 41]}
                width={150}
                height={30}
                color="hsl(var(--destructive))"
                className="mt-1"
              />
            }
          />
        </div>
      </Section>

      {/* ----------------------------------------------------------------- */}
      {/*  Navigation & disclosure                                          */}
      {/* ----------------------------------------------------------------- */}
      <Section className="border-t bg-muted/30">
        <SectionHeading
          eyebrow="Navigation & disclosure"
          title="Tabs & accordions"
          className="mb-8"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <DemoCard
            title="Tabs"
            description="Line and pill variants with icons and a disabled tab."
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Line
            </p>
            <Tabs
              variant="line"
              items={[
                {
                  label: "Overview",
                  icon: <LayoutDashboard className="h-4 w-4" />,
                  content: (
                    <p className="text-sm text-muted-foreground">
                      A monthly summary of your workspace activity and usage.
                    </p>
                  ),
                },
                {
                  label: "Activity",
                  icon: <BarChart3 className="h-4 w-4" />,
                  content: (
                    <p className="text-sm text-muted-foreground">
                      Recent events, sessions and conversions over time.
                    </p>
                  ),
                },
                {
                  label: "Settings",
                  icon: <Settings className="h-4 w-4" />,
                  content: (
                    <p className="text-sm text-muted-foreground">
                      Manage preferences, members and billing for the team.
                    </p>
                  ),
                },
                {
                  label: "Archived",
                  disabled: true,
                  content: null,
                },
              ]}
            />

            <Separator className="my-5" />

            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Pill
            </p>
            <Tabs
              variant="pill"
              items={[
                {
                  label: "Day",
                  content: (
                    <p className="text-sm text-muted-foreground">
                      Hourly breakdown for the last 24 hours.
                    </p>
                  ),
                },
                {
                  label: "Week",
                  content: (
                    <p className="text-sm text-muted-foreground">
                      Daily breakdown for the last 7 days.
                    </p>
                  ),
                },
                {
                  label: "Month",
                  content: (
                    <p className="text-sm text-muted-foreground">
                      Weekly breakdown for the last 30 days.
                    </p>
                  ),
                },
              ]}
            />
          </DemoCard>

          <DemoCard
            title="Accordion"
            description="Single-open and multiple-open behaviours."
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Single
            </p>
            <Accordion
              type="single"
              items={[
                {
                  title: "What is Nebula?",
                  content:
                    "A fictional creative platform built purely as a rich surface for product analytics.",
                  defaultOpen: true,
                },
                {
                  title: "Is any tracking installed?",
                  content:
                    "Not yet — that is intentional. Add your library with a setup wizard, then click around.",
                },
                {
                  title: "Can I break it?",
                  content:
                    "Please do. Every control here exists to be clicked, toggled and measured.",
                },
              ]}
            />

            <p className="mb-2 mt-5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Multiple
            </p>
            <Accordion
              type="multiple"
              items={[
                {
                  title: "Shipping",
                  content: "Free worldwide shipping on fictional orders over $50.",
                  defaultOpen: true,
                },
                {
                  title: "Returns",
                  content: "30-day no-questions-asked returns on imaginary goods.",
                  defaultOpen: true,
                },
                {
                  title: "Warranty",
                  content: "A lifetime warranty that will never be honoured.",
                },
              ]}
            />
          </DemoCard>
        </div>
      </Section>

      {/* ----------------------------------------------------------------- */}
      {/*  Flow & sequence                                                  */}
      {/* ----------------------------------------------------------------- */}
      <Section>
        <SectionHeading
          eyebrow="Flow & sequence"
          title="Steppers, timelines & carousels"
          className="mb-8"
        />

        {/* Stepper — full width */}
        <DemoCard
          title="Stepper"
          description="Numbered steps with completed, current and upcoming states."
          className="mb-6"
          action={
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                data-attr="stepper-prev"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                Back
              </Button>
              <Button
                size="sm"
                data-attr="stepper-next"
                disabled={step === steps.length - 1}
                onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              >
                Next
              </Button>
            </div>
          }
        >
          <ol className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {steps.map((label, i) => {
              const complete = i < step;
              const current = i === step;
              return (
                <li key={label} className="flex flex-1 items-center gap-3">
                  <button
                    type="button"
                    data-attr="stepper-step"
                    data-step={label.toLowerCase()}
                    onClick={() => setStep(i)}
                    aria-current={current ? "step" : undefined}
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors",
                      complete && "border-primary bg-primary text-primary-foreground",
                      current && "border-primary bg-primary/10 text-primary",
                      !complete && !current && "border-border bg-background text-muted-foreground"
                    )}
                  >
                    {complete ? <Check className="h-4 w-4" /> : i + 1}
                  </button>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      current ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {label}
                  </span>
                  {i < steps.length - 1 ? (
                    <span className="hidden h-px flex-1 bg-border sm:block" />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </DemoCard>

        <div className="grid gap-6 lg:grid-cols-2">
          <DemoCard
            title="Timeline"
            description="A vertical activity feed with connected dots."
          >
            <ol className="relative space-y-6 pl-2">
              <span
                className="absolute left-[18px] top-2 bottom-2 w-px bg-border"
                aria-hidden="true"
              />
              {timelineItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="relative flex gap-4">
                    <span
                      className={cn(
                        "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-card",
                        item.tone === "success" && "border-success/40 text-success",
                        item.tone === "primary" && "border-primary/40 text-primary",
                        item.tone === "muted" && "border-border text-muted-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="pt-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold">{item.title}</p>
                        <span className="text-xs text-muted-foreground">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </DemoCard>

          <DemoCard
            title="Carousel"
            description="Auto-playing image slides with arrows and dots."
          >
            <Carousel autoPlay interval={4000} className="border">
              {galleryItems.slice(0, 5).map((g) => (
                <div key={g.id} className="relative aspect-[16/9] bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g.src}
                    alt={g.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="text-sm font-semibold text-white">{g.title}</p>
                    <p className="text-xs text-white/70">
                      {g.category} · {g.author}
                    </p>
                  </div>
                </div>
              ))}
            </Carousel>
          </DemoCard>
        </div>
      </Section>

      {/* ----------------------------------------------------------------- */}
      {/*  Tables & pagination                                              */}
      {/* ----------------------------------------------------------------- */}
      <Section className="border-t bg-muted/30">
        <SectionHeading
          eyebrow="Tables & pagination"
          title="Sortable data table"
          className="mb-8"
        />

        <DemoCard
          title="Orders"
          description="Sortable columns, a status badge, 5 rows per page and a clickable row."
          className="mb-6"
          action={
            <div
              role="button"
              tabIndex={0}
              data-attr="orders-export-csv"
              onClick={() =>
                toast({
                  title: "Export started",
                  description: "12 orders queued for CSV export.",
                  variant: "success",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toast({ title: "Export started", variant: "success" });
                }
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Copy className="h-4 w-4" />
              Export CSV
            </div>
          }
        >
          <DataTable
            columns={orderColumns}
            data={orders}
            rowKey={(r) => r.id}
            pageSize={5}
            caption="Click a column header to sort, or a row to inspect it."
            onRowClick={(r) =>
              toast({
                title: `Order ${r.id}`,
                description: `${r.customer} · ${formatPrice(r.total)} · ${r.status}`,
                variant: "info",
              })
            }
          />
        </DemoCard>

        <DemoCard
          title="Pagination"
          description="A standalone, controlled pager."
        >
          <div className="flex flex-col items-center gap-4">
            <Pagination page={page} pageCount={8} onPageChange={setPage} />
            <p className="text-sm text-muted-foreground">
              Showing page <span className="font-medium text-foreground">{page}</span>{" "}
              of 8
            </p>
          </div>
        </DemoCard>
      </Section>

      {/* ----------------------------------------------------------------- */}
      {/*  Status & feedback                                                */}
      {/* ----------------------------------------------------------------- */}
      <Section>
        <SectionHeading
          eyebrow="Status & feedback"
          title="Badges, alerts & progress"
          className="mb-8"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <DemoCard
            title="Badges"
            description="Every badge variant for labelling state."
          >
            <div className="flex flex-wrap gap-2">
              {badgeVariants.map((v) => (
                <Badge key={v} variant={v}>
                  {v}
                </Badge>
              ))}
            </div>
            <Separator className="my-5" />
            <div className="flex flex-wrap gap-2">
              <Badge variant="success">
                <Check className="h-3 w-3" />
                Paid
              </Badge>
              <Badge variant="warning">
                <Bell className="h-3 w-3" />
                Pending
              </Badge>
              <Badge variant="primary">
                <Truck className="h-3 w-3" />
                Shipped
              </Badge>
              <Badge variant="destructive">
                <XCircle className="h-3 w-3" />
                Refunded
              </Badge>
            </div>
          </DemoCard>

          <DemoCard
            title="Progress"
            description="A few static bars plus one that animates on mount."
          >
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span>Storage</span>
                  <span className="text-muted-foreground">72%</span>
                </div>
                <Progress value={72} />
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span>Bandwidth</span>
                  <span className="text-muted-foreground">45%</span>
                </div>
                <Progress value={45} indicatorClassName="bg-success" />
              </div>
              <div>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span>API quota</span>
                  <span className="text-muted-foreground">93%</span>
                </div>
                <Progress value={93} indicatorClassName="bg-warning" />
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span>Upload (animated)</span>
                  <span className="text-muted-foreground">{prog}%</span>
                </div>
                <Progress value={prog} />
              </div>
              <Button
                variant="outline"
                size="sm"
                data-attr="progress-replay"
                onClick={replayProgress}
              >
                <RotateCcw className="h-4 w-4" />
                Replay
              </Button>
            </div>
          </DemoCard>
        </div>

        <DemoCard title="Alerts" description="Every alert variant with an icon and title." className="mt-6">
          <div className="grid gap-3 md:grid-cols-2">
            <Alert icon={<Bell className="h-4 w-4" />} title="Heads up">
              This is a neutral, default alert for general information.
            </Alert>
            <Alert variant="info" icon={<Info className="h-4 w-4 text-primary" />} title="Did you know?">
              You can add tracking later with a setup wizard.
            </Alert>
            <Alert
              variant="success"
              icon={<CheckCircle2 className="h-4 w-4 text-success" />}
              title="All good"
            >
              Your changes were saved successfully.
            </Alert>
            <Alert
              variant="warning"
              icon={<AlertTriangle className="h-4 w-4 text-warning" />}
              title="Careful"
            >
              Your API quota is almost used up for this month.
            </Alert>
            <Alert
              variant="destructive"
              icon={<XCircle className="h-4 w-4 text-destructive" />}
              title="Something went wrong"
              className="md:col-span-2"
            >
              The payment could not be processed. Please try another method.
            </Alert>
          </div>
        </DemoCard>
      </Section>

      {/* ----------------------------------------------------------------- */}
      {/*  Identity & loading states                                        */}
      {/* ----------------------------------------------------------------- */}
      <Section className="border-t bg-muted/30">
        <SectionHeading
          eyebrow="Identity & loading"
          title="Avatars & skeletons"
          className="mb-8"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <DemoCard
            title="Avatars"
            description="Four sizes, plus initials and broken-image fallbacks."
          >
            <div className="flex flex-wrap items-end gap-4">
              <Avatar src="/avatars/a01.svg" alt="Ada Rowe" size="sm" />
              <Avatar src="/avatars/a02.svg" alt="Milo Kline" size="md" />
              <Avatar src="/avatars/a03.svg" alt="June Tanaka" size="lg" />
              <Avatar src="/avatars/a04.svg" alt="Sol Marin" size="xl" />
            </div>
            <Separator className="my-5" />
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Avatar alt="Jordan Doe" size="md" />
                <span className="text-sm text-muted-foreground">Initials</span>
              </div>
              <div className="flex items-center gap-2">
                <Avatar fallback="PH" size="md" />
                <span className="text-sm text-muted-foreground">Custom fallback</span>
              </div>
              <div className="flex items-center gap-2">
                <Avatar src="/avatars/missing.svg" alt="Nova Vega" size="md" />
                <span className="text-sm text-muted-foreground">Broken src</span>
              </div>
            </div>
            <Separator className="my-5" />
            <div className="flex -space-x-2">
              {["a05", "a06", "a07", "a08", "a09"].map((a) => (
                <Avatar
                  key={a}
                  src={`/avatars/${a}.svg`}
                  alt=""
                  size="sm"
                  className="ring-2 ring-card"
                />
              ))}
              <span className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-medium ring-2 ring-card">
                +9
              </span>
            </div>
          </DemoCard>

          <DemoCard
            title="Skeletons"
            description="Loading placeholders you can swap for real content."
            action={
              <Button
                variant="outline"
                size="sm"
                data-attr="skeleton-reload"
                onClick={reloadSkeleton}
              >
                <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
                Reload
              </Button>
            }
          >
            {loading ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-11 w-11 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3.5 w-1/3" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <Skeleton className="h-28 w-full rounded-lg" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-4/5" />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar src="/avatars/a10.svg" alt="Kit Walsh" size="md" />
                  <div>
                    <p className="text-sm font-semibold">Kit Walsh</p>
                    <p className="text-xs text-muted-foreground">
                      Posted a new gallery
                    </p>
                  </div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={galleryItems[5]?.src}
                  alt={galleryItems[5]?.title}
                  loading="lazy"
                  className="h-28 w-full rounded-lg border object-cover"
                />
                <p className="text-sm text-muted-foreground">
                  Hit reload to see the shimmer placeholders while content loads.
                </p>
              </div>
            )}
          </DemoCard>
        </div>
      </Section>
    </>
  );
}
