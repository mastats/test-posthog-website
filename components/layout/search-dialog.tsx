"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, Search, ShoppingBag } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { moreNav, primaryNav } from "@/data/nav";
import { products } from "@/data/products";

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();

  const links = [...primaryNav, ...moreNav].filter((l) =>
    query ? l.label.toLowerCase().includes(query) : true
  );
  const matchedProducts = query
    ? products
        .filter((p) => p.name.toLowerCase().includes(query))
        .slice(0, 5)
    : [];

  const close = () => {
    setQ("");
    onClose();
  };

  return (
    <Modal open={open} onClose={close} size="lg" hideClose className="!p-0">
      <div className="-m-5">
        <div className="flex items-center gap-2 border-b px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search pages and products…"
            name="site-search"
            aria-label="Search"
            className="w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden rounded border bg-muted px-1.5 py-0.5 text-xs text-muted-foreground sm:inline">
            Esc
          </kbd>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Pages
          </p>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={close}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted"
                >
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span>{l.label}</span>
                  {l.description ? (
                    <span className="ml-auto truncate text-xs text-muted-foreground">
                      {l.description}
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
            {links.length === 0 ? (
              <li className="px-3 py-2 text-sm text-muted-foreground">
                No pages match “{q}”.
              </li>
            ) : null}
          </ul>

          {matchedProducts.length > 0 ? (
            <>
              <p className="mt-2 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Products
              </p>
              <ul>
                {matchedProducts.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/store/${p.slug}`}
                      onClick={close}
                      className="flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted"
                    >
                      <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                      <span>{p.name}</span>
                      <span className="ml-auto text-xs text-muted-foreground">
                        ${p.price}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
