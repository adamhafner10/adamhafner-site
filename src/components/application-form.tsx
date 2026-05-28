"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const SERVICES = [
  "Lead Engine Takeover",
  "Operator Advisory",
  "Custom Build",
  "Not sure yet",
];

const BUDGETS = [
  "$2,000 – $5,000 / mo",
  "$5,000 – $10,000 / mo",
  "$10,000 – $25,000 / mo",
  "$25,000+ / mo",
  "One-time project, $5K – $25K",
  "One-time project, $25K+",
];

export function ApplicationForm() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      service: String(data.get("service") ?? ""),
      budget: String(data.get("budget") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(
          d.error === "missing-fields"
            ? "A few fields look missing. Take another pass."
            : "Something broke on our end. Try again or email me direct.",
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
      <div className="rounded-2xl border hairline bg-(--color-card) p-8 md:p-10 shadow-[0_20px_60px_-30px_rgba(196,78,27,0.3)]">
        <div className="eyebrow mb-3">// got it</div>
        <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Application in. I'll be in touch within 48 hours if it's a fit.
        </h3>
        <p className="mt-3 text-(--color-muted) max-w-xl">
          If you don't hear back, it's because we're not the right team for
          this one. I'd rather be honest about that than keep you waiting.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border hairline bg-(--color-card) p-7 md:p-10 grid gap-5"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name *" name="name" required placeholder="Your name" />
        <Field
          label="Email *"
          name="email"
          type="email"
          required
          placeholder="you@email.com"
        />
      </div>
      <Field label="Company" name="company" placeholder="What you run" />
      <div className="grid gap-5 md:grid-cols-2">
        <Select label="Service *" name="service" required options={SERVICES} />
        <Select label="Budget *" name="budget" required options={BUDGETS} />
      </div>
      <Textarea
        label="What's the situation? *"
        name="message"
        required
        placeholder="Where you are, what you've tried, what you need to be true 90 days from now."
      />
      <button
        type="submit"
        disabled={submitting}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-(--color-fg) text-(--color-bg) px-6 py-3 text-sm font-medium hover:bg-(--color-oxblood) disabled:opacity-60 transition-colors"
      >
        {submitting ? "Sending..." : "Send application"}
        <ArrowRight className="size-4" />
      </button>
      {error && <p className="text-sm text-(--color-oxblood-bright)">{error}</p>}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[12px] font-mono uppercase tracking-[0.16em] text-(--color-muted-2) mb-2">
        {label}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border hairline bg-(--color-bg) px-4 py-3 text-[15px] outline-none focus:border-(--color-fg)"
      />
    </label>
  );
}

function Select({
  label,
  name,
  required,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="block text-[12px] font-mono uppercase tracking-[0.16em] text-(--color-muted-2) mb-2">
        {label}
      </span>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="w-full rounded-xl border hairline bg-(--color-bg) px-4 py-3 text-[15px] outline-none focus:border-(--color-fg)"
      >
        <option value="" disabled>
          Pick one
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Textarea({
  label,
  name,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[12px] font-mono uppercase tracking-[0.16em] text-(--color-muted-2) mb-2">
        {label}
      </span>
      <textarea
        name={name}
        required={required}
        placeholder={placeholder}
        rows={6}
        className="w-full rounded-xl border hairline bg-(--color-bg) px-4 py-3 text-[15px] outline-none focus:border-(--color-fg)"
      />
    </label>
  );
}
