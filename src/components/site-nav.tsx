"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const items = [
  { href: "/", label: "Home" },
  { href: "/intel", label: "Intel" },
  { href: "/work", label: "Work" },
];

export function SiteNav() {
  const pathname = usePathname();
  return (
    <header
      className="fixed inset-x-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-10"
      style={{ top: "max(1rem, env(safe-area-inset-top))" }}
    >
      <Link href="/" className="group flex items-center gap-2.5">
        <span className="grid place-items-center size-7 rounded-md bg-white text-black font-mono text-[11px] font-bold leading-none tracking-tight">
          AH
        </span>
        <span className="hidden sm:inline text-sm font-medium tracking-tight">
          Adam Hafner
        </span>
      </Link>

      <nav
        aria-label="Primary"
        className="flex items-center gap-0.5 sm:gap-1 rounded-full border hairline bg-black/70 backdrop-blur-md p-1"
      >
        {items.map((it) => {
          const active =
            it.href === "/"
              ? pathname === "/"
              : pathname === it.href || pathname?.startsWith(it.href + "/");
          return (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                "relative px-3 sm:px-4 py-1.5 text-[12px] sm:text-[13px] tracking-wide rounded-full transition-colors",
                active
                  ? "bg-white text-black"
                  : "text-white/75 hover:text-white",
              )}
            >
              {it.label}
            </Link>
          );
        })}
      </nav>

      <a
        href="mailto:adamhafner10@gmail.com"
        className="hidden md:inline-flex items-center rounded-full border hairline px-4 py-1.5 text-[13px] tracking-wide text-white/85 hover:bg-white hover:text-black transition-colors"
      >
        Get in touch
      </a>
      {/* Mobile: just a small mail glyph keeps the brand+nav balanced */}
      <a
        href="mailto:adamhafner10@gmail.com"
        aria-label="Email Adam"
        className="md:hidden grid place-items-center size-7 rounded-md border hairline text-white/80 hover:bg-white hover:text-black transition-colors font-mono text-[11px]"
      >
        @
      </a>
    </header>
  );
}
