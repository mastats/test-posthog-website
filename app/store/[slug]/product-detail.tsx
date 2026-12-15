"use client";

import * as React from "react";
import {
  Check,
  Download,
  FileText,
  Heart,
  MessageSquare,
  Minus,
  Plus,
  RefreshCw,
  Share2,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Breadcrumbs,
  Input,
  Separator,
  StarRating,
  Tabs,
  Textarea,
} from "@/components/ui";
import { Container } from "@/components/layout/container";
import { Section, SectionHeading } from "@/components/layout/section";
import { ProductCard } from "@/components/commerce/product-card";
import { AddToCartButton } from "@/components/commerce/add-to-cart-button";
import { useToast } from "@/components/providers/toast-provider";
import { products } from "@/data/products";
import { cn, formatPrice, pluralize } from "@/lib/utils";
import type { Product } from "@/lib/types";

const highlights = [
  "Instant digital download",
  "Commercial license for unlimited projects",
  "Lifetime free updates",
  "Organized, production-ready source files",
  "Light and dark variants included",
  "Works with Figma, Sketch and code",
];

const sampleReviews = [
  {
    id: "r1",
    author: "Maya Rodriguez",
    role: "Product Designer",
    avatar: "/avatars/a01.svg",
    rating: 5,
    date: "2 weeks ago",
    text: "Genuinely saved me days of work. The files are tidy, well named, and the tokens map straight onto our codebase. Easily worth it.",
  },
  {
    id: "r2",
    author: "Daniel Okafor",
    role: "Frontend Engineer",
    avatar: "/avatars/a02.svg",
    rating: 4,
    date: "1 month ago",
    text: "Great quality overall. I docked a star only because I wanted a couple more dark-mode presets, but support replied fast when I asked.",
  },
  {
    id: "r3",
    author: "Priya Sharma",
    role: "Design Lead",
    avatar: "/avatars/a03.svg",
    rating: 5,
    date: "2 months ago",
    text: "Our whole team standardized on this. The consistency across components is excellent and onboarding new designers got noticeably easier.",
  },
];

const shippingRows = [
  { label: "Delivery", value: "Instant download after checkout" },
  { label: "License", value: "Commercial — unlimited projects" },
  { label: "File formats", value: "SVG, PNG and editable source files" },
  { label: "Updates", value: "Free lifetime updates" },
  { label: "Refunds", value: "30-day money-back guarantee" },
];

