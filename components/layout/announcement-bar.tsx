"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="relative bg-gradient-to-r from-primary to-accent px-10 py-2 text-center text-sm font-medium text-white">
      <span>
        Demo site for product-analytics testing — no tracking is installed yet.{" "}
      </span>
      <Link
        href="/about"
        className="underline decoration-white/60 underline-offset-2 hover:decoration-white"
        data-attr="announcement-learn-more"
      >
        Learn more
      </Link>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setOpen(false)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 transition-colors hover:bg-white/20"
        data-attr="announcement-dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
