"use client";

import { ShoppingCart } from "lucide-react";
import posthog from "posthog-js";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useCart } from "@/components/providers/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import type { Product } from "@/lib/types";

export interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  selectedVariant?: string;
  label?: React.ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  showIcon?: boolean;
}

export function AddToCartButton({
  product,
  quantity = 1,
  selectedVariant,
  label = "Add to cart",
  variant = "primary",
  size = "md",
  className,
  showIcon = true,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const { toast } = useToast();

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      disabled={!product.inStock}
      data-attr="add-to-cart"
      data-product={product.slug}
      onClick={() => {
        addItem(product, quantity, selectedVariant);
        posthog.capture("product_added_to_cart", {
          product_id: product.id,
          product_name: product.name,
          price: product.price,
          quantity,
          variant: selectedVariant,
        });
        toast({
          title: "Added to cart",
          description: product.name,
          variant: "success",
        });
      }}
    >
      {showIcon ? <ShoppingCart className="h-4 w-4" /> : null}
      {product.inStock ? label : "Out of stock"}
    </Button>
  );
}
