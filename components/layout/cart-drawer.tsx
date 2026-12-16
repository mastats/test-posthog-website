"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import posthog from "posthog-js";
import { useCart } from "@/components/providers/cart-provider";
import { Drawer } from "@/components/ui/drawer";
import { buttonVariants } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    count,
    clear,
  } = useCart();

  return (
    <Drawer
      open={isOpen}
      onClose={closeCart}
      side="right"
      title={`Your cart (${count})`}
      footer={
        items.length > 0 ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => {
                posthog.capture("checkout_started", {
                  item_count: count,
                  subtotal,
                });
                closeCart();
              }}
              className={cn(buttonVariants({ size: "lg" }), "w-full")}
              data-attr="cart-checkout"
            >
              Checkout
            </Link>
            <button
              type="button"
              onClick={clear}
              className="w-full text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Clear cart
            </button>
          </div>
        ) : null
      }
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          <p className="mt-4 font-medium">Your cart is empty</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Add a few things to see them here.
          </p>
          <Link
            href="/store"
            onClick={closeCart}
            className={cn(buttonVariants({ variant: "outline" }), "mt-4")}
          >
            Browse the store
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.product.id + (item.variant ?? "")} className="flex gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.product.image}
                alt={item.product.name}
                className="h-16 w-16 shrink-0 rounded-md border object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {item.product.name}
                </p>
                {item.variant ? (
                  <p className="text-xs text-muted-foreground">{item.variant}</p>
                ) : null}
                <p className="text-sm text-muted-foreground">
                  {formatPrice(item.product.price)}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1, item.variant)
                    }
                    className="rounded border p-1 transition-colors hover:bg-muted"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-6 text-center text-sm tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1, item.variant)
                    }
                    className="rounded border p-1 transition-colors hover:bg-muted"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Remove ${item.product.name}`}
                onClick={() => {
                  posthog.capture("cart_item_removed", {
                    product_id: item.product.id,
                    product_name: item.product.name,
                    quantity: item.quantity,
                    variant: item.variant,
                  });
                  removeItem(item.product.id, item.variant);
                }}
                className="self-start rounded p-1 text-muted-foreground transition-colors hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
