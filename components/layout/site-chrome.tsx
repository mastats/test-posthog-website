"use client";

import { usePathname } from "next/navigation";
import { AnnouncementBar } from "./announcement-bar";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

/**
 * Renders the site chrome (announcement bar, navbar, footer) around pages —
 * except for `/widgets/*` routes, which render bare so they embed cleanly in
 * iframes ("pages within pages").
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const bare = !!pathname && pathname.startsWith("/widgets");

  if (bare) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="min-h-[60vh]">{children}</main>
      <Footer />
    </>
  );
}
