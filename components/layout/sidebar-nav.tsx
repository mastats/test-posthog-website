"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export interface SidebarNavItem {
  label: React.ReactNode;
  href: string;
  icon?: React.ReactNode;
}

export interface SidebarNavSection {
  title?: string;
  items: SidebarNavItem[];
}

export function SidebarNav({
  sections,
  className,
}: {
  sections: SidebarNavSection[];
  className?: string;
}) {
  const pathname = usePathname();
  return (
    <nav className={cn("space-y-6", className)}>
      {sections.map((section, i) => (
        <div key={i}>
          {section.title ? (
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {section.title}
            </p>
          ) : null}
          <ul className="space-y-1">
            {section.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-primary/10 font-medium text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
