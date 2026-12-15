"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CreditCard,
  ExternalLink,
  Layers,
  MousePointerClick,
  RefreshCw,
  ShoppingBag,
  Target,
  Users,
} from "lucide-react";
import {
  Alert,
  Avatar,
  Badge,
  type BadgeVariant,
  BarChart,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CHART_COLORS,
  type Column,
  DataTable,
  DonutChart,
  LineChart,
  Sparkline,
  StatCard,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { cn, formatDate, formatNumber, formatPrice } from "@/lib/utils";

/* --------------------------------- Data ---------------------------------- */

type Range = "7d" | "30d" | "90d";

const trafficByRange: Record<Range, number[]> = {
  "7d": [820, 932, 901, 1134, 1290, 1330, 1520],
  "30d": [
    620, 680, 710, 640, 760, 880, 820, 940, 1010, 980, 1120, 1080, 1240, 1190,
    1320, 1280, 1410, 1360, 1480, 1450, 1520, 1490, 1600, 1580, 1660, 1620,
    1740, 1710, 1820, 1890,
  ],
  "90d": [
    420, 510, 480, 560, 620, 600, 690, 740, 710, 820, 880, 860, 940, 1010, 980,
    1080, 1140, 1120, 1210, 1280, 1250, 1340, 1390, 1420, 1510, 1560, 1600,
    1680, 1740, 1820,
  ],
};

const categorySales = [
  { label: "UI Kits", value: 4820 },
  { label: "Icons", value: 3610 },
  { label: "3D", value: 2940 },
  { label: "Templates", value: 2510 },
  { label: "Fonts", value: 1680 },
  { label: "Audio", value: 1240 },
  { label: "Motion", value: 980 },
];

const sources = [
  { label: "Direct", value: 38 },
  { label: "Organic search", value: 27 },
  { label: "Referral", value: 18 },
  { label: "Social", value: 11 },
  { label: "Email", value: 6 },
];

interface Order {
  id: string;
  customer: string;
  email: string;
  avatar: string;
  product: string;
  status: "Paid" | "Pending" | "Refunded" | "Failed";
  amount: number;
  date: string;
}

const orders: Order[] = [
  {
    id: "NB-10428",
    customer: "Priya Nair",
    email: "priya@fathom.io",
    avatar: "/avatars/a05.svg",
    product: "Aurora UI Kit",
    status: "Paid",
    amount: 59,
    date: "2026-12-14",
  },
  {
    id: "NB-10427",
    customer: "Deon Park",
    email: "deon@lumen.co",
    avatar: "/avatars/a06.svg",
    product: "Nebula Dashboard Template",
    status: "Paid",
    amount: 99,
    date: "2026-12-14",
  },
  {
    id: "NB-10426",
    customer: "Rafa Costa",
    email: "rafa@orbit.design",
    avatar: "/avatars/a07.svg",
    product: "Lumen Icon Pack",
    status: "Pending",
    amount: 29,
    date: "2026-12-13",
  },
  {
    id: "NB-10425",
    customer: "Etta Bello",
    email: "etta@meridian.app",
    avatar: "/avatars/a08.svg",
    product: "Orbit 3D Shapes",
    status: "Refunded",
    amount: 79,
    date: "2026-12-13",
  },
  {
    id: "NB-10424",
    customer: "Ada Reyes",
    email: "ada@nebula.dev",
    avatar: "/avatars/a01.svg",
    product: "Halo Illustration Set",
    status: "Paid",
    amount: 65,
    date: "2026-12-12",
  },
  {
    id: "NB-10423",
    customer: "Milo Kline",
    email: "milo@nebula.dev",
    avatar: "/avatars/a02.svg",
    product: "Flux Motion Presets",
    status: "Failed",
    amount: 42,
    date: "2026-12-12",
  },
  {
    id: "NB-10422",
    customer: "June Tran",
    email: "june@quartz.io",
    avatar: "/avatars/a03.svg",
    product: "Satoshi Display Font",
    status: "Paid",
    amount: 39,
    date: "2026-12-11",
  },
  {
    id: "NB-10421",
    customer: "Sol Levine",
    email: "sol@halcyon.gg",
    avatar: "/avatars/a04.svg",
    product: "Meridian Presentation Kit",
    status: "Pending",
    amount: 55,
    date: "2026-12-11",
  },
];

const statusVariant: Record<Order["status"], BadgeVariant> = {
  Paid: "success",
  Pending: "warning",
  Refunded: "secondary",
  Failed: "destructive",
};

const widgets = [
  {
    src: "/widgets/chart",
    title: "Revenue chart widget",
    desc: "A compact chart rendered from /widgets/chart.",
  },
  {
    src: "/widgets/counter",
    title: "Live counter widget",
    desc: "A stateful counter rendered from /widgets/counter.",
  },
  {
    src: "/widgets/signup",
    title: "Signup widget",
    desc: "A real form rendered from /widgets/signup.",
  },
];

/* --------------------------------- Page ---------------------------------- */

export default function DashboardOverviewPage() {
  const { toast } = useToast();
  const [range, setRange] = React.useState<Range>("30d");

  const traffic = React.useMemo(
    () =>
      trafficByRange[range].map((value, i) => ({
        label: `Point ${i + 1}`,
        value,
      })),
    [range]
  );

  const columns: Column<Order>[] = [
    {
      key: "id",
      header: "Order",
      sortable: true,
      render: (o) => <span className="font-mono text-xs">{o.id}</span>,
    },
    {
      key: "customer",
      header: "Customer",
      sortable: true,
      sortValue: (o) => o.customer,
      render: (o) => (
        <div className="flex items-center gap-2">
          <Avatar src={o.avatar} alt={o.customer} size="sm" />
          <div className="min-w-0">
            <div className="truncate font-medium">{o.customer}</div>
            <div className="truncate text-xs text-muted-foreground">
              {o.email}
            </div>
          </div>
        </div>
      ),
    },
    { key: "product", header: "Product", sortable: true },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (o) => o.status,
      render: (o) => (
        <Badge variant={statusVariant[o.status]}>{o.status}</Badge>
      ),
    },
    {
      key: "amount",
      header: "Total",
      align: "right",
      sortable: true,
      sortValue: (o) => o.amount,
      render: (o) => (
        <span className="font-medium">{formatPrice(o.amount)}</span>
      ),
    },
    {
      key: "date",
      header: "Date",
      align: "right",
      sortable: true,
      sortValue: (o) => o.date,
      render: (o) => (
        <span className="text-muted-foreground">{formatDate(o.date)}</span>
      ),
    },
  ];

  const ranges: Range[] = ["7d", "30d", "90d"];
  const sourcesTotal = sources.reduce((s, d) => s + d.value, 0);

  return (
    <div className="animate-fade-in-up space-y-8">
      {/* Page header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            A snapshot of store performance. Every control here is a real,
            autocapture-friendly element.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {/* Segmented range control */}
          <div
            role="group"
            aria-label="Time range"
            className="inline-flex rounded-lg border bg-card p-0.5"
          >
            {ranges.map((r) => (
              <button
                key={r}
                type="button"
                data-attr={`overview-range-${r}`}
                aria-pressed={range === r}
                onClick={() => setRange(r)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  range === r
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {r}
              </button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            data-attr="overview-refresh"
            onClick={() =>
              toast({
                title: "Data refreshed",
                description: `Showing the last ${range}.`,
                variant: "success",
              })
            }
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Revenue"
          value="$48.2k"
          delta="12.4%"
          trend="up"
          icon={<CreditCard className="h-4 w-4" />}
          hint={
            <Sparkline
              data={[18, 22, 20, 27, 25, 31, 34, 38, 42, 48]}
              width={140}
              height={36}
            />
          }
        />
        <StatCard
          label="Orders"
          value="1,284"
          delta="8.1%"
          trend="up"
          icon={<ShoppingBag className="h-4 w-4" />}
          hint={
            <Sparkline
              data={[60, 64, 58, 72, 70, 81, 88, 94, 101, 128]}
              width={140}
              height={36}
            />
          }
        />
        <StatCard
          label="Visitors"
          value="24.8k"
          delta="3.2%"
          trend="down"
          icon={<Users className="h-4 w-4" />}
          hint={
            <Sparkline
              data={[30, 28, 29, 26, 27, 25, 24, 26, 25, 23]}
              width={140}
              height={36}
              color="hsl(var(--destructive))"
            />
          }
        />
        <StatCard
          label="Conversion"
          value="5.18%"
          delta="0.6%"
          trend="up"
          icon={<Target className="h-4 w-4" />}
          hint={
            <Sparkline
              data={[4.1, 4.3, 4.2, 4.6, 4.8, 4.7, 5.0, 4.9, 5.1, 5.18]}
              width={140}
              height={36}
              color="hsl(var(--success))"
            />
          }
        />
      </div>

      {/* Traffic + sales */}
      <div className="grid gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Traffic</CardTitle>
              <CardDescription>Sessions over the last {range}.</CardDescription>
            </div>
            <Badge variant="success">
              <ArrowUpRight className="h-3 w-3" />
              Trending up
            </Badge>
          </CardHeader>
          <CardContent>
            <LineChart data={traffic} height={220} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sales by category</CardTitle>
            <CardDescription>Gross revenue, last {range}.</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={categorySales.map((d, i) => ({
                ...d,
                color: CHART_COLORS[i % CHART_COLORS.length],
              }))}
              height={220}
              valueFormatter={(v) => formatPrice(v)}
            />
          </CardContent>
        </Card>
      </div>

      {/* Sources + recent orders */}
      <div className="grid gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Traffic sources</CardTitle>
            <CardDescription>Share of sessions by channel.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6 sm:flex-row">
            <DonutChart
              data={sources}
              size={168}
              centerLabel={
                <>
                  <span className="text-2xl font-bold">
                    {formatNumber(24800)}
                  </span>
                  <span className="text-xs text-muted-foreground">sessions</span>
                </>
              }
            />
            <ul className="flex-1 space-y-2">
              {sources.map((s, i) => (
                <li
                  key={s.label}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: CHART_COLORS[i % CHART_COLORS.length],
                      }}
                    />
                    {s.label}
                  </span>
                  <span className="font-medium text-muted-foreground">
                    {Math.round((s.value / sourcesTotal) * 100)}%
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Recent orders</CardTitle>
              <CardDescription>
                Click a row, or sort any column.
              </CardDescription>
            </div>
            <Link
              href="/store"
              data-attr="overview-view-store"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View store
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent>
            <DataTable
              columns={columns}
              data={orders}
              rowKey={(o) => o.id}
              pageSize={5}
              onRowClick={(o) =>
                toast({
                  title: `Order ${o.id}`,
                  description: `${o.customer} · ${formatPrice(o.amount)} · ${o.status}`,
                  variant: "info",
                })
              }
            />
          </CardContent>
        </Card>
      </div>

      {/* Embedded widgets */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Layers className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Embedded widgets (pages within pages)
            </h2>
            <p className="text-sm text-muted-foreground">
              Three real routes embedded as same-origin iframes.
            </p>
          </div>
        </div>

        <Alert
          variant="info"
          icon={<MousePointerClick className="h-5 w-5 text-primary" />}
          title="Same-origin iframes"
        >
          Each frame below loads a real route (<code>/widgets/chart</code>,{" "}
          <code>/widgets/counter</code>, <code>/widgets/signup</code>) that
          renders without site chrome. Because they share this origin, clicks
          inside them produce their own events — a clean test for how
          autocapture handles nested documents.
        </Alert>

        <div className="grid gap-4 lg:grid-cols-3">
          {widgets.map((w) => (
            <div key={w.src} className="space-y-2">
              <iframe
                src={w.src}
                title={w.title}
                loading="lazy"
                className="h-[320px] w-full rounded-xl border bg-card shadow-sm"
              />
              <div className="flex items-center justify-between px-1">
                <p className="text-xs text-muted-foreground">{w.desc}</p>
                <Link
                  href={w.src}
                  target="_blank"
                  data-attr="widget-open-standalone"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  Open
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
