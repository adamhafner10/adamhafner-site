import type { ReactNode } from "react";

export function NumberedSteps({ children }: { children: ReactNode }) {
  return <ol className="not-prose mt-3 space-y-4">{children}</ol>;
}

export function Step({ n, children }: { n: number | string; children: ReactNode }) {
  const num = typeof n === "number" ? String(n).padStart(2, "0") : n;
  return (
    <li className="grid grid-cols-[auto_1fr] gap-x-5">
      <span className="font-mono text-[11px] tracking-widest text-(--color-muted-2) pt-1.5">
        {num}
      </span>
      <p className="text-[1.0625rem] leading-relaxed text-(--color-muted)">{children}</p>
    </li>
  );
}
