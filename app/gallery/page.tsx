"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  Maximize,
  Wand2,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeading } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/providers/toast-provider";
import { galleryCategories, galleryItems } from "@/data/gallery";
import { cn, formatNumber } from "@/lib/utils";
import type { GalleryItem } from "@/lib/types";

const PAGE_SIZE = 8;

// Deterministic base like-counts so the UI stays stable between renders.
const BASE_LIKES: Record<string, number> = Object.fromEntries(
  galleryItems.map((item, i) => [item.id, ((i * 53 + 17) % 280) + 36])
);

const exploreLinks = [
  {
    href: "/store",
    title: "Shop the store",
    description: "Products, variants and a cart funnel to track.",
  },
  {
    href: "/blog",
    title: "Read the blog",
    description: "Long-form posts with rich content blocks.",
  },
  {
    href: "/playground",
    title: "Component playground",
    description: "Every interactive component in one place.",
  },
];

export default function GalleryPage() {
  const { toast } = useToast();
  const [category, setCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      category === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === category),
    [category]
  );

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const active =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  // Keyboard support for the lightbox: left = previous, right = next, Esc = close.
  useEffect(() => {
    if (lightboxIndex === null) return;
    const total = filtered.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setLightboxIndex((i) => (i === null ? i : (i + 1) % total));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setLightboxIndex((i) => (i === null ? i : (i - 1 + total) % total));
      } else if (e.key === "Escape") {
        setLightboxIndex(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filtered]);

  function selectCategory(next: string) {
    setCategory(next);
    setVisibleCount(PAGE_SIZE);
  }

  function toggleLike(id: string, title: string) {
    setLiked((prev) => {
      const nowLiked = !prev[id];
      if (nowLiked) {
        toast({
          title: "Added to your likes",
          description: title,
          variant: "success",
        });
      }
      return { ...prev, [id]: nowLiked };
    });
  }

  function likeCount(item: GalleryItem) {
    return BASE_LIKES[item.id] + (liked[item.id] ? 1 : 0);
  }

  const showPrev = () =>
    setLightboxIndex((i) =>
      i === null ? i : (i - 1 + filtered.length) % filtered.length
    );
  const showNext = () =>
    setLightboxIndex((i) => (i === null ? i : (i + 1) % filtered.length));
  const closeLightbox = () => setLightboxIndex(null);

  function shuffle() {
    if (filtered.length === 0) return;
    setLightboxIndex(Math.floor(Math.random() * filtered.length));
  }

  return (
    <>
      <PageHeader
        title="Gallery"
        description="A masonry wall of generated artwork. Every image, like button and lightbox control is a fresh target for autocapture."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />

      <Section>
        {/* Toolbar: category filters + a non-standard clickable control */}
        <div className="mb-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter images by category"
            >
              {galleryCategories.map((c) => {
                const isActive = category === c;
                return (
                  <Button
                    key={c}
                    size="sm"
                    variant={isActive ? "primary" : "outline"}
                    aria-pressed={isActive}
                    data-attr="gallery-filter"
                    data-category={c}
                    onClick={() => selectCategory(c)}
                  >
                    {c}
                  </Button>
                );
              })}
            </div>

            {/* Intentional div[role=button] to exercise non-standard autocapture */}
            <div
              role="button"
              tabIndex={0}
              data-attr="gallery-shuffle"
              onClick={shuffle}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  shuffle();
                }
              }}
              className="inline-flex cursor-pointer select-none items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-sm font-medium shadow-sm transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Wand2 className="h-4 w-4" />
              Surprise me
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {visible.length}
            </span>{" "}
            of{" "}
            <span className="font-medium text-foreground">
              {filtered.length}
            </span>{" "}
            {category === "All" ? "images" : `in ${category}`}
          </p>
        </div>

        {/* Masonry grid via CSS columns */}
        {visible.length > 0 ? (
          <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
            {visible.map((item, i) => {
              const isLiked = !!liked[item.id];
              return (
                <figure
                  key={item.id}
                  className="group mb-4 break-inside-avoid overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow animate-fade-in-up hover:shadow-md"
                >
                  <div className="relative overflow-hidden bg-muted">
                    {/* Base layer: opens the lightbox */}
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(i)}
                      data-attr="gallery-open-image"
                      aria-label={`Open ${item.title} in lightbox`}
                      className="block w-full"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        style={{ aspectRatio: `${item.width} / ${item.height}` }}
                        className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                    {/* Overlay controls: siblings of the image button, never nested */}
                    <div className="pointer-events-none absolute inset-0 flex items-start justify-end p-2">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(i)}
                        data-attr="gallery-expand-image"
                        aria-label={`Expand ${item.title}`}
                        className="pointer-events-auto rounded-md bg-background/80 p-1.5 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity hover:bg-background focus-visible:opacity-100 group-hover:opacity-100"
                      >
                        <Maximize className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 p-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        by {item.author}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleLike(item.id, item.title)}
                      aria-pressed={isLiked}
                      aria-label={
                        isLiked ? `Unlike ${item.title}` : `Like ${item.title}`
                      }
                      data-attr="gallery-like-toggle"
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                        isLiked
                          ? "border-destructive/30 bg-destructive/10 text-destructive"
                          : "border-border text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Heart
                        className={cn("h-3.5 w-3.5", isLiked && "fill-current")}
                      />
                      {formatNumber(likeCount(item))}
                    </button>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed bg-card p-12 text-center">
            <p className="text-sm text-muted-foreground">
              No images in this category yet.
            </p>
          </div>
        )}

        {/* Load more, in batches */}
        {hasMore ? (
          <div className="mt-10 flex justify-center">
            <Button
              variant="outline"
              size="lg"
              data-attr="gallery-load-more"
              onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
            >
              Load more
              <span className="text-muted-foreground">
                ({filtered.length - visible.length} left)
              </span>
            </Button>
          </div>
        ) : null}
      </Section>

      {/* Keep exploring */}
      <Section className="border-t bg-muted/30">
        <SectionHeading
          eyebrow="Keep exploring"
          title="More surfaces to click"
          description="The gallery is just one page. These flows give analytics even more to chew on."
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {exploreLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              data-attr="gallery-explore-link"
              className="group rounded-xl border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
            >
              <h3 className="font-semibold">{l.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {l.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Open
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Lightbox */}
      <Modal
        open={active !== null}
        onClose={closeLightbox}
        size="xl"
        hideClose
        className="bg-background"
      >
        {active ? (
          <div>
            <div className="relative flex items-center justify-center overflow-hidden rounded-lg border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.src}
                alt={active.title}
                className="mx-auto max-h-[68vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={closeLightbox}
                data-attr="lightbox-close"
                aria-label="Close lightbox"
                className="absolute right-2 top-2 z-10 rounded-full bg-background/80 p-2 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-background"
              >
                <X className="h-5 w-5" />
              </button>
              {filtered.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    data-attr="lightbox-prev"
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-background"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    data-attr="lightbox-next"
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-background"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold">{active.title}</h2>
                  <Badge variant="secondary">{active.category}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  by {active.author}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm tabular-nums text-muted-foreground">
                  {(lightboxIndex ?? 0) + 1} / {filtered.length}
                </span>
                <a
                  href={active.src}
                  download
                  data-attr="lightbox-download"
                  onClick={() =>
                    toast({
                      title: "Download started",
                      description: active.title,
                      variant: "info",
                    })
                  }
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
