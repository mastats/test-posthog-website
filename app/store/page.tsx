"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Boxes,
  LayoutGrid,
  Package,
  Search,
  Sparkles,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { ProductCard } from "@/components/commerce/product-card";
import { Button, Card, Input, Pagination, Select, buttonVariants } from "@/components/ui";
import { products, productCategories } from "@/data/products";
import { cn, pluralize } from "@/lib/utils";

const PAGE_SIZE = 8;

type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "name";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top rated" },
  { value: "name", label: "Name: A to Z" },
];

function countForCategory(category: string) {
  if (category === "All") return products.length;
  return products.filter((p) => p.category === category).length;
}

export default function StorePage() {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("All");
  const [sort, setSort] = React.useState<SortKey>("featured");
  const [page, setPage] = React.useState(1);
  const [compact, setCompact] = React.useState(false);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesQuery =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q);
      const matchesCategory = category === "All" || p.category === category;
      return matchesQuery && matchesCategory;
    });

    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return sorted;
  }, [query, category, sort]);

  const total = filtered.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const paged = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );
  const start = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const end = Math.min(currentPage * PAGE_SIZE, total);

  const hasActiveFilters = query.trim() !== "" || category !== "All" || sort !== "featured";

  const resetToFirstPage = () => setPage(1);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setSort("featured");
    setPage(1);
  };

  const surpriseMe = () => {
    const pool = products.filter((p) => p.inStock);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) router.push(`/store/${pick.slug}`);
  };

  return (
    <>
      <PageHeader
        title="Store"
        description="Browse the Nebula catalog of design assets. Search, filter, sort and paginate — every control is a clean autocapture target."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Store" }]}
      />

      <Section>
        {/* Toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <label htmlFor="store-search" className="sr-only">
              Search products
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="store-search"
              name="store-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                resetToFirstPage();
              }}
              placeholder="Search products..."
              data-attr="store-search"
              className="pl-9 pr-9"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                data-attr="store-search-clear"
                onClick={() => {
                  setQuery("");
                  resetToFirstPage();
                }}
                className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            {/* Surprise me — a clickable div (non-standard element) */}
            <div
              role="button"
              tabIndex={0}
              data-attr="store-surprise-me"
              onClick={surpriseMe}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  surpriseMe();
                }
              }}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "cursor-pointer select-none"
              )}
            >
              <Sparkles className="h-4 w-4" />
              Surprise me
            </div>

            {/* Density toggle */}
            <div
              className="inline-flex rounded-md border p-0.5"
              role="group"
              aria-label="Grid density"
            >
              <button
                type="button"
                aria-label="Comfortable grid"
                aria-pressed={!compact}
                data-attr="store-view-comfortable"
                onClick={() => setCompact(false)}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded transition-colors",
                  !compact
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Compact grid"
                aria-pressed={compact}
                data-attr="store-view-compact"
                onClick={() => setCompact(true)}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded transition-colors",
                  compact
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                <Boxes className="h-4 w-4" />
              </button>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="hidden h-4 w-4 text-muted-foreground sm:block" />
              <label htmlFor="store-sort" className="sr-only">
                Sort products
              </label>
              <Select
                id="store-sort"
                name="store-sort"
                value={sort}
                data-attr="store-sort"
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  resetToFirstPage();
                }}
                className="w-44"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div
          className="mt-5 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by category"
        >
          {productCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                data-attr="store-category-filter"
                data-category={cat}
                aria-pressed={active}
                onClick={() => {
                  setCategory(cat);
                  resetToFirstPage();
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:bg-muted"
                )}
              >
                {cat}
                <span
                  className={cn(
                    "text-xs",
                    active ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}
                >
                  {countForCategory(cat)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {total === 0
              ? "No products found"
              : `Showing ${start}–${end} of ${total} ${pluralize(total, "product")}`}
          </p>
          {hasActiveFilters ? (
            <Button
              variant="ghost"
              size="sm"
              data-attr="store-clear-filters"
              onClick={clearFilters}
            >
              <X className="h-4 w-4" />
              Clear filters
            </Button>
          ) : null}
        </div>

        {/* Grid or empty state */}
        {paged.length > 0 ? (
          <>
            <div
              className={cn(
                "mt-5 grid gap-5",
                compact
                  ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                  : "sm:grid-cols-2 lg:grid-cols-3"
              )}
            >
              {paged.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {pageCount > 1 ? (
              <div className="mt-10 flex justify-center">
                <Pagination
                  page={currentPage}
                  pageCount={pageCount}
                  onPageChange={setPage}
                />
              </div>
            ) : null}
          </>
        ) : (
          <Card className="mt-5 flex flex-col items-center justify-center gap-3 p-12 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Package className="h-6 w-6" />
            </span>
            <div>
              <p className="font-semibold">No products match your filters</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different search term or clear the filters to see
                everything.
              </p>
            </div>
            <Button
              variant="outline"
              data-attr="store-empty-clear"
              onClick={clearFilters}
            >
              Clear filters
            </Button>
          </Card>
        )}
      </Section>
    </>
  );
}
