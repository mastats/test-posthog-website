"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import { ArrowLeft, ArrowRight, Truck, Zap } from "lucide-react";
import {
  Card,
  Button,
  buttonVariants,
  Field,
  Input,
  Select,
  Radio,
  Checkbox,
  Switch,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { cn } from "@/lib/utils";

const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Spain",
  "Australia",
  "Japan",
  "Brazil",
  "India",
  "Other",
];

const deliveryOptions = [
  {
    value: "standard",
    label: "Standard",
    price: "Free",
    hint: "Instant digital delivery",
    icon: Truck,
  },
  {
    value: "express",
    label: "Priority",
    price: "$12.00",
    hint: "Jump the (imaginary) queue",
    icon: Zap,
  },
];

export default function ShippingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [deliveryMethod, setDeliveryMethod] = React.useState("standard");
  const [sameBilling, setSameBilling] = React.useState(true);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    posthog.capture("shipping_details_submitted", {
      delivery_method: deliveryMethod,
      billing_same_as_shipping: sameBilling,
    });
    toast({
      title: "Shipping details saved",
      description: "Continuing to payment.",
      variant: "success",
    });
    router.push("/checkout/payment");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Shipping details</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Where should we send your receipt and download links? Nothing here is
          real — enter anything.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        name="shipping-address"
        data-attr="shipping-form"
        className="space-y-6"
      >
        {/* Address */}
        <Card className="p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Full name"
              htmlFor="ship-name"
              required
              className="sm:col-span-2"
            >
              <Input
                id="ship-name"
                name="name"
                autoComplete="name"
                placeholder="Jane Appleseed"
                required
                data-attr="ship-name"
              />
            </Field>

            <Field
              label="Email"
              htmlFor="ship-email"
              description="Your receipt is sent here."
              required
            >
              <Input
                id="ship-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="jane@example.com"
                required
                data-attr="ship-email"
              />
            </Field>

            <Field
              label="Phone"
              htmlFor="ship-phone"
              description="Optional, for delivery updates."
            >
              <Input
                id="ship-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 555 000 1234"
                data-attr="ship-phone"
              />
            </Field>

            <Field
              label="Country / region"
              htmlFor="ship-country"
              required
              className="sm:col-span-2"
            >
              <Select
                id="ship-country"
                name="country"
                defaultValue="United States"
                required
                data-attr="ship-country"
              >
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </Field>

            <Field
              label="Address"
              htmlFor="ship-address"
              required
              className="sm:col-span-2"
            >
              <Input
                id="ship-address"
                name="address"
                autoComplete="address-line1"
                placeholder="123 Market Street"
                required
                data-attr="ship-address"
              />
            </Field>

            <Field
              label="Apartment, suite, etc."
              htmlFor="ship-address2"
              className="sm:col-span-2"
            >
              <Input
                id="ship-address2"
                name="address2"
                autoComplete="address-line2"
                placeholder="Unit 4B (optional)"
                data-attr="ship-address2"
              />
            </Field>

            <Field label="City" htmlFor="ship-city" required>
              <Input
                id="ship-city"
                name="city"
                autoComplete="address-level2"
                placeholder="San Francisco"
                required
                data-attr="ship-city"
              />
            </Field>

            <Field label="State / province" htmlFor="ship-state">
              <Input
                id="ship-state"
                name="state"
                autoComplete="address-level1"
                placeholder="CA"
                data-attr="ship-state"
              />
            </Field>

            <Field label="Postal code" htmlFor="ship-postal" required>
              <Input
                id="ship-postal"
                name="postal"
                autoComplete="postal-code"
                placeholder="94103"
                required
                data-attr="ship-postal"
              />
            </Field>
          </div>
        </Card>

        {/* Delivery method */}
        <Card className="p-5 sm:p-6">
          <h3 className="font-medium">Delivery method</h3>
          <div
            className="mt-3 grid gap-3 sm:grid-cols-2"
            role="radiogroup"
            aria-label="Delivery method"
          >
            {deliveryOptions.map((option) => {
              const Icon = option.icon;
              const selected = deliveryMethod === option.value;
              return (
                <label
                  key={option.value}
                  data-attr={`delivery-${option.value}`}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors",
                    selected
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted/50"
                  )}
                >
                  <Radio
                    name="delivery"
                    value={option.value}
                    checked={selected}
                    onChange={() => setDeliveryMethod(option.value)}
                    className="mt-0.5"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        {option.label}
                      </span>
                      <span className="text-sm font-medium">{option.price}</span>
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {option.hint}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </Card>

        {/* Options */}
        <Card className="space-y-4 p-5 sm:p-6">
          <label
            htmlFor="save-address"
            className="flex cursor-pointer items-center gap-3 text-sm"
          >
            <Checkbox
              id="save-address"
              name="saveAddress"
              defaultChecked
              data-attr="save-address"
            />
            Save this address for next time
          </label>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm">Billing address same as shipping</span>
            <Switch
              checked={sameBilling}
              onCheckedChange={setSameBilling}
              id="same-billing"
              aria-label="Billing address same as shipping"
              data-attr="same-billing"
            />
          </div>
        </Card>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/checkout"
            data-attr="back-to-cart"
            className={cn(buttonVariants({ variant: "ghost" }))}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to cart
          </Link>
          <Button
            type="submit"
            size="lg"
            data-attr="continue-to-payment"
            className="sm:min-w-56"
          >
            Continue to payment
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
