import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section, SectionHeading } from "@/components/layout/section";
import {
  Avatar,
  Badge,
  Breadcrumbs,
  buttonVariants,
  Card,
  Separator,
} from "@/components/ui";
import { blogPosts, getPost } from "@/data/blog";
import { cn, formatDate } from "@/lib/utils";
import type { BlogPost, ContentBlock } from "@/lib/types";
import { PostInteractions } from "./post-interactions";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.cover],
    },
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      post: p,
      shared: p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3)
    .map((x) => x.post);

  return (
    <article>
      {/* Hero */}
      <header className="border-b bg-muted/30">
        <Container className="py-8 sm:py-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
            className="mb-6"
          />
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                data-attr="post-tag-link"
              >
                <Badge variant="primary">
                  <Tag className="h-3 w-3" />
                  {tag}
                </Badge>
              </Link>
            ))}
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {post.excerpt}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex items-center gap-3">
              <Avatar
                src={post.author.avatar}
                alt={post.author.name}
                size="lg"
              />
              <div>
                <p className="font-semibold">{post.author.name}</p>
                <p className="text-sm text-muted-foreground">
                  {post.author.role}
                </p>
              </div>
            </div>
            <Separator
              orientation="vertical"
              className="hidden h-10 sm:block"
            />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readingMinutes} min read
              </span>
            </div>
          </div>
        </Container>
      </header>

      {/* Cover */}
      <Container className="pt-8">
        <div className="overflow-hidden rounded-2xl border bg-muted">
          <img
            src={post.cover}
            alt={post.title}
            className="aspect-[2/1] w-full object-cover"
          />
        </div>
      </Container>

      {/* Body */}
      <Container className="py-10">
        <div className="mx-auto max-w-3xl">
          <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-headings:tracking-tight prose-a:text-primary prose-blockquote:border-l-primary prose-img:rounded-xl">
            {post.content.map((block, i) => (
              <ContentBlockView key={i} block={block} />
            ))}
          </div>

          <Separator className="my-10" />

          <PostInteractions title={post.title} shareUrl={`/blog/${post.slug}`} />
        </div>
      </Container>

      {/* Related */}
      {related.length > 0 ? (
        <Section className="border-t bg-muted/30">
          <div className="mb-8 flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Keep reading" title="Related posts" />
            <Link
              href="/blog"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "hidden sm:inline-flex"
              )}
              data-attr="post-all-articles"
            >
              All articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <RelatedCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* Back */}
      <Container className="pb-16 pt-4">
        <Link
          href="/blog"
          className={cn(buttonVariants({ variant: "ghost" }))}
          data-attr="post-back-to-blog"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all posts
        </Link>
      </Container>
    </article>
  );
}

function ContentBlockView({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "heading":
      return <h2>{block.text}</h2>;
    case "paragraph":
      return <p>{block.text}</p>;
    case "quote":
      return (
        <blockquote>
          <p>{block.text}</p>
          {block.cite ? (
            <cite className="block text-sm not-italic text-muted-foreground">
              &mdash; {block.cite}
            </cite>
          ) : null}
        </blockquote>
      );
    case "list":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure>
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            className="w-full rounded-xl border bg-muted"
          />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    case "code":
      return (
        <pre>
          <code>{block.code}</code>
        </pre>
      );
    default:
      return null;
  }
}

function RelatedCard({ post }: { post: BlogPost }) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <Link
        href={`/blog/${post.slug}`}
        aria-label={post.title}
        data-attr="related-post-cover"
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
        <h3 className="mt-3 font-semibold leading-tight">
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors hover:text-primary"
            data-attr="related-post-title"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center gap-2 border-t pt-4">
          <Avatar src={post.author.avatar} alt={post.author.name} size="sm" />
          <span className="text-xs font-medium">{post.author.name}</span>
          <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            {post.readingMinutes} min
          </span>
        </div>
      </div>
    </Card>
  );
}
