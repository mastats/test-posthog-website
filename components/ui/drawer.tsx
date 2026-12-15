"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Portal } from "./portal";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  side?: "left" | "right" | "top" | "bottom";
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  hideClose?: boolean;
}

const sideClasses = {
  left: "inset-y-0 left-0 h-full w-[min(90vw,24rem)] animate-slide-in-left border-r",
  right:
    "inset-y-0 right-0 h-full w-[min(90vw,24rem)] animate-slide-in-right border-l",
  top: "inset-x-0 top-0 max-h-[85vh] w-full border-b",
  bottom: "inset-x-0 bottom-0 max-h-[85vh] w-full border-t",
};

export function Drawer({
  open,
  onClose,
  side = "right",
  title,
  description,
  children,
  footer,
  className,
  hideClose,
}: DrawerProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <Portal>
      <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true">
        <div
          className="absolute inset-0 animate-fade-in bg-black/50 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
        <div
          className={cn(
            "absolute flex flex-col bg-card text-card-foreground shadow-xl",
            sideClasses[side],
            className
          )}
        >
          {title || !hideClose ? (
            <div className="flex items-start justify-between gap-4 border-b p-5">
              <div className="min-w-0">
                {title ? (
                  <h2 className="text-lg font-semibold leading-tight">{title}</h2>
                ) : null}
                {description ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {description}
                  </p>
                ) : null}
              </div>
              {!hideClose ? (
                <button
                  type="button"
                  aria-label="Close panel"
                  onClick={onClose}
                  className="-mr-1 shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              ) : null}
            </div>
          ) : null}
          <div className="flex-1 overflow-y-auto p-5">{children}</div>
          {footer ? <div className="border-t p-4">{footer}</div> : null}
        </div>
      </div>
    </Portal>
  );
}
