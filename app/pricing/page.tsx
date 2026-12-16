"use client";

import * as React from "react";
import Link from "next/link";
import posthog from "posthog-js";
import {
  ArrowRight,
  Check,
  X,
  Sparkles,
  Zap,
  Rocket,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  Star,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeading } from "@/components/layout/section";
import {
  Card,
  Badge,
  Button,
  buttonVariants,
  Switch,
  Accordion,
  Table,
  THead,
  TBody,
  TR,
  TH,
  TD,
  Avatar,
  StarRating,
  Tooltip,
  Separator,
} from "@/components/ui";
import { pricingPlans, faqs, testimonials } from "@/data/site";
import { cn } from "@/lib/utils";

const planIcons: Record<string, typeof Sparkles> = {
  starter: Sparkles,
  pro: Zap,
  scale: Rocket,
};

type Cell = string | boolean;
interface ComparisonRow {
  feature: string;
  starter: Cell;
  pro: Cell;
  scale: Cell;
}

const comparison: ComparisonRow[] = [
  { feature: "Projects", starter: "3", pro: "Unlimited", scale: "Unlimited" },
  { feature: "Asset storage", starter: "1 GB", pro: "100 GB", scale: "1 TB" },
  { feature: "Analytics", starter: "Basic", pro: "Advanced", scale: "Advanced" },
  { feature: "Support", starter: "Community", pro: "Priority", scale: "Dedicated" },
  { feature: "Custom domains", starter: false, pro: true, scale: true },
  { feature: "Team roles", starter: false, pro: true, scale: true },
  { feature: "SSO & SAML", starter: false, pro: false, scale: true },
  { feature: "Audit logs", starter: false, pro: false, scale: true },
  { feature: "Uptime SLA", starter: false, pro: false, scale: "99.9%" },
];

function ComparisonCell({ value }: { value: Cell }) {
  if (value === true)
    return <Check className="mx-auto h-4 w-4 text-success" aria-label="Included" />;
  if (value === false)
    return (
      <X
        className="mx-auto h-4 w-4 text-muted-foreground/50"
        aria-label="Not included"
      />
    );
  return <span className="text-sm font-medium">{value}</span>;
}