export function ProductDetail({ product }: { product: Product }) {
  const { toast } = useToast();
  const [activeImage, setActiveImage] = React.useState(
    product.images[0] ?? product.image
  );
  const [selectedVariant, setSelectedVariant] = React.useState<string | undefined>(
    product.colors?.[0]
  );
  const [quantity, setQuantity] = React.useState(1);
  const [wishlisted, setWishlisted] = React.useState(false);

  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  const related = React.useMemo(() => {
    const sameCategory = products.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    const others = products.filter(
      (p) => p.category !== product.category && p.id !== product.id
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  const handleShare = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
      toast({
        title: "Link copied",
        description: "Product link copied to your clipboard.",
        variant: "info",
      });
    } catch {
      toast({ title: "Could not copy link", variant: "error" });
    }
  };

  const toggleWishlist = () => {
    setWishlisted((w) => !w);
    toast({
      title: wishlisted ? "Removed from wishlist" : "Saved to wishlist",
      description: product.name,
      variant: wishlisted ? "default" : "success",
    });
  };

  return (
    <>
      <Container className="py-8 sm:py-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Store", href: "/store" },
            { label: product.name },
          ]}
          className="mb-6"
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: image gallery */}
          <div className="animate-fade-in">
            <div className="relative aspect-square overflow-hidden rounded-xl border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImage}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              {product.badge ? (
                <Badge
                  variant="primary"
                  className="absolute left-4 top-4 shadow-sm"
                >
                  {product.badge}
                </Badge>
              ) : null}
            </div>
            <div
              className="mt-4 flex flex-wrap gap-3"
              role="group"
              aria-label="Product images"
            >
              {product.images.map((src, i) => {
                const selected = activeImage === src;
                return (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    data-attr="product-thumbnail"
                    data-image-index={i}
                    aria-label={`Show image ${i + 1} of ${product.images.length}`}
                    aria-pressed={selected}
                    onClick={() => setActiveImage(src)}
                    className={cn(
                      "relative aspect-square w-20 overflow-hidden rounded-lg border bg-muted transition-all",
                      selected
                        ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : "hover:border-primary/40"
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: product info */}
          <div className="animate-fade-in-up">
            <p className="text-sm font-medium text-muted-foreground">
              {product.category}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <StarRating value={product.rating} readOnly size="sm" showValue />
                <a
                  href="#reviews"
                  className="text-sm text-muted-foreground hover:text-foreground hover:underline"
                  data-attr="scroll-to-reviews"
                >
                  {product.reviewCount}{" "}
                  {pluralize(product.reviewCount, "review")}
                </a>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <span className="inline-flex items-center gap-1.5 text-sm">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    product.inStock ? "bg-success" : "bg-destructive"
                  )}
                />
                {product.inStock ? "In stock" : "Out of stock"}
              </span>
            </div>

            <div className="mt-5 flex items-end gap-3">
              <span className="text-3xl font-bold tracking-tight">
                {formatPrice(product.price, product.currency)}
              </span>
              {product.compareAtPrice ? (
                <>
                  <span className="pb-1 text-lg text-muted-foreground line-through">
                    {formatPrice(product.compareAtPrice, product.currency)}
                  </span>
                  <Badge variant="success" className="mb-1.5">
                    Save {discount}%
                  </Badge>
                </>
              ) : null}
            </div>

            <p className="mt-4 text-muted-foreground">{product.tagline}</p>

            <Separator className="my-6" />

            {/* Variant selector */}
            {product.colors && product.colors.length > 0 ? (
              <div className="mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Variant</span>
                  <span className="text-sm text-muted-foreground">
                    {selectedVariant}
                  </span>
                </div>
                <div
                  className="mt-2 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Choose a variant"
                >
                  {product.colors.map((color) => {
                    const selected = selectedVariant === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        data-attr="product-variant"
                        data-variant={color}
                        aria-pressed={selected}
                        onClick={() => setSelectedVariant(color)}
                        className={cn(
                          "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                          selected
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border hover:bg-muted"
                        )}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Quantity stepper */}
            <div className="mb-6 flex items-center gap-4">
              <span className="text-sm font-medium">Quantity</span>
              <div className="inline-flex items-center rounded-lg border">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  data-attr="quantity-decrease"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-l-lg transition-colors hover:bg-muted disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span
                  className="w-12 text-center text-sm font-semibold tabular-nums"
                  aria-live="polite"
                  data-attr="quantity-value"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  data-attr="quantity-increase"
                  disabled={quantity >= 10}
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-r-lg transition-colors hover:bg-muted disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <AddToCartButton
                product={product}
                quantity={quantity}
                selectedVariant={selectedVariant}
                size="lg"
                className="flex-1"
              />
              <Button
                variant="outline"
                size="icon"
                aria-label={
                  wishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                aria-pressed={wishlisted}
                data-attr="product-wishlist"
                onClick={toggleWishlist}
                className={cn("h-12 w-12", wishlisted && "text-destructive")}
              >
                <Heart className={cn("h-5 w-5", wishlisted && "fill-current")} />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Share this product"
                data-attr="product-share"
                onClick={handleShare}
                className="h-12 w-12"
              >
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Trust rows */}
            <div className="mt-6 grid gap-3 rounded-xl border bg-muted/30 p-4 text-sm sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" />
                Free instant download
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Secure checkout
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-primary" />
                30-day guarantee
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: description / reviews / shipping */}
        <div className="mt-12" id="reviews">
          <Tabs
            variant="line"
            items={[
              {
                id: "description",
                label: "Description",
                icon: <FileText className="h-4 w-4" />,
                content: <DescriptionTab product={product} />,
              },
              {
                id: "reviews",
                label: `Reviews (${product.reviewCount})`,
                icon: <MessageSquare className="h-4 w-4" />,
                content: <ReviewsTab product={product} />,
              },
              {
                id: "shipping",
                label: "Shipping & licensing",
                icon: <Truck className="h-4 w-4" />,
                content: <ShippingTab />,
              },
            ]}
          />
        </div>
      </Container>

      {/* Related products */}
      <Section className="border-t bg-muted/30">
        <SectionHeading
          eyebrow="Keep exploring"
          title="You might also like"
          description="More assets from the Nebula catalog."
          className="mb-8"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>
    </>
  );
}

function DescriptionTab({ product }: { product: Product }) {
  return (
    <div className="max-w-3xl">
      <p className="leading-relaxed text-muted-foreground">
        {product.description}
      </p>
      <h3 className="mt-6 font-semibold">What&rsquo;s included</h3>
      <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-sm">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        {product.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            #{tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function ReviewsTab({ product }: { product: Product }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
      {/* Summary + write a review */}
      <div className="space-y-6">
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <div>
              <StarRating value={Math.round(product.rating)} readOnly size="sm" />
              <p className="mt-1 text-xs text-muted-foreground">
                Based on {product.reviewCount}{" "}
                {pluralize(product.reviewCount, "review")}
              </p>
            </div>
          </div>
        </div>
        <ReviewForm productName={product.name} />
      </div>

      {/* Sample reviews */}
      <div className="space-y-5">
        {sampleReviews.map((review) => (
          <Card key={review.id} className="p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar src={review.avatar} alt={review.author} size="md" />
                <div>
                  <p className="text-sm font-semibold">{review.author}</p>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">{review.date}</span>
            </div>
            <StarRating
              value={review.rating}
              readOnly
              size="sm"
              className="mt-3"
            />
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {review.text}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ReviewForm({ productName }: { productName: string }) {
  const { toast } = useToast();
  const [rating, setRating] = React.useState(0);
  const [name, setName] = React.useState("");
  const [body, setBody] = React.useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Review submitted",
      description: `Thanks for reviewing ${productName}!`,
      variant: "success",
    });
    setRating(0);
    setName("");
    setBody("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      data-attr="review-form"
      name="write-review"
      className="space-y-4 rounded-xl border bg-card p-5"
    >
      <h3 className="font-semibold">Write a review</h3>
      <div>
        <span className="mb-1.5 block text-sm font-medium">Your rating</span>
        <StarRating
          value={rating}
          onChange={setRating}
          size="lg"
          showValue={rating > 0}
        />
      </div>
      <div>
        <label htmlFor="review-name" className="mb-1.5 block text-sm font-medium">
          Name
        </label>
        <Input
          id="review-name"
          name="review-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jane Appleseed"
          data-attr="review-name"
        />
      </div>
      <div>
        <label htmlFor="review-body" className="mb-1.5 block text-sm font-medium">
          Your review
        </label>
        <Textarea
          id="review-body"
          name="review-body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Share what you liked (or didn't)."
          rows={4}
          data-attr="review-body"
        />
      </div>
      <Button type="submit" data-attr="submit-review" className="w-full sm:w-auto">
        Submit review
      </Button>
    </form>
  );
}

function ShippingTab() {
  return (
    <div className="max-w-3xl space-y-6">
      <Alert
        variant="info"
        icon={<Download className="h-5 w-5 text-primary" />}
        title="These are digital goods"
      >
        Nothing ships physically. Your download link appears on the confirmation
        screen and is emailed to you right after checkout.
      </Alert>

      <div className="divide-y rounded-xl border bg-card">
        {shippingRows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
          >
            <span className="text-muted-foreground">{row.label}</span>
            <span className="text-right font-medium">{row.value}</span>
          </div>
        ))}
      </div>

      <ul className="space-y-2 text-sm text-muted-foreground">
        {[
          "Download as many times as you need from your account.",
          "Team and enterprise licenses available at checkout.",
          "Volume discounts applied automatically for 3+ seats.",
        ].map((line) => (
          <li key={line} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}
