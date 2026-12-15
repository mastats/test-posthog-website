"use client";

import * as React from "react";
import {
  ArrowDown,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
  GripVertical,
  MousePointerClick,
  Palette,
  Pause,
  Pencil,
  Play,
  RefreshCw,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section, SectionHeading } from "@/components/layout/section";
import { Button, Card, Label } from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { galleryItems } from "@/data/gallery";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Local helpers                                                             */
/* -------------------------------------------------------------------------- */

function DemoCard({
  title,
  description,
  action,
  className,
  children,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className={cn("flex flex-col p-5 sm:p-6", className)}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{title}</h3>
          {description ? (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className="flex-1">{children}</div>
    </Card>
  );
}

/** Fades + slides its children in the first time they scroll into view. */
function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out",
        shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

/** Counts up from 0 to `to` using requestAnimationFrame when mounted. */
function Counter({
  to,
  duration = 1600,
  decimals = 0,
  suffix = "",
}: {
  to: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
}) {
  const [val, setVal] = React.useState(0);

  React.useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setVal(to * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);

  const display =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-US");

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Static content                                                            */
/* -------------------------------------------------------------------------- */

const marqueeWords = [
  "Autocapture",
  "Session replay",
  "Heatmaps",
  "Funnels",
  "Feature flags",
  "Cohorts",
  "Dashboards",
  "Experiments",
];

const swatches = [
  "#7c3aed",
  "#db2777",
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#ef4444",
  "#0ea5e9",
  "#111827",
];

const revealBlocks = [
  {
    icon: MousePointerClick,
    title: "Autocapture",
    desc: "Every click, change and submit is captured with no manual instrumentation.",
  },
  {
    icon: Eye,
    title: "Session replay",
    desc: "Watch real sessions to see exactly how people move through the page.",
  },
  {
    icon: Zap,
    title: "Heatmaps",
    desc: "Aggregate clicks and scroll depth into a visual density map.",
  },
  {
    icon: Sparkles,
    title: "Feature flags",
    desc: "Roll changes out gradually and measure their impact in real time.",
  },
];

const counters = [
  { icon: Zap, label: "Events captured", to: 48213, decimals: 0, suffix: "" },
  { icon: MousePointerClick, label: "Clicks tracked", to: 9420, decimals: 0, suffix: "" },
  { icon: Sparkles, label: "Avg. FPS", to: 59.9, decimals: 1, suffix: "" },
  { icon: Eye, label: "Uptime", to: 99.98, decimals: 2, suffix: "%" },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function MotionPage() {
  const { toast } = useToast();

  /* ----------------------------- Drag list ------------------------------- */
  const [tasks, setTasks] = React.useState([
    { id: "t1", label: "Define the tracking plan" },
    { id: "t2", label: "Install the analytics SDK" },
    { id: "t3", label: "Verify autocapture events" },
    { id: "t4", label: "Build a conversion funnel" },
    { id: "t5", label: "Share the dashboard" },
  ]);
  const dragFrom = React.useRef<number | null>(null);
  const [dragOver, setDragOver] = React.useState<number | null>(null);

  const reorder = (from: number, to: number) =>
    setTasks((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });

  const handleDrop = (to: number) => {
    const from = dragFrom.current;
    dragFrom.current = null;
    setDragOver(null);
    if (from === null || from === to) return;
    reorder(from, to);
    toast({ title: "Reordered", description: `Moved item to position ${to + 1}.` });
  };

  const move = (i: number, dir: -1 | 1) => {
    const to = i + dir;
    if (to < 0 || to >= tasks.length) return;
    reorder(i, to);
  };

  /* ------------------------------ Canvas --------------------------------- */
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const drawing = React.useRef(false);
  const [color, setColor] = React.useState("#7c3aed");
  const [brush, setBrush] = React.useState(6);
  const [tool, setTool] = React.useState<"pen" | "eraser">("pen");

  const pointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    try {
      canvasRef.current?.setPointerCapture(e.pointerId);
    } catch {
      /* ignore unsupported pointer capture */
    }
    drawing.current = true;
    const { x, y } = pointerPos(e);
    ctx.globalCompositeOperation =
      tool === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = color;
    ctx.lineWidth = tool === "eraser" ? brush * 2.5 : brush;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.01, y); // dot on a single click
    ctx.stroke();
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = pointerPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    drawing.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "nebula-sketch.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    toast({
      title: "Sketch saved",
      description: "Downloaded nebula-sketch.png",
      variant: "success",
    });
  };

  /* ----------------------------- Marquee --------------------------------- */
  const [marqueePaused, setMarqueePaused] = React.useState(false);

  /* -------------------------- Reveal / counters -------------------------- */
  const [revealKey, setRevealKey] = React.useState(0);
  const [counterKey, setCounterKey] = React.useState(0);

  return (
    <>
      <PageHeader
        title="Motion & canvas"
        description="Drag-and-drop, freehand canvas drawing, marquees, hover reveals, scroll-triggered animations and counters — the moving, pointer-driven surfaces to test replay and heatmaps."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Playground", href: "/playground" },
          { label: "Motion" },
        ]}
      />

      {/* ----------------------------------------------------------------- */}
      {/*  Drag & canvas                                                     */}
      {/* ----------------------------------------------------------------- */}
      <Section>
        <SectionHeading
          eyebrow="Pointer-driven"
          title="Drag, drop & draw"
          className="mb-8"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Drag-and-drop reorderable list */}
          <DemoCard
            title="Reorderable list"
            description="Drag the rows to reorder, or use the arrow buttons."
          >
            <ul className="space-y-2">
              {tasks.map((t, i) => (
                <li
                  key={t.id}
                  draggable
                  data-attr="draggable-item"
                  data-id={t.id}
                  onDragStart={() => {
                    dragFrom.current = i;
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(i);
                  }}
                  onDragLeave={() =>
                    setDragOver((v) => (v === i ? null : v))
                  }
                  onDrop={() => handleDrop(i)}
                  onDragEnd={() => {
                    dragFrom.current = null;
                    setDragOver(null);
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border bg-background p-3 transition-colors",
                    dragOver === i
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted/50"
                  )}
                >
                  <GripVertical
                    className="h-4 w-4 shrink-0 cursor-grab text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-xs font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="flex-1 text-sm font-medium">{t.label}</span>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      aria-label={`Move ${t.label} up`}
                      data-attr="list-move-up"
                      disabled={i === 0}
                      onClick={() => move(i, -1)}
                      className="rounded-md border p-1 text-muted-foreground transition-colors hover:bg-muted disabled:opacity-40"
                    >
                      <ChevronUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move ${t.label} down`}
                      data-attr="list-move-down"
                      disabled={i === tasks.length - 1}
                      onClick={() => move(i, 1)}
                      className="rounded-md border p-1 text-muted-foreground transition-colors hover:bg-muted disabled:opacity-40"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </DemoCard>

          {/* Canvas drawing pad */}
          <DemoCard
            title="Drawing pad"
            description="Freehand drawing on a canvas with mouse, touch or pen."
          >
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-md border p-0.5">
                <button
                  type="button"
                  data-attr="canvas-tool-pen"
                  onClick={() => setTool("pen")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-sm font-medium transition-colors",
                    tool === "pen"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Pencil className="h-4 w-4" />
                  Pen
                </button>
                <button
                  type="button"
                  data-attr="canvas-tool-eraser"
                  onClick={() => setTool("eraser")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-sm font-medium transition-colors",
                    tool === "eraser"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Eraser
                </button>
              </div>

              <label className="inline-flex items-center gap-2 text-sm">
                <Palette className="h-4 w-4 text-muted-foreground" />
                <input
                  type="color"
                  aria-label="Pick a brush colour"
                  data-attr="canvas-color"
                  value={color}
                  onChange={(e) => {
                    setColor(e.target.value);
                    setTool("pen");
                  }}
                  className="h-8 w-10 cursor-pointer rounded border bg-background p-0.5"
                />
              </label>

              <Label htmlFor="brush" className="inline-flex items-center gap-2 text-sm">
                Brush
                <input
                  id="brush"
                  name="brush"
                  type="range"
                  min={1}
                  max={32}
                  value={brush}
                  data-attr="canvas-brush"
                  onChange={(e) => setBrush(Number(e.target.value))}
                  className="w-24 accent-[hsl(var(--primary))]"
                />
                <span className="w-6 text-muted-foreground">{brush}</span>
              </Label>
            </div>

            <div className="mb-3 flex flex-wrap gap-1.5">
              {swatches.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-label={`Use colour ${s}`}
                  data-attr="canvas-swatch"
                  data-color={s}
                  onClick={() => {
                    setColor(s);
                    setTool("pen");
                  }}
                  style={{ backgroundColor: s }}
                  className={cn(
                    "h-7 w-7 rounded-full border-2 transition-transform hover:scale-110",
                    color === s ? "border-foreground" : "border-transparent"
                  )}
                />
              ))}
            </div>

            <canvas
              ref={canvasRef}
              width={960}
              height={420}
              data-attr="drawing-canvas"
              onPointerDown={startDraw}
              onPointerMove={moveDraw}
              onPointerUp={endDraw}
              onPointerLeave={endDraw}
              className="block w-full touch-none rounded-lg border bg-background"
            />

            <div className="mt-3 flex gap-2">
              <Button
                variant="outline"
                size="sm"
                data-attr="canvas-clear"
                onClick={clearCanvas}
              >
                <Trash2 className="h-4 w-4" />
                Clear
              </Button>
              <Button
                variant="outline"
                size="sm"
                data-attr="canvas-download"
                onClick={downloadCanvas}
              >
                <Download className="h-4 w-4" />
                Save PNG
              </Button>
            </div>
          </DemoCard>
        </div>
      </Section>

      {/* ----------------------------------------------------------------- */}
      {/*  Marquee                                                           */}
      {/* ----------------------------------------------------------------- */}
      <Section className="border-t bg-muted/30">
        <SectionHeading
          eyebrow="Continuous motion"
          title="Marquee strip"
          className="mb-8"
        />
        <DemoCard
          title="Scrolling marquee"
          description="Two infinite strips moving in opposite directions. Hover to pause, or use the button."
          action={
            <Button
              variant="outline"
              size="sm"
              data-attr="marquee-toggle"
              onClick={() => setMarqueePaused((p) => !p)}
            >
              {marqueePaused ? (
                <>
                  <Play className="h-4 w-4" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4" />
                  Pause
                </>
              )}
            </Button>
          }
        >
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-lg border bg-background py-3">
              <div
                className={cn(
                  "flex w-max animate-marquee gap-3 px-2 hover:[animation-play-state:paused]",
                  marqueePaused && "[animation-play-state:paused]"
                )}
              >
                {[...marqueeWords, ...marqueeWords].map((w, i) => (
                  <span
                    key={`a-${i}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border bg-card px-4 py-1.5 text-sm font-medium"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    {w}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg border bg-background py-3">
              <div
                className={cn(
                  "flex w-max animate-marquee gap-3 px-2 [animation-direction:reverse] hover:[animation-play-state:paused]",
                  marqueePaused && "[animation-play-state:paused]"
                )}
              >
                {[...marqueeWords, ...marqueeWords].map((w, i) => (
                  <span
                    key={`b-${i}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </DemoCard>
      </Section>

      {/* ----------------------------------------------------------------- */}
      {/*  Hover reveal                                                      */}
      {/* ----------------------------------------------------------------- */}
      <Section>
        <SectionHeading
          eyebrow="On hover"
          title="Hover-reveal cards"
          description="Overlay captions and actions that appear only while the pointer is over the card."
          className="mb-8"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.slice(6, 10).map((g) => (
            <div
              key={g.id}
              data-attr="hover-reveal-card"
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={g.src}
                alt={g.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="translate-y-2 text-sm font-semibold text-white transition-transform duration-300 group-hover:translate-y-0">
                  {g.title}
                </p>
                <p className="translate-y-2 text-xs text-white/70 transition-transform delay-75 duration-300 group-hover:translate-y-0">
                  {g.category}
                </p>
                <span className="mt-2 inline-flex w-fit translate-y-2 items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur transition-all delay-100 duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Eye className="h-3.5 w-3.5" />
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ----------------------------------------------------------------- */}
      {/*  Reveal on scroll                                                  */}
      {/* ----------------------------------------------------------------- */}
      <Section className="border-t bg-muted/30">
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="On scroll"
            title="Reveal on scroll"
            description="Each block fades and slides up the first time it enters the viewport."
          />
          <Button
            variant="outline"
            size="sm"
            data-attr="reveal-replay"
            onClick={() => setRevealKey((k) => k + 1)}
          >
            <RefreshCw className="h-4 w-4" />
            Replay
          </Button>
        </div>

        <p className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowDown className="h-4 w-4 animate-bounce" />
          Scroll to reveal
        </p>

        <div key={revealKey} className="space-y-4">
          {revealBlocks.map((b, i) => {
            const Icon = b.icon;
            return (
              <Reveal key={b.title} delay={i * 80}>
                <div className="flex items-start gap-4 rounded-xl border bg-card p-5 shadow-sm">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{b.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* ----------------------------------------------------------------- */}
      {/*  Animated counters                                                 */}
      {/* ----------------------------------------------------------------- */}
      <Section>
        <div className="mb-8 flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="requestAnimationFrame"
            title="Animated counters"
            description="Numbers that count up from zero when the page mounts."
          />
          <Button
            variant="outline"
            size="sm"
            data-attr="counters-rerun"
            onClick={() => setCounterKey((k) => k + 1)}
          >
            <RefreshCw className="h-4 w-4" />
            Run again
          </Button>
        </div>

        <div
          key={counterKey}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {counters.map((c) => {
            const Icon = c.icon;
            return (
              <Card key={c.label} className="p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-3xl font-bold tracking-tight tabular-nums">
                  <Counter to={c.to} decimals={c.decimals} suffix={c.suffix} />
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{c.label}</p>
              </Card>
            );
          })}
        </div>
      </Section>
    </>
  );
}
