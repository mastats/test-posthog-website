"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import {
  ArrowLeft,
  CreditCard,
  FileText,
  Lock,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  Alert,
  Card,
  Button,
  buttonVariants,
  Field,
  Input,
  Radio,
  Checkbox,
} from "@/components/ui";
import { useCart } from "@/components/providers/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { useMounted } from "@/lib/hooks";
import { cn, formatPrice } from "@/lib/utils";

const TAX_RATE = 0.08;

const paymentMethods = [
  { value: "card", label: "Card", icon: CreditCard },
  { value: "wallet", label: "Mobile wallet", icon: Smartphone },
  { value: "invoice", label: "Invoice", icon: FileText },
];

export default function PaymentPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { subtotal, count } = useCart();
  const mounted = useMounted();
  const [method, setMethod] = React.useState("card");

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const methodLabel =
    paymentMethods.find((m) => m.value === method)?.label ?? method;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    posthog.capture("order_placed", {
      payment_method: method,
      item_count: count,
      subtotal,
      tax,
      total,
    });
    toast({
      title: "Payment confirmed",
      description: "Placing your order…",
      variant: "success",
    });
    router.push("/checkout/success");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Payment</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          No real charge is made — this is a demo funnel. Use any values you like.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        name="payment"
        data-attr="payment-form"
        className="space-y-6"
      >
        {/* Payment method */}
        <Card className="p-5 sm:p-6">
          <h3 className="font-medium">Payment method</h3>
          <div
            className="mt-3 grid gap-3 sm:grid-cols-3"
            role="radiogroup"
            aria-label="Payment method"
          >
            {paymentMethods.map((m) => {
              const Icon = m.icon;
              const selected = method === m.value;
              return (
                <label
                  key={m.value}
                  data-attr={`pay-method-${m.value}`}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-lg border p-3 text-sm transition-colors",
                    selected ? "border-primary bg-primary/5" : "hover:bg-muted/50"
                  )}
                >
                  <Radio
                    name="paymentMethod"
                    value={m.value}
                    checked={selected}
                    onChange={() => setMethod(m.value)}
                  />
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{m.label}</span>
                </label>
              );
            })}
          </div>
        </Card>

        {method === "card" ? (
          <Card className="space-y-5 p-5 sm:p-6">
            <Field label="Cardholder name" htmlFor="pay-name" required>
              <Input
                id="pay-name"
                name="cardName"
                autoComplete="cc-name"
                placeholder="Jane Appleseed"
                required
                data-attr="pay-name"
              />
            </Field>

            <Alert
              variant="warning"
              icon={<ShieldCheck className="h-5 w-5 text-warning" />}
              title="Sensitive fields are excluded from capture"
            >
              The card number, expiry and security code below sit inside an element
              whose class includes{" "}
              <code className="rounded bg-muted px-1 py-0.5 text-xs">
                ph-no-capture
              </code>
              , so autocapture and session replay never record their values.
            </Alert>

            {/* Sensitive block — excluded from autocapture & session replay. */}
            <div className="ph-no-capture space-y-5 rounded-lg border border-dashed border-warning/40 bg-warning/5 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <Lock className="h-3.5 w-3.5" />
                ph-no-capture — these inputs are never recorded
              </div>

              <Field label="Card number" htmlFor="pay-number" required>
                <Input
                  id="pay-number"
                  name="cardNumber"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="4242 4242 4242 4242"
                  required
                  data-attr="pay-number"
                />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Expiry" htmlFor="pay-exp" required>
                  <Input
                    id="pay-exp"
                    name="cardExpiry"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="MM / YY"
                    required
                    data-attr="pay-exp"
                  />
                </Field>
                <Field label="CVC" htmlFor="pay-cvc" required>
                  <Input
                    id="pay-cvc"
                    name="cardCvc"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="123"
                    required
                    data-attr="pay-cvc"
                  />
                </Field>
              </div>

              <label
                htmlFor="save-card"
                className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground"
              >
                <Checkbox id="save-card" name="saveCard" data-attr="save-card" />
                Securely save this card for next time
              </label>
            </div>

            <Field
              label="Billing postal code"
              htmlFor="pay-zip"
              description="Not sensitive — captured normally for comparison."
              required
            >
              <Input
                id="pay-zip"
                name="billingPostal"
                autoComplete="postal-code"
                placeholder="94103"
                required
                className="sm:max-w-xs"
                data-attr="pay-zip"
              />
            </Field>
          </Card>
        ) : (
          <Card className="p-5 sm:p-6">
            <Alert variant="info" title={`Continue with ${methodLabel}`}>
              In a real store you would be redirected to {methodLabel} to authorize
              the payment. For this demo, just place the order to finish the funnel.
            </Alert>
          </Card>
        )}

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-success" />
          Payments are encrypted in transit. This demo never charges a card.
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/checkout/shipping"
            data-attr="back-to-shipping"
            className={cn(buttonVariants({ variant: "ghost" }))}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to shipping
          </Link>
          <Button
            type="submit"
            size="lg"
            data-attr="place-order"
            className="sm:min-w-56"
          >
            <Lock className="h-4 w-4" />
            {mounted && subtotal > 0
              ? `Pay ${formatPrice(total)}`
              : "Place order"}
          </Button>
        </div>
      </form>
    </div>
  );
}
