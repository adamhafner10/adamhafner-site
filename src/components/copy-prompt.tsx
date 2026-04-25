"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

function toText(node: ReactNode): string {
  if (node == null || node === false) return "";
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(toText).join("");
  if (typeof node === "object" && "props" in (node as object)) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return toText(props?.children);
  }
  return "";
}

export function CopyPrompt({
  text,
  children,
}: {
  text?: string;
  children?: ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const finalText = text ?? toText(children);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(finalText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // no-op
    }
  }

  return (
    <div className="not-prose relative my-6 rounded-xl border hairline bg-(--color-card) overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-(--color-oxblood-bright)" />
      <div className="flex items-center justify-between px-4 py-2 border-b hairline-2 bg-(--color-card-2)">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-(--color-muted-2)">
          prompt
        </span>
        <button
          onClick={onCopy}
          className={`group flex items-center gap-2 rounded-full border hairline px-3 py-1 font-mono text-[11px] tracking-widest uppercase transition-colors ${
            copied ? "bg-(--color-oxblood) text-white border-(--color-oxblood)" : "text-white/85 hover:bg-white hover:text-black"
          } shimmer-on-hover`}
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          <span>{copied ? "copied" : "copy prompt"}</span>
        </button>
      </div>
      <pre className="px-5 py-4 overflow-x-auto text-[13px] leading-relaxed font-mono text-white/85 whitespace-pre-wrap">
        <PromptBody text={finalText} />
      </pre>
    </div>
  );
}

function PromptBody({ text }: { text: string }) {
  // highlight [BRACKETED_VARS] in oxblood
  const parts = text.split(/(\[[A-Z0-9_ ]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[[A-Z0-9_ ]+\]$/.test(p) ? (
          <span key={i} className="text-(--color-oxblood-bright) font-semibold">
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}
