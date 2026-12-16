"use client";

import { useEffect, useState } from "react";
import posthog from "posthog-js";
import {
  Bookmark,
  Copy,
  Lock,
  MessageSquare,
  Send,
  ThumbsUp,
} from "lucide-react";
import {
  Alert,
  Avatar,
  Button,
  buttonVariants,
  Field,
  Input,
  Textarea,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { cn, formatDate } from "@/lib/utils";

const REACTIONS = [
  { key: "like", emoji: "\u{1F44D}", label: "Like", base: 128 },
  { key: "love", emoji: "❤️", label: "Love", base: 86 },
  { key: "celebrate", emoji: "\u{1F389}", label: "Celebrate", base: 42 },
  { key: "insightful", emoji: "\u{1F4A1}", label: "Insightful", base: 37 },
  { key: "rocket", emoji: "\u{1F680}", label: "Rocket", base: 19 },
] as const;

interface Comment {
  id: number;
  name: string;
  date: string;
  text: string;
  avatar?: string;
}

const seedComments: Comment[] = [
  {
    id: 1,
    name: "Harper Ellis",
    date: "2025-11-04",
    text: "This finally made the SPA pageview problem click for me. Listening to router events is so much cleaner than the hacks we had before.",
    avatar: "/avatars/a05.svg",
  },
  {
    id: 2,
    name: "Dev Okoro",
    date: "2025-11-03",
    text: "“Name things like you'll query them later” — stealing that line for our next design review. Great read.",
    avatar: "/avatars/a06.svg",
  },
];

export function PostInteractions({
  title,
  shareUrl,
}: {
  title: string;
  shareUrl: string;
}) {
  const { toast } = useToast();
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(REACTIONS.map((r) => [r.key, r.base] as const))
  );
  const [reacted, setReacted] = useState<Record<string, boolean>>({});
  const [bookmarked, setBookmarked] = useState(false);
  const [absoluteUrl, setAbsoluteUrl] = useState(
    `https://nebula.example.com${shareUrl}`
  );
  const [comments, setComments] = useState<Comment[]>(seedComments);
  const [form, setForm] = useState({ name: "", email: "", comment: "" });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setAbsoluteUrl(window.location.href);
    }
  }, []);

  function toggleReaction(key: string) {
    const isOn = reacted[key];
    setCounts((prev) => ({ ...prev, [key]: prev[key] + (isOn ? -1 : 1) }));
    setReacted((prev) => ({ ...prev, [key]: !isOn }));
    posthog.capture("blog_reaction_toggled", {
      reaction: key,
      active: !isOn,
      post_title: title,
    });
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(absoluteUrl);
      posthog.capture("blog_link_copied", { post_title: title });
      toast({
        title: "Link copied",
        description: "The article URL is on your clipboard.",
        variant: "success",
      });
    } catch {
      toast({
        title: "Couldn't copy link",
        description: "Your browser blocked clipboard access.",
        variant: "error",
      });
    }
  }

  function toggleBookmark() {
    const next = !bookmarked;
    setBookmarked(next);
    toast({
      title: next ? "Saved for later" : "Removed from saved",
      variant: next ? "success" : "default",
    });
  }

  function submitComment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.comment.trim()) {
      toast({
        title: "Add your name and a comment",
        description: "Both fields are required to post.",
        variant: "warning",
      });
      return;
    }
    const next: Comment = {
      id: Date.now(),
      name: form.name.trim(),
      date: new Date().toISOString().slice(0, 10),
      text: form.comment.trim(),
    };
    posthog.capture("blog_comment_posted", {
      post_title: title,
      comment_length: next.text.length,
    });
    setComments((prev) => [next, ...prev]);
    setForm({ name: "", email: "", comment: "" });
    toast({
      title: "Comment posted",
      description: "Thanks for joining the discussion!",
      variant: "success",
    });
  }

  const tweetUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(
    title
  )}&url=${encodeURIComponent(absoluteUrl)}`;

  return (
    <section aria-label="Post engagement" className="space-y-10">
      {/* Reactions + share */}
      <div className="rounded-2xl border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold">Was this useful?</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {REACTIONS.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  aria-label={r.label}
                  aria-pressed={!!reacted[r.key]}
                  data-attr="post-reaction"
                  data-reaction={r.key}
                  onClick={() => toggleReaction(r.key)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors",
                    reacted[r.key]
                      ? "border-primary bg-primary/10 text-primary"
                      : "hover:bg-muted"
                  )}
                >
                  <span className="text-base leading-none" aria-hidden="true">
                    {r.emoji}
                  </span>
                  <span className="font-medium tabular-nums">
                    {counts[r.key]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={tweetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              data-attr="post-share-x"
            >
              <XMark />
              Share on X
            </a>
            <Button
              variant="outline"
              size="sm"
              onClick={copyLink}
              data-attr="post-copy-link"
            >
              <Copy className="h-4 w-4" />
              Copy link
            </Button>
            <Button
              variant={bookmarked ? "primary" : "outline"}
              size="sm"
              onClick={toggleBookmark}
              aria-pressed={bookmarked}
              data-attr="post-bookmark"
            >
              <Bookmark className={cn("h-4 w-4", bookmarked && "fill-current")} />
              {bookmarked ? "Saved" : "Save"}
            </Button>
          </div>
        </div>
      </div>

      {/* Comments */}
      <div>
        <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <MessageSquare className="h-5 w-5 text-primary" />
          Discussion
          <span className="text-base font-normal text-muted-foreground">
            ({comments.length})
          </span>
        </h2>

        <form
          onSubmit={submitComment}
          className="mt-5 rounded-2xl border bg-card p-5 sm:p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" htmlFor="comment-name" required>
              <Input
                id="comment-name"
                name="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Appleseed"
                data-attr="comment-name"
                autoComplete="name"
              />
            </Field>
            <Field
              label="Email"
              htmlFor="comment-email"
              description="Hidden from autocapture & session replay."
            >
              <div className="ph-no-capture">
                <Input
                  id="comment-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  data-attr="comment-email"
                  autoComplete="email"
                />
              </div>
            </Field>
          </div>

          <div className="mt-4">
            <Field label="Comment" htmlFor="comment-body" required>
              <Textarea
                id="comment-body"
                name="comment"
                rows={4}
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
                placeholder="Share your thoughts…"
                data-attr="comment-body"
              />
            </Field>
          </div>

          <Alert
            variant="info"
            className="mt-4"
            icon={<Lock className="h-4 w-4 text-primary" />}
            title="Your email stays private"
          >
            The email field is wrapped in a{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
              ph-no-capture
            </code>{" "}
            element, so autocapture and session replay never record what you
            type there.
          </Alert>

          <div className="mt-4 flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setForm({ name: "", email: "", comment: "" })}
              data-attr="comment-clear"
            >
              Clear
            </Button>
            <Button type="submit" data-attr="comment-submit">
              <Send className="h-4 w-4" />
              Post comment
            </Button>
          </div>
        </form>

        <ul className="mt-6 space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="flex gap-3">
              <Avatar
                src={c.avatar}
                alt={c.name}
                fallback={c.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
                size="md"
              />
              <div className="flex-1 rounded-2xl border bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{c.name}</p>
                  <time
                    className="text-xs text-muted-foreground"
                    dateTime={c.date}
                  >
                    {formatDate(c.date)}
                  </time>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.text}</p>
                <div className="mt-2.5 flex items-center gap-4">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                    data-attr="comment-like"
                    aria-label={`Like comment from ${c.name}`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    Like
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                    data-attr="comment-reply"
                    aria-label={`Reply to ${c.name}`}
                  >
                    Reply
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function XMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill="currentColor"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
