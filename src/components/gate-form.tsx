"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function GateForm({
  igKeyword,
  pdf,
}: {
  igKeyword?: string;
  pdf?: string;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error === "invalid-email" ? "That email looks off." : "Something broke. Try again.");
      }
      // Reload to render the unlocked state from the server.
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something broke.");
      setSubmitting(false);
    }
  }

  return (
    <div className="not-prose my-10 rounded-2xl border hairline bg-(--color-card) p-7 md:p-9 shadow-[0_20px_60px_-30px_rgba(196,78,27,0.25)]">
      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-(--color-oxblood)">
        <span>Free download</span>
        <span className="text-(--color-muted-2)">•</span>
        <span className="text-(--color-muted-2)">PDF, no signup wall after</span>
      </div>
      <h3 className="mt-4 text-2xl md:text-3xl font-extrabold tracking-tight">
        Get the full PDF.
      </h3>
      <p className="mt-3 text-(--color-muted) max-w-lg">
        Save it, print it, read it offline. Once you unlock you'll see every
        resource on the site. Unsubscribe whenever, no spam.
      </p>

      <form onSubmit={onSubmit} className="mt-6 flex flex-col sm:flex-row gap-2 max-w-lg">
        <input
          type="email"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="flex-1 rounded-full border hairline bg-(--color-bg) px-5 py-3 text-[15px] outline-none focus:border-(--color-fg)"
        />
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-(--color-fg) text-(--color-bg) px-6 py-3 text-sm font-medium hover:bg-(--color-oxblood) disabled:opacity-60 transition-colors"
        >
          {submitting ? "Unlocking..." : "Get the PDF"}
          <ArrowRight className="size-4" />
        </button>
      </form>
      {error && (
        <p className="mt-3 text-sm text-(--color-oxblood-bright)">{error}</p>
      )}

      {igKeyword && (
        <p className="mt-6 text-sm text-(--color-muted-2)">
          Coming from Instagram? Comment{" "}
          <span className="font-mono text-(--color-fg) bg-(--color-bg-2) px-1.5 py-0.5 rounded">
            {igKeyword}
          </span>{" "}
          on the post and I'll DM the link straight to you.
        </p>
      )}

      {pdf && (
        <p className="mt-2 text-xs text-(--color-muted-2)">
          Already on the list? You'll see the download once you submit.
        </p>
      )}
    </div>
  );
}

export function UnlockedDownload({ pdf, title }: { pdf: string; title: string }) {
  return (
    <div className="not-prose my-10 rounded-2xl border hairline bg-(--color-card) p-7 md:p-9 shadow-[0_20px_60px_-30px_rgba(196,78,27,0.3)]">
      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-(--color-oxblood)">
        Unlocked
        <span className="text-(--color-muted-2)">•</span>
        <span className="text-(--color-muted-2)">It's yours</span>
      </div>
      <h3 className="mt-4 text-2xl md:text-3xl font-extrabold tracking-tight">
        {title}
      </h3>
      <p className="mt-3 text-(--color-muted) max-w-lg">
        Save it, print it, read it offline. Every other resource on the site is
        unlocked too.
      </p>
      <a
        href={pdf}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-(--color-oxblood) text-white px-6 py-3 text-sm font-medium hover:bg-(--color-oxblood-bright) transition-colors"
      >
        Download PDF
      </a>
    </div>
  );
}
