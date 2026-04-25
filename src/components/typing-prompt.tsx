"use client";

import { useEffect, useState } from "react";

const LINES = [
  { who: "user", text: "what's the highest-leverage thing I can do today" },
  { who: "ai", text: "ship the version your customer can actually touch. everything else is noise." },
  { who: "user", text: "draft the cold email opener for the chiropractor list" },
  { who: "ai", text: "you don't need leads. you need the patients you already saw last month to come back." },
];

export function TypingPrompt() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    const cur = LINES[lineIdx];
    if (!cur) return;
    if (charIdx <= cur.text.length) {
      const speed = cur.who === "user" ? 35 : 18;
      const id = window.setTimeout(() => setCharIdx((c) => c + 1), speed);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setDone((d) => [...d, `${cur.who}::${cur.text}`]);
      setCharIdx(0);
      setLineIdx((i) => (i + 1) % LINES.length);
      if (lineIdx === LINES.length - 1) {
        // soft restart
        window.setTimeout(() => setDone([]), 2200);
      }
    }, 1300);
    return () => window.clearTimeout(id);
  }, [lineIdx, charIdx]);

  const cur = LINES[lineIdx];
  const typing = cur ? cur.text.slice(0, charIdx) : "";

  return (
    <div className="relative w-full max-w-xl rounded-2xl border hairline bg-(--color-card)/80 backdrop-blur-md p-3.5 sm:p-5 font-mono text-[12px] sm:text-[13px] leading-relaxed">
      <div className="flex items-center gap-1.5 pb-3 mb-3 border-b hairline-2">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="ml-2 text-[10px] tracking-widest uppercase text-(--color-muted-2)">adam.exe — live</span>
      </div>

      <div className="space-y-3 min-h-[7rem] sm:min-h-[8rem]">
        {done.map((d, i) => {
          const [who, text] = d.split("::");
          return (
            <Line key={i} who={who as "user" | "ai"} text={text} />
          );
        })}
        {cur && <Line who={cur.who as "user" | "ai"} text={typing} live />}
      </div>
    </div>
  );
}

function Line({ who, text, live }: { who: "user" | "ai"; text: string; live?: boolean }) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-3">
      <span
        className={
          who === "user"
            ? "text-(--color-oxblood-bright) select-none"
            : "text-white/85 select-none"
        }
      >
        {who === "user" ? ">" : "·"}
      </span>
      <span className={who === "user" ? "text-white/95" : "text-(--color-muted)"}>
        <span className={live ? "cursor-blink" : ""}>{text}</span>
      </span>
    </div>
  );
}
