"use client";

import { useState } from "react";
import Link from "next/link";
import posthog from "posthog-js";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import {
  Accordion,
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  Input,
  Select,
  Textarea,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { faqs } from "@/data/site";

interface ContactState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: ContactState = {
  name: "",
  email: "",
  subject: "sales",
  message: "",
};

const quickWays = [
  {
    id: "chat",
    icon: MessageCircle,
    title: "Live chat",
    description: "Typically replies in a few minutes.",
    action: "Start a chat",
  },
  {
    id: "email",
    icon: Mail,
    title: "Email us",
    description: "hello@nebula.example",
    action: "Compose email",
  },
  {
    id: "call",
    icon: Phone,
    title: "Call sales",
    description: "Mon–Fri, 9am–6pm GMT.",
    action: "See number",
  },
];

const details = [
  {
    icon: MapPin,
    label: "Head office",
    lines: ["48 Nebula Street", "London, EC2A 4NE", "United Kingdom"],
    href: undefined as string | undefined,
    linkLabel: undefined as string | undefined,
  },
  {
    icon: Phone,
    label: "Phone",
    lines: ["+44 20 7946 0958"],
    href: "tel:+442079460958",
    linkLabel: "Call now",
  },
  {
    icon: Mail,
    label: "Email",
    lines: ["hello@nebula.example"],
    href: "mailto:hello@nebula.example",
    linkLabel: "Send email",
  },
];

const hours = [
  { day: "Monday – Friday", time: "9:00 – 18:00" },
  { day: "Saturday", time: "10:00 – 16:00" },
  { day: "Sunday", time: "Closed" },
];

export default function ContactPage() {
  const { toast } = useToast();
  const [form, setForm] = useState<ContactState>(initialForm);
  const [consent, setConsent] = useState(false);

  const update =
    (key: keyof ContactState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) {
      toast({
        title: "Please agree to be contacted",
        description: "Tick the consent box so we can reply.",
        variant: "warning",
      });
      return;
    }
    posthog.capture("contact_form_submitted", { subject: form.subject });
    setForm(initialForm);
    setConsent(false);
    toast({
      title: "Message sent",
      description: "Thanks — we will reply within one business day.",
      variant: "success",
    });
  }

  return (
    <>
      <PageHeader
        title="Contact"
        description="Questions, feedback or a partnership idea? Reach out through the form, drop by the office, or find quick answers below."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Section>
        {/* Quick ways to reach us */}
        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          {quickWays.map((w) => {
            const Icon = w.icon;
            return (
              <div
                key={w.id}
                role="button"
                tabIndex={0}
                data-attr={`quick-contact-${w.id}`}
                onClick={() =>
                  toast({
                    title: w.title,
                    description: w.description,
                    variant: "info",
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toast({ title: w.title, description: w.description, variant: "info" });
                  }
                }}
                className="group cursor-pointer rounded-xl border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-semibold">{w.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{w.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {w.action}
                </span>
              </div>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: contact form */}
          <Card>
            <CardHeader>
              <CardTitle>Send us a message</CardTitle>
              <CardDescription>
                Fill out the form and the right team will get back to you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form id="contact-form" name="contact" onSubmit={onSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="contact-name" required>
                    <Input
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Jane Doe"
                      required
                    />
                  </Field>
                  <Field label="Email" htmlFor="contact-email" required>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      placeholder="jane@company.com"
                      required
                    />
                  </Field>
                </div>

                <Field label="Subject" htmlFor="contact-subject">
                  <Select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={update("subject")}
                    data-attr="contact-subject"
                  >
                    <option value="sales">Sales enquiry</option>
                    <option value="support">Product support</option>
                    <option value="partnership">Partnership</option>
                    <option value="press">Press &amp; media</option>
                    <option value="other">Something else</option>
                  </Select>
                </Field>

                <Field label="Message" htmlFor="contact-message" required>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="How can we help?"
                    required
                  />
                </Field>

                <label className="flex items-start gap-3 text-sm">
                  <Checkbox
                    id="contact-consent"
                    name="consent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5"
                    data-attr="contact-consent"
                  />
                  <span className="text-muted-foreground">
                    I agree to be contacted about my enquiry and accept the{" "}
                    <Link
                      href="/about#privacy"
                      className="text-primary hover:underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      privacy policy
                    </Link>
                    .
                  </span>
                </label>

                <div className="flex flex-wrap items-center gap-2">
                  <Button type="submit" data-attr="submit-contact">
                    <Send className="h-4 w-4" /> Send message
                  </Button>
                  <Button
                    type="reset"
                    variant="ghost"
                    data-attr="clear-contact"
                    onClick={() => {
                      setForm(initialForm);
                      setConsent(false);
                    }}
                  >
                    Clear
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Right: office info, hours, map, FAQ */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold">Office details</h3>
              <ul className="mt-4 space-y-4">
                {details.map((d) => {
                  const Icon = d.icon;
                  return (
                    <li key={d.label} className="flex gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{d.label}</p>
                        {d.lines.map((line) => (
                          <p key={line} className="text-sm text-muted-foreground">
                            {line}
                          </p>
                        ))}
                        {d.href ? (
                          <a
                            href={d.href}
                            className="mt-0.5 inline-block text-sm font-medium text-primary hover:underline"
                            data-attr={`contact-${d.label.toLowerCase()}-link`}
                          >
                            {d.linkLabel}
                          </a>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <Clock className="h-4 w-4 text-primary" /> Office hours
              </h3>
              <dl className="mt-4 space-y-2 text-sm">
                {hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between">
                    <dt className="text-muted-foreground">{h.day}</dt>
                    <dd className="font-medium">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <Badge variant="success" className="mt-4">
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> Open now
              </Badge>
            </Card>

            {/* Map embed in a rounded border */}
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b p-4">
                <h3 className="flex items-center gap-2 font-semibold">
                  <MapPin className="h-4 w-4 text-primary" /> Find us
                </h3>
                <a
                  href="https://www.openstreetmap.org/?mlat=51.5&mlon=-0.12#map=13/51.5/-0.12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  data-attr="open-full-map"
                >
                  Larger map <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                title="Map showing the Nebula head office in London"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-0.16,51.48,-0.08,51.52&layer=mapnik&marker=51.5,-0.12"
                loading="lazy"
                className="h-72 w-full border-0"
              />
              <p className="border-t px-4 py-3 text-xs text-muted-foreground">
                Map data © OpenStreetMap contributors.
              </p>
            </Card>

            {/* Small FAQ */}
            <div>
              <h3 className="mb-3 font-semibold">Frequently asked</h3>
              <Accordion
                type="single"
                items={faqs.slice(0, 4).map((f, i) => ({
                  title: f.question,
                  content: f.answer,
                  defaultOpen: i === 0,
                }))}
              />
              <Alert variant="default" className="mt-4">
                Still stuck? Browse the{" "}
                <Link href="/docs" className="text-primary hover:underline">
                  documentation
                </Link>{" "}
                or email{" "}
                <a
                  href="mailto:support@nebula.example"
                  className="text-primary hover:underline"
                >
                  support@nebula.example
                </a>
                .
              </Alert>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
