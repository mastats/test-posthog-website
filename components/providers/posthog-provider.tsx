"use client";

import posthog from "posthog-js";

// Next.js 14 has no instrumentation-client.ts, so PostHog is initialised once
// here, at module scope in a client component, in the browser only. Everything
// else reaches the same instance with `import posthog from "posthog-js"`.
if (typeof window !== "undefined") {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();

  if (token) {
    posthog.init(token, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      // Include the defaults option as required by PostHog
      defaults: "2026-08-30",
      // Enables capturing unhandled exceptions via Error Tracking
      capture_exceptions: true,
      debug: process.env.NODE_ENV === "development",
    });
  } else if (process.env.NODE_ENV === "development") {
    console.error(
      "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
    );
  }
}

export function PostHogInit({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
