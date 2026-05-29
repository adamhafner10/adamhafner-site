import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative border-t hairline mt-32 bg-(--color-bg)">
      <div className="mx-auto max-w-7xl px-5 md:px-10 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-7 rounded-md bg-(--color-fg) text-(--color-bg) font-mono text-[11px] font-bold leading-none tracking-tight">
              AH
            </span>
            <span className="text-sm font-semibold tracking-tight">Adam Hafner</span>
          </div>
          <p className="mt-3 text-sm text-(--color-muted) max-w-md leading-relaxed">
            Founder of Cadence. I write about the AI prompts, frameworks, and
            systems we use to run real client work. Everything I share is from
            the chair, not the deck.
          </p>
        </div>
        <div>
          <h4 className="eyebrow mb-3">Pages</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="text-(--color-muted) hover:text-(--color-fg)" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="text-(--color-muted) hover:text-(--color-fg)" href="/resources">
                Resources
              </Link>
            </li>
            <li>
              <Link className="text-(--color-muted) hover:text-(--color-fg)" href="/work-with-me">
                Work with me
              </Link>
            </li>
            <li>
              <Link className="text-(--color-muted) hover:text-(--color-fg)" href="/about">
                About
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="eyebrow mb-3">Reach me</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                className="text-(--color-muted) hover:text-(--color-fg)"
                href="mailto:adamhafner10@gmail.com"
              >
                adamhafner10@gmail.com
              </a>
            </li>
            <li>
              <a
                className="text-(--color-muted) hover:text-(--color-fg)"
                href="https://www.instagram.com/adamhafnerr"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t hairline">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-5 flex items-center justify-between text-xs text-(--color-muted-2)">
          <span>© {new Date().getFullYear()} Adam Hafner</span>
          <span>All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
