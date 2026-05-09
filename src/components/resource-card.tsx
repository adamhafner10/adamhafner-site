import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ResourceMeta } from "@/lib/resources";

export function ResourceCard({ meta }: { meta: ResourceMeta }) {
  return (
    <Link
      href={`/r/${meta.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border hairline bg-(--color-card) p-7 transition-colors hover:border-(--color-oxblood)"
    >
      <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-(--color-oxblood)">
        {meta.category}
        <span className="text-(--color-muted-2) normal-case tracking-normal font-sans">
          {meta.readMin} min read
        </span>
      </div>
      <h3 className="mt-4 text-[1.4rem] font-extrabold leading-tight tracking-tight text-(--color-fg)">
        {meta.title}
      </h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-(--color-muted)">
        {meta.lede}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-(--color-oxblood) transition-transform group-hover:translate-x-0.5">
        Read it
        <ArrowUpRight className="size-3.5" />
      </span>
    </Link>
  );
}
