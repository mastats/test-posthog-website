"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
} from "lucide-react";
import {
  Card,
  Button,
  buttonVariants,
  Input,
  Separator,
  Skeleton,
} from "@/components/ui";
import { useCart } from "@/components/providers/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { useMounted } from "@/lib/hooks";
import { products } from "@/data/products";
import { cn, formatPrice, pluralize } from "@/lib/utils";

const TAX_RATE = 0.08;

export default function CartPage() {
  const { items, updateQuantity, removeItem, addItem, subtotal } = useCart();
  const { toast } = useToast();
  const mounted = useMounted();
  const [promo, setPromo] = React.useState("");

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const count = items.reduce((n, i) => n + i.quantity, 0);

  const fillDemoCart = () => {
    addItem(products[0], 1, products[0].colors?.[0]);
    addItem(products[1], 1);
    addItem(products[4], 2);
    toast({
      title: "Demo cart filled",
      description: "Three sample products added — carry on to checkout.",
      variant: "success",
    });
  };

  const applyPromo = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = promo.trim().toUpperCase();
    if (!code) {
      toast({ title: "Enter a promo code first", variant: "warning" });
      return;
    }
    if (code === "NEBULA20") {
      toast({
        title: "Promo applied",
        description: "NEBULA20 — 20% off (demo only).",
        variant: "success",
      });
    } else {
      toast({
        title: "That code did not work",
        description: `“${code}” is not a valid promo code.`,
        variant: "error",
      });
    }
    setPromo("");
  };

  if (!mounted) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-44 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-5 p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <ShoppingBag className="h-8 w-8" />
        </span>
        <div>
          <h2 className="text-xl font-semibold">Your cart is empty</h2>
          <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
            Add a few products to walk through the full checkout funnel — or let us
            drop some in for you.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button onClick={fillDemoCart} data-attr="fill-demo-cart">
            <Sparkles className="h-4 w-4" />
            Fill demo cart
          </Button>
          <Link
            href="/store"
            className={cn(buttonVariants({ variant: "outline" }))}
            data-attr="cart-browse-store"
          >
            Browse the store
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Review your cart</h2>
        <span className="text-sm text-muted-foreground">
          {count} {pluralize(count, "item")}
        </span>
      </div>

      {/* Line items */}
      <Card className="divide-y">
        {items.map((item) => {
          const { product, quantity, variant } = item;
          const lineTotal = product.price * quantity;
          return (
            <div
              key={product.id + (variant ?? "")}
              className="flex gap-4 p-4 sm:p-5"
            >
              <Link
                href={`/store/${product.slug}`}
                data-attr="cart-item-image"
                className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border bg-muted"
                aria-label={product.name}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      href={`/store/${product.slug}`}
                      data-attr="cart-item-title"
                      className="font-medium leading-tight hover:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {product.category}
                      {variant ? ` · ${variant}` : ""}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {formatPrice(product.price)} each
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold tabular-nums">
                    {formatPrice(lineTotal)}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-lg border">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${product.name}`}
                      data-attr="cart-qty-decrease"
                      data-product={product.slug}
                      disabled={quantity <= 1}
                      onClick={() =>
                        updateQuantity(product.id, quantity - 1, variant)
                      }
                      className="inline-flex h-9 w-9 items-center justify-center rounded-l-lg transition-colors hover:bg-muted disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span
                      className="w-10 text-center text-sm font-semibold tabular-nums"
                      aria-live="polite"
                      data-attr="cart-qty-value"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${product.name}`}
                      data-attr="cart-qty-increase"
                      data-product={product.slug}
                      disabled={quantity >= 10}
                      onClick={() =>
                        updateQuantity(product.id, quantity + 1, variant)
                      }
                      className="inline-flex h-9 w-9 items-center justify-center rounded-r-lg transition-colors hover:bg-muted disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    data-attr="cart-item-remove"
                    data-product={product.slug}
                    onClick={() => {
                      removeItem(product.id, variant);
                      toast({
                        title: "Removed from cart",
                        description: product.name,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </Card>

      {/* Promo + totals */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <h3 className="flex items-center gap-2 text-sm font-medium">
            <Tag className="h-4 w-4 text-primary" />
            Have a promo code?
          </h3>
          <form
            onSubmit={applyPromo}
            name="promo-form"
            data-attr="promo-form"
            className="mt-3 flex gap-2"
          >
            <Input
              name="promo"
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              placeholder="e.g. NEBULA20"
              aria-label="Promo code"
              data-attr="promo-input"
              autoComplete="off"
            />
            <Button type="submit" variant="outline" data-attr="apply-promo">
              Apply
            </Button>
          </form>
          <p className="mt-2 text-xs text-muted-foreground">
            Try{" "}
            <button
              type="button"
              onClick={() => setPromo("NEBULA20")}
              data-attr="promo-autofill"
              className="font-medium text-primary hover:underline"
            >
              NEBULA20
            </button>{" "}
            for a demo discount.
          </p>
        </Card>

        <Card className="p-5">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="font-medium tabular-nums">{formatPrice(subtotal)}</dd>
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
          <Separator className="my-3" />
          <div className="flex items-center justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-lg font-bold tabular-nums">
              {formatPrice(total)}
            </span>
          </div>
        </Card>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/store"
          data-attr="continue-shopping"
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          <ArrowLeft className="h-4 w-4" />
          Continue shopping
        </Link>
        <Link
          href="/checkout/shipping"
          data-attr="continue-to-shipping"
          className={cn(buttonVariants({ size: "lg" }), "sm:min-w-56")}
        >
          Continue to shipping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
