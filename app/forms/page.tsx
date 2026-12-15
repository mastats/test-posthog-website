"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  Info,
  Lock,
  Mail,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Tag,
  ThumbsUp,
  Upload,
  User,
  Wand2,
  X,
} from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeading } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import {
  Alert,
  Badge,
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  Input,
  Label,
  Progress,
  Radio,
  Select,
  Separator,
  Slider,
  StarRating,
  Switch,
  Textarea,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Shared option data                                                 */
/* ------------------------------------------------------------------ */

const quickNav = [
  { id: "every-input", label: "Every input" },
  { id: "validation", label: "Live validation" },
  { id: "wizard", label: "Multi-step wizard" },
  { id: "engage", label: "Newsletter & survey" },
];

const planOptions = [
  { value: "free", label: "Free" },
  { value: "starter", label: "Starter — $12/mo" },
  { value: "pro", label: "Pro — $29/mo" },
  { value: "enterprise", label: "Enterprise" },
];

const toolOptions = [
  "Analytics",
  "Session replay",
  "Feature flags",
  "Experiments",
  "Surveys",
  "Data warehouse",
  "Webhooks",
];

const interestOptions = [
  { value: "product", label: "Product analytics" },
  { value: "replay", label: "Session replay" },
  { value: "flags", label: "Feature flags" },
  { value: "experiments", label: "Experiments" },
  { value: "surveys", label: "Surveys" },
  { value: "data", label: "Data pipelines" },
];

const contactOptions = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "sms", label: "SMS" },
  { value: "none", label: "Don't contact me" },
];

const roleOptions = [
  { value: "founder", label: "Founder" },
  { value: "pm", label: "Product manager" },
  { value: "engineer", label: "Engineer" },
  { value: "designer", label: "Designer" },
  { value: "marketer", label: "Marketer" },
  { value: "data", label: "Data / analytics" },
];

/* A reusable fieldset shell to keep the big form tidy. */
function FormFieldset({
  legend,
  hint,
  children,
  className,
}: {
  legend: React.ReactNode;
  hint?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("rounded-xl border bg-card p-5 sm:p-6", className)}>
      <legend className="px-1 text-sm font-semibold text-foreground">
        {legend}
      </legend>
      {hint ? (
        <p className="mb-4 mt-1 text-xs text-muted-foreground">{hint}</p>
      ) : (
        <div className="mb-2" />
      )}
      {children}
    </fieldset>
  );
}

/* ------------------------------------------------------------------ */
/*  (1) Every input type                                               */
/* ------------------------------------------------------------------ */

