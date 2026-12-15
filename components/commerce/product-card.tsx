"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { AddToCartButton } from "./add-to-cart-button";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <Link
        href={`/store/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-muted"
        data-attr="product-image-link"
        aria-label={product.name}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge ? (
          <Badge variant="primary" className="absolute left-3 top-3 shadow-sm">
            {product.badge}
          </Badge>
        ) : null}
        {!product.inStock ? (
          <div className="absolute inset-0 flex items-center justify-center bg-background/60 text-sm font-medium">
            Out of stock
          </div>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-muted-foreground">{product.category}</p>
        <Link
          href={`/store/${product.slug}`}
          className="mt-1 font-semibold leading-tight hover:underline"
        >
          {product.name}
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {product.tagline}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <StarRating value={product.rating} readOnly size="sm" />
          <span className="text-xs text-muted-foreground">
            ({product.reviewCount})
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            ) : null}
          </div>
          <AddToCartButton product={product} size="sm" label="Add" />
        </div>
      </div>
    </Card>
  );
}
