import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Flag,
  FileText,
  Info,
  Layers,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeading } from "@/components/layout/section";
import {
  Alert,
  Avatar,
  Badge,
  Card,
  Separator,
  TBody,
  TD,
  TH,
  THead,
  TR,
  Table,
  buttonVariants,
} from "@/components/ui";
import { team } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "About",
  description:
    "What Nebula is — a fictional brand — and the real reason this site exists: a rich surface for testing product analytics like autocapture, web analytics, session replay, heatmaps, funnels and feature flags.",
};

/* -------------------------------------------------------------------------- */
/*  Capability matrix — what each area of the site is built to exercise        */
/* -------------------------------------------------------------------------- */

interface Capability {
  icon: LucideIcon;
  name: string;
  exercises: string;
  links: { label: string; href: string }[];
}

const capabilities: Capability[] = [
  {
    icon: MousePointerClick,
    name: "Autocapture",
    exercises:
      "Every clickable permutation — buttons, links, inputs, images and non-semantic elements, each clearly labelled.",
    links: [
      { label: "Autocapture Lab", href: "/autocapture-lab" },
      { label: "Store", href: "/store" },
    ],
  },
  {
    icon: BarChart3,
    name: "Web analytics",
    exercises:
      "A deep, multi-page navigation with dynamic routes, so pageviews, entry/exit pages and paths have real structure.",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Docs", href: "/docs" },
    ],
  },
  {
    icon: Video,
    name: "Session replay",
    exercises:
      "Rich forms, validation, modals and a component playground — plenty of interaction to record and watch back.",
    links: [
      { label: "Forms", href: "/forms" },
      { label: "Playground", href: "/playground" },
    ],
  },
  {
    icon: Target,
    name: "Heatmaps",
    exercises:
      "Dense, content-heavy pages full of images and controls, so click and scroll maps have something to paint.",
    links: [
      { label: "Gallery", href: "/gallery" },
      { label: "Media", href: "/media" },
    ],
  },
  {
    icon: TrendingUp,
    name: "Funnels",
    exercises:
      "A realistic browse → product → cart → checkout flow you can model as a multi-step conversion funnel.",
    links: [
      { label: "Store", href: "/store" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    icon: Flag,
    name: "Feature flags",
    exercises:
      "Stable ids and placeholder UI ready to be flag-gated or experimented on once your library is wired up.",
    links: [{ label: "Dashboard", href: "/dashboard" }],
  },
];

/* -------------------------------------------------------------------------- */
/*  A quick map of the site for multi-page navigation                          */
/* -------------------------------------------------------------------------- */

const explore: { href: string; title: string; description: string }[] = [
  { href: "/store", title: "Store", description: "Catalog, filters, product pages and cart." },
  { href: "/gallery", title: "Gallery", description: "A dense wall of clickable images." },
  { href: "/media", title: "Media", description: "Video and audio players with custom controls." },
  { href: "/playground", title: "Playground", description: "Every interactive component in one place." },
  { href: "/dashboard", title: "Dashboard", description: "Charts, tables and embeddable widgets." },
  { href: "/forms", title: "Forms", description: "Every input type and multi-step validation." },
  { href: "/blog", title: "Blog", description: "Articles on dynamic [slug] routes." },
  { href: "/docs", title: "Docs", description: "Nested, multi-page documentation." },
  { href: "/autocapture-lab", title: "Autocapture Lab", description: "The full click-tracking test matrix." },
];

/* -------------------------------------------------------------------------- */
/*  Placeholder legal / company sections (linked from the footer)              */
/* -------------------------------------------------------------------------- */

const placeholderSections: {
  id: string;
  icon: LucideIcon;
  title: string;
  body: string;
}[] = [
  {
    id: "careers",
    icon: Users,
    title: "Careers",
    body:
      "Nebula is fictional, so there are no real roles to apply for. In a production site this section would list open positions, each a navigable route and a conversion funnel of its own — a great surface for tracking apply-button clicks.",
  },
  {
    id: "privacy",
    icon: ShieldCheck,
    title: "Privacy",
    body:
      "This demo collects nothing: no analytics library is installed and no form here submits to a server. When you add tracking, the checkout and account flows mark sensitive fields with ph-no-capture so they are excluded from capture by design.",
  },
  {
    id: "terms",
    icon: FileText,
    title: "Terms",
    body:
      "Placeholder terms of service. Nothing on this site is a real product, purchase or contract — the store checkout exists only to model a realistic funnel. Use the site freely to evaluate your analytics tooling.",
  },
  {
    id: "cookies",
    icon: Info,
    title: "Cookies",
    body:
      "No cookies are set for analytics today. Once you install a library through its setup wizard, this is where a real cookie banner and consent controls would live — themselves worth tracking for opt-in and opt-out rates.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About"
        description="Nebula is a fictional brand with a very real job: giving your product-analytics tools a rich, varied surface to track."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        actions={
          <Link
            href="/autocapture-lab"
            className={cn(buttonVariants({ variant: "outline" }))}
            data-attr="about-goto-lab"
          >
            <MousePointerClick className="h-4 w-4" />
            Open the Lab
          </Link>
        }
      />

      {/* Intro: the fiction and the real purpose */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 sm:p-8">
            <Badge variant="secondary" className="mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              The fiction
            </Badge>
            <h2 className="text-xl font-bold tracking-tight">Meet Nebula</h2>
            <p className="mt-3 text-muted-foreground">
              Nebula is an invented &ldquo;all-in-one creative platform&rdquo; — a
              tidy brand wrapped around a store, a gallery, a blog, docs, a
              dashboard and an account area. The copy, products and testimonials
              are all made up. None of it is for sale, and nothing you click
              charges a card or sends an email.
            </p>
            <p className="mt-3 text-muted-foreground">
              The fiction exists only to make the pages feel real, so the events
              your tools capture look like events from an actual product.
            </p>
          </Card>

          <Card className="p-6 sm:p-8">
            <Badge variant="primary" className="mb-3">
              <BarChart3 className="h-3.5 w-3.5" />
              The real purpose
            </Badge>
            <h2 className="text-xl font-bold tracking-tight">
              A product-analytics test site
            </h2>
            <p className="mt-3 text-muted-foreground">
              This site is a sandbox for evaluating web and product analytics. It
              is deliberately packed with varied, clearly-labelled interactive
              elements — the kind of surface autocapture, session replay and
              heatmaps need to show what they can do.
            </p>
            <p className="mt-3 text-muted-foreground">
              No tracking library is installed yet. Add one with its setup wizard,
              then click your way through every page and watch the data arrive.
            </p>
          </Card>
        </div>
      </Section>

      {/* Capability matrix */}
      <Section className="border-y bg-muted/30">
        <SectionHeading
          eyebrow="A surface for everything"
          title="What this site exercises"
          description="Each analytics capability maps to a part of the site built specifically to stress it."
          className="mb-8"
        />
        <Card className="overflow-hidden p-0">
          <Table>
            <THead>
              <TR>
                <TH>Capability</TH>
                <TH>What it exercises</TH>
                <TH>Where to look</TH>
              </TR>
            </THead>
            <TBody>
              {capabilities.map((c) => {
                const Icon = c.icon;
                return (
                  <TR key={c.name}>
                    <TD className="align-top">
                      <div className="flex items-center gap-2 font-medium">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="h-4 w-4" />
                        </span>
                        {c.name}
                      </div>
                    </TD>
                    <TD className="max-w-md align-top text-muted-foreground">
                      {c.exercises}
                    </TD>
                    <TD className="align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {c.links.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            data-attr="about-capability-link"
                            data-capability={c.name}
                            className="inline-flex items-center gap-1 rounded-md border bg-background px-2 py-1 text-xs font-medium transition-colors hover:border-primary/40 hover:text-primary"
                          >
                            {l.label}
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        ))}
                      </div>
                    </TD>
                  </TR>
                );
              })}
            </TBody>
          </Table>
        </Card>
      </Section>

      {/* Explore the site — multi-page navigation */}
      <Section>
        <SectionHeading
          eyebrow="Get around"
          title="Explore the site"
          description="A deep nav is the point — more routes mean richer web-analytics paths and funnels."
          className="mb-8"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {explore.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              data-attr="about-explore-link"
              data-route={e.href}
              className="group flex items-start gap-3 rounded-xl border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
            >
              <Layers className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="font-semibold">{e.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{e.description}</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section className="border-y bg-muted/30">
        <SectionHeading
          eyebrow="The (fictional) team"
          title="Faces behind Nebula"
          description="Invented people, real avatars — more images and links for your tools to notice."
          className="mb-8"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <Card key={member.name} className="flex flex-col items-center p-6 text-center">
              <Avatar src={member.avatar} alt={member.name} size="xl" />
              <h3 className="mt-4 font-semibold">{member.name}</h3>
              <p className="text-sm text-primary">{member.role}</p>
              <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Placeholder legal / company sections (footer anchor targets) */}
      <Section>
        <SectionHeading
          eyebrow="Company & legal"
          title="The small print"
          description="Short placeholder copy for the links in the footer. Each heading is an in-page anchor target."
          className="mb-8"
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {placeholderSections.map((s) => {
            const Icon = s.icon;
            return (
              <Card key={s.id} id={s.id} className="scroll-mt-24 p-6">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <a
                    href={`#${s.id}`}
                    aria-label={`Link to ${s.title}`}
                    className="ml-auto text-xs font-medium text-muted-foreground hover:text-primary"
                  >
                    #{s.id}
                  </a>
                </div>
                <Separator className="my-4" />
                <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Final note */}
      <Section className="pt-0">
        <Alert
          variant="info"
          icon={<ShieldCheck className="h-5 w-5 text-primary" />}
          title="No tracking is installed yet"
        >
          This is an independent demo site, built only to exercise product-analytics
          tooling. It is <strong>not affiliated with, endorsed by, or connected to
          PostHog</strong> or any analytics vendor. Nothing here collects data today —
          install your library with its setup wizard, then come back and start clicking.
        </Alert>
      </Section>
    </>
  );
}