export default function PricingPage() {
  const [annual, setAnnual] = React.useState(false);

  return (
    <>
      <PageHeader
        title="Pricing"
        description="Simple, transparent plans. Toggle billing, compare features and start a (pretend) checkout — every control here is a tracking target."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        actions={
          <a
            href="mailto:sales@example.com?subject=Nebula%20pricing"
            className={cn(buttonVariants({ variant: "outline" }))}
            data-attr="pricing-header-contact-sales"
          >
            <MessageCircle className="h-4 w-4" />
            Talk to sales
          </a>
        }
      />

      <Section>
        {/* Billing toggle */}
        <div className="mb-10 flex flex-col items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border bg-card p-1.5 shadow-sm">
            <button
              type="button"
              data-attr="billing-monthly"
              onClick={() => setAnnual(false)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                !annual
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <Switch
              checked={annual}
              onCheckedChange={setAnnual}
              id="billing-cycle"
              aria-label="Toggle annual billing"
              data-attr="billing-switch"
            />
            <button
              type="button"
              data-attr="billing-annual"
              onClick={() => setAnnual(true)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                annual
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual
            </button>
            <Tooltip content="Annual plans are billed once a year for a 20% saving.">
              <Badge variant="success">Save 20%</Badge>
            </Tooltip>
          </div>
          <p className="text-sm text-muted-foreground">
            {annual
              ? "Billed annually — roughly two months free."
              : "Billed monthly. Switch to annual to save."}{" "}
            <a
              href="#compare"
              className="font-medium text-primary hover:underline"
              data-attr="jump-to-comparison"
            >
              Compare all features
            </a>
          </p>
        </div>

        {/* Plan cards */}
        <div className="grid gap-6 pt-3 md:grid-cols-3">
          {pricingPlans.map((plan) => {
            const Icon = planIcons[plan.id] ?? Sparkles;
            const price = annual ? plan.annual : plan.monthly;
            const highlighted = Boolean(plan.highlighted);
            return (
              <Card
                key={plan.id}
                className={cn(
                  "relative flex flex-col p-6 transition-shadow hover:shadow-md",
                  highlighted && "shadow-md ring-2 ring-primary"
                )}
              >
                {plan.badge ? (
                  <Badge
                    variant="primary"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 shadow-sm"
                  >
                    <Sparkles className="h-3 w-3" />
                    {plan.badge}
                  </Badge>
                ) : null}

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {plan.description}
                </p>

                <div className="mt-5 flex items-end gap-1.5">
                  <span className="text-4xl font-bold tracking-tight">
                    {price === 0 ? "Free" : `$${price}`}
                  </span>
                  {price !== 0 ? (
                    <span className="mb-1.5 text-sm text-muted-foreground">
                      /mo
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 h-4 text-xs text-muted-foreground">
                  {price === 0
                    ? "Free forever"
                    : annual
                      ? "per month, billed annually"
                      : "per month, billed monthly"}
                </p>

                <Link
                  href="/checkout"
                  data-attr={`select-plan-${plan.id}`}
                  data-plan={plan.id}
                  onClick={() =>
                    posthog.capture("plan_selected", {
                      plan_id: plan.id,
                      billing_cycle: annual ? "annual" : "monthly",
                      price,
                    })
                  }
                  className={cn(
                    buttonVariants({
                      variant: highlighted ? "primary" : "outline",
                    }),
                    "mt-5 w-full"
                  )}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Separator className="my-6" />

                <ul className="space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          All prices in USD. No card required to start — this is a demo.
        </p>
      </Section>

      {/* Feature comparison */}
      <Section id="compare" className="scroll-mt-20 border-t bg-muted/30">
        <SectionHeading
          align="center"
          eyebrow="Compare"
          title="Every feature, side by side"
          description="A classic comparison table — a dense grid of cells for autocapture and heatmaps to chew on."
          className="mb-10"
        />
        <Card className="overflow-hidden">
          <Table>
            <THead>
              <TR>
                <TH className="w-1/3">Feature</TH>
                <TH className="text-center">Starter</TH>
                <TH className="text-center">
                  <span className="inline-flex items-center gap-1.5">
                    Pro
                    <Badge variant="primary">Popular</Badge>
                  </span>
                </TH>
                <TH className="text-center">Scale</TH>
              </TR>
            </THead>
            <TBody>
              {comparison.map((row) => (
                <TR key={row.feature}>
                  <TD className="font-medium">{row.feature}</TD>
                  <TD className="text-center">
                    <ComparisonCell value={row.starter} />
                  </TD>
                  <TD className="bg-primary/5 text-center">
                    <ComparisonCell value={row.pro} />
                  </TD>
                  <TD className="text-center">
                    <ComparisonCell value={row.scale} />
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
      </Section>

      {/* Testimonials */}
      <Section>
        <SectionHeading
          align="center"
          eyebrow="Loved by teams"
          title="Trusted by fictional companies everywhere"
          className="mb-10"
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

      {/* FAQ */}
      <Section className="border-t bg-muted/30">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Questions, answered"
              description="Each row is a real <button> that expands — handy for testing click and toggle events."
            />
            <div className="mt-6 flex flex-col gap-2">
              <a
                href="mailto:support@example.com"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                data-attr="faq-email-support"
              >
                <HelpCircle className="h-4 w-4" />
                Still stuck? Email support
              </a>
              <Link
                href="/docs/faq"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                data-attr="faq-read-docs"
              >
                <ArrowRight className="h-4 w-4" />
                Read the full FAQ in the docs
              </Link>
            </div>
          </div>
          <Accordion
            type="single"
            items={faqs.map((f, i) => ({
              title: f.question,
              content: f.answer,
              defaultOpen: i === 0,
            }))}
          />
        </div>
      </Section>

      {/* Enterprise callout */}
      <Section>
        <Card className="flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-lg font-semibold">Need something custom?</h3>
              <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                Enterprise plans add custom contracts, security reviews, SSO and a
                dedicated success manager. Let&rsquo;s talk.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:sales@example.com?subject=Enterprise%20plan"
              className={cn(buttonVariants({ variant: "outline" }))}
              data-attr="enterprise-contact-sales"
            >
              Contact sales
            </a>
            <Link
              href="/checkout"
              className={cn(buttonVariants())}
              data-attr="enterprise-start-checkout"
            >
              Start free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Card>
      </Section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-accent py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <Badge className="mb-4 bg-white/15 text-white">
            <Star className="h-3.5 w-3.5" />
            14-day trial, no card
          </Badge>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Pick a plan and run the checkout funnel
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            The whole point: click through to a multi-step checkout and watch the
            conversion events line up.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/checkout"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-medium text-primary shadow-sm transition-transform hover:scale-[1.02]"
              data-attr="pricing-cta-start-checkout"
            >
              Go to checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/store"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/30 px-6 font-medium text-white transition-colors hover:bg-white/10"
              data-attr="pricing-cta-browse-store"
            >
              Browse the store
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
