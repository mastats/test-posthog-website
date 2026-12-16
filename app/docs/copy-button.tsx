"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import posthog from "posthog-js";
import { useToast } from "@/components/providers/toast-provider";
import { cn } from "@/lib/utils";

export interface CopyButtonProps {
  /** The exact text to place on the clipboard. */
  code: string;
  label?: string;
  className?: string;
}

/**
 * Client island used throughout the docs. It is a real <button> so product
 * analytics autocapture picks it up by its `data-attr`. On click it copies the
 * supplied code to the clipboard and shows a toast.
 */
export function CopyButton({ code, label = "Copy", className }: CopyButtonProps) {
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        // Fallback for browsers without the async clipboard API.
        const ta = document.createElement("textarea");
        ta.value = code;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      posthog.capture("docs_code_copied", {
        code_length: code.length,
        page_path: window.location.pathname,
      });
      toast({ title: "Copied to clipboard", variant: "success" });
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      toast({
        title: "Couldn’t copy automatically",
        description: "Select the code and copy it manually.",
        variant: "error",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-attr="docs-copy-code"
      aria-label="Copy code to clipboard"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
        className
      )}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-success" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {copied ? "Copied" : label}
    </button>
  );
}
