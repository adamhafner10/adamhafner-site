"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterInline() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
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
        throw new Error(
          data.error === "invalid-email" ? "That email looks off." : "Something broke. Try again.",
        );
      }
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something broke.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border hairline bg-(--color-card) p-7">
        <div className="eyebrow mb-2">// you're in</div>
        <p className="text-(--color-fg) text-lg font-semibold">
          See you in the inbox.
        </p>
        <p className="mt-2 text-(--color-muted) text-sm">
          Every resource on the site is unlocked too. Go grab them.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border hairline bg-(--color-card) p-6"
    >
      <div className="eyebrow mb-3">// join free</div>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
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
          {submitting ? "Joining..." : "Join Free"}
          <ArrowRight className="size-4" />
        </button>
      </div>
      <p className="mt-3 text-xs text-(--color-muted-2)">
        Unsubscribe anytime. No spam.
      </p>
      {error && <p className="mt-2 text-sm text-(--color-oxblood-bright)">{error}</p>}
    </form>
  );
}
