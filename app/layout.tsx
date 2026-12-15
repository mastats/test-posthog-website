import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/components/providers";
import { SiteChrome } from "@/components/layout/site-chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Nebula — the all-in-one creative platform",
    template: "%s · Nebula",
  },
  description:
    "A rich, multi-page demo site built to exercise product analytics: autocapture, web analytics, session replay, heatmaps, funnels and more.",
  applicationName: "Nebula",
  openGraph: {
    title: "Nebula — the all-in-one creative platform",
    description:
      "A rich, multi-page demo site for testing product analytics end to end.",
    type: "website",
    images: ["/og.svg"],
  },
  icons: { icon: "/favicon.svg" },
};

// Set the theme class before paint to avoid a flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem("nebula-theme");if(!t){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <AppProviders>
          <SiteChrome>{children}</SiteChrome>
        </AppProviders>
      </body>
    </html>
  );
}
