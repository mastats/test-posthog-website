"use client";

import * as React from "react";
import {
  BarChart3,
  Check,
  Filter,
  LayoutGrid,
  LineChart as LineChartIcon,
  Monitor,
  PieChart,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Badge,
  BarChart,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CHART_COLORS,
  DonutChart,
  Field,
  LineChart,
  Select,
  StatCard,
} from "@/components/ui";
import { cn, formatNumber } from "@/lib/utils";

/* --------------------------------- Data ---------------------------------- */

type RangeKey = "7d" | "30d" | "90d" | "12m";

const rangeOptions: { value: RangeKey; label: string }[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "12m", label: "Last 12 months" },
];

const sessionsByRange: Record<RangeKey, { label: string; value: number }[]> = {
  "7d": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, i) => ({
    label,
    value: [1240, 1380, 1320, 1510, 1680, 1120, 980][i],
  })),
  "30d": Array.from({ length: 30 }, (_, i) => ({
    label: `D${i + 1}`,
    value: Math.round(900 + i * 32 + (i % 5) * 70),
  })),
  "90d": Array.from({ length: 18 }, (_, i) => ({
    label: `W${i + 1}`,
    value: Math.round(6200 + i * 240 + (i % 4) * 300),
  })),
  "12m": [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ].map((label, i) => ({
    label,
    value: [21, 24, 23, 28, 31, 34, 33, 37, 41, 44, 48, 52][i] * 1000,
  })),
};

const topPages = [
  { label: "/store", value: 8420 },
  { label: "/", value: 7310 },
  { label: "/pricing", value: 4260 },
  { label: "/gallery", value: 3180 },
  { label: "/blog", value: 2540 },
  { label: "/docs", value: 1890 },
];

const devices: { label: string; value: number; icon: LucideIcon }[] = [
  { label: "Desktop", value: 58, icon: Monitor },
  { label: "Mobile", value: 34, icon: Smartphone },
  { label: "Tablet", value: 8, icon: LayoutGrid },
];

const channels = [
  "Direct",
  "Organic",
  "Referral",
  "Social",
  "Email",
  "Paid",
] as const;

const funnelSteps = [
  { label: "Visited site", value: 24820 },
  { label: "Viewed product", value: 15380 },
  { label: "Added to cart", value: 6940 },
  { label: "Checkout started", value: 3480 },
  { label: "Purchased", value: 1990 },
];

/* --------------------------------- Page ---------------------------------- */

export default function AnalyticsPage() {
  const [range, setRange] = React.useState<RangeKey>("30d");
  const [active, setActive] = React.useState<Set<string>>(
    () => new Set(channels)
  );

  const toggleChannel = (c: string) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });

  const sessions = sessionsByRange[range];
  const totalSessions = sessions.reduce((s, d) => s + d.value, 0);
  const funnelMax = funnelSteps[0].value;

  return (
    <div className="animate-fade-in-up space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sessions, sources, devices and a conversion funnel. Filter the data
            and watch the controls fire.
          </p>
        </div>
        <div className="w-full sm:w-56">
          <Field label="Date range" htmlFor="analytics-range">
            <Select
              id="analytics-range"
              name="analytics-range"
              data-attr="analytics-range"
              value={range}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setRange(e.target.value as RangeKey)
              }
            >
              {rangeOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
          <Filter className="h-4 w-4" />
          Channels
        </span>
        {channels.map((c) => {
          const on = active.has(c);
          return (
            <button
              key={c}
              type="button"
              role="checkbox"
              aria-checked={on}
              data-attr={`analytics-channel-${c.toLowerCase()}`}
              onClick={() => toggleChannel(c)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                on
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              )}
            >
              {on ? <Check className="h-3.5 w-3.5" /> : null}
              {c}
            </button>
          );
        })}
        <button
          type="button"
          data-attr="analytics-channels-reset"
          onClick={() => setActive(new Set(channels))}
          className="ml-1 text-sm font-medium text-primary hover:underline"
        >
          Reset
        </button>
      </div>

      {/* Stat row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Sessions"
          value={formatNumber(totalSessions)}
          delta="9.3%"
          trend="up"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <StatCard
          label="Avg. duration"
          value="3m 42s"
          delta="4.1%"
          trend="up"
          icon={<LineChartIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Bounce rate"
          value="38.4%"
          delta="2.0%"
          trend="down"
          icon={<BarChart3 className="h-4 w-4" />}
        />
        <StatCard
          label="Active filters"
          value={`${active.size}/${channels.length}`}
          trend="neutral"
          icon={<Filter className="h-4 w-4" />}
          hint="Channels currently included"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Sessions over time</CardTitle>
              <CardDescription>
                {rangeOptions.find((o) => o.value === range)?.label}
              </CardDescription>
            </div>
            <Badge variant="primary">
              <LineChartIcon className="h-3 w-3" />
              Live
            </Badge>
          </CardHeader>
          <CardContent>
            <LineChart data={sessions} height={240} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Top pages</CardTitle>
            <CardDescription>Views by path.</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={topPages.map((d, i) => ({
                ...d,
                color: CHART_COLORS[i % CHART_COLORS.length],
              }))}
              height={240}
              valueFormatter={(v) => formatNumber(v)}
            />
          </CardContent>
        </Card>
      </div>

      {/* Devices + funnel */}
      <div className="grid gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Devices</CardTitle>
              <CardDescription>Share of sessions.</CardDescription>
            </div>
            <PieChart className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6 sm:flex-row">
            <DonutChart
              data={devices.map((d) => ({ label: d.label, value: d.value }))}
              size={168}
              centerLabel={
                <>
                  <span className="text-2xl font-bold">58%</span>
                  <span className="text-xs text-muted-foreground">desktop</span>
                </>
              }
            />
            <ul className="flex-1 space-y-2">
              {devices.map((d, i) => {
                const Icon = d.icon;
                return (
                  <li
                    key={d.label}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor:
                            CHART_COLORS[i % CHART_COLORS.length],
                        }}
                      />
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      {d.label}
                    </span>
                    <span className="font-medium text-muted-foreground">
                      {d.value}%
                    </span>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        {/* Funnel */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Conversion funnel</CardTitle>
            <CardDescription>
              Visit → purchase, with step-to-step conversion.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {funnelSteps.map((step, i) => {
              const widthPct = (step.value / funnelMax) * 100;
              const prev = i === 0 ? step.value : funnelSteps[i - 1].value;
              const stepPct = (step.value / prev) * 100;
              return (
                <div key={step.label}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium">
                      {i + 1}. {step.label}
                    </span>
                    <span className="text-muted-foreground">
                      {formatNumber(step.value)}
                      <span className="ml-2 tabular-nums">
                        {widthPct.toFixed(1)}%
                      </span>
                    </span>
                  </div>
                  <div className="h-8 w-full overflow-hidden rounded-md bg-muted">
                    <div
                      className="flex h-full items-center rounded-md bg-gradient-to-r from-primary to-accent px-2 text-xs font-medium text-primary-foreground transition-all duration-500"
                      style={{ width: `${widthPct}%` }}
                    >
                      {widthPct > 12 ? `${stepPct.toFixed(0)}%` : null}
                    </div>
                  </div>
                  {i < funnelSteps.length - 1 ? (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {(100 - stepPctNext(funnelSteps, i)).toFixed(0)}% drop to
                      next step
                    </p>
                  ) : null}
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function stepPctNext(
  steps: { value: number }[],
  i: number
): number {
  const next = steps[i + 1];
  if (!next) return 0;
  return (next.value / steps[i].value) * 100;
}
