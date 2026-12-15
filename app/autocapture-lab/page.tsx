"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Blocks,
  Code,
  Copy,
  Download,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  Images,
  Layers,
  Lock,
  Mail,
  MousePointerClick,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  ThumbsUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Field,
  Input,
  Radio,
  Select,
  Separator,
  TBody,
  TD,
  TH,
  THead,
  TR,
  Table,
  Textarea,
  buttonVariants,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Section index — every bench is an in-page anchor target                   */
/* -------------------------------------------------------------------------- */

const benches: { id: string; label: string }[] = [
  { id: "buttons", label: "Buttons" },
  { id: "links", label: "Links" },
  { id: "inputs", label: "Inputs & form" },
  { id: "non-semantic", label: "Non-semantic clicks" },
  { id: "images", label: "Images" },
  { id: "data-attributes", label: "Data attributes" },
  { id: "opt-out", label: "Opt-out" },
  { id: "rage-click", label: "Rage click" },
  { id: "dead-click", label: "Dead click" },
  { id: "custom-events", label: "Custom events" },
  { id: "element-chain", label: "Element chain" },
];

/* -------------------------------------------------------------------------- */
/*  Small presentational helpers                                              */
/* -------------------------------------------------------------------------- */

function Bench({
  id,
  icon: Icon,
  title,
  description,
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card id={id} className="scroll-mt-24 p-6 sm:p-7">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            <a
              href={`#${id}`}
              aria-label={`Link to ${title} section`}
              className="text-xs font-medium text-muted-foreground hover:text-primary"
            >
              #{id}
            </a>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <Separator className="my-5" />
      {children}
    </Card>
  );
}

