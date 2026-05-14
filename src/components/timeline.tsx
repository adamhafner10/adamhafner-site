import type { ReactNode } from "react";

export type Chapter = {
  number: string;
  date: string;
  title: string;
  body: ReactNode;
};

export function Timeline({ chapters }: { chapters: Chapter[] }) {
  return (
    <ol className="relative">
      {chapters.map((c, i) => (
        <li
          key={c.number}
          className="relative grid grid-cols-[auto_1fr] gap-x-6 md:gap-x-12 pb-16 last:pb-0"
        >
          {/* Left rail: number + date */}
          <div className="relative flex flex-col items-end pt-1">
            <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-(--color-muted-2) text-right whitespace-nowrap">
              {c.date}
            </div>
            <div className="mt-3 flex size-10 md:size-12 items-center justify-center rounded-full border-2 border-(--color-fg) bg-(--color-bg) font-mono text-[13px] md:text-sm font-bold text-(--color-fg)">
              {c.number}
            </div>
            {i < chapters.length - 1 && (
              <div className="absolute left-1/2 top-16 md:top-20 bottom-[-4rem] -translate-x-1/2 w-px bg-(--color-line-2)" />
            )}
          </div>

          {/* Right column: chapter content */}
          <div className="pt-1 max-w-2xl">
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
              {c.title}
            </h3>
            <div className="mt-4 space-y-4 text-[16px] md:text-[17px] leading-[1.7] text-(--color-fg)">
              {c.body}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
