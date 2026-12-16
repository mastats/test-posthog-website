"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import posthog from "posthog-js";
import {
  ArrowUpRight,
  Clock,
  FileText,
  Filter,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  TrendingUp,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { Badge, Button, Card, Input, Select } from "@/components/ui";
import { ProductCard } from "@/components/commerce/product-card";
import { useClickOutside } from "@/lib/hooks";
import { products } from "@/data/products";
import { moreNav, primaryNav } from "@/data/nav";
import { cn } from "@/lib/utils";

interface SearchPage {
  label: string;
  href: string;
  description: string;
}

const searchablePages: SearchPage[] = [
  { label: "Home", href: "/", description: "The Nebula landing page and overview." },
  ...[...primaryNav, ...moreNav].map((n) => ({
    label: n.label,
    href: n.href,
    description: n.description ?? `The ${n.label} page.`,
  })),
];

const trending = ["ui kit", "icons", "dashboard", "3d", "fonts", "motion"];

type SortKey = "relevance" | "name" | "price-asc" | "price-desc" | "rating";

interface Suggestion {
  type: "product" | "page";
  label: string;
}

function typeChipClass(active: boolean) {
  return cn(
    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
    active
      ? "border-primary bg-primary/10 text-primary"
      : "border-border bg-background text-muted-foreground hover:bg-muted"
  );
}

function PageResultCard({ page }: { page: SearchPage }) {
  return (
    <Link
      href={page.href}
      data-attr="page-result"
      className="group flex items-start gap-3 rounded-xl border bg-card p-4 shadow-sm transition-colors hover:border-primary/40"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <FileText className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 font-semibold">
          {page.label}
          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
        </p>
        <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
          {page.description}
        </p>
        <p className="mt-1 truncate text-xs text-muted-foreground/70">{page.href}</p>
      </div>
    </Link>
  );
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [types, setTypes] = useState({ products: true, pages: true });
  const [sort, setSort] = useState<SortKey>("relevance");
  const [recent, setRecent] = useState<string[]>(["ui kit", "icons", "dashboard"]);

  const formRef = useClickOutside<HTMLFormElement>(() => setOpen(false));

  const q = query.trim().toLowerCase();
  const hasQuery = q.length > 0;

  const matchedProducts = useMemo(() => {
    if (!q) return [];
    const list = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
    const sorted = [...list];
    switch (sort) {
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return sorted;
  }, [q, sort]);

  const matchedPages = useMemo(() => {
    if (!q) return [];
    return searchablePages.filter(
      (p) =>
        p.label.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }, [q]);

  const suggestions: Suggestion[] = useMemo(() => {
    if (!q) return [];
    return [
      ...matchedProducts.slice(0, 4).map((p) => ({ type: "product" as const, label: p.name })),
      ...matchedPages.slice(0, 3).map((p) => ({ type: "page" as const, label: p.label })),
    ];
  }, [q, matchedProducts, matchedPages]);

  const showProducts = types.products && matchedProducts.length > 0;
  const showPages = types.pages && matchedPages.length > 0;
  const nothing = hasQuery && !showProducts && !showPages;

  function commit(term?: string) {
    const t = (term ?? query).trim();
    setOpen(false);
    if (!t) return;
    posthog.capture("search_submitted", {
      query_length: t.length,
      from_suggestion: term !== undefined,
      sort,
    });
    setQuery(t);
    setRecent((prev) =>
      [t, ...prev.filter((r) => r.toLowerCase() !== t.toLowerCase())].slice(0, 6)
    );
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    commit();
  }

  const removeRecent = (term: string) =>
    setRecent((prev) => prev.filter((r) => r !== term));

  return (
    <>
      <PageHeader
        title="Search"
        description="Search products, pages and docs with live suggestions, type filters, sorting and recent searches."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />

      <Section>
        {/* Search bar with autocomplete dropdown */}
        <form ref={formRef} onSubmit={onSubmit} className="relative" role="search">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                name="q"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpen(true);
                }}
                onFocus={() => setOpen(true)}
                placeholder="Search products, pages, docs…"
                aria-label="Search"
                autoComplete="off"
                data-attr="search-input"
                className="h-12 pl-11 pr-10 text-base"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  data-attr="clear-search"
                  onClick={() => {
                    setQuery("");
                    setOpen(false);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>
            <Button type="submit" size="lg" data-attr="search-submit">
              <Search className="h-4 w-4" /> Search
            </Button>
          </div>

          {open ? (
            <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg">
              {q ? (
                suggestions.length > 0 ? (
                  <ul className="max-h-80 overflow-y-auto p-1">
                    {suggestions.map((s, i) => (
                      <li key={`${s.type}-${i}`}>
                        <button
                          type="button"
                          data-attr="search-suggestion"
                          onClick={() => commit(s.label)}
                          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-muted"
                        >
                          {s.type === "product" ? (
                            <ShoppingBag className="h-4 w-4 shrink-0 text-muted-foreground" />
                          ) : (
                            <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                          )}
                          <span className="flex-1 truncate">{s.label}</span>
                          <Badge variant="outline" className="shrink-0 capitalize">
                            {s.type}
                          </Badge>
                        </button>
                      </li>
                    ))}
                    <li className="mt-1 border-t pt-1">
                      <button
                        type="button"
                        data-attr="search-all"
                        onClick={() => commit()}
                        className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-medium text-primary transition-colors hover:bg-muted"
                      >
                        <Search className="h-4 w-4" /> Search for “{query}”
                      </button>
                    </li>
                  </ul>
                ) : (
                  <div className="p-4 text-sm text-muted-foreground">
                    No suggestions for “{query}”.
                  </div>
                )
              ) : (
                <div className="p-2">
                  {recent.length > 0 ? (
                    <>
                      <p className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Recent
                      </p>
                      {recent.slice(0, 5).map((r) => (
                        <button
                          key={r}
                          type="button"
                          data-attr="recent-suggestion"
                          onClick={() => commit(r)}
                          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-muted"
                        >
                          <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
                          <span className="flex-1 truncate">{r}</span>
                        </button>
                      ))}
                    </>
                  ) : null}
                  <p className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Trending
                  </p>
                  {trending.map((t) => (
                    <button
                      key={t}
                      type="button"
                      data-attr="trending-suggestion"
                      onClick={() => commit(t)}
                      className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-muted"
                    >
                      <TrendingUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="flex-1 truncate">{t}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : null}
        </form>

        {/* Controls: type filters + sort */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <Filter className="h-4 w-4" /> Filter
            </span>
            <button
              type="button"
              aria-pressed={types.products}
              data-attr="filter-products"
              onClick={() => setTypes((t) => ({ ...t, products: !t.products }))}
              className={typeChipClass(types.products)}
            >
              <ShoppingBag className="h-4 w-4" /> Products
              <Badge variant={types.products ? "primary" : "default"}>
                {matchedProducts.length}
              </Badge>
            </button>
            <button
              type="button"
              aria-pressed={types.pages}
              data-attr="filter-pages"
              onClick={() => setTypes((t) => ({ ...t, pages: !t.pages }))}
              className={typeChipClass(types.pages)}
            >
              <FileText className="h-4 w-4" /> Pages
              <Badge variant={types.pages ? "primary" : "default"}>
                {matchedPages.length}
              </Badge>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="sort"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
            >
              <SlidersHorizontal className="h-4 w-4" /> Sort
            </label>
            <Select
              id="sort"
              name="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              data-attr="sort-results"
              className="w-48"
            >
              <option value="relevance">Relevance</option>
              <option value="name">Name A–Z</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </Select>
          </div>
        </div>

        {/* Recent searches */}
        {recent.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" /> Recent
            </span>
            {recent.map((r) => (
              <span
                key={r}
                className="inline-flex items-center gap-1 rounded-full border bg-background py-1 pl-3 pr-1 text-sm"
              >
                <button
                  type="button"
                  data-attr="recent-search"
                  onClick={() => commit(r)}
                  className="transition-colors hover:text-primary"
                >
                  {r}
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${r} from recent searches`}
                  data-attr="remove-recent"
                  onClick={() => removeRecent(r)}
                  className="rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <button
              type="button"
              data-attr="clear-recent"
              onClick={() => setRecent([])}
              className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Clear all
            </button>
          </div>
        ) : null}

        {/* Results */}
        <div className="mt-8">
          {!hasQuery ? (
            <Card className="flex flex-col items-center justify-center gap-4 p-12 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Search className="h-7 w-7" />
              </span>
              <div>
                <h2 className="text-lg font-semibold">Search Nebula</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Find products, pages and docs. Try one of these:
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {trending.map((t) => (
                  <button
                    key={t}
                    type="button"
                    data-attr="trending-term"
                    onClick={() => commit(t)}
                    className="rounded-full border bg-background px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Card>
          ) : nothing ? (
            <Card className="flex flex-col items-center justify-center gap-4 p-12 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Search className="h-7 w-7" />
              </span>
              <div>
                <h2 className="text-lg font-semibold">No results for “{query}”</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {!types.products && !types.pages
                    ? "Turn on at least one filter to see results."
                    : "Try different keywords, or reset your filters."}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button
                  variant="outline"
                  data-attr="reset-filters"
                  onClick={() => setTypes({ products: true, pages: true })}
                >
                  Reset filters
                </Button>
                <Button
                  variant="ghost"
                  data-attr="clear-query"
                  onClick={() => setQuery("")}
                >
                  Clear search
                </Button>
              </div>
            </Card>
          ) : (
            <div className="space-y-10">
              {showProducts ? (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold">Products</h2>
                    <Badge variant="default">{matchedProducts.length}</Badge>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {matchedProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                </section>
              ) : null}

              {showPages ? (
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold">Pages</h2>
                    <Badge variant="default">{matchedPages.length}</Badge>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {matchedPages.map((p) => (
                      <PageResultCard key={p.href} page={p} />
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
