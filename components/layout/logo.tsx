import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
  showText = true,
}: {
  className?: string;
  href?: string;
  showText?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2 font-semibold", className)}
      aria-label="Nebula home"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-white">
        <svg viewBox="0 0 48 48" className="h-5 w-5" fill="none" aria-hidden="true">
          <ellipse
            cx="24"
            cy="24"
            rx="15"
            ry="6.5"
            stroke="currentColor"
            strokeWidth="3"
            transform="rotate(-30 24 24)"
          />
          <circle cx="24" cy="24" r="5.5" fill="currentColor" />
        </svg>
      </span>
      {showText ? <span className="text-lg tracking-tight">Nebula</span> : null}
    </Link>
  );
}
