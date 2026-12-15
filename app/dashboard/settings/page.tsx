"use client";

import * as React from "react";
import { Bell, CreditCard, Lock, Save, ShieldCheck, User } from "lucide-react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  Input,
  Label,
  Radio,
  Select,
  Separator,
  Switch,
  Tabs,
  Textarea,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  return (
    <div className="animate-fade-in-up space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your profile, notifications and billing. Every form submits
          with a real <code>onSubmit</code> and named inputs.
        </p>
      </div>

      <Tabs
        variant="line"
        items={[
          {
            label: "Profile",
            icon: <User className="h-4 w-4" />,
            content: <ProfileForm />,
          },
          {
            label: "Notifications",
            icon: <Bell className="h-4 w-4" />,
            content: <NotificationsForm />,
          },
          {
            label: "Billing",
            icon: <CreditCard className="h-4 w-4" />,
            content: <BillingForm />,
          },
        ]}
      />
    </div>
  );
}

/* -------------------------------- Profile -------------------------------- */

function ProfileForm() {
  const { toast } = useToast();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    toast({
      title: "Profile saved",
      description: `Welcome back, ${data.get("full-name") || "there"}.`,
      variant: "success",
    });
  };

  return (
    <form onSubmit={onSubmit} data-attr="settings-profile-form">
      <Card>
        <CardHeader>
          <CardTitle>Public profile</CardTitle>
          <CardDescription>
            This information may appear next to your activity.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <Avatar src="/avatars/a02.svg" alt="Milo Kline" size="xl" />
            <div className="space-y-2">
              <Label htmlFor="avatar">Avatar</Label>
              <div className="flex items-center gap-2">
                <input
                  id="avatar"
                  name="avatar"
                  type="file"
                  accept="image/*"
                  data-attr="settings-avatar-upload"
                  className="text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1.5 file:text-sm file:font-medium hover:file:bg-muted/70"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                PNG, JPG or SVG. Max 2MB.
              </p>
            </div>
          </div>

          <Separator />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" htmlFor="full-name" required>
              <Input
                id="full-name"
                name="full-name"
                defaultValue="Milo Kline"
                placeholder="Your name"
                data-attr="settings-full-name"
              />
            </Field>
            <Field label="Username" htmlFor="username" required>
              <Input
                id="username"
                name="username"
                defaultValue="milo"
                placeholder="username"
                data-attr="settings-username"
              />
            </Field>
            <Field label="Email" htmlFor="email" required>
              <Input
                id="email"
                name="email"
                type="email"
                defaultValue="milo@nebula.dev"
                data-attr="settings-email"
              />
            </Field>
            <Field label="Role" htmlFor="role">
              <Select id="role" name="role" defaultValue="engineer" data-attr="settings-role">
                <option value="engineer">Engineer</option>
                <option value="designer">Designer</option>
                <option value="pm">Product Manager</option>
                <option value="marketing">Marketing</option>
                <option value="founder">Founder</option>
              </Select>
            </Field>
          </div>

          <Field
            label="Bio"
            htmlFor="bio"
            description="Brief description for your profile. Max 180 characters."
          >
            <Textarea
              id="bio"
              name="bio"
              rows={3}
              maxLength={180}
              defaultValue="Principal engineer keeping the platform fast and boring."
              data-attr="settings-bio"
            />
          </Field>
        </CardContent>
        <div className="flex items-center justify-end gap-2 border-t bg-muted/30 p-4">
          <Button type="reset" variant="ghost" data-attr="settings-profile-reset">
            Reset
          </Button>
          <Button type="submit" data-attr="settings-profile-save">
            <Save className="h-4 w-4" />
            Save changes
          </Button>
        </div>
      </Card>
    </form>
  );
}

/* ----------------------------- Notifications ----------------------------- */

interface ToggleRow {
  key: string;
  title: string;
  description: string;
  default: boolean;
}

const notificationRows: ToggleRow[] = [
  {
    key: "product-updates",
    title: "Product updates",
    description: "News about features and improvements.",
    default: true,
  },
  {
    key: "weekly-digest",
    title: "Weekly digest",
    description: "A Monday summary of your workspace activity.",
    default: true,
  },
  {
    key: "mentions",
    title: "Mentions & comments",
    description: "When someone mentions you or replies.",
    default: false,
  },
  {
    key: "security-alerts",
    title: "Security alerts",
    description: "Important alerts about your account security.",
    default: true,
  },
];

