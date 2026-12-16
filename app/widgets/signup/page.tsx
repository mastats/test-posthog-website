"use client";

import * as React from "react";
import { CheckCircle2, Mail, Send, Sparkles } from "lucide-react";
import posthog from "posthog-js";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Label,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";

export default function SignupWidget() {
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    posthog.capture("newsletter_subscribed");
    setDone(true);
    toast({
      title: "You are on the list",
      description: `We will email ${email}.`,
      variant: "success",
    });
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-background p-4">
      <Card className="w-full">
        <CardHeader className="pb-2">
          <Badge variant="primary" className="mb-1 w-fit">
            <Sparkles className="h-3 w-3" />
            Newsletter
          </Badge>
          <CardTitle className="text-base">Join the Nebula list</CardTitle>
          <p className="text-sm text-muted-foreground">
            Product updates, once a week. No spam.
          </p>
        </CardHeader>
        <CardContent>
          {done ? (
            <div className="flex flex-col items-center gap-2 rounded-lg border border-success/30 bg-success/5 p-6 text-center">
              <CheckCircle2 className="h-8 w-8 text-success" />
              <p className="text-sm font-semibold">Subscribed!</p>
              <p className="text-xs text-muted-foreground">
                Check {email || "your inbox"} to confirm.
              </p>
              <button
                type="button"
                data-attr="widget-signup-again"
                onClick={() => {
                  setDone(false);
                  setEmail("");
                }}
                className="mt-1 text-sm font-medium text-primary hover:underline"
              >
                Use another email
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              data-attr="widget-signup-form"
              className="space-y-3"
            >
              <div className="space-y-1.5">
                <Label htmlFor="signup-email">Email address</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="signup-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    data-attr="widget-signup-email"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setEmail(e.target.value)
                    }
                    className="pl-9"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 text-xs text-muted-foreground">
                <Checkbox
                  name="consent"
                  defaultChecked
                  data-attr="widget-signup-consent"
                  className="mt-0.5"
                />
                <span>Send me occasional product news and tips.</span>
              </label>

              <Button type="submit" className="w-full" data-attr="widget-signup-submit">
                <Send className="h-4 w-4" />
                Subscribe
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
