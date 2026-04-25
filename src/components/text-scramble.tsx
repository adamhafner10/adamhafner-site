"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#@$%&*+=<>/01234567890";

/**
 * Per-character reservation: each slot's width is set by the FINAL character
 * (rendered invisibly), and the scrambled character is overlaid absolutely.
 * This means letter-by-letter swaps never change the box width, so the line
 * stops jittering on mobile where Geist's per-glyph width differences add up.
 */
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

  const finalChars = text.split("");
  const visibleChars = out.split("");

  return (
    <span className={className} aria-label={text}>
      {finalChars.map((finalChar, i) => (
        <span
          key={i}
          aria-hidden
          className="relative inline-block align-baseline"
          style={{ whiteSpace: "pre" }}
        >
          <span className="invisible">{finalChar}</span>
          <span className="absolute inset-0">{visibleChars[i] ?? finalChar}</span>
        </span>
      ))}
    </span>
  );
}
