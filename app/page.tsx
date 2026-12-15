import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  FileText,
  Images,
  LayoutDashboard,
  Layers,
  MousePointerClick,
  Palette,
  Sparkles,
  Video,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { Avatar } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { ProductCard } from "@/components/commerce/product-card";
import { products } from "@/data/products";
import { galleryItems } from "@/data/gallery";
import { stats, testimonials, trustedBy } from "@/data/site";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: MousePointerClick,
    title: "Every clickable element",
    description:
      "Buttons, links, cards, images and clickable divs — in every permutation autocapture cares about.",
  },
  {
    icon: FileText,
    title: "Forms & inputs",
    description:
      "Text, email, selects, checkboxes, radios, sliders, file uploads, multi-step wizards and validation.",
  },
  {
    icon: Video,
    title: "Media & embeds",
    description:
      "HTML5 video and audio with custom controls, plus cross-origin iframe embeds to compare capture.",
  },
  {
    icon: Layers,
    title: "Pages within pages",
    description:
      "Nested layouts and same-origin iframes that embed real routes — structure analytics can read.",
  },
  {
    icon: Boxes,
    title: "Modals & overlays",
    description:
      "Dialogs, drawers, dropdowns, tooltips, popovers and toasts rendered through portals.",
  },
  {
    icon: BarChart3,
    title: "Funnels & dashboards",
    description:
      "A store, a multi-step checkout and a dashboard — realistic flows to model conversions.",
  },
];

const trackedLinks = [
  {
    href: "/autocapture-lab",
    icon: MousePointerClick,
    title: "Autocapture Lab",
    description: "The full click-tracking test matrix.",
  },
  {
    href: "/playground",
    icon: Palette,
    title: "Component Playground",
    description: "Every interactive component in one place.",
  },
  {
    href: "/dashboard",
    icon: LayoutDashboard,
    title: "Dashboard & widgets",
    description: "Charts, tables and embeddable iframes.",
  },
];

export default function HomePage() {
  const featured = products.slice(0, 4);
  const heroImages = galleryItems.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-dots">
        <div className="pointer-events-none absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
        <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-in-up">
            <Badge variant="primary" className="mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              Autocapture-ready demo
            </Badge>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              The all-in-one{" "}
              <span className="text-gradient">creative platform</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Nebula is a fictional product built for one purpose: to give your
              product-analytics tools a rich, varied surface to track. Click
              everything.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/store"
                className={cn(buttonVariants({ size: "lg" }))}
                data-attr="hero-browse-store"
              >
                Browse the store
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                data-attr="hero-view-pricing"
              >
                View pricing
              </Link>
              <Link
                href="/autocapture-lab"
                className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
                data-attr="hero-explore-lab"
              >
                Explore the Lab
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-2">
                {testimonials.slice(0, 4).map((t) => (
                  <Avatar
                    key={t.author}
                    src={t.avatar}
                    alt={t.author}
                    size="sm"
                    className="ring-2 ring-background"
                  />
                ))}
              </div>
              <div className="text-sm">
                <StarRating value={5} readOnly size="sm" />
                <p className="text-muted-foreground">
                  Loved by 48k+ fictional creators
                </p>
              </div>
            </div>
          </div>

          {/* Hero collage */}
          <div className="relative mx-auto hidden h-[420px] w-full max-w-md lg:block">
            <div className="absolute left-0 top-6 w-44 rotate-[-6deg] overflow-hidden rounded-2xl border bg-card shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={heroImages[0]?.src} alt="" className="h-56 w-full object-cover" />
            </div>
            <div className="absolute right-0 top-0 w-40 rotate-[5deg] overflow-hidden rounded-2xl border bg-card shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={heroImages[1]?.src} alt="" className="h-48 w-full object-cover" />
            </div>
            <div className="absolute bottom-0 left-8 w-48 rotate-[3deg] overflow-hidden rounded-2xl border bg-card shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={heroImages[2]?.src} alt="" className="h-44 w-full object-cover" />
            </div>
            <div className="absolute bottom-10 right-4 flex items-center gap-2 rounded-xl border bg-card px-4 py-3 shadow-xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <MousePointerClick className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Event captured</p>
                <p className="text-xs text-muted-foreground">$autocapture</p>
              </div>
            </div>
          </div>
        </Container>

        {/* Trusted-by marquee */}
        <div className="border-t bg-background/50 py-6">
          <div className="relative overflow-hidden">
            <div className="flex w-max animate-marquee gap-12 whitespace-nowrap px-6">
              {[...trustedBy, ...trustedBy].map((name, i) => (
                <span
                  key={i}
                  className="text-lg font-semibold text-muted-foreground/60"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <Section>
        <SectionHeading
          align="center"
          eyebrow="A surface for everything"
          title="Rich enough to test the whole toolkit"
          description="Autocapture, web analytics, session replay, heatmaps, funnels and feature flags — this site exercises them all."
          className="mb-12"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} className="p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {f.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Built to be tracked */}
      <Section className="bg-muted/30">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge className="mb-3">For analytics teams</Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Built to be tracked, not to sell you anything
            </h2>
            <p className="mt-3 text-muted-foreground">
              No analytics library is installed yet — that&rsquo;s intentional.
              Add one with your setup wizard, then open any page and watch the
              events roll in. Start with these:
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {[
                "Stable data-attr hooks on key actions",
                "Opt-out and sensitive-field masking examples",
                "Rage-click and dead-click test targets",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {trackedLinks.map((l) => {
              const Icon = l.icon;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group rounded-xl border bg-card p-5 transition-colors hover:border-primary/40"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-semibold">{l.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {l.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Open
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Featured products */}
      <Section>
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="From the store"
            title="Featured products"
            description="Each card links to a detail page with a gallery, variants and reviews."
          />
          <Link
            href="/store"
            className={cn(buttonVariants({ variant: "outline" }), "hidden sm:inline-flex")}
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      {/* Stats */}
      <Section className="border-y bg-muted/30">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <SectionHeading
          align="center"
          eyebrow="Kind words"
          title="What fictional customers say"
          className="mb-12"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t) => (
            <Card key={t.author} className="flex flex-col p-6">
              <StarRating value={t.rating} readOnly size="sm" />
              <p className="mt-3 flex-1 text-sm leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <Avatar src={t.avatar} alt={t.author} size="sm" />
                <div>
                  <p className="text-sm font-semibold">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Gallery strip */}
      <Section className="bg-muted/30">
        <div className="mb-6 flex items-end justify-between">
          <SectionHeading eyebrow="Gallery" title="A feast of images" />
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Open gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {galleryItems.slice(4, 10).map((g) => (
            <Link
              key={g.id}
              href="/gallery"
              className="aspect-square overflow-hidden rounded-lg border bg-muted"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={g.src}
                alt={g.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </Link>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-accent py-16 text-white sm:py-20">
        <Container className="relative text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to see what your analytics can do?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Install your tracking with the setup wizard, then click your way
            through every page.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/pricing"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-medium text-primary shadow-sm transition-transform hover:scale-[1.02]"
              data-attr="cta-get-started"
            >
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/30 px-6 font-medium text-white transition-colors hover:bg-white/10"
            >
              What is this site?
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
