"use client";

import * as React from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Switch,
} from "@/components/ui";

export default function CounterWidget() {
  const [count, setCount] = React.useState(1248);
  const [live, setLive] = React.useState(false);

  React.useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setCount((c) => c + 1), 1000);
    return () => clearInterval(id);
  }, [live]);

  return (
    <div className="flex min-h-screen flex-col justify-center bg-background p-4">
      <Card className="w-full text-center">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-center gap-2">
            <CardTitle className="text-base">Active sessions</CardTitle>
            {live ? (
              <Badge variant="success">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                Live
              </Badge>
            ) : null}
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <p
            className="tabular-nums text-5xl font-black tracking-tight"
            aria-live="polite"
            data-attr="widget-counter-value"
          >
            {count.toLocaleString()}
          </p>

          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Decrease"
              data-attr="widget-counter-decrement"
              onClick={() => setCount((c) => c - 1)}
            >
              <Minus className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              data-attr="widget-counter-minus-10"
              onClick={() => setCount((c) => c - 10)}
            >
              −10
            </Button>
            <Button
              variant="outline"
              size="sm"
              data-attr="widget-counter-plus-10"
              onClick={() => setCount((c) => c + 10)}
            >
              +10
            </Button>
            <Button
              variant="primary"
              size="icon"
              aria-label="Increase"
              data-attr="widget-counter-increment"
              onClick={() => setCount((c) => c + 1)}
            >
              <Plus className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3 text-left">
            <div>
              <p className="text-sm font-medium">Auto-increment</p>
              <p className="text-xs text-muted-foreground">
                Tick up once per second.
              </p>
            </div>
            <Switch
              checked={live}
              onCheckedChange={setLive}
              aria-label="Toggle auto-increment"
              data-attr="widget-counter-live"
            />
          </div>

          <button
            type="button"
            data-attr="widget-counter-reset"
            onClick={() => {
              setCount(0);
              setLive(false);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Reset to zero
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
