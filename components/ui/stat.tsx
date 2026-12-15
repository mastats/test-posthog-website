import * as React from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: React.ReactNode;
  value: React.ReactNode;
  delta?: string;
  trend?: "up" | "down" | "neutral";
  icon?: React.ReactNode;
  hint?: React.ReactNode;
  className?: string;
}

export function StatCard({
  label,
  value,
  delta,
  trend = "neutral",
  icon,
  hint,
  className,
}: StatCardProps) {
  const TrendIcon =
    trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;
  const trendColor =
    trend === "up"
      ? "text-success"
      : trend === "down"
        ? "text-destructive"
        : "text-muted-foreground";

  return (
    <div className={cn("rounded-xl border bg-card p-5 text-card-foreground", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        {icon ? <span className="text-muted-foreground">{icon}</span> : null}
      </div>
      <div className="mt-2 flex items-end gap-2">
        <span className="text-3xl font-semibold tracking-tight">{value}</span>
        {delta ? (
          <span className={cn("mb-1 inline-flex items-center gap-0.5 text-sm font-medium", trendColor)}>
            <TrendIcon className="h-4 w-4" />
            {delta}
          </span>
        ) : null}
      </div>
      {hint ? (
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}
