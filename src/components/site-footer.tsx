import Link from "next/link";

const pages = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "https://book.adamhafner.com", label: "Work with me", external: true },
  { href: "/about", label: "About" },
];

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
];

const reach = [
  { href: "mailto:adamhafner10@gmail.com", label: "adamhafner10@gmail.com" },
  { href: "https://www.instagram.com/adam.hafner", label: "Instagram" },
  { href: "https://www.youtube.com/@AdamHafner", label: "YouTube" },
  { href: "https://www.tiktok.com/@adamhafner", label: "TikTok" },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t hairline mt-32 bg-(--color-bg)">
      <div className="mx-auto max-w-7xl px-5 md:px-10 py-14 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-7 rounded-md bg-(--color-fg) text-(--color-bg) font-mono text-[11px] font-bold leading-none tracking-tight">
              AH
            </span>
            <span className="text-sm font-semibold tracking-tight">Adam Hafner</span>
          </div>
          <p className="mt-3 text-sm text-(--color-muted) max-w-md leading-relaxed">
            I help business owners build the Operator Stack, the AI-powered
            content engine that turns posts into paying clients. Everything I
            share is from the work, not the deck.
          </p>
        </div>

        <div>
          <h4 className="eyebrow mb-3">Pages</h4>
          <ul className="space-y-2 text-sm">
            {pages.map((p) =>
              p.external ? (
                <li key={p.href}>
                  <a className="text-(--color-muted) hover:text-(--color-fg)" href={p.href}>
                    {p.label}
                  </a>
                </li>
              ) : (
                <li key={p.href}>
                  <Link className="text-(--color-muted) hover:text-(--color-fg)" href={p.href}>
                    {p.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-3">Legal</h4>
          <ul className="space-y-2 text-sm">
            {legal.map((l) => (
              <li key={l.href}>
                <Link className="text-(--color-muted) hover:text-(--color-fg)" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-3">Reach me</h4>
          <ul className="space-y-2 text-sm">
            {reach.map((r) => (
              <li key={r.href}>
                <a
                  className="text-(--color-muted) hover:text-(--color-fg)"
                  href={r.href}
                  {...(r.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t hairline">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-5 flex flex-col sm:flex-row items-center gap-3 sm:justify-between text-xs text-(--color-muted-2)">
          <span>© {new Date().getFullYear()} Adam Hafner. All rights reserved.</span>
          <div className="flex items-center gap-4">
            {legal.map((l) => (
              <Link key={l.href} className="hover:text-(--color-fg)" href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
