"use client";

import { useEffect, useRef } from "react";

export function AmbientBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 3;
    let raf = 0;
    let pending = false;

    function set() {
      if (ref.current) {
        ref.current.style.setProperty("--mx", `${mx}px`);
        ref.current.style.setProperty("--my", `${my}px`);
      }
      pending = false;
    }
    set();

    function onMove(e: PointerEvent) {
      mx = e.clientX;
      my = e.clientY;
      if (!pending) {
        pending = true;
        raf = requestAnimationFrame(set);
      }
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="ambient-bg pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="ambient-dots-base absolute inset-0" />
      <div className="ambient-dots-spot absolute inset-0" />
      <div className="ambient-glow absolute inset-0" />
    </div>
  );
}
