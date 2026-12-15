"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/layout/container";
import { Progress, Separator, Skeleton } from "@/components/ui";
import { useCart } from "@/components/providers/cart-provider";
import { useMounted } from "@/lib/hooks";
import { cn, formatPrice, pluralize } from "@/lib/utils";

/** Flat 8% demo tax rate, shared by the summary aside and the cart page. */
const TAX_RATE = 0.08;

const steps = [
  { key: "cart", label: "Cart", href: "/checkout", icon: ShoppingCart },
  { key: "shipping", label: "Shipping", href: "/checkout/shipping", icon: Truck },
  { key: "payment", label: "Payment", href: "/checkout/payment", icon: CreditCard },
  { key: "success", label: "Done", href: "/checkout/success", icon: CheckCircle2 },
] as const;

function activeStepIndex(pathname: string) {
  if (pathname.startsWith("/checkout/success")) return 3;
  if (pathname.startsWith("/checkout/payment")) return 2;
  if (pathname.startsWith("/checkout/shipping")) return 1;
  return 0;
}

function Stepper({ active }: { active: number }) {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-5">
      {/* Mobile: compact progress */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">
            Step {active + 1} of {steps.length}
          </span>
          <span className="text-muted-foreground">{steps[active].label}</span>
        </div>
        <Progress
          value={((active + 1) / steps.length) * 100}
          className="mt-2.5"
        />
      </div>

      {/* Desktop: full stepper */}
      <ol className="hidden items-center sm:flex">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const state =
            i < active ? "complete" : i === active ? "current" : "upcoming";
          const circle = (
            <span
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                state === "complete" &&
                  "border-primary bg-primary text-primary-foreground",
                state === "current" && "border-primary bg-primary/10 text-primary",
                state === "upcoming" && "border-border bg-card text-muted-foreground"
              )}
            >
              {state === "complete" ? (
                <Check className="h-5 w-5" />
              ) : (
                <Icon className="h-5 w-5" />
              )}
            </span>
          );
          return (
            <li
              key={step.key}
              className={cn(
                "flex items-center",
                i < steps.length - 1 && "flex-1"
              )}
            >
              {i < active ? (
                <Link
                  href={step.href}
                  data-attr={`stepper-${step.key}`}
                  aria-label={`Back to ${step.label}`}
                  className="flex items-center gap-3 rounded-md transition-opacity hover:opacity-80"
                >
                  {circle}
                  <span className="text-sm font-medium">{step.label}</span>
                </Link>
              ) : (
                <div
                  className="flex items-center gap-3"
                  aria-current={state === "current" ? "step" : undefined}
                >
                  {circle}
                  <span
                    className={cn(
                      "text-sm font-medium",
                      state === "upcoming" && "text-muted-foreground"
                    )}
                  >
                    {step.label}
                  </span>
                </div>
              )}
              {i < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mx-4 h-0.5 flex-1 rounded-full",
                    i < active ? "bg-primary" : "bg-border"
                  )}
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function OrderSummary({ active }: { active: number }) {
  const { items, subtotal } = useCart();
  const mounted = useMounted();
  const isSuccess = active >= 3;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const count = items.reduce((n, i) => n + i.quantity, 0);

  return (
    <aside className="lg:sticky lg:top-20 lg:self-start">
      <div className="rounded-xl border bg-card p-5 shadow-sm">
        <h2 className="font-semibold">Order summary</h2>

        {isSuccess ? (
          <div className="mt-4 flex flex-col items-center gap-2 py-6 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 className="h-6 w-6" />
            </span>
            <p className="text-sm font-medium">Order placed</p>
            <p className="text-xs text-muted-foreground">
              Your cart has been cleared.
            </p>
          </div>
        ) : !mounted ? (
          <div className="mt-4 space-y-3">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : items.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Your cart is empty. Add a few items to see the totals here.
          </p>
        ) : (
          <>
            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li
                  key={item.product.id + (item.variant ?? "")}
                  className="flex items-center gap-3"
                >
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md border bg-muted">
                    <img
                      src={item.product.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                      {item.quantity}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {item.product.name}
                    </span>
                    {item.variant ? (
                      <span className="block text-xs text-muted-foreground">
                        {item.variant}
                      </span>
                    ) : null}
                  </span>
                  <span className="text-sm font-medium tabular-nums">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <Separator className="my-4" />

            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">
                  Subtotal ({count} {pluralize(count, "item")})
                </dt>
                <dd className="font-medium tabular-nums">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Tax (8%)</dt>
                <dd className="font-medium tabular-nums">{formatPrice(tax)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Delivery</dt>
                <dd className="font-medium text-success">Free</dd>
              </div>
            </dl>

            <Separator className="my-4" />

            <div className="flex items-center justify-between">
              <span className="font-semibold">Total</span>
              <span className="text-lg font-bold tabular-nums">
                {formatPrice(total)}
              </span>
            </div>
          </>
        )}

        <div className="mt-5 flex items-center gap-2 rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
          <Lock className="h-3.5 w-3.5 shrink-0" />
          Secure, encrypted checkout — a demo, nothing is charged.
        </div>
      </div>
    </aside>
  );
}

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = activeStepIndex(pathname || "/checkout");

  return (
    <>
      <PageHeader
        title="Checkout"
        description="A four-step funnel — Cart, Shipping, Payment and Confirmation — to model conversions end to end."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Checkout" }]}
      />
      <Container className="py-8 sm:py-10">
        <Stepper active={active} />
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0">{children}</div>
          <OrderSummary active={active} />
        </div>
      </Container>
    </>
  );
}
