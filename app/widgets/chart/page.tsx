"use client";

import * as React from "react";
import { BarChart3, LineChart as LineChartIcon, TrendingUp } from "lucide-react";
import {
  Badge,
  BarChart,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CHART_COLORS,
  LineChart,
} from "@/components/ui";
import { cn, formatPrice } from "@/lib/utils";

const data = [
  { label: "Mon", value: 1820 },
  { label: "Tue", value: 2140 },
  { label: "Wed", value: 1960 },
  { label: "Thu", value: 2480 },
  { label: "Fri", value: 2910 },
  { label: "Sat", value: 2230 },
  { label: "Sun", value: 2650 },
];

export default function ChartWidget() {
  const [mode, setMode] = React.useState<"bar" | "line">("bar");
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="flex min-h-screen flex-col justify-center bg-background p-4">
      <Card className="w-full">
        <CardHeader className="flex-row items-start justify-between space-y-0 pb-2">
          <div>
            <CardTitle className="text-base">Revenue this week</CardTitle>
            <p className="mt-1 text-2xl font-bold tracking-tight">
              {formatPrice(total)}
            </p>
          </div>
          <Badge variant="success">
            <TrendingUp className="h-3 w-3" />
            18%
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Chart-type toggle */}
          <div
            role="group"
            aria-label="Chart type"
            className="inline-flex rounded-lg border bg-muted/50 p-0.5"
          >
            {(["bar", "line"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                data-attr={`widget-chart-${m}`}
                onClick={() => setMode(m)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors",
                  mode === m
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {m === "bar" ? (
                  <BarChart3 className="h-3.5 w-3.5" />
                ) : (
                  <LineChartIcon className="h-3.5 w-3.5" />
                )}
                {m}
              </button>
            ))}
          </div>

          {mode === "bar" ? (
            <BarChart
              data={data.map((d, i) => ({
                ...d,
                color: CHART_COLORS[i % CHART_COLORS.length],
              }))}
              height={160}
              valueFormatter={(v) => formatPrice(v)}
            />
          ) : (
            <LineChart data={data} height={160} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
