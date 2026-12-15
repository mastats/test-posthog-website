"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useClickOutside } from "@/lib/hooks";

export interface PopoverProps {
  /** Content rendered inside the trigger button — not a <button>. */
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "start" | "center" | "end";
  className?: string;
  triggerClassName?: string;
}

export function Popover({
  trigger,
  children,
  align = "center",
  className,
  triggerClassName,
}: PopoverProps) {
  const [open, setOpen] = React.useState(false);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));
  const alignCls =
    align === "start"
      ? "left-0"
      : align === "end"
        ? "right-0"
        : "left-1/2 -translate-x-1/2";

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={triggerClassName}
      >
        {trigger}
      </button>
      {open ? (
        <div
          className={cn(
            "absolute z-50 mt-2 w-72 animate-scale-in rounded-lg border bg-popover p-4 text-popover-foreground shadow-lg",
            alignCls,
            className
          )}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
