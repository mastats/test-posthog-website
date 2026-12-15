"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronRight,
  CircleUser,
  Download,
  LayoutDashboard,
  LayoutGrid,
  LineChart,
  LogOut,
  Menu,
  Plus,
  Search,
  Settings,
} from "lucide-react";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import {
  Avatar,
  Button,
  buttonVariants,
  Drawer,
  Dropdown,
  Input,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { cn } from "@/lib/utils";

const navSections = [
  {
    title: "Dashboard",
    items: [
      {
        label: "Overview",
        href: "/dashboard",
        icon: <LayoutDashboard className="h-4 w-4" />,
      },
      {
        label: "Analytics",
        href: "/dashboard/analytics",
        icon: <LineChart className="h-4 w-4" />,
      },
      {
        label: "Settings",
        href: "/dashboard/settings",
        icon: <Settings className="h-4 w-4" />,
      },
    ],
  },
];

const pageLabels: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/analytics": "Analytics",
  "/dashboard/settings": "Settings",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { toast } = useToast();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const current = pageLabels[pathname ?? ""] ?? "Overview";

  // Close the mobile sidebar whenever the route changes.
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-[70vh] bg-muted/20">
      {/* Slim app header */}
      <header className="sticky top-16 z-30 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            aria-label="Open sidebar"
            data-attr="dashboard-sidebar-toggle"
            onClick={() => setMobileOpen(true)}
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon-sm" }),
              "lg:hidden"
            )}
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 font-semibold"
            data-attr="dashboard-brand"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
              <LayoutGrid className="h-4 w-4" />
            </span>
            <span className="hidden sm:inline">Nebula Console</span>
          </Link>

          <div className="hidden items-center gap-1.5 text-sm text-muted-foreground md:flex">
            <ChevronRight className="h-4 w-4" />
            <span className="font-medium text-foreground">{current}</span>
          </div>

          {/* Search (decorative, real input for capture) */}
          <div className="relative ml-auto hidden w-full max-w-xs md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              name="console-search"
              placeholder="Search the console…"
              aria-label="Search the console"
              data-attr="dashboard-search"
              className="pl-9"
            />
          </div>

          <div className="ml-auto flex items-center gap-1.5 md:ml-0">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Notifications"
              data-attr="dashboard-notifications"
              onClick={() =>
                toast({
                  title: "You are all caught up",
                  description: "No new notifications.",
                  variant: "info",
                })
              }
              className="relative"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
            </Button>

            <Button
              variant="outline"
              size="sm"
              data-attr="dashboard-export"
              onClick={() =>
                toast({
                  title: "Export started",
                  description: "Your CSV will be ready in a moment.",
                  variant: "success",
                })
              }
              className="hidden sm:inline-flex"
            >
              <Download className="h-4 w-4" />
              Export
            </Button>

            <Button
              size="sm"
              data-attr="dashboard-new-report"
              onClick={() =>
                toast({
                  title: "New report created",
                  description: "A draft was saved to your workspace.",
                  variant: "success",
                })
              }
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New report</span>
            </Button>

            <Dropdown
              align="end"
              triggerClassName="rounded-full outline-none ring-offset-background transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              trigger={<Avatar src="/avatars/a02.svg" alt="Milo Kline" size="sm" />}
              items={[
                { label: "Signed in as Milo", disabled: true },
                { separator: true },
                {
                  label: "Profile",
                  href: "/dashboard/settings",
                  icon: <CircleUser className="h-4 w-4" />,
                },
                {
                  label: "Settings",
                  href: "/dashboard/settings",
                  icon: <Settings className="h-4 w-4" />,
                },
                { separator: true },
                {
                  label: "Back to site",
                  href: "/",
                  icon: <LayoutGrid className="h-4 w-4" />,
                },
                {
                  label: "Sign out",
                  destructive: true,
                  icon: <LogOut className="h-4 w-4" />,
                  onClick: () =>
                    toast({ title: "Signed out", variant: "default" }),
                },
              ]}
            />
          </div>
        </div>
      </header>

      {/* Two-column shell */}
      <div className="mx-auto flex w-full max-w-7xl">
        {/* Desktop sidebar */}
        <aside className="sticky top-[7.5rem] hidden h-[calc(100vh-7.5rem)] w-60 shrink-0 overflow-y-auto border-r bg-background/40 p-4 lg:block">
          <SidebarNav sections={navSections} />
          <div className="mt-6 rounded-xl border bg-card p-4 shadow-sm">
            <p className="text-sm font-semibold">Pro trial</p>
            <p className="mt-1 text-xs text-muted-foreground">
              12 days left. Upgrade to keep team roles and audit logs.
            </p>
            <Link
              href="/pricing"
              data-attr="sidebar-upgrade"
              className={cn(buttonVariants({ size: "sm" }), "mt-3 w-full")}
            >
              Upgrade plan
            </Link>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
      </div>

      {/* Mobile sidebar drawer */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        side="left"
        title="Nebula Console"
      >
        <SidebarNav sections={navSections} />
        <div className="mt-6 space-y-2">
          <Link
            href="/pricing"
            data-attr="drawer-upgrade"
            className={cn(buttonVariants({ size: "sm" }), "w-full")}
          >
            Upgrade plan
          </Link>
          <Link
            href="/"
            data-attr="drawer-back-to-site"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "w-full")}
          >
            Back to site
          </Link>
        </div>
      </Drawer>
    </div>
  );
}
