"use client";

import * as React from "react";
import Link from "next/link";
import posthog from "posthog-js";
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Download,
  Home,
  HelpCircle,
  Mail,
} from "lucide-react";
import {
  Card,
  Badge,
  Button,
  buttonVariants,
  Separator,
  Skeleton,
  StarRating,
} from "@/components/ui";
import { useCart } from "@/components/providers/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { cn, formatDate } from "@/lib/utils";

const nextSteps = [
  {
    icon: Mail,
    title: "Check your inbox",
    body: "A receipt and your download links are on the way to the email you entered.",
  },
  {
    icon: Download,
    title: "Download your assets",
    body: "Everything is available instantly from your (pretend) account dashboard.",
  },
  {
    icon: HelpCircle,
    title: "Need a hand?",
    body: "Support can help with licensing, invoices or anything that looks off.",
  },
];

interface Order {
  number: string;
  date: string;
  email: string;
}

export default function SuccessPage() {
  const { clear } = useCart();
  const { toast } = useToast();
  const [order, setOrder] = React.useState<Order | null>(null);
  const [rating, setRating] = React.useState(0);
  const initialized = React.useRef(false);

  // Generate the order details on the client (avoids hydration mismatch) and
  // clear the cart now that the order is complete.
  React.useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const number = `NBL-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrder({ number, date: formatDate(new Date()), email: "you@example.com" });
    clear();
  }, [clear]);

  const copyOrderNumber = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.number);
      toast({ title: "Order number copied", variant: "success" });
    } catch {
      toast({ title: "Could not copy", variant: "error" });
    }
  };

  const submitFeedback = (value: number) => {
    setRating(value);
    posthog.capture("checkout_feedback_submitted", { rating: value });
    toast({
      title: "Thanks for the feedback!",
      description: `You rated checkout ${value} out of 5.`,
      variant: "success",
    });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {/* Confirmation */}
      <div className="flex animate-scale-in flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h2 className="mt-4 text-2xl font-bold tracking-tight">Order confirmed</h2>
        <p className="mt-2 text-muted-foreground">
          Thank you! Your order is on its way to your inbox. No real charge was
          made — this is a demo funnel.
        </p>
      </div>

      {/* Order details */}
      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Order number</p>
            {order ? (
              <p
                className="text-lg font-semibold tabular-nums"
                data-attr="order-number"
              >
                {order.number}
              </p>
            ) : (
              <Skeleton className="mt-1 h-6 w-32" />
            )}
          </div>
          <Button
            variant="outline"
            onClick={copyOrderNumber}
            disabled={!order}
            data-attr="copy-order-number"
          >
            <Copy className="h-4 w-4" />
            Copy
          </Button>
        </div>

        <Separator className="my-5" />

        <dl className="grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Date</dt>
            <dd className="mt-1 text-sm font-medium">
              {order ? order.date : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Confirmation sent to</dt>
            <dd className="mt-1 truncate text-sm font-medium">
              {order ? order.email : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Status</dt>
            <dd className="mt-1">
              <Badge variant="success">Paid</Badge>
            </dd>
          </div>
        </dl>
      </Card>

      {/* What happens next */}
      <Card className="p-6">
        <h3 className="font-semibold">What happens next</h3>
        <ol className="mt-4 space-y-4">
          {nextSteps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium">{step.title}</p>
                  <p className="text-sm text-muted-foreground">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Card>

      {/* Feedback */}
      <Card className="flex flex-col items-center gap-3 p-6 text-center">
        <h3 className="font-semibold">How was checkout?</h3>
        <StarRating
          value={rating}
          onChange={submitFeedback}
          size="lg"
          showValue={rating > 0}
        />
        <p className="text-xs text-muted-foreground">
          Rating fires an event you can watch roll into analytics.
        </p>
      </Card>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-center">
        <Link
          href="/"
          data-attr="success-back-home"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          <Home className="h-4 w-4" />
          Back home
        </Link>
        <Link
          href="/store"
          data-attr="success-continue-shopping"
          className={cn(buttonVariants())}
        >
          Continue shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
