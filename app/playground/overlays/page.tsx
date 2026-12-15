"use client";

import * as React from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  Eye,
  Info,
  MousePointerClick,
  MoreHorizontal,
  Pencil,
  Send,
  Share2,
  Trash2,
  XCircle,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import {
  Alert,
  Badge,
  Button,
  buttonVariants,
  Card,
  Drawer,
  Dropdown,
  Field,
  Input,
  Modal,
  Popover,
  Portal,
  Textarea,
  Tooltip,
} from "@/components/ui";
import { useToast } from "@/components/providers/toast-provider";
import { cn } from "@/lib/utils";

type ModalSize = "sm" | "md" | "lg" | "xl";
type DrawerSide = "left" | "right" | "top" | "bottom";

function Demo({
  title,
  description,
  badge,
  className,
  children,
}: {
  title: string;
  description: string;
  badge?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className={cn("flex flex-col p-6", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        {badge ? (
          <Badge variant="outline" className="shrink-0">
            {badge}
          </Badge>
        ) : null}
      </div>
      <div className="mt-5 flex flex-1 flex-wrap content-start items-start gap-2.5">
        {children}
      </div>
    </Card>
  );
}

const sideLabel: Record<DrawerSide, string> = {
  left: "Left",
  right: "Right",
  top: "Top",
  bottom: "Bottom",
};

const drawerIcon: Record<DrawerSide, React.ReactNode> = {
  left: <ChevronLeft className="h-4 w-4" />,
  right: <ChevronRight className="h-4 w-4" />,
  top: <ChevronUp className="h-4 w-4" />,
  bottom: <ChevronDown className="h-4 w-4" />,
};

const MENU_W = 216;
const MENU_H = 272;

export default function OverlaysPage() {
  const { toast } = useToast();

  // Overlay open-state (one piece of state per overlay group).
  const [basicOpen, setBasicOpen] = React.useState(false);
  const [formOpen, setFormOpen] = React.useState(false);
  const [sizeModal, setSizeModal] = React.useState<ModalSize | null>(null);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [drawerSide, setDrawerSide] = React.useState<DrawerSide | null>(null);

  // Custom right-click context menu.
  const [ctx, setCtx] = React.useState<{ x: number; y: number; open: boolean }>({
    x: 0,
    y: 0,
    open: false,
  });

  React.useEffect(() => {
    if (!ctx.open) return;
    const close = () => setCtx((c) => ({ ...c, open: false }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("click", close);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [ctx.open]);

  function openContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    const x = Math.max(
      8,
      Math.min(e.clientX, window.innerWidth - MENU_W - 8)
    );
    const y = Math.max(
      8,
      Math.min(e.clientY, window.innerHeight - MENU_H - 8)
    );
    setCtx({ x, y, open: true });
  }

  function runContextAction(label: string) {
    toast({ title: label, description: "Context-menu action fired.", variant: "info" });
    setCtx((c) => ({ ...c, open: false }));
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = (data.get("name") as string) || "there";
    toast({
      title: "Message sent",
      description: `Thanks, ${name} — we'll be in touch.`,
      variant: "success",
    });
    setFormOpen(false);
  }

  const contextItems = [
    { label: "Preview", icon: <Eye className="h-4 w-4" />, attr: "overlays-ctx-preview" },
    { label: "Copy link", icon: <Copy className="h-4 w-4" />, attr: "overlays-ctx-copy" },
    { label: "Download", icon: <Download className="h-4 w-4" />, attr: "overlays-ctx-download" },
    { label: "Rename", icon: <Pencil className="h-4 w-4" />, attr: "overlays-ctx-rename" },
  ];

  return (
    <>
      <PageHeader
        title="Overlays"
        description="Modals, drawers, dropdowns, tooltips, popovers, toasts and a custom context menu. Everything that renders in a layer above the page."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Playground", href: "/playground" },
          { label: "Overlays" },
        ]}
      />

      <Section>
        <Alert
          variant="info"
          icon={<Info className="h-5 w-5 text-primary" />}
          title="Rendered through portals"
          className="mb-8"
        >
          Dialogs, drawers and toasts mount at the end of <code>&lt;body&gt;</code>,
          outside the page flow. Autocapture still records every click, and session
          replay shows each layer opening and closing.
        </Alert>

        <div className="grid gap-5 md:grid-cols-2">
          {/* 1. Basic modal */}
          <Demo
            title="Basic modal"
            description="A simple dialog with a title, body copy and a backdrop you can click to dismiss."
            badge="Modal"
          >
            <Button
              onClick={() => setBasicOpen(true)}
              data-attr="overlays-open-basic-modal"
            >
              Open modal
            </Button>
            {/* A non-standard clickable element to test autocapture on role=button */}
            <div
              role="button"
              tabIndex={0}
              data-attr="overlays-open-basic-modal-div"
              onClick={() => setBasicOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setBasicOpen(true);
                }
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-dashed px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              <MousePointerClick className="h-4 w-4" />
              Open via clickable div
            </div>
          </Demo>

          {/* 2. Modal with form + footer */}
          <Demo
            title="Modal with a form"
            description="Named inputs inside the dialog, with footer actions that submit or cancel."
            badge="Form"
          >
            <Button
              variant="secondary"
              onClick={() => setFormOpen(true)}
              data-attr="overlays-open-form-modal"
            >
              Contact sales
            </Button>
          </Demo>

          {/* 3. Modal sizes */}
          <Demo
            title="Modal sizes"
            description="Four width presets — small, medium, large and extra-large."
            badge="sm / md / lg / xl"
          >
            {(["sm", "md", "lg", "xl"] as ModalSize[]).map((s) => (
              <Button
                key={s}
                variant="outline"
                size="sm"
                onClick={() => setSizeModal(s)}
                data-attr={`overlays-open-modal-${s}`}
              >
                {s.toUpperCase()}
              </Button>
            ))}
          </Demo>

          {/* 4. Confirm dialog */}
          <Demo
            title="Confirm dialog"
            description="A modal used as a destructive confirmation — cancel or confirm."
            badge="Confirm"
          >
            <Button
              variant="destructive"
              onClick={() => setConfirmOpen(true)}
              data-attr="overlays-open-confirm"
            >
              <Trash2 className="h-4 w-4" />
              Delete project
            </Button>
          </Demo>

          {/* 5. Drawers */}
          <Demo
            title="Drawers"
            description="Slide-in panels anchored to any edge of the viewport."
            badge="4 sides"
          >
            {(["left", "right", "top", "bottom"] as DrawerSide[]).map((s) => (
              <Button
                key={s}
                variant="outline"
                size="sm"
                onClick={() => setDrawerSide(s)}
                data-attr={`overlays-open-drawer-${s}`}
              >
                {drawerIcon[s]}
                {sideLabel[s]}
              </Button>
            ))}
          </Demo>

          {/* 6. Dropdown menu */}
          <Demo
            title="Dropdown menu"
            description="A menu with icons, a separator and a destructive item."
            badge="Menu"
          >
            <Dropdown
              triggerClassName={cn(buttonVariants({ variant: "outline" }))}
              align="start"
              trigger={
                <>
                  <MoreHorizontal className="h-4 w-4" />
                  Actions
                  <ChevronDown className="h-4 w-4" />
                </>
              }
              items={[
                {
                  label: "Edit",
                  icon: <Pencil className="h-4 w-4" />,
                  onClick: () =>
                    toast({ title: "Edit", variant: "default" }),
                },
                {
                  label: "Duplicate",
                  icon: <Copy className="h-4 w-4" />,
                  onClick: () =>
                    toast({ title: "Duplicated", variant: "success" }),
                },
                {
                  label: "Share",
                  icon: <Share2 className="h-4 w-4" />,
                  onClick: () =>
                    toast({ title: "Share link copied", variant: "info" }),
                },
                {
                  label: "Archive (soon)",
                  icon: <Download className="h-4 w-4" />,
                  disabled: true,
                },
                { separator: true },
                {
                  label: "Delete",
                  icon: <Trash2 className="h-4 w-4" />,
                  destructive: true,
                  onClick: () =>
                    toast({ title: "Deleted", variant: "error" }),
                },
              ]}
            />
          </Demo>

          {/* 7. Tooltips */}
          <Demo
            title="Tooltips"
            description="Hover or focus a button to reveal a tip on any of the four sides."
            badge="Hover / focus"
          >
            <div className="grid w-full grid-cols-2 place-items-center gap-x-16 gap-y-8 py-6">
              {(["top", "bottom", "left", "right"] as const).map((side) => (
                <Tooltip key={side} content={`Tooltip on ${side}`} side={side}>
                  <Button
                    variant="outline"
                    size="sm"
                    data-attr={`overlays-tooltip-${side}`}
                  >
                    {side}
                  </Button>
                </Tooltip>
              ))}
            </div>
          </Demo>

          {/* 8. Popover */}
          <Demo
            title="Popover"
            description="A click-triggered panel with its own content and an action button."
            badge="Popover"
          >
            <Popover
              align="start"
              triggerClassName={cn(buttonVariants({ variant: "outline" }))}
              trigger={
                <>
                  <Bell className="h-4 w-4" />
                  Subscribe
                </>
              }
            >
              <p className="text-sm font-semibold">Weekly digest</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Get a fictional product update every Friday.
              </p>
              <form
                className="mt-3 space-y-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast({
                    title: "Subscribed",
                    description: "You're on the list.",
                    variant: "success",
                  });
                }}
              >
                <Field label="Email" htmlFor="popover-email">
                  <Input
                    id="popover-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </Field>
                <Button
                  type="submit"
                  size="sm"
                  className="w-full"
                  data-attr="overlays-popover-subscribe"
                >
                  <Send className="h-4 w-4" />
                  Subscribe
                </Button>
              </form>
            </Popover>
          </Demo>

          {/* 9. Toasts */}
          <Demo
            title="Toasts"
            description="Fire a notification in each variant — they stack bottom-right."
            badge="5 variants"
            className="md:col-span-2"
          >
            <Button
              variant="outline"
              onClick={() =>
                toast({
                  title: "Heads up",
                  description: "This is a default toast.",
                })
              }
              data-attr="overlays-toast-default"
            >
              <Bell className="h-4 w-4" />
              Default
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast({
                  title: "Saved",
                  description: "Your changes were saved.",
                  variant: "success",
                })
              }
              data-attr="overlays-toast-success"
            >
              <CheckCircle2 className="h-4 w-4 text-success" />
              Success
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast({
                  title: "Something went wrong",
                  description: "Please try again.",
                  variant: "error",
                })
              }
              data-attr="overlays-toast-error"
            >
              <XCircle className="h-4 w-4 text-destructive" />
              Error
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast({
                  title: "Careful",
                  description: "This action can't be undone.",
                  variant: "warning",
                })
              }
              data-attr="overlays-toast-warning"
            >
              <AlertTriangle className="h-4 w-4 text-warning" />
              Warning
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast({
                  title: "Did you know?",
                  description: "Toasts render through a portal.",
                  variant: "info",
                })
              }
              data-attr="overlays-toast-info"
            >
              <Info className="h-4 w-4 text-primary" />
              Info
            </Button>
          </Demo>

          {/* 10. Context menu */}
          <Demo
            title="Context menu"
            description="Right-click (or long-press) the area below to open a custom menu at the cursor."
            badge="onContextMenu"
            className="md:col-span-2"
          >
            <div
              onContextMenu={openContextMenu}
              data-attr="overlays-context-target"
              className="flex h-48 w-full select-none flex-col items-center justify-center rounded-lg border border-dashed bg-muted/30 text-center transition-colors hover:bg-muted/50"
            >
              <MousePointerClick className="h-7 w-7 text-muted-foreground" />
              <p className="mt-2 text-sm font-medium">Right-click anywhere here</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                The menu opens at the cursor and closes on click, scroll or Escape.
              </p>
            </div>
          </Demo>
        </div>
      </Section>

      {/* ---- Overlay instances ---- */}

      {/* Basic modal */}
      <Modal
        open={basicOpen}
        onClose={() => setBasicOpen(false)}
        title="Welcome to the overlay demo"
        description="A basic modal dialog rendered through a portal."
        footer={
          <Button
            onClick={() => setBasicOpen(false)}
            data-attr="overlays-basic-modal-close"
          >
            Got it
          </Button>
        }
      >
        <p className="text-sm text-muted-foreground">
          This dialog traps focus, locks body scroll and closes on Escape or a
          backdrop click. Every interactive element inside is a clean autocapture
          target — try clicking the backdrop, the close button and the footer
          action and compare the events.
        </p>
      </Modal>

      {/* Form modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title="Contact sales"
        description="A real form inside a dialog, with footer actions."
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setFormOpen(false)}
              data-attr="overlays-form-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="overlays-contact-form"
              data-attr="overlays-form-submit"
            >
              <Send className="h-4 w-4" />
              Send message
            </Button>
          </>
        }
      >
        <form
          id="overlays-contact-form"
          onSubmit={handleFormSubmit}
          className="space-y-4"
        >
          <Field label="Full name" htmlFor="contact-name" required>
            <Input id="contact-name" name="name" placeholder="Ada Lovelace" required />
          </Field>
          <Field label="Work email" htmlFor="contact-email" required>
            <Input
              id="contact-email"
              name="email"
              type="email"
              placeholder="ada@example.com"
              required
            />
          </Field>
          <Field
            label="How can we help?"
            htmlFor="contact-message"
            description="A short note is enough."
          >
            <Textarea
              id="contact-message"
              name="message"
              rows={3}
              placeholder="Tell us a bit about your team…"
            />
          </Field>
        </form>
      </Modal>

      {/* Sized modal */}
      <Modal
        open={sizeModal !== null}
        onClose={() => setSizeModal(null)}
        size={sizeModal ?? "md"}
        title={`Size: ${sizeModal?.toUpperCase() ?? ""}`}
        description="Each preset caps the dialog width differently."
        footer={
          <Button
            variant="outline"
            onClick={() => setSizeModal(null)}
            data-attr="overlays-size-modal-close"
          >
            Close
          </Button>
        }
      >
        <p className="text-sm text-muted-foreground">
          This is the <strong>{sizeModal?.toUpperCase()}</strong> dialog. Open each
          size back to back to see how the overlay geometry changes in session
          replay.
        </p>
      </Modal>

      {/* Confirm dialog */}
      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        size="sm"
        title="Delete this project?"
        description="This can't be undone. All boards and assets will be removed."
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => {
                toast({ title: "Cancelled", variant: "default" });
                setConfirmOpen(false);
              }}
              data-attr="overlays-confirm-cancel"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                toast({
                  title: "Project deleted",
                  description: "The project was removed.",
                  variant: "error",
                });
                setConfirmOpen(false);
              }}
              data-attr="overlays-confirm-accept"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          Type-nothing confirmation — just choose an action. The two footer buttons
          emit clearly distinct events.
        </p>
      </Modal>

      {/* Drawer */}
      <Drawer
        open={drawerSide !== null}
        onClose={() => setDrawerSide(null)}
        side={drawerSide ?? "right"}
        title={`${drawerSide ? sideLabel[drawerSide] : ""} drawer`}
        description="A slide-in panel anchored to the edge."
        footer={
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setDrawerSide(null)}
              data-attr="overlays-drawer-close"
            >
              Close
            </Button>
            <Button
              onClick={() => {
                toast({ title: "Saved from drawer", variant: "success" });
                setDrawerSide(null);
              }}
              data-attr="overlays-drawer-save"
            >
              Save
            </Button>
          </div>
        }
      >
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>
            Drawers share the modal&apos;s portal, focus and scroll-lock behaviour
            but slide in from the edge you choose.
          </p>
          <ul className="list-inside list-disc space-y-1">
            <li>Left &amp; right drawers are column-shaped.</li>
            <li>Top &amp; bottom drawers span the full width.</li>
            <li>Every control inside stays captured.</li>
          </ul>
        </div>
      </Drawer>

      {/* Custom context menu */}
      {ctx.open ? (
        <Portal>
          <div
            role="menu"
            aria-label="Context menu"
            style={{ top: ctx.y, left: ctx.x, width: MENU_W }}
            className="fixed z-[95] animate-scale-in overflow-hidden rounded-lg border bg-popover p-1 text-popover-foreground shadow-lg"
          >
            {contextItems.map((item) => (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                data-attr={item.attr}
                onClick={() => runContextAction(item.label)}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-muted"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
            <div className="my-1 h-px bg-border" />
            <button
              type="button"
              role="menuitem"
              data-attr="overlays-ctx-delete"
              onClick={() => runContextAction("Delete")}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-destructive transition-colors hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete</span>
            </button>
          </div>
        </Portal>
      ) : null}
    </>
  );
}
