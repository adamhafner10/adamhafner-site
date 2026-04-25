"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#@$%&*+=<>/01234567890";

export function TextScramble({
  text,
  className = "",
  durationMs = 1100,
  delayMs = 0,
}: {
  text: string;
  className?: string;
  durationMs?: number;
  delayMs?: number;
}) {
  // Render the real text on the server and on the very first client paint
  // so SSR markup matches. After mount, scramble.
  const [out, setOut] = useState(text);
  const ref = useRef<number | null>(null);

  useEffect(() => {
    let start = 0;
    const startTimer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const t = Math.min(1, (now - start) / durationMs);
        const lockUpTo = Math.floor(t * text.length);
        const next = text
          .split("")
          .map((c, i) => {
            if (c === " ") return " ";
            if (i < lockUpTo) return c;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");
        setOut(next);
        if (t < 1) ref.current = requestAnimationFrame(tick);
        else setOut(text);
      };
      ref.current = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimer);
      if (ref.current) cancelAnimationFrame(ref.current);
    };
  }, [text, durationMs, delayMs]);

  return (
    <span className={className} aria-label={text}>
      {out}
    </span>
  );
}
