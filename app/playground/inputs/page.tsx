"use client";

import * as React from "react";
import {
  BarChart3,
  Bell,
  Calendar,
  Check,
  Eye,
  EyeOff,
  FileText,
  LayoutGrid,
  Lock,
  MessageSquare,
  Minus,
  MousePointerClick,
  Palette,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  Tag,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  Wand2,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import {
  Alert,
  Badge,
  Button,
  Card,
  Field,
  Input,
  Label,
  Progress,
  Slider,
  StarRating,
  Switch,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { useClickOutside } from "@/lib/hooks";
import { cn, clamp } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Small shared building blocks                                               */
/* -------------------------------------------------------------------------- */

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** Consistent demo card: icon + title + description, then the control. */
function DemoCard({
  icon: Icon,
  title,
  description,
  badge,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card className="flex animate-fade-in-up flex-col p-6">
      <div className="mb-5 flex items-start gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold leading-tight">{title}</h3>
            {badge}
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4">{children}</div>
    </Card>
  );
}

/** Live value readout, pinned to the bottom of each card. */
function Readout({
  label = "Current value",
  value,
}: {
  label?: string;
  value: React.ReactNode;
}) {
  return (
    <div className="mt-auto flex items-center justify-between gap-3 rounded-lg border bg-muted/40 px-3 py-2">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <code className="max-w-[60%] truncate font-mono text-sm font-semibold">
        {value}
      </code>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Range slider                                                            */
/* -------------------------------------------------------------------------- */

function SliderDemo() {
  const [vol, setVol] = React.useState(60);
  return (
    <DemoCard
      icon={SlidersHorizontal}
      title="Range slider"
      description="Styled native range input."
    >
      <Field label="Volume" htmlFor="volume-slider">
        <div className="flex items-center gap-3">
          <VolumeX className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <Slider
            id="volume-slider"
            name="volume"
            min={0}
            max={100}
            value={vol}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setVol(Number(e.target.value))
            }
            data-attr="volume-slider"
            aria-label="Volume"
          />
          <Volume2 className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
        </div>
      </Field>
      <div>
        <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
          <span>Level</span>
          <span>{vol}%</span>
        </div>
        <Progress value={vol} max={100} />
      </div>
      <Readout label="Value" value={`${vol} / 100`} />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Switch group                                                            */
/* -------------------------------------------------------------------------- */

const TOGGLES = [
  { key: "notifications", label: "Push notifications", desc: "Realtime alerts", icon: Bell },
  { key: "sound", label: "Sound effects", desc: "Play UI sounds", icon: Volume2 },
  { key: "autoUpdate", label: "Auto-update", desc: "Install in background", icon: RefreshCw },
  { key: "telemetry", label: "Share usage data", desc: "Help improve Nebula", icon: BarChart3 },
] as const;

function SwitchesDemo() {
  const [state, setState] = React.useState<Record<string, boolean>>({
    notifications: true,
    sound: false,
    autoUpdate: true,
    telemetry: false,
  });
  const on = Object.values(state).filter(Boolean).length;
  return (
    <DemoCard icon={Zap} title="Switch group" description="Several controlled toggles.">
      <div className="divide-y divide-border rounded-lg border">
        {TOGGLES.map((t) => {
          const Icon = t.icon;
          const id = `switch-${t.key}`;
          return (
            <div key={t.key} className="flex items-center justify-between gap-3 p-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <Label htmlFor={id} className="cursor-pointer">
                    {t.label}
                  </Label>
                  <p className="truncate text-xs text-muted-foreground">{t.desc}</p>
                </div>
              </div>
              <Switch
                id={id}
                name={t.key}
                checked={state[t.key]}
                onCheckedChange={(v) =>
                  setState((s) => ({ ...s, [t.key]: v }))
                }
                aria-label={t.label}
              />
            </div>
          );
        })}
      </div>
      <Readout label="Enabled" value={`${on} of ${TOGGLES.length}`} />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Segmented control                                                       */
/* -------------------------------------------------------------------------- */

const RANGES = ["Day", "Week", "Month", "Year"] as const;

function SegmentedDemo() {
  const [val, setVal] = React.useState<(typeof RANGES)[number]>("Week");
  return (
    <DemoCard
      icon={LayoutGrid}
      title="Segmented control"
      description="A row of buttons, one active."
    >
      <Field label="Date range">
        <div
          role="tablist"
          aria-label="Date range"
          className="inline-flex w-full rounded-lg border bg-muted p-1"
        >
          {RANGES.map((opt) => {
            const active = val === opt;
            return (
              <button
                key={opt}
                type="button"
                role="tab"
                aria-selected={active}
                data-attr="segment-option"
                onClick={() => setVal(opt)}
                className={cn(
                  "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </Field>
      <Readout label="Selected" value={val} />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Combobox / autocomplete                                                 */
/* -------------------------------------------------------------------------- */

const FRAMEWORKS = [
  "Next.js",
  "React",
  "Vue",
  "Svelte",
  "Angular",
  "SolidJS",
  "Astro",
  "Remix",
  "Nuxt",
  "Qwik",
  "Preact",
  "Gatsby",
  "Lit",
  "Ember",
];

function ComboboxDemo() {
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<string | null>(null);
  const ref = useClickOutside<HTMLDivElement>(() => setOpen(false));
  const filtered = FRAMEWORKS.filter((f) =>
    f.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <DemoCard
      icon={Search}
      title="Combobox"
      description="Type to filter, click to fill."
    >
      <Field label="Framework" htmlFor="combobox-input">
        <div ref={ref} className="relative">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              id="combobox-input"
              name="framework"
              role="combobox"
              aria-expanded={open}
              aria-autocomplete="list"
              autoComplete="off"
              placeholder="Search frameworks..."
              value={query}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setQuery(e.target.value);
                setSelected(null);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              className="pl-9 pr-9"
              data-attr="combobox-input"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                data-attr="combobox-clear"
                onClick={() => {
                  setQuery("");
                  setSelected(null);
                  setOpen(true);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
          {open ? (
            <ul
              role="listbox"
              className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-lg border bg-card p-1 shadow-lg"
            >
              {filtered.length === 0 ? (
                <li className="px-3 py-2 text-sm text-muted-foreground">
                  No matches
                </li>
              ) : (
                filtered.map((f) => (
                  <li key={f} role="option" aria-selected={selected === f}>
                    <button
                      type="button"
                      data-attr="combobox-option"
                      onClick={() => {
                        setQuery(f);
                        setSelected(f);
                        setOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-muted"
                    >
                      <span>{f}</span>
                      {selected === f ? (
                        <Check className="h-4 w-4 text-primary" />
                      ) : null}
                    </button>
                  </li>
                ))
              )}
            </ul>
          ) : null}
        </div>
      </Field>
      <Readout label="Selected" value={selected ?? "none"} />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Color picker                                                            */
/* -------------------------------------------------------------------------- */

const SWATCHES = [
  "#6366f1",
  "#8b5cf6",
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#ec4899",
  "#64748b",
];

function ColorDemo() {
  const [color, setColor] = React.useState("#6366f1");
  return (
    <DemoCard
      icon={Palette}
      title="Color picker"
      description="Native picker plus preset swatches."
    >
      <Field label="Brand color" htmlFor="color-input">
        <div className="flex items-center gap-3">
          {/* Native color input — the browser's own picker UI. */}
          <input
            id="color-input"
            name="color"
            type="color"
            value={color}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setColor(e.target.value)
            }
            aria-label="Choose a color"
            data-attr="color-input"
            className="h-10 w-14 cursor-pointer rounded-md border bg-background p-1"
          />
          {/* Inline style here is the demo's data (a chosen color), not theme styling. */}
          <div
            className="h-10 flex-1 rounded-md border"
            style={{ backgroundColor: color }}
            aria-hidden
          />
        </div>
      </Field>
      <div>
        <Label className="mb-2 block">Presets</Label>
        <div className="flex flex-wrap gap-2">
          {SWATCHES.map((sw) => {
            const active = color.toLowerCase() === sw.toLowerCase();
            return (
              <button
                key={sw}
                type="button"
                aria-label={`Use ${sw}`}
                aria-pressed={active}
                data-attr="color-swatch"
                onClick={() => setColor(sw)}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-transform hover:scale-110",
                  active ? "border-foreground" : "border-transparent"
                )}
                style={{ backgroundColor: sw }}
              >
                {active ? <Check className="h-4 w-4 text-white" /> : null}
              </button>
            );
          })}
        </div>
      </div>
      <Readout label="Hex" value={color.toUpperCase()} />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Date & time inputs                                                      */
/* -------------------------------------------------------------------------- */

const DATE_FIELDS = [
  { key: "date", label: "Date", type: "date" },
  { key: "time", label: "Time", type: "time" },
  { key: "datetime", label: "Date & time", type: "datetime-local" },
  { key: "month", label: "Month", type: "month" },
  { key: "week", label: "Week", type: "week" },
] as const;

function DateTimeDemo() {
  const [values, setValues] = React.useState<Record<string, string>>({
    date: "",
    time: "",
    datetime: "",
    month: "",
    week: "",
  });
  const filled = Object.values(values).filter(Boolean).length;
  return (
    <DemoCard
      icon={Calendar}
      title="Date & time"
      description="Every native temporal input type."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DATE_FIELDS.map((f) => (
          <Field key={f.key} label={f.label} htmlFor={`dt-${f.key}`}>
            <Input
              id={`dt-${f.key}`}
              name={f.key}
              type={f.type}
              value={values[f.key]}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setValues((v) => ({ ...v, [f.key]: e.target.value }))
              }
              data-attr={`datetime-${f.key}`}
            />
          </Field>
        ))}
      </div>
      <Readout label="Fields set" value={`${filled} / ${DATE_FIELDS.length}`} />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. OTP input                                                               */
/* -------------------------------------------------------------------------- */

function OtpDemo() {
  const [digits, setDigits] = React.useState<string[]>(["", "", "", "", "", ""]);
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const code = digits.join("");
  const complete = digits.every((d) => d !== "");

  function setAt(i: number, val: string) {
    setDigits((prev) => {
      const next = [...prev];
      next[i] = val;
      return next;
    });
  }

  function handleChange(i: number, e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value.replace(/\D/g, "");
    if (!v) {
      setAt(i, "");
      return;
    }
    setAt(i, v.slice(-1));
    if (i < 5) refs.current[i + 1]?.focus();
  }

  function handleKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      refs.current[i - 1]?.focus();
    }
  }

  function handlePaste(i: number, e: React.ClipboardEvent<HTMLInputElement>) {
    const text = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!text) return;
    e.preventDefault();
    setDigits((prev) => {
      const next = [...prev];
      for (let k = 0; k < text.length && i + k < 6; k++) next[i + k] = text[k];
      return next;
    });
    refs.current[Math.min(i + text.length, 5)]?.focus();
  }

  return (
    <DemoCard
      icon={MessageSquare}
      title="OTP input"
      description="Six boxes with auto-advancing focus."
      badge={complete ? <Badge variant="success">Complete</Badge> : undefined}
    >
      <Field label="Verification code">
        <div className="flex gap-2">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              value={d}
              inputMode="numeric"
              maxLength={1}
              aria-label={`Digit ${i + 1}`}
              data-attr="otp-digit"
              onChange={(e) => handleChange(i, e)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={(e) => handlePaste(i, e)}
              className="h-12 min-w-0 flex-1 rounded-md border border-input bg-background text-center text-lg font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          ))}
        </div>
      </Field>
      <Readout label="Code" value={code || "------"} />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Tag input                                                               */
/* -------------------------------------------------------------------------- */

function TagInputDemo() {
  const { toast } = useToast();
  const [tags, setTags] = React.useState<string[]>(["analytics", "autocapture"]);
  const [draft, setDraft] = React.useState("");

  function addTag() {
    const t = draft.trim();
    if (!t) return;
    if (tags.includes(t)) {
      toast({ title: "Already added", description: `“${t}” is in the list.`, variant: "warning" });
      return;
    }
    setTags((prev) => [...prev, t]);
    setDraft("");
    toast({ title: "Tag added", description: `“${t}”`, variant: "success" });
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !draft && tags.length) {
      setTags((prev) => prev.slice(0, -1));
    }
  }

  return (
    <DemoCard
      icon={Tag}
      title="Tag input"
      description="Type and press Enter to add a chip."
    >
      <Field label="Tags">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTag();
          }}
        >
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-input bg-background p-2 shadow-sm transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 py-1 pl-2.5 pr-1 text-xs font-medium text-primary"
              >
                {tag}
                <button
                  type="button"
                  aria-label={`Remove ${tag}`}
                  data-attr="remove-tag"
                  onClick={() => setTags((prev) => prev.filter((x) => x !== tag))}
                  className="rounded-full p-0.5 transition-colors hover:bg-primary/20"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <input
              name="tag"
              value={draft}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setDraft(e.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder={tags.length ? "Add another..." : "Type and press Enter"}
              aria-label="Add a tag"
              data-attr="tag-input"
              className="min-w-[8ch] flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              aria-label="Add tag"
              data-attr="add-tag"
              className="rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </form>
      </Field>
      <Readout
        label="Tags"
        value={tags.length ? tags.join(", ") : "none"}
      />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Interactive star rating                                                 */
/* -------------------------------------------------------------------------- */

function RatingDemo() {
  const [rating, setRating] = React.useState(3);
  return (
    <DemoCard
      icon={Star}
      title="Star rating"
      description="Interactive — emits onChange."
    >
      <Field label="Your rating">
        <StarRating value={rating} onChange={setRating} size="lg" showValue />
      </Field>
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <Button
            key={n}
            variant={rating === n ? "primary" : "outline"}
            size="sm"
            data-attr="rating-quick-set"
            onClick={() => setRating(n)}
          >
            {n}
          </Button>
        ))}
      </div>
      <Readout label="Stars" value={`${rating} / 5`} />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Number input + quantity stepper                                        */
/* -------------------------------------------------------------------------- */

function StepperDemo() {
  const [qty, setQty] = React.useState(1);
  const set = (n: number) => setQty(clamp(n, 1, 99));
  return (
    <DemoCard
      icon={ShoppingCart}
      title="Quantity stepper"
      description="Number field with +/- buttons."
    >
      <Field label="Quantity" htmlFor="qty-input">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Decrease quantity"
            data-attr="qty-decrease"
            disabled={qty <= 1}
            onClick={() => set(qty - 1)}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            id="qty-input"
            name="quantity"
            type="number"
            min={1}
            max={99}
            value={qty}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              set(Number(e.target.value) || 1)
            }
            data-attr="qty-input"
            className="w-20 text-center"
          />
          <Button
            variant="outline"
            size="icon"
            aria-label="Increase quantity"
            data-attr="qty-increase"
            disabled={qty >= 99}
            onClick={() => set(qty + 1)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </Field>
      <Readout label="Quantity" value={qty} />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 11. File dropzone                                                          */
/* -------------------------------------------------------------------------- */

function DropzoneDemo() {
  const { toast } = useToast();
  const [files, setFiles] = React.useState<{ name: string; size: number }[]>([]);
  const [drag, setDrag] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  function add(list: FileList) {
    const arr = Array.from(list).map((f) => ({ name: f.name, size: f.size }));
    if (!arr.length) return;
    setFiles((prev) => [...prev, ...arr]);
    toast({
      title: `${arr.length} file${arr.length > 1 ? "s" : ""} added`,
      variant: "success",
    });
  }

  return (
    <DemoCard
      icon={Upload}
      title="File dropzone"
      description="Drag & drop or click to browse."
      badge={
        files.length ? <Badge variant="primary">{files.length}</Badge> : undefined
      }
    >
      {/* Clickable div (role=button) — a non-standard autocapture target. */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload files"
        data-attr="file-dropzone"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e: React.DragEvent<HTMLDivElement>) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={(e: React.DragEvent<HTMLDivElement>) => {
          e.preventDefault();
          setDrag(false);
        }}
        onDrop={(e: React.DragEvent<HTMLDivElement>) => {
          e.preventDefault();
          setDrag(false);
          add(e.dataTransfer.files);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 text-center transition-colors",
          drag
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/40 hover:bg-muted/40"
        )}
      >
        <Upload className="h-6 w-6 text-muted-foreground" aria-hidden />
        <p className="mt-2 text-sm font-medium">Drop files here</p>
        <p className="text-xs text-muted-foreground">or click to browse</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files) add(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {files.length > 0 ? (
        <>
          <ul className="space-y-1">
            {files.map((f, i) => (
              <li
                key={`${f.name}-${i}`}
                className="flex items-center justify-between gap-2 rounded-md border bg-muted/30 px-3 py-2 text-sm"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="truncate">{f.name}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {formatBytes(f.size)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${f.name}`}
                    data-attr="remove-file"
                    onClick={() =>
                      setFiles((prev) => prev.filter((_, idx) => idx !== i))
                    }
                    className="rounded p-0.5 text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
          <Button
            variant="ghost"
            size="sm"
            data-attr="clear-files"
            onClick={() => setFiles([])}
            className="self-start text-muted-foreground"
          >
            <Trash2 className="h-4 w-4" />
            Clear all
          </Button>
        </>
      ) : null}

      <Readout
        label="Files"
        value={files.length ? `${files.length} selected` : "none"}
      />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. Sensitive / masked input (excluded from capture)                       */
/* -------------------------------------------------------------------------- */

function SensitiveDemo() {
  const { toast } = useToast();
  const [value, setValue] = React.useState("");
  const [show, setShow] = React.useState(false);
  return (
    <DemoCard
      icon={Lock}
      title="Sensitive input"
      description="Deliberately excluded from capture."
      badge={<Badge variant="warning">Masked</Badge>}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast({
            title: "Secret saved",
            description: "The value never left this browser.",
            variant: "success",
          });
        }}
        className="flex flex-col gap-4"
      >
        <Alert
          variant="warning"
          icon={<ShieldCheck className="h-4 w-4 text-warning" />}
        >
          This field sits inside{" "}
          <code className="font-mono">.ph-no-capture</code>, so autocapture
          records the click but never the characters you type.
        </Alert>
        <Field label="API secret key" htmlFor="api-secret">
          {/* ph-no-capture: PostHog masks any input under this class. */}
          <div className="ph-no-capture relative">
            <Input
              id="api-secret"
              name="apiSecret"
              type={show ? "text" : "password"}
              value={value}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setValue(e.target.value)
              }
              placeholder="sk_live_••••••••••••"
              autoComplete="off"
              className="pr-10"
              data-attr="sensitive-input"
            />
            <button
              type="button"
              aria-label={show ? "Hide secret" : "Show secret"}
              data-attr="toggle-secret-visibility"
              onClick={() => setShow((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </Field>
        <Button type="submit" data-attr="save-secret" className="w-full">
          <Lock className="h-4 w-4" />
          Save securely
        </Button>
      </form>
      <Readout
        label="Captured as"
        value={value ? "•".repeat(Math.min(value.length, 16)) : "empty"}
      />
    </DemoCard>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function InputsPlaygroundPage() {
  const { toast } = useToast();
  const [resetKey, setResetKey] = React.useState(0);

  return (
    <>
      <PageHeader
        title="Inputs & controls"
        description="A gallery of controlled form controls — sliders, switches, comboboxes, pickers, OTP, tags and dropzones. Every control shows its live value and carries a stable data-attr for autocapture."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Playground", href: "/playground" },
          { label: "Inputs & controls" },
        ]}
        actions={
          <>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              <MousePointerClick className="h-3.5 w-3.5" />
              12 live controls
            </Badge>
            <Button
              variant="outline"
              data-attr="reset-all-inputs"
              onClick={() => {
                setResetKey((k) => k + 1);
                toast({
                  title: "Inputs reset",
                  description: "Every control is back to its default.",
                  variant: "info",
                });
              }}
            >
              <RotateCcw className="h-4 w-4" />
              Reset all
            </Button>
          </>
        }
      />

      <Section>
        <Alert
          variant="info"
          icon={<Wand2 className="h-4 w-4 text-primary" />}
          title="How to read this page"
          className="mb-8 animate-fade-in-up"
        >
          No analytics library is installed yet. After you add one with the setup
          wizard, interact with any control below and watch the{" "}
          <code className="font-mono">$autocapture</code> events —{" "}
          <code className="font-mono">change</code>,{" "}
          <code className="font-mono">click</code> and{" "}
          <code className="font-mono">submit</code> — roll in. Each card echoes
          its current value so you can match events to state.
        </Alert>

        {/* key forces every demo to remount (reset local state) on "Reset all". */}
        <div
          key={resetKey}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <SliderDemo />
          <SwitchesDemo />
          <SegmentedDemo />
          <ComboboxDemo />
          <ColorDemo />
          <DateTimeDemo />
          <OtpDemo />
          <TagInputDemo />
          <RatingDemo />
          <StepperDemo />
          <DropzoneDemo />
          <SensitiveDemo />
        </div>
      </Section>
    </>
  );
}
