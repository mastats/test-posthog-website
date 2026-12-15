"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StarRatingProps {
  value: number;
  max?: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Shows the numeric value next to the stars. */
  showValue?: boolean;
}

const sizes = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-7 w-7" };

export function StarRating({
  value,
  max = 5,
  onChange,
  readOnly = false,
  size = "md",
  className,
  showValue,
}: StarRatingProps) {
  const [hover, setHover] = React.useState<number | null>(null);
  const interactive = !readOnly && !!onChange;
  const display = hover ?? value;

  return (
    <div className={cn("inline-flex items-center gap-1", className)}>
      <div
        className="flex items-center"
        onMouseLeave={() => interactive && setHover(null)}
        role={interactive ? "radiogroup" : undefined}
        aria-label="Rating"
      >
        {Array.from({ length: max }, (_, i) => {
          const starValue = i + 1;
          const filled = starValue <= display;
          const star = (
            <Star
              className={cn(
                sizes[size],
                filled
                  ? "fill-warning text-warning"
                  : "fill-transparent text-muted-foreground/40"
              )}
            />
          );
          if (!interactive) {
            return (
              <span key={i} aria-hidden="true">
                {star}
              </span>
            );
          }
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={starValue === value}
              aria-label={`${starValue} ${starValue === 1 ? "star" : "stars"}`}
              className="cursor-pointer p-0.5 transition-transform hover:scale-110"
              onMouseEnter={() => setHover(starValue)}
              onClick={() => onChange?.(starValue)}
            >
              {star}
            </button>
          );
        })}
      </div>
      {showValue ? (
        <span className="ml-1 text-sm font-medium text-muted-foreground">
          {value.toFixed(1)}
        </span>
      ) : null}
    </div>
  );
}
