"use client";

import { useState, useEffect } from "react";

/**
 * Portrait card for the home hero.
 *
 * Drops to a soft AH monogram by default. To swap in a real photo:
 *   1. save a portrait to /public/images/adam.jpg (4:5 portrait works best)
 *   2. nothing else to change — the card auto-detects and uses it
 */
export function PortraitCard() {
  const [hasImage, setHasImage] = useState(false);

  useEffect(() => {
    // Only attempt to load the image client-side, so SSR never paints a
    // broken-image alt.
    const img = new Image();
    img.onload = () => setHasImage(true);
    img.onerror = () => setHasImage(false);
    img.src = "/images/adam.jpg";
  }, []);

  return (
    <div className="relative aspect-[4/5] rounded-2xl border hairline bg-(--color-card) overflow-hidden shadow-[0_30px_60px_-30px_rgba(196,78,27,0.25)]">
      <div className="absolute inset-0 bg-gradient-to-br from-(--color-card-2) to-(--color-bg-2)" />

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-mono text-[18vw] md:text-[10rem] font-black text-(--color-accent)/15 select-none leading-none">
          AH
        </span>
      </div>

      {hasImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/adam.jpg"
          alt="Adam Hafner"
          className="relative h-full w-full object-cover"
        />
      )}

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-(--color-muted-2)">
        <span>Adam Hafner · 2026</span>
        <span>Hafner</span>
      </div>
    </div>
  );
}