function NotificationsForm() {
  const { toast } = useToast();
  const [channel, setChannel] = React.useState("all");
  const [toggles, setToggles] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(notificationRows.map((r) => [r.key, r.default]))
  );

  const setToggle = (key: string, value: boolean) =>
    setToggles((prev) => ({ ...prev, [key]: value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const on = Object.values(toggles).filter(Boolean).length;
    toast({
      title: "Notification preferences saved",
      description: `${on} of ${notificationRows.length} categories enabled.`,
      variant: "success",
    });
  };

  return (
    <form onSubmit={onSubmit} data-attr="settings-notifications-form">
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Choose what you hear about and where.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <Field label="Delivery channel" htmlFor="notif-channel">
            <Select
              id="notif-channel"
              name="notif-channel"
              value={channel}
              data-attr="settings-notif-channel"
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setChannel(e.target.value)
              }
            >
              <option value="all">Email and push</option>
              <option value="email">Email only</option>
              <option value="push">Push only</option>
              <option value="none">None</option>
            </Select>
          </Field>

          <Separator />

          <div className="divide-y divide-border rounded-lg border">
            {notificationRows.map((row) => (
              <div
                key={row.key}
                className="flex items-center justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">{row.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {row.description}
                  </p>
                </div>
                <Switch
                  checked={!!toggles[row.key]}
                  onCheckedChange={(v) => setToggle(row.key, v)}
                  aria-label={row.title}
                  data-attr={`settings-toggle-${row.key}`}
                />
              </div>
            ))}
          </div>
        </CardContent>
        <div className="flex items-center justify-end gap-2 border-t bg-muted/30 p-4">
          <Button type="submit" data-attr="settings-notifications-save">
            <Save className="h-4 w-4" />
            Save preferences
          </Button>
        </div>
      </Card>
    </form>
  );
}

/* -------------------------------- Billing -------------------------------- */

const plans = [
  { id: "starter", name: "Starter", price: "$0" },
  { id: "pro", name: "Pro", price: "$24" },
  { id: "scale", name: "Scale", price: "$79" },
];

function BillingForm() {
  const { toast } = useToast();
  const [plan, setPlan] = React.useState("pro");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Billing updated",
      description: `You are on the ${
        plans.find((p) => p.id === plan)?.name ?? ""
      } plan.`,
      variant: "success",
    });
  };

  return (
    <form onSubmit={onSubmit} data-attr="settings-billing-form">
      <Card>
        <CardHeader>
          <CardTitle>Billing</CardTitle>
          <CardDescription>
            Choose a plan and update your payment method.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Plan selection */}
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Plan</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {plans.map((p) => (
                <label
                  key={p.id}
                  htmlFor={`plan-${p.id}`}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors",
                    plan === p.id
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted/50"
                  )}
                >
                  <Radio
                    id={`plan-${p.id}`}
                    name="plan"
                    value={p.id}
                    checked={plan === p.id}
                    onChange={() => setPlan(p.id)}
                    className="mt-0.5"
                    data-attr={`settings-plan-${p.id}`}
                  />
                  <span>
                    <span className="flex items-center gap-2 text-sm font-medium">
                      {p.name}
                      {p.id === "pro" ? (
                        <Badge variant="primary">Popular</Badge>
                      ) : null}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {p.price}/mo
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <Separator />

          {/* Sensitive payment fields — excluded from capture */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Lock className="h-4 w-4 text-muted-foreground" />
              <h3 className="text-sm font-medium">Payment method</h3>
              <Badge variant="outline">ph-no-capture</Badge>
            </div>

            <Alert
              variant="warning"
              icon={<ShieldCheck className="h-5 w-5 text-warning" />}
              title="Excluded from autocapture"
              className="mb-4"
            >
              The fields below live inside an element whose class is{" "}
              <code>ph-no-capture</code>, so their values are never recorded.
              Use this pattern for passwords, card numbers and other secrets.
            </Alert>

            <div className="ph-no-capture grid gap-4 rounded-lg border border-dashed p-4 sm:grid-cols-2">
              <Field label="Cardholder name" htmlFor="cc-name" className="sm:col-span-2">
                <Input
                  id="cc-name"
                  name="cc-name"
                  placeholder="Name on card"
                  autoComplete="cc-name"
                  data-attr="settings-cc-name"
                />
              </Field>
              <Field label="Card number" htmlFor="cc-number" className="sm:col-span-2">
                <Input
                  id="cc-number"
                  name="cc-number"
                  inputMode="numeric"
                  placeholder="4242 4242 4242 4242"
                  autoComplete="cc-number"
                  data-attr="settings-cc-number"
                />
              </Field>
              <Field label="Expiry" htmlFor="cc-exp">
                <Input
                  id="cc-exp"
                  name="cc-exp"
                  placeholder="MM / YY"
                  autoComplete="cc-exp"
                />
              </Field>
              <Field label="CVC" htmlFor="cc-cvc">
                <Input
                  id="cc-cvc"
                  name="cc-cvc"
                  inputMode="numeric"
                  placeholder="123"
                  autoComplete="cc-csc"
                />
              </Field>
            </div>
          </div>
        </CardContent>
        <div className="flex items-center justify-end gap-2 border-t bg-muted/30 p-4">
          <Button type="submit" data-attr="settings-billing-save">
            <Save className="h-4 w-4" />
            Update billing
          </Button>
        </div>
      </Card>
    </form>
  );
}
