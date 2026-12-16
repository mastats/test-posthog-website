// Server-side PostHog log export (Node.js runtime only).
//
// This module owns a dedicated OpenTelemetry LoggerProvider that ships to
// PostHog Logs. Only lines emitted through `postHogLogger` are exported; the
// app's existing console output / loggers are NOT routed here.
//
// To also export other logs, emit them through `postHogLogger` (or bridge your
// existing logger to it) — nothing else is attached on purpose.
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { SeverityNumber, type Logger } from "@opentelemetry/api-logs";
import { resourceFromAttributes } from "@opentelemetry/resources";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

function warnMissing(name: string) {
  if (process.env.NODE_ENV !== "production") {
    console.warn(
      `${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`,
    );
  }
}

if (!token) warnMissing("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN");
if (!host) warnMissing("NEXT_PUBLIC_POSTHOG_HOST");

// Taken from the provider we construct (not the global `logs` API), so it
// works regardless of OpenTelemetry package version alignment.
export const loggerProvider: LoggerProvider | null =
  token && host
    ? new LoggerProvider({
        resource: resourceFromAttributes({ "service.name": "nebula-posthog-test" }),
        processors: [
          new BatchLogRecordProcessor({
            exporter: new OTLPLogExporter({
              url: `${host.replace(/\/+$/, "")}/i/v1/logs`,
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }),
          }),
        ],
      })
    : null;

export const postHogLogger: Logger | null =
  loggerProvider?.getLogger("nebula-posthog-logs") ?? null;

export { SeverityNumber };

/** Flush pending logs with a bounded wait; never throws. */
export async function flushPostHogLogs(timeoutMs = 3000): Promise<void> {
  if (!loggerProvider) return;
  try {
    await Promise.race([
      loggerProvider.forceFlush(),
      new Promise<void>((resolve) => setTimeout(resolve, timeoutMs).unref?.()),
    ]);
  } catch {
    // Log delivery must never affect the app.
  }
}
