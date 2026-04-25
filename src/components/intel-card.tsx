"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import type { IntelMeta } from "@/lib/intel-types";
import { fmtDate } from "@/lib/intel-types";

export function IntelCard({ meta, eager }: { meta: IntelMeta; eager?: boolean }) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-1, 1], [3, -3]);
  const rotateY = useTransform(mx, [-1, 1], [-4, 4]);
  const glowX = useTransform(mx, [-1, 1], ["10%", "90%"]);
  const glowY = useTransform(my, [-1, 1], ["10%", "90%"]);

  // Disable 3D tilt on coarse pointers (touchscreens)
  const [fine, setFine] = useState(true);
  useEffect(() => {
    const m = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(m.matches);
    update();
    m.addEventListener?.("change", update);
    return () => m.removeEventListener?.("change", update);
  }, []);

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!fine) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      style={fine ? { rotateX, rotateY, transformPerspective: 800 } : undefined}
      className={eager ? "fade-up" : ""}
    >
      <Link
        ref={ref}
        href={`/intel/${meta.slug}`}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="group relative block rounded-2xl border hairline bg-(--color-card) p-6 sm:p-8 overflow-hidden hover:border-(--color-oxblood) transition-colors"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useTransform(
              [glowX, glowY] as never,
              ([x, y]: string[]) =>
                `radial-gradient(420px circle at ${x} ${y}, rgba(154,40,55,0.30), transparent 60%)`,
            ),
          }}
        />
        <div className="relative">
          <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.16em]">
            <span className="rounded-full border hairline px-3 py-1 text-white/90">{meta.category}</span>
            <span className="text-(--color-muted-2)">{fmtDate(meta.date)}</span>
            <span className="text-(--color-muted-2)">{meta.readMin} min read</span>
          </div>
          <h3 className="mt-5 text-2xl sm:text-[1.65rem] font-extrabold tracking-tight leading-tight text-white group-hover:text-white">
            {meta.title}
          </h3>
          <p className="mt-3 text-(--color-muted) text-[15px] leading-relaxed line-clamp-3">
            {meta.lede}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-(--color-muted-2) group-hover:text-(--color-oxblood-bright) transition-colors">
            read briefing →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
