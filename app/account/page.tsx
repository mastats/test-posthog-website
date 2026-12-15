"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  Camera,
  Check,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Monitor,
  Moon,
  Palette,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Smartphone,
  Sun,
  Trash2,
  User,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  Input,
  Label,
  Modal,
  Progress,
  Select,
  Separator,
  Slider,
  Switch,
  Tabs,
  Textarea,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { useTheme } from "@/components/providers/theme-provider";
import { pricingPlans } from "@/data/site";
import { cn } from "@/lib/utils";

/* ----------------------------- Profile tab ----------------------------- */

function ProfileTab() {
  const { toast } = useToast();
  const [avatar, setAvatar] = useState("/avatars/a01.svg");
  const [name, setName] = useState("Ada Reyes");
  const [username, setUsername] = useState("ada");
  const [email, setEmail] = useState("ada@nebula.example");
  const [bio, setBio] = useState(
    "Design systems, brand, and obsessing over the first five minutes."
  );

  function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatar(URL.createObjectURL(file));
    toast({ title: "Photo ready to save", description: file.name, variant: "info" });
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast({
      title: "Profile saved",
      description: "Your profile changes have been stored.",
      variant: "success",
    });
  }

  return (
    <form id="profile-form" name="profile" onSubmit={onSubmit} className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Avatar src={avatar} alt={name} size="xl" className="ring-2 ring-border" />
        <div className="space-y-2">
          <Label htmlFor="avatar">
            <span className="inline-flex items-center gap-1.5">
              <Camera className="h-4 w-4" /> Change photo
            </span>
          </Label>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              id="avatar"
              name="avatar"
              type="file"
              accept="image/*"
              onChange={onPhoto}
              data-attr="change-photo"
              className="max-w-xs cursor-pointer"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              data-attr="reset-photo"
              onClick={() => {
                setAvatar("/avatars/a01.svg");
                toast({ title: "Photo reset" });
              }}
            >
              Reset
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">PNG, JPG or SVG. Max 2&nbsp;MB.</p>
        </div>
      </div>

      <Separator />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" required>
          <Input
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </Field>
        <Field label="Username" htmlFor="username" description="nebula.example/@username">
          <Input
            id="username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Field>
        <Field label="Email address" htmlFor="email" required className="sm:col-span-2">
          <Input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>
        <Field
          label="Bio"
          htmlFor="bio"
          description="Shown on your public profile."
          className="sm:col-span-2"
        >
          <Textarea
            id="bio"
            name="bio"
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit" data-attr="save-profile">
          <Save className="h-4 w-4" /> Save changes
        </Button>
        <Button type="reset" variant="ghost" data-attr="cancel-profile">
          Cancel
        </Button>
      </div>
    </form>
  );
}

/* --------------------------- Preferences tab --------------------------- */

const notificationRows = [
  {
    key: "productUpdates",
    label: "Product updates",
    description: "New features and improvements.",
  },
  {
    key: "security",
    label: "Security alerts",
    description: "Important account and sign-in activity.",
  },
  {
    key: "marketing",
    label: "Marketing emails",
    description: "Tips, offers and the occasional newsletter.",
  },
  {
    key: "weeklyDigest",
    label: "Weekly digest",
    description: "A Monday summary of your projects.",
  },
] as const;

type NotifKey = (typeof notificationRows)[number]["key"];

const themeOptions: { id: "light" | "dark"; label: string; icon: typeof Sun }[] = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
];

const densityLabels = ["Compact", "Cozy", "Comfortable"];

