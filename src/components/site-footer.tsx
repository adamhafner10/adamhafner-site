import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t hairline mt-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center size-7 rounded-md bg-white text-black font-mono text-[11px] font-bold leading-none tracking-tight">
              AH
            </span>
            <span className="text-sm font-medium tracking-tight">Adam Hafner</span>
          </div>
          <p className="mt-3 text-sm text-(--color-muted) max-w-xs">
            AI operator. Builder. Notes from the chair where the prompts get written.
          </p>
        </div>
        <div>
          <h4 className="eyebrow mb-3">Pages</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white text-(--color-muted)" href="/">Home</Link></li>
            <li><Link className="hover:text-white text-(--color-muted)" href="/intel">Intel</Link></li>
            <li><Link className="hover:text-white text-(--color-muted)" href="/work">Work</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="eyebrow mb-3">Reach me</h4>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-white text-(--color-muted)" href="mailto:adamhafner10@gmail.com">adamhafner10@gmail.com</a></li>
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
