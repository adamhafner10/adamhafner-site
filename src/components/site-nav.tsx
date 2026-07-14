"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";

const BOOK = "https://book.adamhafner.com";

const items = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: BOOK, label: "Work With Me", external: true },
  { href: "/about", label: "About" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed inset-x-0 z-50 bg-(--color-bg)/80 backdrop-blur-md border-b hairline"
      style={{ top: "0" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid place-items-center size-7 rounded-md bg-(--color-fg) text-(--color-bg) font-mono text-[11px] font-bold leading-none tracking-tight">
            AH
          </span>
          <span className="hidden sm:inline text-sm font-semibold tracking-tight text-(--color-fg)">
            Adam Hafner
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1"
        >
          {items.map((it) => {
            const active =
              !it.external &&
              (it.href === "/"
                ? pathname === "/"
                : pathname === it.href || pathname?.startsWith(it.href + "/"));
            const cls = cn(
              "relative px-3.5 py-1.5 text-[13px] font-medium tracking-wide rounded-full transition-colors",
              active
                ? "bg-(--color-fg) text-(--color-bg)"
                : "text-(--color-muted) hover:text-(--color-fg)",
            );
            return it.external ? (
              <a key={it.href} href={it.href} className={cls}>
                {it.label}
              </a>
            ) : (
              <Link key={it.href} href={it.href} className={cls}>
                {it.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href={BOOK}
            className="inline-flex items-center rounded-full bg-(--color-fg) text-white px-4 py-1.5 text-[13px] font-semibold tracking-wide hover:bg-(--color-accent) transition-colors"
          >
            Work with me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid place-items-center size-9 rounded-md border hairline text-(--color-fg) hover:bg-(--color-card)"
          aria-label="Toggle menu"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t hairline bg-(--color-bg)">
          <nav className="mx-auto max-w-7xl px-5 py-4 flex flex-col">
            {items.map((it) => {
              const active =
                !it.external &&
                (it.href === "/"
                  ? pathname === "/"
                  : pathname === it.href || pathname?.startsWith(it.href + "/"));
              const cls = cn(
                "py-3 text-base font-medium border-b hairline last:border-b-0",
                active ? "text-(--color-fg)" : "text-(--color-muted)",
              );
              return it.external ? (
                <a key={it.href} href={it.href} onClick={() => setOpen(false)} className={cls}>
                  {it.label}
                </a>
              ) : (
                <Link key={it.href} href={it.href} onClick={() => setOpen(false)} className={cls}>
                  {it.label}
                </Link>
              );
            })}
            <a
              href={BOOK}
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-(--color-fg) text-white px-5 py-3 text-sm font-semibold"
            >
              Work with me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
