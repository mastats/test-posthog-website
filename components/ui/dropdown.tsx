"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useClickOutside } from "@/lib/hooks";

export interface DropdownItem {
  label?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  separator?: boolean;
}

export interface DropdownProps {
  /** Content rendered inside the trigger button (text/icon) — not a <button>. */
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: "start" | "end";
  className?: string;
  triggerClassName?: string;
}

export function Dropdown({
  trigger,
  items,
  align = "start",
  className,
  triggerClassName,
}: DropdownProps) {
  const [open, setOpen] = React.useState(false);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={triggerClassName}
      >
        {trigger}
      </button>
      {open ? (
        <div
          role="menu"
          className={cn(
            "absolute z-50 mt-2 min-w-[12rem] animate-scale-in overflow-hidden rounded-lg border bg-popover p-1 text-popover-foreground shadow-lg",
            align === "end" ? "right-0" : "left-0",
            className
          )}
        >
          {items.map((item, i) => {
            if (item.separator) {
              return <div key={i} className="my-1 h-px bg-border" />;
            }
            const cls = cn(
              "flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors",
              item.destructive
                ? "text-destructive hover:bg-destructive/10"
                : "hover:bg-muted",
              item.disabled && "pointer-events-none opacity-50"
            );
            const content = (
              <>
                {item.icon}
                <span>{item.label}</span>
              </>
            );
            if (item.href) {
              return (
                <Link
                  key={i}
                  href={item.href}
                  role="menuitem"
                  className={cls}
                  onClick={() => setOpen(false)}
                >
                  {content}
                </Link>
              );
            }
            return (
              <button
                key={i}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={cls}
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
              >
                {content}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
