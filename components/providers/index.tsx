"use client";

import { ThemeProvider } from "./theme-provider";
import { ToastProvider } from "./toast-provider";
import { CartProvider } from "./cart-provider";
import { PostHogInit } from "./posthog-provider";

/**
 * App-wide client providers. The PostHog setup wizard typically wraps the app
 * in its own provider inside `app/layout.tsx`; this component keeps our client
 * state (theme, toasts, cart) tidy and separate from that.
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <PostHogInit>
      <ThemeProvider>
        <ToastProvider>
          <CartProvider>{children}</CartProvider>
        </ToastProvider>
      </ThemeProvider>
    </PostHogInit>
  );
}
