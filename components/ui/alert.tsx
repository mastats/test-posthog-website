import * as React from "react";
import { cn } from "@/lib/utils";

export type AlertVariant = "default" | "info" | "success" | "warning" | "destructive";

const variants: Record<AlertVariant, string> = {
  default: "border-border bg-card text-card-foreground",
  info: "border-primary/30 bg-primary/5 text-foreground",
  success: "border-success/30 bg-success/5 text-foreground",
  warning: "border-warning/40 bg-warning/5 text-foreground",
  destructive: "border-destructive/30 bg-destructive/5 text-foreground",
};

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: AlertVariant;
  icon?: React.ReactNode;
  title?: React.ReactNode;
}

export function Alert({
  className,
  variant = "default",
  icon,
  title,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex gap-3 rounded-lg border p-4 text-sm",
        variants[variant],
        className
      )}
      {...props}
    >
      {icon ? <div className="mt-0.5 shrink-0">{icon}</div> : null}
      <div className="min-w-0 flex-1">
        {title ? <p className="mb-1 font-semibold">{title}</p> : null}
        {children ? (
          <div className="text-muted-foreground [&_a]:text-primary [&_a]:underline">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}
