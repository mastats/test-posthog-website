"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  type LucideIcon,
  ArrowRight,
  Clock,
  Copy,
  Globe,
  Info,
  List,
  Maximize,
  MousePointerClick,
  Music,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Video,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import {
  Alert,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Separator,
  StatCard,
  buttonVariants,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const ctrlBtn =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-input bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function MediaCardHeader({
  icon: Icon,
  title,
  caption,
  badge,
}: {
  icon: LucideIcon;
  title: React.ReactNode;
  caption: React.ReactNode;
  badge?: React.ReactNode;
}) {
  return (
    <CardHeader>
      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>{title}</CardTitle>
            {badge}
          </div>
          <CardDescription>{caption}</CardDescription>
        </div>
      </div>
    </CardHeader>
  );
}

/* ------------------------------------------------------------------ */
/* playlist data (reuses the one sample clip with different titles)    */
/* ------------------------------------------------------------------ */

const playlist = [
  {
    id: "orbit",
    title: "Orbit — ambient drift",
    artist: "Nebula Sessions",
    poster: "/gallery/03.svg",
    src: "/media/sample-video.mp4",
    length: "0:30",
  },
  {
    id: "signal",
    title: "Signal — glitch sketch",
    artist: "Nebula Sessions",
    poster: "/gallery/07.svg",
    src: "/media/sample-video.mp4",
    length: "0:30",
  },
  {
    id: "aurora",
    title: "Aurora — slow bloom",
    artist: "Nebula Sessions",
    poster: "/gallery/11.svg",
    src: "/media/sample-video.mp4",
    length: "0:30",
  },
] as const;

const capturedHooks = [
  "video-play",
  "video-restart",
  "video-mute",
  "video-volume",
  "video-seek",
  "video-speed",
  "video-fullscreen",
  "video-quick-seek",
];

const keepExploring = [
  { href: "/gallery", label: "Image gallery", hint: "Lightbox, grids & lazy images" },
  { href: "/autocapture-lab", label: "Autocapture Lab", hint: "The full click-tracking matrix" },
  { href: "/dashboard", label: "Dashboard", hint: "Charts, tables & embeds" },
];

/* ------------------------------------------------------------------ */
/* page                                                                */
/* ------------------------------------------------------------------ */

export default function MediaPage() {
  const { toast } = useToast();

  /* ---- custom-controls video ---- */
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [speed, setSpeed] = useState(1);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  }
  function restartVideo() {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    setCurrentTime(0);
    void v.play();
  }
  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }
  function handleVolume(e: React.ChangeEvent<HTMLInputElement>) {
    const vol = Number(e.target.value);
    setVolume(vol);
    const v = videoRef.current;
    if (!v) return;
    v.volume = vol;
    if (vol === 0) {
      v.muted = true;
      setIsMuted(true);
    } else if (v.muted) {
      v.muted = false;
      setIsMuted(false);
    }
  }
  function handleSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const t = Number(e.target.value);
    setCurrentTime(t);
    const v = videoRef.current;
    if (v) v.currentTime = t;
  }
  function quickSeek(fraction: number) {
    const v = videoRef.current;
    if (!v || !Number.isFinite(v.duration)) return;
    const t = v.duration * fraction;
    v.currentTime = t;
    setCurrentTime(t);
  }
  function handleSpeed(e: React.ChangeEvent<HTMLSelectElement>) {
    const rate = Number(e.target.value);
    setSpeed(rate);
    const v = videoRef.current;
    if (v) v.playbackRate = rate;
  }
  function toggleFullscreen() {
    const v = videoRef.current;
    if (!v) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void v.requestFullscreen?.();
  }

  /* ---- custom-controls audio ---- */
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  function toggleAudio() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) void a.play();
    else a.pause();
  }
  function toggleAudioMute() {
    const a = audioRef.current;
    if (!a) return;
    a.muted = !a.muted;
    setAudioMuted(a.muted);
  }
  function handleAudioSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const t = Number(e.target.value);
    setAudioTime(t);
    const a = audioRef.current;
    if (a) a.currentTime = t;
  }

  /* ---- playlist ---- */
  const [activeId, setActiveId] = useState<string>(playlist[0].id);
  const active = playlist.find((t) => t.id === activeId) ?? playlist[0];

  /* ---- cross-origin embed ---- */
  function copyEmbed() {
    const code =
      '<iframe src="https://www.youtube.com/embed/aqz-KE-bpKQ" title="Big Buck Bunny" allowfullscreen></iframe>';
    if (!navigator.clipboard) {
      toast({ title: "Clipboard unavailable", variant: "warning" });
      return;
    }
    navigator.clipboard.writeText(code).then(
      () =>
        toast({
          title: "Embed code copied",
          description: "Paste the iframe snippet anywhere.",
          variant: "success",
        }),
      () => toast({ title: "Couldn't copy", variant: "error" })
    );
  }

  return (
    <>
      <PageHeader
        title="Media"
        description="Video, audio, cross-origin embeds and a playlist — a workout for autocapture, web analytics and session replay. Native players hide their controls in shadow DOM; the custom control bars expose real, data-attr-tagged buttons instead."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Media" }]}
        actions={
          <>
            <a
              href="#custom-video"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              data-attr="media-jump-custom-video"
            >
              Custom player
            </a>
            <a
              href="#audio"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              data-attr="media-jump-audio"
            >
              Audio
            </a>
            <a
              href="#playlist"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              data-attr="media-jump-playlist"
            >
              Playlist
            </a>
          </>
        }
      />

      <Section>
        {/* intro */}
        <div className="mb-10">
          <Badge variant="primary" className="mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Media &amp; embeds
          </Badge>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Players on page" value="5" icon={<Play className="h-4 w-4" />} />
            <StatCard
              label="Custom controls"
              value="18"
              icon={<MousePointerClick className="h-4 w-4" />}
              hint="each carries a data-attr"
            />
            <StatCard
              label="Cross-origin embeds"
              value="1"
              icon={<Globe className="h-4 w-4" />}
              hint="inner clicks not captured"
            />
            <StatCard label="Playlist tracks" value="3" icon={<List className="h-4 w-4" />} />
          </div>
          <Alert
            variant="info"
            icon={<ShieldCheck className="h-5 w-5 text-primary" />}
            title="What autocapture can and can't see here"
            className="mt-6"
          >
            A browser renders the built-in <code>&lt;video&gt;</code> / <code>&lt;audio&gt;</code>{" "}
            controls inside a closed shadow DOM, so clicks on the native play, scrub and volume
            buttons are invisible to page-level autocapture. The custom control bars below are plain{" "}
            <code>&lt;button&gt;</code>, <code>&lt;input&gt;</code> and <code>&lt;select&gt;</code>{" "}
            elements with stable <code>data-attr</code> hooks — those are captured.
          </Alert>
        </div>

        <Separator className="mb-10" />

        <div className="space-y-8">
          {/* (1) Native HTML5 video --------------------------------------- */}
          <Card id="native-video" className="scroll-mt-24">
            <MediaCardHeader
              icon={Video}
              title="Native HTML5 video"
              caption="The browser's own controls live in shadow DOM — play, scrub and volume clicks are not captured by the parent page."
              badge={<Badge variant="outline">shadow DOM</Badge>}
            />
            <CardContent>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <video
                controls
                preload="metadata"
                playsInline
                poster="/media/poster.svg"
                className="aspect-video w-full rounded-xl border bg-black object-contain"
                data-attr="native-video"
              >
                <source src="/media/sample-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <p className="mt-3 text-sm text-muted-foreground">
                A standard <code>&lt;video controls&gt;</code> with a poster frame. Session replay can
                still record that the element exists and when it enters the viewport.
              </p>
            </CardContent>
          </Card>

          {/* (2) Custom-controls video ------------------------------------ */}
          <Card id="custom-video" className="scroll-mt-24">
            <MediaCardHeader
              icon={SlidersHorizontal}
              title="Video with custom controls"
              caption="The native controls are removed; every button, slider and select below is a real element with a data-attr, so autocapture sees each interaction."
              badge={<Badge variant="success">captured</Badge>}
            />
            <CardContent>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <video
                ref={videoRef}
                preload="metadata"
                playsInline
                poster="/media/poster.svg"
                onTimeUpdate={() => {
                  const v = videoRef.current;
                  if (v) setCurrentTime(v.currentTime);
                }}
                onLoadedMetadata={() => {
                  const v = videoRef.current;
                  if (v) setDuration(v.duration);
                }}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                className="aspect-video w-full rounded-xl border bg-black object-contain"
              >
                <source src="/media/sample-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* control bar */}
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border bg-muted/40 p-3">
                <button
                  type="button"
                  data-attr="video-play"
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  onClick={togglePlay}
                  className={ctrlBtn}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  data-attr="video-restart"
                  aria-label="Restart video"
                  onClick={restartVideo}
                  className={ctrlBtn}
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  data-attr="video-mute"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  onClick={toggleMute}
                  className={ctrlBtn}
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <input
                  type="range"
                  data-attr="video-volume"
                  aria-label="Volume"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={handleVolume}
                  className="h-2 w-24 cursor-pointer accent-primary"
                />

                <input
                  type="range"
                  data-attr="video-seek"
                  aria-label="Seek"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  className="h-2 min-w-[140px] flex-1 cursor-pointer accent-primary"
                />

                <span className="inline-flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>

                <select
                  data-attr="video-speed"
                  aria-label="Playback speed"
                  value={speed}
                  onChange={handleSpeed}
                  className="h-9 shrink-0 rounded-md border border-input bg-background px-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <option value={0.5}>0.5×</option>
                  <option value={0.75}>0.75×</option>
                  <option value={1}>1×</option>
                  <option value={1.25}>1.25×</option>
                  <option value={1.5}>1.5×</option>
                  <option value={2}>2×</option>
                </select>

                <button
                  type="button"
                  data-attr="video-fullscreen"
                  aria-label="Toggle fullscreen"
                  onClick={toggleFullscreen}
                  className={ctrlBtn}
                >
                  <Maximize className="h-4 w-4" />
                </button>
              </div>

              {/* quick-seek chips — intentionally non-standard clickable divs */}
              <div className="mt-3">
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  Quick seek — clickable <code>&lt;div role=&quot;button&quot;&gt;</code> targets (tests
                  non-standard capture)
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Start", f: 0 },
                    { label: "25%", f: 0.25 },
                    { label: "Half", f: 0.5 },
                    { label: "75%", f: 0.75 },
                  ].map((chip) => (
                    <div
                      key={chip.label}
                      role="button"
                      tabIndex={0}
                      data-attr="video-quick-seek"
                      data-fraction={chip.f}
                      onClick={() => quickSeek(chip.f)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          quickSeek(chip.f);
                        }
                      }}
                      className="cursor-pointer select-none rounded-full border bg-background px-3 py-1 text-xs font-medium transition-colors hover:border-primary/40 hover:bg-muted"
                    >
                      {chip.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* captured hooks legend */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-medium text-muted-foreground">
                  Captured hooks:
                </span>
                {capturedHooks.map((h) => (
                  <Badge key={h} variant="outline" className="font-mono text-[11px]">
                    {h}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* (3) Audio ---------------------------------------------------- */}
          <Card id="audio" className="scroll-mt-24">
            <MediaCardHeader
              icon={Music}
              title="Audio: native vs. custom"
              caption="A native <audio controls> next to a hand-built player. Same contrast as video — native transport sits in shadow DOM, the custom buttons are captured."
            />
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                {/* native audio */}
                <div className="rounded-xl border bg-muted/30 p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Badge variant="outline">native</Badge>
                    <span className="text-sm font-medium">
                      <code>&lt;audio controls&gt;</code>
                    </span>
                  </div>
                  <audio
                    controls
                    preload="metadata"
                    src="/media/sample-audio.mp3"
                    data-attr="native-audio"
                    className="w-full"
                  >
                    Your browser does not support the audio element.
                  </audio>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Transport controls render in shadow DOM — clicks on them are not captured.
                  </p>
                </div>

                {/* custom audio */}
                <div className="rounded-xl border bg-card p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Badge variant="success">custom</Badge>
                    <span className="text-sm font-medium">Tagged play / seek</span>
                  </div>
                  <audio
                    ref={audioRef}
                    preload="metadata"
                    src="/media/sample-audio.mp3"
                    onTimeUpdate={() => {
                      const a = audioRef.current;
                      if (a) setAudioTime(a.currentTime);
                    }}
                    onLoadedMetadata={() => {
                      const a = audioRef.current;
                      if (a) setAudioDuration(a.duration);
                    }}
                    onPlay={() => setAudioPlaying(true)}
                    onPause={() => setAudioPlaying(false)}
                    onEnded={() => setAudioPlaying(false)}
                    className="hidden"
                  />
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      data-attr="audio-play"
                      aria-label={audioPlaying ? "Pause audio" : "Play audio"}
                      onClick={toggleAudio}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                    >
                      {audioPlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="h-5 w-5" />
                      )}
                    </button>
                    <div className="min-w-0 flex-1">
                      <input
                        type="range"
                        data-attr="audio-seek"
                        aria-label="Audio position"
                        min={0}
                        max={audioDuration || 0}
                        step={0.1}
                        value={audioTime}
                        onChange={handleAudioSeek}
                        className="h-2 w-full cursor-pointer accent-primary"
                      />
                      <div className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground">
                        <span>{formatTime(audioTime)}</span>
                        <span>{formatTime(audioDuration)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      data-attr="audio-mute"
                      aria-label={audioMuted ? "Unmute audio" : "Mute audio"}
                      onClick={toggleAudioMute}
                      className={ctrlBtn}
                    >
                      {audioMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* (4) Cross-origin embed -------------------------------------- */}
          <Card id="embed" className="scroll-mt-24">
            <MediaCardHeader
              icon={Globe}
              title="Cross-origin embed (YouTube)"
              caption="An external player loaded in an iframe from another origin."
              badge={<Badge variant="warning">cross-origin</Badge>}
            />
            <CardContent>
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border bg-black">
                <iframe
                  src="https://www.youtube.com/embed/aqz-KE-bpKQ"
                  title="Big Buck Bunny (YouTube embed)"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>

              <Alert
                variant="info"
                icon={<Info className="h-5 w-5 text-primary" />}
                title="Clicks inside this frame are not captured"
                className="mt-4"
              >
                Everything a viewer does inside the YouTube player happens in a separate, cross-origin
                document. The parent page&rsquo;s autocapture is blocked by the browser&rsquo;s
                same-origin policy from reading those events — only the first click that hands focus to
                the iframe is visible from here.
              </Alert>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-attr="embed-copy-code"
                  onClick={copyEmbed}
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  <Copy className="h-4 w-4" />
                  Copy embed code
                </button>
                <a
                  href="https://www.youtube.com/watch?v=aqz-KE-bpKQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-attr="embed-open-source"
                  className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                >
                  Open on YouTube
                </a>
              </div>
            </CardContent>
          </Card>

          {/* (5) Playlist ------------------------------------------------- */}
          <Card id="playlist" className="scroll-mt-24">
            <MediaCardHeader
              icon={List}
              title="Playlist"
              caption="Three clickable tracks drive one player — selecting an item sets the active title and source in React state (all three reuse the sample clip)."
            />
            <CardContent>
              <div className="grid gap-6 lg:grid-cols-5">
                {/* player */}
                <div className="lg:col-span-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <video
                    key={active.id}
                    controls
                    preload="metadata"
                    playsInline
                    poster={active.poster}
                    className="aspect-video w-full rounded-xl border bg-black object-contain"
                    data-attr="playlist-player"
                  >
                    <source src={active.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="mt-3">
                    <p className="font-semibold">{active.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {active.artist} · {active.length}
                    </p>
                  </div>
                </div>

                {/* track list */}
                <div className="lg:col-span-2">
                  <p className="mb-2 text-sm font-medium">Up next</p>
                  <ul className="space-y-2">
                    {playlist.map((track, i) => {
                      const isActive = track.id === active.id;
                      return (
                        <li key={track.id}>
                          <button
                            type="button"
                            data-attr="playlist-select"
                            data-track={track.id}
                            aria-current={isActive}
                            onClick={() => setActiveId(track.id)}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-lg border p-2.5 text-left transition-colors",
                              isActive
                                ? "border-primary bg-primary/5"
                                : "hover:border-primary/30 hover:bg-muted"
                            )}
                          >
                            <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md border bg-muted">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={track.poster}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                              <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                                {isActive ? (
                                  <Play className="h-4 w-4 fill-current" />
                                ) : (
                                  <span className="text-xs font-semibold">{i + 1}</span>
                                )}
                              </span>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-medium">
                                {track.title}
                              </span>
                              <span className="block text-xs text-muted-foreground">
                                {track.artist} · {track.length}
                              </span>
                            </span>
                            {isActive ? (
                              <Badge variant="primary" className="shrink-0">
                                Now
                              </Badge>
                            ) : null}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* keep exploring */}
        <div className="mt-12">
          <h2 className="text-lg font-semibold">Keep exploring</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {keepExploring.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-attr="media-related-link"
                className="group rounded-xl border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <h3 className="font-semibold">{link.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{link.hint}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Open
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
