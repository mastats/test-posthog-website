// Next.js instrumentation hook: runs once when the server starts.
export async function register() {
  // OpenTelemetry log export is Node.js-only (never the edge runtime or browser).
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { postHogLogger, SeverityNumber, flushPostHogLogs } = await import(
    "./lib/posthog-logs"
  );
  if (!postHogLogger) return;

  // Emit and move on: delivery is batched in the background and never awaited
  // here, so a slow PostHog host cannot hold up the server starting.
  postHogLogger.emit({
    body: "nextjs_server_started",
    severityNumber: SeverityNumber.INFO,
    attributes: {
      runtime: "nodejs",
      environment: process.env.NODE_ENV ?? "unknown",
    },
  });

  // Flush any remaining batched logs when the process drains naturally.
  process.once("beforeExit", () => {
    void flushPostHogLogs();
  });
}