/** A labelled element + a caption explaining what autocapture sees. */
function Specimen({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2 rounded-lg border bg-muted/20 p-4", className)}>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <div className="flex flex-1 flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="text-xs leading-relaxed text-muted-foreground">{children}</p>;
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function AutocaptureLabPage() {
  const { toast } = useToast();

  const [rageCount, setRageCount] = React.useState(0);
  const [rangeValue, setRangeValue] = React.useState(50);
  const [color, setColor] = React.useState("#7c3aed");
  const [liked, setLiked] = React.useState(false);

  const ping = React.useCallback(
    (what: string) =>
      toast({
        title: "Click registered",
        description: `${what} — once a library is installed, this is where an autocapture event fires.`,
        variant: "info",
      }),
    [toast]
  );

  const activate = (fn: () => void) => (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  };

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    toast({
      title: "Form submitted",
      description: `Captured ${Array.from(data.keys()).length} named fields (e.g. "${
        data.get("full-name") || "—"
      }").`,
      variant: "success",
    });
  };

  return (
    <>
      <span id="top" aria-hidden="true" />
      <PageHeader
        title="Autocapture Lab"
        description="The centerpiece test matrix. Every clickable permutation that an autocapture engine cares about — buttons, links, inputs, images, non-semantic elements, opt-outs, rage- and dead-click targets — in one dense page. Click everything."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Autocapture Lab" }]}
        actions={
          <Badge variant="primary">
            <Sparkles className="h-3.5 w-3.5" />
            {benches.length} test benches
          </Badge>
        }
      />

      <Section>
        {/* Top-of-page notice */}
        <Alert
          variant="info"
          icon={<MousePointerClick className="h-5 w-5 text-primary" />}
          title="No analytics library is installed yet"
          className="mb-8"
        >
          That is intentional. Add one with your product-analytics{" "}
          <strong>setup wizard</strong>, then revisit this page and watch the
          events roll in. Nothing here phones home today — every button, link and
          field below is a clean, clearly-labelled target waiting to be captured.
        </Alert>

        {/* Jump nav — a wall of in-page anchors */}
        <nav aria-label="Lab sections" className="mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Jump to a bench
          </p>
          <div className="flex flex-wrap gap-2">
            {benches.map((b) => (
              <a
                key={b.id}
                href={`#${b.id}`}
                data-attr="lab-jump-link"
                data-section={b.id}
                className="inline-flex items-center rounded-full border bg-background px-3 py-1 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-muted"
              >
                {b.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="grid gap-6">
          {/* ---------------------------------------------------------------- */}
          {/*  BUTTONS                                                          */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="buttons"
            icon={MousePointerClick}
            title="Buttons"
            description="Real <button> elements in every shape autocapture has to label — plain text, nested spans, icons, icon-only, disabled, long and empty-ish text."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Specimen label="Plain button">
                <Button data-attr="btn-plain" onClick={() => ping("Plain button")}>
                  Plain button
                </Button>
              </Specimen>

              <Specimen label="Nested <span>">
                <Button data-attr="btn-nested-span" onClick={() => ping("Nested span button")}>
                  <span>Save</span>
                  <span className="text-primary-foreground/70">draft</span>
                </Button>
              </Specimen>

              <Specimen label="Leading icon + text">
                <Button
                  variant="secondary"
                  data-attr="btn-icon-text"
                  onClick={() => ping("Icon + text button")}
                >
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </Specimen>

              <Specimen label="Icon-only (aria-label)">
                <Button
                  size="icon"
                  variant="outline"
                  aria-label="Add to favorites"
                  aria-pressed={liked}
                  data-attr="btn-icon-only-like"
                  onClick={() => setLiked((v) => !v)}
                >
                  <Heart className={cn("h-4 w-4", liked && "fill-destructive text-destructive")} />
                </Button>
                <Note>
                  Icon-only buttons have no text — autocapture falls back to{" "}
                  <code>aria-label</code>.
                </Note>
              </Specimen>

              <Specimen label="Disabled">
                <Button disabled data-attr="btn-disabled">
                  Disabled
                </Button>
                <Note>Disabled buttons do not emit click events.</Note>
              </Specimen>

              <Specimen label="Very long text">
                <Button variant="outline" data-attr="btn-long-text" onClick={() => ping("Long-text button")}>
                  Generate a shareable preview link for this entire project and copy it
                </Button>
                <Note>Long text is usually truncated in the captured label.</Note>
              </Specimen>

              <Specimen label="Emoji only">
                <Button variant="ghost" aria-label="Celebrate" data-attr="btn-emoji" onClick={() => ping("Emoji button")}>
                  <span aria-hidden="true">🎉🚀✨</span>
                </Button>
              </Specimen>

              <Specimen label="Full attribute set" className="sm:col-span-2 lg:col-span-1">
                <Button
                  id="btn-everything"
                  name="primary-cta"
                  title="Carries data-attr, id and name"
                  data-attr="btn-full-attrs"
                  onClick={() => ping("Fully-attributed button")}
                >
                  <Star className="h-4 w-4" />
                  data-attr + id + name
                </Button>
                <Note>
                  <code>data-attr=&quot;btn-full-attrs&quot;</code>,{" "}
                  <code>id</code> and <code>name</code> all travel in the element chain.
                </Note>
              </Specimen>
            </div>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  LINKS                                                            */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="links"
            icon={ExternalLink}
            title="Links"
            description="Internal navigation, external links, in-page anchors, mailto/tel, downloads, and anchors that wrap an image or an entire card."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Specimen label="Internal <Link>">
                <Link
                  href="/store"
                  data-attr="link-internal-store"
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  Go to Store
                </Link>
              </Specimen>

              <Specimen label="External (new tab)">
                <a
                  href="https://posthog.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-attr="link-external-posthog"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  posthog.com
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Specimen>

              <Specimen label="In-page anchor">
                <a
                  href="#top"
                  data-attr="link-anchor-top"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Back to top (#top)
                </a>
              </Specimen>

              <Specimen label="mailto:">
                <a
                  href="mailto:hello@nebula.example?subject=Hello"
                  data-attr="link-mailto"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  hello@nebula.example
                </a>
              </Specimen>

              <Specimen label="tel:">
                <a
                  href="tel:+15551234567"
                  data-attr="link-tel"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  +1 (555) 123-4567
                </a>
              </Specimen>

              <Specimen label="Download">
                <a
                  href="/og.svg"
                  download="nebula-asset.svg"
                  data-attr="link-download"
                  className={cn(buttonVariants({ variant: "subtle", size: "sm" }))}
                >
                  <Download className="h-4 w-4" />
                  Download asset
                </a>
              </Specimen>

              <Specimen label="<Link> wrapping an <img>">
                <Link href="/gallery" data-attr="link-wrapping-img" className="block w-24 overflow-hidden rounded-lg border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/gallery/05.svg"
                    alt="Gallery thumbnail"
                    loading="lazy"
                    className="h-24 w-24 object-cover transition-transform hover:scale-105"
                  />
                </Link>
              </Specimen>

              <Specimen label="<Link> wrapping a whole card" className="sm:col-span-2">
                <Link
                  href="/pricing"
                  data-attr="link-wrapping-card"
                  className="group flex w-full items-center gap-4 rounded-lg border bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Tag className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">See pricing plans</p>
                    <p className="text-sm text-muted-foreground">
                      The whole card is a single clickable link.
                    </p>
                  </div>
                  <ExternalLink className="ml-auto h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </Link>
              </Specimen>
            </div>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  INPUTS & FORM                                                    */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="inputs"
            icon={Send}
            title="Inputs & a real form"
            description="One of every common input type, wrapped in a real <form> with named fields. Submit fires a success toast — great for session replay and form analytics."
          >
            <form onSubmit={onFormSubmit} name="lab-demo-form" data-attr="lab-demo-form">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Text" htmlFor="in-text">
                  <Input id="in-text" name="full-name" type="text" placeholder="Ada Lovelace" />
                </Field>

                <Field label="Email" htmlFor="in-email">
                  <Input id="in-email" name="email" type="email" placeholder="you@example.com" />
                </Field>

                <Field label="Password" htmlFor="in-password" description="Values are masked by replay tools.">
                  <Input id="in-password" name="password" type="password" placeholder="••••••••" />
                </Field>

                <Field label="Number" htmlFor="in-number">
                  <Input id="in-number" name="quantity" type="number" defaultValue={3} min={0} max={99} />
                </Field>

                <Field label="Date" htmlFor="in-date">
                  <Input id="in-date" name="start-date" type="date" />
                </Field>

                <Field label={`Range — ${rangeValue}`} htmlFor="in-range">
                  <input
                    id="in-range"
                    name="budget"
                    type="range"
                    min={0}
                    max={100}
                    value={rangeValue}
                    onChange={(e) => setRangeValue(Number(e.target.value))}
                    data-attr="input-range"
                    className="h-10 w-full cursor-pointer accent-primary"
                  />
                </Field>

                <Field label="Select" htmlFor="in-select">
                  <Select id="in-select" name="plan" defaultValue="pro">
                    <option value="starter">Starter</option>
                    <option value="pro">Pro</option>
                    <option value="scale">Scale</option>
                  </Select>
                </Field>

                <Field label="Color" htmlFor="in-color">
                  <div className="flex items-center gap-3">
                    <input
                      id="in-color"
                      name="brand-color"
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      data-attr="input-color"
                      className="h-10 w-16 cursor-pointer rounded-md border border-input bg-background"
                    />
                    <code className="text-sm text-muted-foreground">{color}</code>
                  </div>
                </Field>

                <Field label="Checkboxes" className="sm:col-span-2">
                  <div className="flex flex-wrap gap-5">
                    {["Autocapture", "Heatmaps", "Session replay"].map((opt, i) => (
                      <label key={opt} className="flex cursor-pointer items-center gap-2 text-sm">
                        <Checkbox name="features" value={opt} defaultChecked={i === 0} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </Field>

                <Field label="Radio group — contact preference" className="sm:col-span-2">
                  <div
                    className="flex flex-wrap gap-5"
                    role="radiogroup"
                    aria-label="Contact preference"
                  >
                    {["Email", "Phone", "No thanks"].map((opt, i) => (
                      <label key={opt} className="flex cursor-pointer items-center gap-2 text-sm">
                        <Radio name="contact-pref" value={opt} defaultChecked={i === 0} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </Field>

                <Field label="Textarea" htmlFor="in-textarea" className="sm:col-span-2">
                  <Textarea
                    id="in-textarea"
                    name="message"
                    placeholder="Tell us what you want to track…"
                    rows={3}
                  />
                </Field>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button type="submit" data-attr="form-submit">
                  <Send className="h-4 w-4" />
                  Submit form
                </Button>
                <Button type="reset" variant="ghost" data-attr="form-reset">
                  Reset
                </Button>
                <Note>Both buttons are real submit/reset types inside the form.</Note>
              </div>
            </form>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  NON-SEMANTIC CLICKS                                              */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="non-semantic"
            icon={Blocks}
            title="Clickable non-semantic elements"
            description="The tricky cases: a div with role=button, a clickable list item, a clickable table row and a clickable span. Each one tests how capture handles elements that are not buttons or links."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Specimen label="<div role=&quot;button&quot;>">
                <div
                  role="button"
                  tabIndex={0}
                  data-attr="div-role-button"
                  onClick={() => ping("div[role=button]")}
                  onKeyDown={activate(() => ping("div[role=button]"))}
                  className={cn(buttonVariants({ variant: "outline" }), "cursor-pointer select-none")}
                >
                  <Blocks className="h-4 w-4" />
                  Clickable div
                </div>
              </Specimen>

              <Specimen label="Clickable <span>">
                <span
                  role="button"
                  tabIndex={0}
                  data-attr="span-clickable"
                  onClick={() => ping("Clickable span")}
                  onKeyDown={activate(() => ping("Clickable span"))}
                  className="cursor-pointer select-none rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground hover:opacity-90"
                >
                  I am a clickable span
                </span>
              </Specimen>

              <Specimen label="Clickable list items" className="sm:col-span-2">
                <ul className="w-full divide-y rounded-lg border">
                  {["Create a project", "Invite a teammate", "Connect a data source"].map((item, i) => (
                    <li
                      key={item}
                      role="button"
                      tabIndex={0}
                      data-attr="list-item-click"
                      data-index={i}
                      onClick={() => ping(`List item: ${item}`)}
                      onKeyDown={activate(() => ping(`List item: ${item}`))}
                      className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm transition-colors hover:bg-muted/50"
                    >
                      <span>{item}</span>
                      <Badge variant="outline">Step {i + 1}</Badge>
                    </li>
                  ))}
                </ul>
              </Specimen>

              <Specimen label="Clickable table rows" className="sm:col-span-2">
                <Table>
                  <THead>
                    <TR>
                      <TH>Event</TH>
                      <TH>Type</TH>
                      <TH className="text-right">Count</TH>
                    </TR>
                  </THead>
                  <TBody>
                    {[
                      { event: "Pageview", type: "auto", count: 1284 },
                      { event: "Button click", type: "auto", count: 642 },
                      { event: "Form submit", type: "auto", count: 97 },
                    ].map((row) => (
                      <TR
                        key={row.event}
                        data-attr="table-row-click"
                        data-event-name={row.event}
                        onClick={() => ping(`Table row: ${row.event}`)}
                        className="cursor-pointer"
                      >
                        <TD className="font-medium">{row.event}</TD>
                        <TD>
                          <Badge variant="secondary">{row.type}</Badge>
                        </TD>
                        <TD className="text-right tabular-nums">{row.count}</TD>
                      </TR>
                    ))}
                  </TBody>
                </Table>
              </Specimen>
            </div>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  IMAGES                                                           */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="images"
            icon={Images}
            title="Images"
            description="A plain clickable image, an image inside a button, an image inside a link, and a clickable background-image div — four ways images show up in the DOM."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Specimen label="Plain clickable <img>">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/gallery/08.svg"
                  alt="A clickable illustration"
                  loading="lazy"
                  role="button"
                  tabIndex={0}
                  data-attr="img-plain-click"
                  onClick={() => ping("Plain <img>")}
                  onKeyDown={activate(() => ping("Plain <img>"))}
                  className="h-28 w-full cursor-pointer rounded-lg border object-cover transition-transform hover:scale-[1.02]"
                />
              </Specimen>

              <Specimen label="<img> inside a <button>">
                <button
                  type="button"
                  aria-label="Open the illustration"
                  data-attr="img-in-button"
                  onClick={() => ping("<img> inside <button>")}
                  className="overflow-hidden rounded-lg border transition-transform hover:scale-[1.02]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/gallery/09.svg" alt="" loading="lazy" className="h-28 w-full object-cover" />
                </button>
              </Specimen>

              <Specimen label="<img> inside an <a>">
                <a
                  href="/gallery/10.svg"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-attr="img-in-anchor"
                  className="block overflow-hidden rounded-lg border transition-transform hover:scale-[1.02]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/gallery/10.svg" alt="Open full illustration in a new tab" loading="lazy" className="h-28 w-full object-cover" />
                </a>
              </Specimen>

              <Specimen label="Background-image div">
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Clickable background image"
                  data-attr="img-background-div"
                  onClick={() => ping("Background-image div")}
                  onKeyDown={activate(() => ping("Background-image div"))}
                  style={{ backgroundImage: "url(/gallery/11.svg)" }}
                  className="flex h-28 w-full cursor-pointer items-end rounded-lg border bg-cover bg-center p-2 transition-transform hover:scale-[1.02]"
                >
                  <Badge variant="default">
                    <ImageIcon className="h-3.5 w-3.5" />
                    bg-image
                  </Badge>
                </div>
              </Specimen>
            </div>
            <Note>
              An <code>&lt;img&gt;</code> has no text, so a captured click on one is
              identified by its <code>alt</code>, <code>src</code> and surrounding
              element chain. A CSS background image is invisible to the DOM entirely —
              only the wrapper div is captured.
            </Note>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  DATA ATTRIBUTES                                                  */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="data-attributes"
            icon={Tag}
            title="Data attributes & identity"
            description="The same button, attributed six different ways. Captions describe how each attribute typically surfaces in a captured event."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Specimen label="data-attr">
                <Button variant="outline" data-attr="demo-data-attr" onClick={() => ping("data-attr")}>
                  Click me
                </Button>
                <Note>
                  <code>data-attr</code> is the default attribute many tools read as the
                  element&apos;s name — the most reliable, stable hook.
                </Note>
              </Specimen>

              <Specimen label="data-ph-capture-attribute-*">
                <Button
                  variant="outline"
                  data-ph-capture-attribute-plan="pro"
                  data-ph-capture-attribute-source="lab"
                  onClick={() => ping("data-ph-capture-attribute-*")}
                >
                  Click me
                </Button>
                <Note>
                  Any <code>data-ph-capture-attribute-foo=&quot;bar&quot;</code> is
                  recorded as a property (<code>foo: &quot;bar&quot;</code>) on the event.
                </Note>
              </Specimen>

              <Specimen label="id">
                <Button variant="outline" id="demo-identified-button" onClick={() => ping("id")}>
                  Click me
                </Button>
                <Note>
                  <code>id</code> is captured as part of the element chain and makes a
                  precise selector for heatmaps and insights.
                </Note>
              </Specimen>

              <Specimen label="name">
                <Button variant="outline" name="newsletter-optin" onClick={() => ping("name")}>
                  Click me
                </Button>
                <Note>
                  <code>name</code> travels in the element chain and is especially useful
                  on form controls.
                </Note>
              </Specimen>

              <Specimen label="aria-label">
                <Button variant="outline" aria-label="Refresh the dashboard" onClick={() => ping("aria-label")}>
                  Click me
                </Button>
                <Note>
                  When there is no visible text, <code>aria-label</code> becomes the
                  readable label for the captured element.
                </Note>
              </Specimen>

              <Specimen label="title">
                <Button variant="outline" title="This tooltip text is captured too" onClick={() => ping("title")}>
                  Click me
                </Button>
                <Note>
                  The <code>title</code> attribute is captured alongside other element
                  properties.
                </Note>
              </Specimen>
            </div>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  OPT-OUT                                                          */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="opt-out"
            icon={ShieldCheck}
            title="Opt-out & sensitive fields"
            description="Everything inside this bench is wrapped in a .ph-no-capture element, so clicks and inputs here should be excluded from autocapture."
          >
            <div className="ph-no-capture space-y-4">
              <Alert
                variant="warning"
                icon={<Lock className="h-5 w-5 text-warning" />}
                title="Excluded from capture"
              >
                This block uses <code>className=&quot;ph-no-capture&quot;</code>. Clicks,
                keystrokes and form values inside it are intentionally dropped — the right
                place for secrets, card numbers and other sensitive input.
              </Alert>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="API token (sensitive)" htmlFor="secret-token">
                  <Input
                    id="secret-token"
                    name="api-token"
                    type="text"
                    placeholder="sk_live_…"
                    defaultValue="sk_live_51H8qExampleSecret"
                  />
                </Field>
                <Field label="Card number (sensitive)" htmlFor="card-number">
                  <Input
                    id="card-number"
                    name="card-number"
                    type="text"
                    inputMode="numeric"
                    placeholder="4242 4242 4242 4242"
                  />
                </Field>
              </div>

              <Button variant="destructive" data-attr="sensitive-save-should-be-ignored">
                <Lock className="h-4 w-4" />
                Save secret (this click is not captured)
              </Button>
            </div>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  RAGE CLICK                                                       */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="rage-click"
            icon={Zap}
            title="Rage-click target"
            description="Click this button fast, several times in a row. Rapid repeated clicks on the same element are the classic rage-click frustration signal."
          >
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button
                size="lg"
                variant="secondary"
                data-attr="rage-click-target"
                onClick={() => setRageCount((c) => c + 1)}
              >
                <Zap className="h-4 w-4" />
                Click me rapidly
              </Button>
              <div className="text-sm text-muted-foreground">
                Clicked <span className="font-semibold text-foreground">{rageCount}</span>{" "}
                time{rageCount === 1 ? "" : "s"} this session.
                {rageCount >= 5 ? (
                  <span className="ml-2 font-medium text-warning">That is rage-click territory.</span>
                ) : null}
              </div>
              {rageCount > 0 ? (
                <Button variant="ghost" size="sm" data-attr="rage-click-reset" onClick={() => setRageCount(0)}>
                  Reset
                </Button>
              ) : null}
            </div>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  DEAD CLICK                                                       */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="dead-click"
            icon={AlertTriangle}
            title="Dead-click target"
            description="This element looks clickable but does nothing. Clicks that produce no DOM change or navigation are logged as dead clicks — a sign of a confusing UI."
          >
            <div className="flex flex-wrap items-center gap-4">
              {/* Deliberately NO onClick, NO href — a dead click target. */}
              <div className="inline-flex cursor-pointer select-none items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm">
                <ThumbsUp className="h-4 w-4" />
                Looks like a button (does nothing)
              </div>
              <span className="cursor-pointer text-sm font-medium text-primary underline">
                Looks like a link (no href)
              </span>
            </div>
            <Alert variant="default" className="mt-4" icon={<AlertTriangle className="h-5 w-5 text-warning" />}>
              Neither element above has a handler or an <code>href</code>. Clicking them
              changes nothing, so a replay/analytics tool records a <strong>dead click</strong>.
            </Alert>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  CUSTOM EVENTS                                                    */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="custom-events"
            icon={Code}
            title="Custom-event-ready"
            description="These buttons carry explicit data-event names and ids. Once a library is installed they are ready for a hand-written posthog.capture('…') call in their onClick."
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { id: "evt-signup", event: "signup_clicked", label: "Sign up", icon: ThumbsUp },
                { id: "evt-upgrade", event: "upgrade_plan_clicked", label: "Upgrade plan", icon: Star },
                { id: "evt-share", event: "project_shared", label: "Share project", icon: Copy },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <Specimen key={b.id} label={`data-event="${b.event}"`}>
                    <Button
                      id={b.id}
                      data-event={b.event}
                      data-attr={b.event.replace(/_/g, "-")}
                      variant="outline"
                      onClick={() =>
                        toast({
                          title: "Ready to capture",
                          description: `posthog.capture('${b.event}') would fire here.`,
                          variant: "info",
                        })
                      }
                    >
                      <Icon className="h-4 w-4" />
                      {b.label}
                    </Button>
                  </Specimen>
                );
              })}
            </div>
            <Alert variant="info" className="mt-4" icon={<Code className="h-5 w-5 text-primary" />}>
              Custom events are the manual counterpart to autocapture. Each button exposes a
              stable <code>data-event</code> you can pass straight to{" "}
              <code>posthog.capture()</code> after installing the library.
            </Alert>
          </Bench>

          {/* ---------------------------------------------------------------- */}
          {/*  ELEMENT CHAIN                                                    */}
          {/* ---------------------------------------------------------------- */}
          <Bench
            id="element-chain"
            icon={Layers}
            title="Element-chain explainer"
            description="A deliberately nested structure. Autocapture records the full chain from the clicked element up through its ancestors — that chain is how events are matched later."
          >
            <section data-chain="section" className="rounded-xl border border-dashed p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                &lt;section data-chain=&quot;section&quot;&gt;
              </p>
              <div data-chain="card" className="rounded-lg border bg-muted/20 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  &lt;div class=&quot;card&quot; data-chain=&quot;card&quot;&gt;
                </p>
                <Button
                  data-chain="button"
                  data-attr="chain-leaf-button"
                  onClick={() => ping("Nested chain button")}
                >
                  <MousePointerClick className="h-4 w-4" />
                  Click this nested button
                </Button>
              </div>
            </section>
            <Note>
              A click here is recorded roughly as{" "}
              <code>button[data-attr=&quot;chain-leaf-button&quot;] &gt; div.card &gt; section</code>
              . The chain captures each ancestor&apos;s tag, classes, <code>data-*</code>{" "}
              attributes and position, so the same button can be identified again even
              without a unique id.
            </Note>
          </Bench>
        </div>

        {/* Footer note */}
        <div className="mt-10 flex items-center justify-between gap-4 rounded-xl border bg-muted/30 p-5">
          <p className="text-sm text-muted-foreground">
            Done exploring? The <Link href="/store" className="font-medium text-primary hover:underline">Store</Link>{" "}
            and <Link href="/playground" className="font-medium text-primary hover:underline">Playground</Link>{" "}
            have even more surfaces to capture.
          </p>
          <a href="#top" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))} data-attr="lab-back-to-top">
            Back to top
          </a>
        </div>
      </Section>
    </>
  );
}