function EveryInputForm() {
  const { toast } = useToast();
  const [color, setColor] = React.useState("#6366f1");
  const [volume, setVolume] = React.useState(60);
  const [showPassword, setShowPassword] = React.useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = (fd.get("fullName") || "there").toString();
    const interests = fd.getAll("interest");
    const plan = (fd.get("plan") || "free").toString();
    toast({
      title: "Form submitted",
      description: `Thanks ${name} — plan “${plan}”, ${interests.length} interest(s) selected.`,
      variant: "success",
    });
  }

  function handleReset() {
    setColor("#6366f1");
    setVolume(60);
    setShowPassword(false);
    toast({
      title: "Form reset",
      description: "Every field returned to its default.",
      variant: "info",
    });
  }

  return (
    <form
      id="every-input-form"
      name="every-input-form"
      data-attr="every-input-form"
      onSubmit={handleSubmit}
      onReset={handleReset}
      className="space-y-6"
    >
      {/* Identity / text-like inputs */}
      <FormFieldset
        legend="Identity"
        hint="Plain text, email, tel, url, search and number inputs."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" htmlFor="fullName" required>
            <Input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Ada Lovelace"
              data-attr="input-text"
            />
          </Field>
          <Field label="Email" htmlFor="emailAll">
            <Input
              id="emailAll"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="ada@example.com"
              data-attr="input-email"
            />
          </Field>
          <Field label="Phone" htmlFor="phone" description="type=tel">
            <Input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 (555) 010-1234"
              data-attr="input-tel"
            />
          </Field>
          <Field label="Website" htmlFor="website" description="type=url">
            <Input
              id="website"
              name="website"
              type="url"
              placeholder="https://example.com"
              data-attr="input-url"
            />
          </Field>
          <Field label="Keyword" htmlFor="keyword" description="type=search">
            <Input
              id="keyword"
              name="keyword"
              type="search"
              placeholder="Search terms…"
              data-attr="input-search"
            />
          </Field>
          <Field label="Quantity" htmlFor="quantity" description="type=number">
            <Input
              id="quantity"
              name="quantity"
              type="number"
              min={1}
              max={99}
              step={1}
              defaultValue={1}
              data-attr="input-number"
            />
          </Field>
        </div>
      </FormFieldset>

      {/* Pickers */}
      <FormFieldset
        legend="Pickers"
        hint="Date, time, native color and a range slider — each emits change events."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Date" htmlFor="date" description="type=date">
            <Input id="date" name="date" type="date" data-attr="input-date" />
          </Field>
          <Field label="Time" htmlFor="time" description="type=time">
            <Input id="time" name="time" type="time" data-attr="input-time" />
          </Field>
          <Field
            label="Brand color"
            htmlFor="brandColor"
            description={`Selected ${color.toUpperCase()}`}
          >
            <div className="flex items-center gap-3">
              <input
                id="brandColor"
                name="brandColor"
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-10 w-14 cursor-pointer rounded-md border border-input bg-background p-1"
                data-attr="input-color"
                aria-label="Pick a brand color"
              />
              <span
                className="inline-flex h-10 flex-1 items-center gap-2 rounded-md border px-3 font-mono text-sm"
              >
                <span
                  className="h-5 w-5 rounded border"
                  style={{ backgroundColor: color }}
                />
                {color.toUpperCase()}
              </span>
            </div>
          </Field>
          <Field
            label={`Volume — ${volume}%`}
            htmlFor="volume"
            description="type=range"
          >
            <div className="flex h-10 items-center gap-3">
              <Slider
                id="volume"
                name="volume"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                data-attr="input-range"
              />
              <Badge variant="secondary" className="shrink-0 tabular-nums">
                {volume}
              </Badge>
            </div>
          </Field>
        </div>
      </FormFieldset>

      {/* Choices */}
      <FormFieldset
        legend="Choices"
        hint="Single select, a multiple select list box, a checkbox group and a radio group."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Plan" htmlFor="plan">
            <Select id="plan" name="plan" defaultValue="starter" data-attr="input-select">
              {planOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field
            label="Favorite tools"
            htmlFor="tools"
            description="multiple — hold Cmd / Ctrl to pick several."
          >
            <select
              id="tools"
              name="tools"
              multiple
              size={5}
              data-attr="input-multiselect"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {toolOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>

          <div role="group" aria-labelledby="interests-label" className="space-y-2">
            <p id="interests-label" className="text-sm font-medium">
              Interests
            </p>
            <div className="grid gap-2">
              {interestOptions.map((o) => (
                <label
                  key={o.value}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg border bg-background px-3 py-2 text-sm transition-colors hover:bg-muted"
                >
                  <Checkbox
                    name="interest"
                    value={o.value}
                    defaultChecked={o.value === "product"}
                    data-attr={`interest-${o.value}`}
                  />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div role="radiogroup" aria-labelledby="contact-label" className="space-y-2">
            <p id="contact-label" className="text-sm font-medium">
              Preferred contact
            </p>
            <div className="grid gap-2">
              {contactOptions.map((o) => (
                <label
                  key={o.value}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg border bg-background px-3 py-2 text-sm transition-colors hover:bg-muted"
                >
                  <Radio
                    name="contact"
                    value={o.value}
                    defaultChecked={o.value === "email"}
                    data-attr={`contact-${o.value}`}
                  />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </FormFieldset>

      {/* Sensitive details — excluded from capture */}
      <FormFieldset
        legend={
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5" />
            Sensitive details
          </span>
        }
        className="ph-no-capture"
      >
        <Alert
          variant="warning"
          icon={<ShieldCheck className="h-4 w-4 text-warning" />}
          title="Excluded from autocapture"
          className="mb-4"
        >
          This whole group is wrapped in a{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            ph-no-capture
          </code>{" "}
          element. Password values are masked by default; card fields never leave
          the page in a captured event.
        </Alert>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Password" htmlFor="passwordAll">
            <div className="relative">
              <Input
                id="passwordAll"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="••••••••"
                className="pr-10"
                data-attr="input-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                data-attr="toggle-password-all"
                className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </Field>
          <Field label="Card number" htmlFor="card">
            <div className="relative">
              <Input
                id="card"
                name="card"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="4242 4242 4242 4242"
                className="pl-9"
                data-attr="input-card"
              />
              <CreditCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </Field>
          <Field label="Expiry" htmlFor="expiry">
            <Input
              id="expiry"
              name="expiry"
              type="text"
              placeholder="MM / YY"
              data-attr="input-expiry"
            />
          </Field>
          <Field label="CVC" htmlFor="cvc">
            <Input
              id="cvc"
              name="cvc"
              type="text"
              inputMode="numeric"
              placeholder="123"
              data-attr="input-cvc"
            />
          </Field>
        </div>
      </FormFieldset>

      {/* Message & upload */}
      <FormFieldset
        legend="Message & attachments"
        hint="A textarea and a multi-file upload."
      >
        <div className="space-y-4">
          <Field label="Message" htmlFor="message">
            <Textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell us what you're building…"
              data-attr="input-textarea"
            />
          </Field>
          <Field
            label={
              <span className="inline-flex items-center gap-1.5">
                <Upload className="h-3.5 w-3.5" />
                Attachments
              </span>
            }
            htmlFor="attachment"
            description="type=file, multiple"
          >
            <Input
              id="attachment"
              name="attachment"
              type="file"
              multiple
              accept="image/*,.pdf"
              data-attr="input-file"
            />
          </Field>
        </div>
      </FormFieldset>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" data-attr="every-input-submit">
          <Send className="h-4 w-4" />
          Submit form
        </Button>
        <Button type="reset" variant="outline" data-attr="every-input-reset">
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
        <span className="text-sm text-muted-foreground">
          Both are real <code className="font-mono">submit</code> /{" "}
          <code className="font-mono">reset</code> buttons.
        </span>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  (2) Inline validation                                              */
/* ------------------------------------------------------------------ */

function ValidationForm() {
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [touched, setTouched] = React.useState({ email: false, password: false });
  const [showPassword, setShowPassword] = React.useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const rules = {
    length: password.length >= 8,
    number: /\d/.test(password),
    upper: /[A-Z]/.test(password),
  };
  const passwordValid = rules.length && rules.number && rules.upper;
  const score = Number(rules.length) + Number(rules.number) + Number(rules.upper);
  const formValid = emailValid && passwordValid;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formValid) {
      setTouched({ email: true, password: true });
      return;
    }
    toast({
      title: "Account created",
      description: `Welcome, ${email}.`,
      variant: "success",
    });
    setEmail("");
    setPassword("");
    setTouched({ email: false, password: false });
  }

  const strengthLabel = ["Too weak", "Weak", "Almost there", "Strong"][score] ?? "";

  return (
    <Card className="mx-auto max-w-xl">
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
        <CardDescription>
          Validation runs live as you type. The submit button stays disabled until
          every rule passes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          id="validation-form"
          name="validation-form"
          data-attr="validation-form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >
          <Field
            label="Email"
            htmlFor="validateEmail"
            required
            error={
              touched.email && !emailValid
                ? "Enter a valid email address."
                : undefined
            }
            description={
              !touched.email || emailValid ? "We'll never share it." : undefined
            }
          >
            <Input
              id="validateEmail"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              placeholder="you@example.com"
              aria-invalid={touched.email && !emailValid}
              data-attr="validate-email"
            />
          </Field>

          <div className="ph-no-capture space-y-2">
            <Field
              label="Password"
              htmlFor="validatePassword"
              required
              error={
                touched.password && !passwordValid
                  ? "Password doesn't meet all the rules yet."
                  : undefined
              }
            >
              <div className="relative">
                <Input
                  id="validatePassword"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                  placeholder="At least 8 characters"
                  className="pr-10"
                  aria-invalid={touched.password && !passwordValid}
                  data-attr="validate-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  data-attr="toggle-password-validate"
                  className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </Field>

            {/* strength meter */}
            <div className="flex items-center gap-3">
              <Progress
                value={score}
                max={3}
                className="h-1.5"
                indicatorClassName={cn(
                  score <= 1 && "bg-destructive",
                  score === 2 && "bg-warning",
                  score === 3 && "bg-success"
                )}
              />
              <span className="w-24 shrink-0 text-right text-xs text-muted-foreground">
                {password ? strengthLabel : ""}
              </span>
            </div>

            {/* rule checklist */}
            <ul className="space-y-1 text-sm">
              {[
                { ok: rules.length, label: "At least 8 characters" },
                { ok: rules.number, label: "Contains a number" },
                { ok: rules.upper, label: "Contains an uppercase letter" },
              ].map((r) => (
                <li
                  key={r.label}
                  className={cn(
                    "flex items-center gap-2",
                    r.ok ? "text-success" : "text-muted-foreground"
                  )}
                >
                  {r.ok ? (
                    <Check className="h-4 w-4 shrink-0" />
                  ) : (
                    <X className="h-4 w-4 shrink-0" />
                  )}
                  {r.label}
                </li>
              ))}
            </ul>
          </div>

          <Alert
            variant="info"
            icon={<Info className="h-4 w-4 text-primary" />}
          >
            The password field sits inside a{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
              ph-no-capture
            </code>{" "}
            wrapper, so its keystrokes and value are never captured.
          </Alert>

          <Button
            type="submit"
            disabled={!formValid}
            className="w-full"
            data-attr="validation-submit"
          >
            {formValid ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Create account
              </>
            ) : (
              "Complete the form to continue"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  (3) Multi-step wizard                                              */
/* ------------------------------------------------------------------ */

interface WizardData {
  email: string;
  username: string;
  password: string;
  fullName: string;
  company: string;
  role: string;
  bio: string;
  interests: string[];
  newsletter: boolean;
}

const emptyWizard: WizardData = {
  email: "",
  username: "",
  password: "",
  fullName: "",
  company: "",
  role: "designer",
  bio: "",
  interests: [],
  newsletter: true,
};

const wizardSteps = ["Account", "Profile", "Review"];

function WizardForm() {
  const { toast } = useToast();
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState<WizardData>(emptyWizard);
  const [showPassword, setShowPassword] = React.useState(false);

  function update<K extends keyof WizardData>(key: K, value: WizardData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function toggleInterest(value: string) {
    setData((d) => ({
      ...d,
      interests: d.interests.includes(value)
        ? d.interests.filter((v) => v !== value)
        : [...d.interests, value],
    }));
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
  const stepValid = [
    emailValid && data.username.trim().length >= 3 && data.password.length >= 6,
    data.fullName.trim().length > 0,
    true,
  ];
  const canAdvance = stepValid[step];
  const isLast = step === wizardSteps.length - 1;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isLast) {
      if (canAdvance) setStep((s) => s + 1);
      return;
    }
    toast({
      title: "Account created",
      description: `${data.fullName || data.username} is all set up.`,
      variant: "success",
    });
    setStep(0);
    setData(emptyWizard);
    setShowPassword(false);
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Wand2 className="h-5 w-5" />
          </span>
          <div>
            <CardTitle>Onboarding wizard</CardTitle>
            <CardDescription>Three steps, state held in React.</CardDescription>
          </div>
        </div>

        {/* Stepper */}
        <ol className="mt-5 flex items-center gap-2">
          {wizardSteps.map((label, i) => {
            const state = i < step ? "done" : i === step ? "current" : "upcoming";
            return (
              <li key={label} className="flex flex-1 items-center gap-2">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors",
                    state === "done" &&
                      "border-primary bg-primary text-primary-foreground",
                    state === "current" && "border-primary text-primary",
                    state === "upcoming" && "border-border text-muted-foreground"
                  )}
                >
                  {state === "done" ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    i + 1
                  )}
                </span>
                <span
                  className={cn(
                    "text-sm font-medium",
                    state === "upcoming"
                      ? "text-muted-foreground"
                      : "text-foreground"
                  )}
                >
                  {label}
                </span>
                {i < wizardSteps.length - 1 && (
                  <span className="mx-1 hidden h-px flex-1 bg-border sm:block" />
                )}
              </li>
            );
          })}
        </ol>
        <Progress
          value={(step / (wizardSteps.length - 1)) * 100}
          className="mt-4 h-1.5"
        />
      </CardHeader>

      <CardContent>
        <form
          id="wizard-form"
          name="wizard-form"
          data-attr="wizard-form"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >
          {/* STEP 1 — Account */}
          {step === 0 && (
            <div className="space-y-4 animate-fade-in-up">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <User className="h-4 w-4" />
                Account credentials
              </div>
              <Field label="Email" htmlFor="wizEmail" required>
                <Input
                  id="wizEmail"
                  name="email"
                  type="email"
                  value={data.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                  data-attr="wizard-email"
                />
              </Field>
              <Field
                label="Username"
                htmlFor="wizUsername"
                required
                description="At least 3 characters."
              >
                <Input
                  id="wizUsername"
                  name="username"
                  type="text"
                  value={data.username}
                  onChange={(e) => update("username", e.target.value)}
                  placeholder="ada"
                  data-attr="wizard-username"
                />
              </Field>
              <div className="ph-no-capture">
                <Field
                  label="Password"
                  htmlFor="wizPassword"
                  required
                  description="At least 6 characters — excluded from capture."
                >
                  <div className="relative">
                    <Input
                      id="wizPassword"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={data.password}
                      onChange={(e) => update("password", e.target.value)}
                      placeholder="••••••••"
                      className="pr-10"
                      data-attr="wizard-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      data-attr="toggle-password-wizard"
                      className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </Field>
              </div>
            </div>
          )}

          {/* STEP 2 — Profile */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in-up">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <User className="h-4 w-4" />
                Tell us about you
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" htmlFor="wizFullName" required>
                  <Input
                    id="wizFullName"
                    name="fullName"
                    type="text"
                    value={data.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    placeholder="Ada Lovelace"
                    data-attr="wizard-fullname"
                  />
                </Field>
                <Field label="Company" htmlFor="wizCompany">
                  <Input
                    id="wizCompany"
                    name="company"
                    type="text"
                    value={data.company}
                    onChange={(e) => update("company", e.target.value)}
                    placeholder="Analytical Engines Inc."
                    data-attr="wizard-company"
                  />
                </Field>
              </div>
              <Field label="Role" htmlFor="wizRole">
                <Select
                  id="wizRole"
                  name="role"
                  value={data.role}
                  onChange={(e) => update("role", e.target.value)}
                  data-attr="wizard-role"
                >
                  {roleOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </Select>
              </Field>

              {/* clickable-div chips (non-standard capture target) */}
              <div className="space-y-2">
                <Label>
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5" />
                    Interests
                  </span>
                </Label>
                <div className="flex flex-wrap gap-2">
                  {interestOptions.map((o) => {
                    const active = data.interests.includes(o.value);
                    return (
                      <div
                        key={o.value}
                        role="button"
                        tabIndex={0}
                        aria-pressed={active}
                        data-attr={`wizard-interest-${o.value}`}
                        onClick={() => toggleInterest(o.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggleInterest(o.value);
                          }
                        }}
                        className={cn(
                          "cursor-pointer select-none rounded-full border px-3 py-1.5 text-sm transition-colors",
                          active
                            ? "border-primary bg-primary/10 text-primary"
                            : "bg-background text-muted-foreground hover:bg-muted"
                        )}
                      >
                        {active ? "✓ " : ""}
                        {o.label}
                      </div>
                    );
                  })}
                </div>
                <p className="text-xs text-muted-foreground">
                  These chips are clickable{" "}
                  <code className="font-mono">div role=&quot;button&quot;</code>{" "}
                  elements.
                </p>
              </div>

              <Field label="Short bio" htmlFor="wizBio">
                <Textarea
                  id="wizBio"
                  name="bio"
                  rows={3}
                  value={data.bio}
                  onChange={(e) => update("bio", e.target.value)}
                  placeholder="A sentence or two…"
                  data-attr="wizard-bio"
                />
              </Field>

              <label className="flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2.5">
                <span className="text-sm">
                  Subscribe to the product newsletter
                </span>
                <Switch
                  checked={data.newsletter}
                  onCheckedChange={(v) => update("newsletter", v)}
                  aria-label="Subscribe to the product newsletter"
                />
              </label>
            </div>
          )}

          {/* STEP 3 — Review */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in-up">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Review & confirm
              </div>
              <dl className="divide-y rounded-lg border">
                {[
                  { label: "Email", value: data.email || "—" },
                  { label: "Username", value: data.username || "—" },
                  { label: "Password", value: data.password ? "••••••••" : "—" },
                  { label: "Full name", value: data.fullName || "—" },
                  { label: "Company", value: data.company || "—" },
                  {
                    label: "Role",
                    value:
                      roleOptions.find((r) => r.value === data.role)?.label ??
                      data.role,
                  },
                  {
                    label: "Interests",
                    value:
                      data.interests.length > 0
                        ? data.interests
                            .map(
                              (v) =>
                                interestOptions.find((o) => o.value === v)?.label
                            )
                            .join(", ")
                        : "None selected",
                  },
                  { label: "Bio", value: data.bio || "—" },
                  {
                    label: "Newsletter",
                    value: data.newsletter ? "Subscribed" : "No thanks",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex gap-4 px-4 py-2.5 text-sm"
                  >
                    <dt className="w-28 shrink-0 text-muted-foreground">
                      {row.label}
                    </dt>
                    <dd className="min-w-0 flex-1 break-words font-medium">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <Alert variant="success" icon={<Check className="h-4 w-4 text-success" />}>
                Everything looks good. Submitting fires a success toast and resets
                the wizard.
              </Alert>
            </div>
          )}

          <Separator />

          {/* Nav */}
          <div className="flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              data-attr="wizard-back"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <span className="text-xs text-muted-foreground">
              Step {step + 1} of {wizardSteps.length}
            </span>
            <Button
              type="submit"
              disabled={!canAdvance}
              data-attr={isLast ? "wizard-submit" : "wizard-next"}
            >
              {isLast ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Create account
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  (4) Newsletter + survey                                            */
/* ------------------------------------------------------------------ */

function NewsletterForm() {
  const { toast } = useToast();
  const [productUpdates, setProductUpdates] = React.useState(true);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    toast({
      title: "You're subscribed",
      description: `${fd.get("email")} · ${fd.get("frequency")} digest.`,
      variant: "success",
    });
    form.reset();
    setProductUpdates(true);
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Mail className="h-5 w-5" />
          </span>
          <div>
            <CardTitle>Newsletter</CardTitle>
            <CardDescription>One tidy email, your cadence.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <form
          id="newsletter-form"
          name="newsletter-form"
          data-attr="newsletter-form"
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <Field label="Email" htmlFor="newsletterEmail" required>
            <Input
              id="newsletterEmail"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              autoComplete="email"
              data-attr="newsletter-email"
            />
          </Field>
          <Field label="Frequency" htmlFor="frequency">
            <Select
              id="frequency"
              name="frequency"
              defaultValue="Weekly"
              data-attr="newsletter-frequency"
            >
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </Select>
          </Field>
          <label className="flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2.5">
            <span className="text-sm">Include product updates</span>
            <Switch
              checked={productUpdates}
              onCheckedChange={setProductUpdates}
              aria-label="Include product updates"
            />
          </label>
          <Button type="submit" className="w-full" data-attr="newsletter-subscribe">
            <Send className="h-4 w-4" />
            Subscribe
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function SurveyForm() {
  const { toast } = useToast();
  const [rating, setRating] = React.useState(0);
  const [satisfaction, setSatisfaction] = React.useState<number | null>(null);
  const [comment, setComment] = React.useState("");

  const canSubmit = rating > 0 || satisfaction !== null;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast({
      title: "Thanks for the feedback!",
      description: `Rating ${rating || "–"}/5 · satisfaction ${
        satisfaction ?? "–"
      }/5.`,
      variant: "success",
    });
    setRating(0);
    setSatisfaction(null);
    setComment("");
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ThumbsUp className="h-5 w-5" />
          </span>
          <div>
            <CardTitle>Quick survey</CardTitle>
            <CardDescription>Stars, a 1–5 scale and a comment.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <form
          id="survey-form"
          name="survey-form"
          data-attr="survey-form"
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div className="space-y-2">
            <Label>Overall rating</Label>
            <StarRating
              value={rating}
              onChange={setRating}
              size="lg"
              showValue
            />
          </div>

          <div className="space-y-2">
            <Label>How satisfied are you? (1–5)</Label>
            <div
              role="radiogroup"
              aria-label="Satisfaction from 1 to 5"
              className="flex gap-2"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <label
                  key={n}
                  className={cn(
                    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold transition-colors",
                    satisfaction === n
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background hover:bg-muted"
                  )}
                >
                  <input
                    type="radio"
                    name="satisfaction"
                    value={n}
                    checked={satisfaction === n}
                    onChange={() => setSatisfaction(n)}
                    className="sr-only"
                    data-attr={`survey-satisfaction-${n}`}
                  />
                  {n}
                </label>
              ))}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Not at all</span>
              <span>Very satisfied</span>
            </div>
          </div>

          <Field
            label={
              <span className="inline-flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5" />
                Anything to add?
              </span>
            }
            htmlFor="surveyComment"
          >
            <Textarea
              id="surveyComment"
              name="comment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Optional — what stood out?"
              data-attr="survey-comment"
            />
          </Field>

          <Button
            type="submit"
            className="w-full"
            disabled={!canSubmit}
            data-attr="survey-submit"
          >
            Send feedback
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function FormsPage() {
  return (
    <>
      <PageHeader
        title="Forms"
        description="Every input type, live validation, a multi-step wizard and feedback forms — all real <form> elements with named fields and stable data-attrs for autocapture to chew on."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Forms" }]}
        actions={
          <Badge variant="primary">
            <Sparkles className="h-3.5 w-3.5" />
            Autocapture-ready
          </Badge>
        }
      />

      {/* Quick jump nav */}
      <div className="border-b bg-muted/20">
        <Container className="flex flex-wrap items-center gap-2 py-4">
          <span className="mr-1 text-sm font-medium text-muted-foreground">
            Jump to:
          </span>
          {quickNav.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              data-attr={`jump-${s.id}`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              {s.label}
            </a>
          ))}
        </Container>
      </div>

      {/* (1) Every input type */}
      <Section id="every-input" className="scroll-mt-24">
        <SectionHeading
          eyebrow="Section 1"
          title="Every input type"
          description="A single form grouped into <fieldset>/<legend> sections — text, email, password, tel, url, number, search, date, time, color, range, selects, checkboxes, radios, a textarea and a file upload."
          className="mb-8"
        />
        <EveryInputForm />
      </Section>

      {/* (2) Inline validation */}
      <Section id="validation" className="scroll-mt-24 border-y bg-muted/30">
        <SectionHeading
          align="center"
          eyebrow="Section 2"
          title="Inline validation"
          description="Live field-level messages via the Field error prop, a password strength meter, and a submit that unlocks only when everything is valid."
          className="mb-10"
        />
        <ValidationForm />
      </Section>

      {/* (3) Multi-step wizard */}
      <Section id="wizard" className="scroll-mt-24">
        <SectionHeading
          align="center"
          eyebrow="Section 3"
          title="Multi-step wizard"
          description="Account → Profile → Review, with a stepper, progress bar, Back / Continue navigation and a final submit. Step state lives in React."
          className="mb-10"
        />
        <WizardForm />
      </Section>

      {/* (4) Newsletter + survey */}
      <Section id="engage" className="scroll-mt-24 border-y bg-muted/30">
        <SectionHeading
          align="center"
          eyebrow="Section 4"
          title="Newsletter & survey"
          description="A compact subscribe form and a feedback survey with a star rating and a 1–5 scale."
          className="mb-10"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <NewsletterForm />
          <SurveyForm />
        </div>
      </Section>

      {/* Footer CTA */}
      <Section className="text-center">
        <p className="text-sm text-muted-foreground">
          Every control above is a real semantic element with a stable{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
            data-attr
          </code>
          . Keep exploring:
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/autocapture-lab"
            className={cn(buttonVariants({ variant: "outline" }))}
            data-attr="forms-to-lab"
          >
            Autocapture Lab
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/playground"
            className={cn(buttonVariants({ variant: "ghost" }))}
            data-attr="forms-to-playground"
          >
            Component Playground
          </Link>
        </div>
      </Section>
    </>
  );
}
