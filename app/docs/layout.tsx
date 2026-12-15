"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Copy,
  Menu,
  MousePointerClick,
  Search,
  Sparkles,
} from "lucide-react";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Input } from "@/components/ui/input";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/providers/toast-provider";
import { docsNav, type DocsNavSection } from "@/data/site";
import { cn } from "@/lib/utils";

function filterNav(query: string): DocsNavSection[] {
  const q = query.trim().toLowerCase();
  if (!q) return docsNav;
  return docsNav
    .map((section) => ({
      ...section,
      items: section.items.filter((item) =>
        item.label.toLowerCase().includes(q)
      ),
    }))
    .filter((section) => section.items.length > 0);
}

/** The shared sidebar body: search box + filtered nav + a help card. */
function DocsSidebar({
  query,
  onQueryChange,
  onCopyLink,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onCopyLink: () => void;
}) {
  const filtered = filterNav(query);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          name="docs-search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search docs…"
          aria-label="Search documentation"
          data-attr="docs-search"
          autoComplete="off"
          className="pl-9"
        />
      </div>

      {filtered.length > 0 ? (
        <SidebarNav sections={filtered} />
      ) : (
        <p className="px-3 text-sm text-muted-foreground">
          No pages match &ldquo;{query}&rdquo;.
        </p>
      )}

      <div className="rounded-lg border bg-muted/40 p-4">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <MousePointerClick className="h-4 w-4" />
        </span>
        <p className="mt-3 text-sm font-semibold">Built to be tracked</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Every link, button and form here is a target for autocapture.
        </p>
        <div className="mt-3 flex flex-col gap-1.5">
          <Link
            href="/autocapture-lab"
            data-attr="docs-sidebar-lab"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            Open the Autocapture Lab
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/playground"
            data-attr="docs-sidebar-playground"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            Component Playground
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* A deliberately non-standard clickable element (div[role=button])
            to compare how autocapture treats it versus real buttons. */}
        <div
          role="button"
          tabIndex={0}
          onClick={onCopyLink}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onCopyLink();
            }
          }}
          data-attr="docs-copy-page-link"
          className="mt-4 flex cursor-pointer items-center gap-2 rounded-md border border-dashed px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <Copy className="h-3.5 w-3.5" />
          Copy link to this page
        </div>
      </div>
    </div>
  );
}

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { toast } = useToast();
  const [query, setQuery] = React.useState("");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Close the mobile sidebar whenever navigation changes the route.
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const copyLink = React.useCallback(() => {
    const url =
      typeof window !== "undefined" ? window.location.href : "";
    const done = () =>
      toast({ title: "Page link copied", variant: "success" });
    try {
      if (url && navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).then(done, () =>
          toast({ title: "Couldn’t copy the link", variant: "error" })
        );
      } else {
        done();
      }
    } catch {
      toast({ title: "Couldn’t copy the link", variant: "error" });
    }
  }, [toast]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[16rem_minmax(0,1fr)]">
        {/* Persistent desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="no-scrollbar sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto py-10 pr-1">
            <DocsSidebar
              query={query}
              onQueryChange={setQuery}
              onCopyLink={copyLink}
            />
          </div>
        </aside>

        {/* Content column */}
        <div className="min-w-0">
          {/* Mobile docs toolbar — opens the sidebar in a Drawer */}
          <div className="sticky top-16 z-20 -mx-4 mb-4 flex items-center justify-between gap-3 border-b bg-background/85 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMobileOpen(true)}
              data-attr="docs-open-sidebar"
              aria-label="Open documentation navigation"
            >
              <Menu className="h-4 w-4" />
              Browse docs
            </Button>
            <Badge variant="outline">
              <Sparkles className="h-3 w-3" />
              Docs
            </Badge>
          </div>

          <div className="pb-16 lg:py-10">{children}</div>
        </div>
      </div>

      {/* Mobile sidebar drawer */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        side="left"
        title="Documentation"
        description="Jump to any guide"
      >
        <DocsSidebar
          query={query}
          onQueryChange={setQuery}
          onCopyLink={copyLink}
        />
      </Drawer>
    </div>
  );
}