function PreferencesTab() {
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [notif, setNotif] = useState<Record<NotifKey, boolean>>({
    productUpdates: true,
    security: true,
    marketing: false,
    weeklyDigest: true,
  });
  const [language, setLanguage] = useState("en");
  const [timezone, setTimezone] = useState("utc");
  const [pageSize, setPageSize] = useState(24);
  const [volume, setVolume] = useState(60);
  const [density, setDensity] = useState(2);

  const toggle = (key: NotifKey) =>
    setNotif((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <div>
          <h3 className="flex items-center gap-2 font-semibold">
            <Bell className="h-4 w-4 text-primary" /> Notifications
          </h3>
          <p className="text-sm text-muted-foreground">Choose what we email you about.</p>
        </div>
        <div className="divide-y divide-border rounded-lg border">
          {notificationRows.map((row) => (
            <div key={row.key} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <Label htmlFor={`notif-${row.key}`}>{row.label}</Label>
                <p className="text-xs text-muted-foreground">{row.description}</p>
              </div>
              <Switch
                id={`notif-${row.key}`}
                name={`notif-${row.key}`}
                checked={notif[row.key]}
                onCheckedChange={() => toggle(row.key)}
                aria-label={row.label}
                data-attr={`toggle-${row.key}`}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="flex items-center gap-2 font-semibold">
          <Palette className="h-4 w-4 text-primary" /> Appearance
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:max-w-md">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const active = theme === opt.id;
            return (
              <div
                key={opt.id}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                data-attr={`theme-${opt.id}`}
                onClick={() => setTheme(opt.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setTheme(opt.id);
                  }
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "hover:bg-muted/50"
                )}
              >
                <Icon className="h-5 w-5" />
                {opt.label}
                {active ? <Check className="ml-auto h-4 w-4 text-primary" /> : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="flex items-center gap-2 font-semibold">
          <Globe className="h-4 w-4 text-primary" /> Localization
        </h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Language" htmlFor="language">
            <Select
              id="language"
              name="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              data-attr="select-language"
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
              <option value="ja">日本語</option>
              <option value="pt">Português</option>
            </Select>
          </Field>
          <Field label="Time zone" htmlFor="timezone">
            <Select
              id="timezone"
              name="timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              data-attr="select-timezone"
            >
              <option value="utc">UTC</option>
              <option value="london">Europe/London</option>
              <option value="new-york">America/New_York</option>
              <option value="los-angeles">America/Los_Angeles</option>
              <option value="tokyo">Asia/Tokyo</option>
            </Select>
          </Field>
        </div>
      </section>

      <section className="space-y-5">
        <h3 className="flex items-center gap-2 font-semibold">
          <Settings className="h-4 w-4 text-primary" /> Fine tuning
        </h3>
        <Field label={`Items per page: ${pageSize}`} htmlFor="page-size">
          <Slider
            id="page-size"
            name="pageSize"
            min={12}
            max={60}
            step={12}
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            data-attr="slider-page-size"
          />
        </Field>
        <Field label={`Interface sound: ${volume}%`} htmlFor="volume">
          <Slider
            id="volume"
            name="volume"
            min={0}
            max={100}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            data-attr="slider-volume"
          />
        </Field>
        <Field label={`Density: ${densityLabels[density - 1]}`} htmlFor="density">
          <Slider
            id="density"
            name="density"
            min={1}
            max={3}
            value={density}
            onChange={(e) => setDensity(Number(e.target.value))}
            data-attr="slider-density"
          />
        </Field>
      </section>

      <Button
        data-attr="save-preferences"
        onClick={() =>
          toast({ title: "Preferences saved", variant: "success" })
        }
      >
        <Save className="h-4 w-4" /> Save preferences
      </Button>
    </div>
  );
}

/* ----------------------------- Security tab ---------------------------- */

const sessions = [
  {
    id: "this-device",
    device: "MacBook Pro — Chrome",
    location: "London, UK",
    current: true,
    icon: Monitor,
  },
  {
    id: "phone",
    device: "iPhone 15 — Safari",
    location: "London, UK",
    current: false,
    icon: Smartphone,
  },
];

function SecurityTab() {
  const { toast } = useToast();
  const [show, setShow] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const mismatch = confirm.length > 0 && next !== confirm;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mismatch) {
      toast({ title: "Passwords do not match", variant: "error" });
      return;
    }
    setCurrent("");
    setNext("");
    setConfirm("");
    toast({ title: "Password updated", variant: "success" });
  }

  return (
    <div className="space-y-8">
      <Alert
        variant="info"
        icon={<ShieldCheck className="h-5 w-5 text-primary" />}
        title="Sensitive fields are excluded from capture"
      >
        The password inputs below live inside a{" "}
        <code className="rounded bg-muted px-1 py-0.5 text-xs">ph-no-capture</code>{" "}
        wrapper, so their values are masked from autocapture and session replay.
      </Alert>

      <form id="password-form" name="change-password" onSubmit={onSubmit} className="space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-semibold">
            <Lock className="h-4 w-4 text-primary" /> Change password
          </h3>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            data-attr="toggle-password-visibility"
            onClick={() => setShow((s) => !s)}
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {show ? "Hide" : "Show"}
          </Button>
        </div>

        <div className="ph-no-capture space-y-4 rounded-lg border border-dashed p-4">
          <Field label="Current password" htmlFor="current-password" required>
            <Input
              id="current-password"
              name="current-password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
            />
          </Field>
          <Field label="New password" htmlFor="new-password" required>
            <Input
              id="new-password"
              name="new-password"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              value={next}
              onChange={(e) => setNext(e.target.value)}
            />
          </Field>
          <Field
            label="Confirm new password"
            htmlFor="confirm-password"
            required
            error={mismatch ? "Passwords do not match." : undefined}
          >
            <Input
              id="confirm-password"
              name="confirm-password"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </Field>
          <Badge variant="warning">
            <EyeOff className="h-3 w-3" /> ph-no-capture
          </Badge>
        </div>

        <Button type="submit" data-attr="update-password">
          <Save className="h-4 w-4" /> Update password
        </Button>
      </form>

      <Separator />

      <section className="flex items-start justify-between gap-4 rounded-lg border p-4">
        <div className="min-w-0">
          <h3 className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="h-4 w-4 text-primary" /> Two-factor authentication
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Require a one-time code whenever you sign in.
          </p>
          <Badge variant={twoFA ? "success" : "default"} className="mt-2">
            {twoFA ? "Enabled" : "Disabled"}
          </Badge>
        </div>
        <Switch
          checked={twoFA}
          onCheckedChange={(v) => {
            setTwoFA(v);
            toast({
              title: v ? "Two-factor enabled" : "Two-factor disabled",
              variant: v ? "success" : "default",
            });
          }}
          aria-label="Toggle two-factor authentication"
          data-attr="toggle-2fa"
        />
      </section>

      <section className="space-y-3">
        <h3 className="font-semibold">Active sessions</h3>
        <div className="divide-y divide-border rounded-lg border">
          {sessions.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.id} className="flex items-center gap-3 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    {s.device}
                    {s.current ? <Badge variant="primary">This device</Badge> : null}
                  </p>
                  <p className="text-xs text-muted-foreground">{s.location}</p>
                </div>
                {s.current ? null : (
                  <Button
                    variant="ghost"
                    size="sm"
                    data-attr="revoke-session"
                    onClick={() => toast({ title: "Session revoked", variant: "warning" })}
                  >
                    Revoke
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------ Billing tab ---------------------------- */

interface SavedCard {
  id: string;
  brand: string;
  mark: string;
  last4: string;
  exp: string;
  isDefault: boolean;
}

const invoices = [
  { id: "INV-2026-012", date: "Dec 1, 2026", amount: "$24.00" },
  { id: "INV-2026-011", date: "Nov 1, 2026", amount: "$24.00" },
  { id: "INV-2026-010", date: "Oct 1, 2026", amount: "$24.00" },
];

function BillingTab() {
  const { toast } = useToast();
  const plan = pricingPlans.find((p) => p.id === "pro") ?? pricingPlans[0];
  const [cards, setCards] = useState<SavedCard[]>([
    { id: "visa", brand: "Visa", mark: "VISA", last4: "4242", exp: "08 / 27", isDefault: true },
    { id: "mc", brand: "Mastercard", mark: "MC", last4: "5555", exp: "01 / 26", isDefault: false },
  ]);

  const setDefault = (id: string) => {
    setCards((cs) => cs.map((c) => ({ ...c, isDefault: c.id === id })));
    toast({ title: "Default card updated", variant: "success" });
  };
  const removeCard = (id: string) => {
    setCards((cs) => cs.filter((c) => c.id !== id));
    toast({ title: "Card removed" });
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4 space-y-0">
          <div>
            <div className="flex items-center gap-2">
              <CardTitle>{plan.name} plan</CardTitle>
              <Badge variant="primary">Current</Badge>
            </div>
            <CardDescription className="mt-1">{plan.description}</CardDescription>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">
              ${plan.monthly}
              <span className="text-sm font-normal text-muted-foreground">/mo</span>
            </p>
            <p className="text-xs text-muted-foreground">Renews Jan 1, 2027</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="grid gap-2 sm:grid-cols-2">
            {plan.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 shrink-0 text-success" /> {f}
              </li>
            ))}
          </ul>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Asset storage</span>
              <span className="font-medium">68 GB of 100 GB</span>
            </div>
            <Progress value={68} max={100} />
          </div>
        </CardContent>
        <CardFooter className="gap-2">
          <Button
            variant="outline"
            data-attr="change-plan"
            onClick={() =>
              toast({
                title: "Change plan",
                description: "This would open the pricing page.",
                variant: "info",
              })
            }
          >
            Change plan
          </Button>
          <Button
            variant="ghost"
            data-attr="cancel-subscription"
            onClick={() =>
              toast({
                title: "Subscription kept",
                description: "Nothing is actually charged — this is a demo.",
              })
            }
          >
            Cancel subscription
          </Button>
        </CardFooter>
      </Card>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-semibold">
            <CreditCard className="h-4 w-4 text-primary" /> Payment methods
          </h3>
          <Button
            variant="outline"
            size="sm"
            data-attr="add-card"
            onClick={() =>
              toast({
                title: "Add payment method",
                description: "This would open a secure card form.",
                variant: "info",
              })
            }
          >
            <Plus className="h-4 w-4" /> Add card
          </Button>
        </div>
        {cards.length === 0 ? (
          <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
            No saved cards yet.
          </div>
        ) : (
          <div className="divide-y divide-border rounded-lg border">
            {cards.map((card) => (
              <div key={card.id} className="flex items-center gap-4 p-4">
                <span className="flex h-9 w-12 shrink-0 items-center justify-center rounded border bg-muted text-[10px] font-bold tracking-wide">
                  {card.mark}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    {card.brand} •••• {card.last4}
                  </p>
                  <p className="text-xs text-muted-foreground">Expires {card.exp}</p>
                </div>
                {card.isDefault ? (
                  <Badge variant="success">Default</Badge>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    data-attr="set-default-card"
                    onClick={() => setDefault(card.id)}
                  >
                    Set default
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Remove ${card.brand} ending ${card.last4}`}
                  data-attr="remove-card"
                  onClick={() => removeCard(card.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h3 className="font-semibold">Recent invoices</h3>
        <div className="divide-y divide-border rounded-lg border">
          {invoices.map((inv) => (
            <div key={inv.id} className="flex items-center gap-4 p-4 text-sm">
              <div className="min-w-0 flex-1">
                <p className="font-medium">{inv.id}</p>
                <p className="text-xs text-muted-foreground">{inv.date}</p>
              </div>
              <span className="font-medium">{inv.amount}</span>
              <Badge variant="success">Paid</Badge>
              <Button
                variant="ghost"
                size="sm"
                data-attr="download-invoice"
                onClick={() =>
                  toast({ title: "Downloading invoice", description: inv.id, variant: "info" })
                }
              >
                <Download className="h-4 w-4" /> PDF
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------ Page shell ----------------------------- */

export default function AccountPage() {
  const { toast } = useToast();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const canDelete = confirmText.trim() === "DELETE";

  const closeDelete = () => {
    setDeleteOpen(false);
    setConfirmText("");
  };

  function confirmDelete() {
    if (!canDelete) return;
    closeDelete();
    toast({
      title: "Account deletion requested",
      description: "This is a demo — nothing was actually deleted.",
      variant: "error",
    });
  }

  return (
    <>
      <PageHeader
        title="Account"
        description="Manage your profile, preferences, security and billing. Every control here is a real, labelled autocapture target."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Account" }]}
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <Card className="h-fit p-6 lg:sticky lg:top-24">
            <div className="flex flex-col items-center text-center">
              <Avatar src="/avatars/a01.svg" alt="Ada Reyes" size="xl" />
              <h2 className="mt-3 font-semibold">Ada Reyes</h2>
              <p className="text-sm text-muted-foreground">ada@nebula.example</p>
              <Badge variant="primary" className="mt-2">
                Pro plan
              </Badge>
            </div>
            <Separator className="my-5" />
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Member since</dt>
                <dd className="font-medium">2023</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Projects</dt>
                <dd className="font-medium">12</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Storage used</dt>
                <dd className="font-medium">68 / 100 GB</dd>
              </div>
            </dl>
          </Card>

          <div className="min-w-0">
            <Tabs
              variant="line"
              items={[
                {
                  id: "profile",
                  label: "Profile",
                  icon: <User className="h-4 w-4" />,
                  content: <ProfileTab />,
                },
                {
                  id: "preferences",
                  label: "Preferences",
                  icon: <Settings className="h-4 w-4" />,
                  content: <PreferencesTab />,
                },
                {
                  id: "security",
                  label: "Security",
                  icon: <ShieldCheck className="h-4 w-4" />,
                  content: <SecurityTab />,
                },
                {
                  id: "billing",
                  label: "Billing",
                  icon: <CreditCard className="h-4 w-4" />,
                  content: <BillingTab />,
                },
              ]}
            />

            <Card className="mt-10 border-destructive/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <AlertTriangle className="h-5 w-5" /> Danger zone
                </CardTitle>
                <CardDescription>
                  Irreversible actions. Please proceed with caution.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium">Delete this account</p>
                  <p className="text-sm text-muted-foreground">
                    Once deleted, your account and all data are gone forever.
                  </p>
                </div>
                <Button
                  variant="destructive"
                  data-attr="delete-account"
                  onClick={() => setDeleteOpen(true)}
                >
                  <Trash2 className="h-4 w-4" /> Delete account
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      <Modal
        open={deleteOpen}
        onClose={closeDelete}
        title="Delete account"
        description="This permanently removes your account and all associated data."
        size="md"
        footer={
          <>
            <Button variant="ghost" data-attr="cancel-delete-account" onClick={closeDelete}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={!canDelete}
              data-attr="confirm-delete-account"
              onClick={confirmDelete}
            >
              <Trash2 className="h-4 w-4" /> Delete account
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Alert
            variant="destructive"
            icon={<AlertTriangle className="h-5 w-5 text-destructive" />}
            title="You are about to delete your account"
          >
            All projects, assets and billing history will be removed. This action
            cannot be undone.
          </Alert>
          <Field
            label={
              <span>
                Type <span className="font-mono font-semibold text-foreground">DELETE</span>{" "}
                to confirm
              </span>
            }
            htmlFor="confirm-delete"
          >
            <Input
              id="confirm-delete"
              name="confirm-delete"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="DELETE"
              autoComplete="off"
              data-attr="delete-confirm-input"
            />
          </Field>
        </div>
      </Modal>
    </>
  );
}
