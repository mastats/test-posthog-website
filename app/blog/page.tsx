"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  LayoutGrid,
  List,
  Mail,
  Search,
  Tag,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import {
  Avatar,
  Badge,
  Button,
  buttonVariants,
  Card,
  Input,
  Pagination,
  Select,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { blogPosts, blogTags } from "@/data/blog";
import { cn, formatDate, pluralize } from "@/lib/utils";
import type { BlogPost } from "@/lib/types";

const PAGE_SIZE = 4;

type SortKey = "newest" | "oldest" | "shortest";
type ViewMode = "grid" | "list";

export default function BlogPage() {
  const { toast } = useToast();
  const [activeTag, setActiveTag] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");
  const [view, setView] = useState<ViewMode>("grid");
  const [page, setPage] = useState(1);

  const featured = blogPosts[0];
  const isDefault = activeTag === "All" && query.trim() === "";
  const showFeatured = isDefault;

  const sorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = blogPosts.filter((post) => {
      const matchesTag = activeTag === "All" || post.tags.includes(activeTag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.name.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
    return [...matched].sort((a, b) => {
      if (sort === "oldest")
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sort === "shortest") return a.readingMinutes - b.readingMinutes;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }, [activeTag, query, sort]);

  const gridSource = showFeatured
    ? sorted.filter((p) => p.slug !== featured.slug)
    : sorted;

  const pageCount = Math.max(1, Math.ceil(gridSource.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * PAGE_SIZE;
  const pagePosts = gridSource.slice(start, start + PAGE_SIZE);

  function selectTag(tag: string) {
    setActiveTag(tag);
    setPage(1);
  }

  function onSearch(value: string) {
    setQuery(value);
    setPage(1);
  }

  function clearFilters() {
    setActiveTag("All");
    setQuery("");
    setSort("newest");
    setPage(1);
  }

  function onSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");
    toast({
      title: "You're subscribed!",
      description: `We'll send new posts to ${email}.`,
      variant: "success",
    });
    form.reset();
  }

  return (
    <>
      <PageHeader
        title="Blog"
        description="Field notes on product analytics, instrumentation, and building interfaces that are easy to measure. Filter, search, and open a post to see autocapture at work."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <Section>
        {showFeatured ? <FeaturedCard post={featured} /> : null}

        {/* Toolbar */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="relative w-full sm:max-w-xs"
          >
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              name="q"
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search articles…"
              aria-label="Search articles"
              data-attr="blog-search"
              className="pl-9"
            />
          </form>

          <div className="flex items-center gap-2">
            <label htmlFor="blog-sort" className="sr-only">
              Sort articles
            </label>
            <Select
              id="blog-sort"
              name="sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortKey);
                setPage(1);
              }}
              aria-label="Sort articles"
              data-attr="blog-sort"
              className="w-[11rem]"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="shortest">Shortest read</option>
            </Select>

            <div
              className="flex items-center rounded-md border p-0.5"
              role="group"
              aria-label="View mode"
            >
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                data-attr="blog-view-grid"
                onClick={() => setView("grid")}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded transition-colors",
                  view === "grid"
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={view === "list"}
                data-attr="blog-view-list"
                onClick={() => setView("list")}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded transition-colors",
                  view === "list"
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Tag filter */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <Tag className="h-4 w-4" />
            Topics
          </span>
          {blogTags.map((tag) => (
            <button
              key={tag}
              type="button"
              data-attr="blog-tag-filter"
              data-tag={tag}
              aria-pressed={activeTag === tag}
              onClick={() => selectTag(tag)}
              className={cn(
                "rounded-full border px-3 py-1 text-sm transition-colors",
                activeTag === tag
                  ? "border-primary bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Result meta */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {gridSource.length === 0
              ? "No articles found"
              : `Showing ${start + 1}–${start + pagePosts.length} of ${gridSource.length} ${pluralize(gridSource.length, "article")}`}
          </p>
          {!isDefault ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              data-attr="blog-clear-filters"
            >
              <X className="h-4 w-4" />
              Clear filters
            </Button>
          ) : null}
        </div>

        {/* Posts */}
        {gridSource.length === 0 ? (
          <Card className="flex flex-col items-center justify-center p-12 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Search className="h-5 w-5" />
            </span>
            <p className="mt-4 font-medium">No articles match your filters</p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Try a different topic or search term — or reset to see everything.
            </p>
            <Button
              variant="outline"
              className="mt-5"
              onClick={clearFilters}
              data-attr="blog-empty-reset"
            >
              Reset filters
            </Button>
          </Card>
        ) : view === "grid" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pagePosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {pagePosts.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </div>
        )}

        {pageCount > 1 ? (
          <div className="mt-10 flex justify-center">
            <Pagination
              page={safePage}
              pageCount={pageCount}
              onPageChange={setPage}
            />
          </div>
        ) : null}
      </Section>

      {/* Newsletter */}
      <Section className="border-t bg-muted/30">
        <Card className="mx-auto max-w-2xl p-8 text-center">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Mail className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-xl font-bold tracking-tight">
            Get new posts in your inbox
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            One email when we publish something new. No spam, unsubscribe
            anytime.
          </p>
          <form
            onSubmit={onSubscribe}
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <Input
              id="newsletter-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              aria-label="Email address"
              data-attr="blog-newsletter-email"
              autoComplete="email"
            />
            <Button type="submit" data-attr="blog-newsletter-subscribe">
              Subscribe
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </Card>
      </Section>
    </>
  );
}

function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <Card className="group mb-10 animate-fade-in-up overflow-hidden lg:grid lg:grid-cols-2">
      <Link
        href={`/blog/${post.slug}`}
        aria-label={post.title}
        data-attr="blog-featured-cover"
        className="relative block aspect-[16/10] overflow-hidden bg-muted lg:aspect-auto lg:h-full"
      >
        <img
          src={post.cover}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge variant="primary" className="absolute left-4 top-4 shadow-sm">
          Featured
        </Badge>
      </Link>
      <div className="flex flex-col justify-center p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors hover:text-primary"
            data-attr="blog-featured-title"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 text-muted-foreground">{post.excerpt}</p>
        <div className="mt-6 flex items-center gap-3">
          <Avatar src={post.author.avatar} alt={post.author.name} size="md" />
          <div className="text-sm">
            <p className="font-medium">{post.author.name}</p>
            <p className="flex items-center gap-2 text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(post.date)}
              </span>
              <span aria-hidden="true">&middot;</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readingMinutes} min read
              </span>
            </p>
          </div>
        </div>
        <div className="mt-6">
          <Link
            href={`/blog/${post.slug}`}
            className={cn(buttonVariants({ variant: "primary" }))}
            data-attr="blog-featured-read"
          >
            Read article
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Card>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Card className="group flex animate-fade-in-up flex-col overflow-hidden transition-shadow hover:shadow-md">
      <Link
        href={`/blog/${post.slug}`}
        aria-label={post.title}
        data-attr="blog-card-cover"
        className="relative block aspect-[16/9] overflow-hidden bg-muted"
      >
        <img
          src={post.cover}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-tight">
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors hover:text-primary"
            data-attr="blog-card-title"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t pt-4">
          <div className="flex items-center gap-2">
            <Avatar src={post.author.avatar} alt={post.author.name} size="sm" />
            <span className="text-xs font-medium">{post.author.name}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            {post.readingMinutes} min
          </span>
        </div>
      </div>
    </Card>
  );
}

function PostRow({ post }: { post: BlogPost }) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-md sm:flex-row">
      <Link
        href={`/blog/${post.slug}`}
        aria-label={post.title}
        data-attr="blog-row-cover"
        className="relative block aspect-[16/9] shrink-0 overflow-hidden bg-muted sm:aspect-auto sm:w-60"
      >
        <img
          src={post.cover}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-tight">
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors hover:text-primary"
            data-attr="blog-row-title"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Avatar src={post.author.avatar} alt={post.author.name} size="sm" />
            <span className="font-medium text-foreground">
              {post.author.name}
            </span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(post.date)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readingMinutes} min read
          </span>
          <Link
            href={`/blog/${post.slug}`}
            className="ml-auto inline-flex items-center gap-1 font-medium text-primary hover:underline"
            data-attr="blog-row-read"
          >
            Read
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
