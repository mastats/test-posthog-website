"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id?: string;
  label: React.ReactNode;
  content: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  defaultIndex?: number;
  variant?: "line" | "pill";
  className?: string;
  onChange?: (index: number) => void;
}

export function Tabs({
  items,
  defaultIndex = 0,
  variant = "line",
  className,
  onChange,
}: TabsProps) {
  const [active, setActive] = React.useState(defaultIndex);
  const select = (i: number) => {
    setActive(i);
    onChange?.(i);
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        className={cn(
          "flex gap-1",
          variant === "line"
            ? "border-b border-border"
            : "w-fit rounded-lg bg-muted p-1"
        )}
      >
        {items.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id ?? i}
              role="tab"
              type="button"
              aria-selected={selected}
              disabled={item.disabled}
              onClick={() => select(i)}
              className={cn(
                "inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                variant === "line"
                  ? cn(
                      "-mb-px border-b-2 px-4 py-2.5",
                      selected
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    )
                  : cn(
                      "rounded-md px-3 py-1.5",
                      selected
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )
              )}
            >
              {item.icon}
              {item.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="mt-4 animate-fade-in">
        {items[active]?.content}
      </div>
    </div>
  );
}
