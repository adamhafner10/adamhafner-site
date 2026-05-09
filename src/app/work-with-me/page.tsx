import type { Metadata } from "next";
import { ApplicationForm } from "@/components/application-form";

export const metadata: Metadata = {
  title: "Work With Me — Adam Hafner",
  description:
    "Lead engine takeover, operator advisory, or custom build. The Cadence team takes on a small number of operator engagements per quarter.",
};

const services = [
  {
    title: "Lead Engine Takeover",
    pitch:
      "We run your local marketing end to end. Ads, inbound, dialing, reporting. You stay in your business, we run the engine.",
    bullets: [
      "Meta and Google ad creative + media buying",
      "ManyChat inbound automation, custom-built per location",
      "Dialer team handles every lead that doesn't pick up",
      "Live dashboard, weekly call, monthly review",
    ],
    fit: "Best for: 10+ location franchises and emerging medical / wellness operators.",
  },
  {
    title: "Operator Advisory",
    pitch:
      "You have a team. They just need a system. I plug in for 90 days, build the playbook with your operators, and hand it back.",
    bullets: [
      "Audit current funnel + lead routing",
      "Build the system your team can run without me",
      "Train operators in live working sessions",
      "Document everything so it survives turnover",
    ],
    fit: "Best for: founders who already have an in-house marketing or ops team.",
  },
  {
    title: "Custom Build",
    pitch:
      "Internal tool, agent stack, custom workflow. If it can be shipped in 30 days and it would save your team 10+ hours a week, we'll build it.",
    bullets: [
      "FileStream-style internal tools",
      "Claude Code skill packaging for your team",
      "Custom dashboards and reporting layers",
      "AI workflows for content, ops, or sales",
    ],
    fit: "Best for: operators who keep saying 'someone should build us a tool that does X.'",
  },
];

export default function WorkWithMePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-10 pt-8 pb-24">
      <div className="max-w-3xl">
        <div className="eyebrow mb-3">// work with me</div>
        <h1 className="display text-[clamp(2.5rem,7vw,5rem)]">
          Bring the Cadence stack into your business.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-(--color-muted) leading-relaxed">
          If you want more than prompts and tutorials, my team and I run real
          engagements. Workshops, advisory, lead engine takeovers, and custom
          builds. Direct, hands-on, accountable to numbers.
        </p>
      </div>

      {/* Services */}
      <div className="mt-20 grid gap-5 md:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl border hairline bg-(--color-card) p-7 md:p-8 flex flex-col"
          >
            <h3 className="text-xl md:text-2xl font-extrabold tracking-tight">
              {s.title}
            </h3>
            <p className="mt-3 text-(--color-muted) leading-relaxed">{s.pitch}</p>
            <ul className="mt-5 space-y-2.5 text-[15px] text-(--color-fg)">
              {s.bullets.map((b) => (
                <li key={b} className="relative pl-5">
                  <span className="absolute left-0 top-0 text-(--color-oxblood) font-bold">
                    →
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-6 pt-5 border-t hairline text-sm text-(--color-muted-2)">
              {s.fit}
            </p>
          </div>
        ))}
      </div>

      {/* Best fit / not a fit */}
      <div className="mt-24 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border hairline bg-(--color-card) p-7 md:p-9 shadow-[0_20px_60px_-30px_rgba(196,78,27,0.2)]">
          <div className="eyebrow mb-3">// best fit</div>
          <h3 className="text-2xl font-extrabold tracking-tight">
            We're a good fit for you if
          </h3>
          <ul className="mt-5 space-y-3 text-[15px] text-(--color-fg)">
            {[
              "You're a franchise, multi-location operator, or emerging medical / wellness brand",
              "You have a real product or service that already works for some customers",
              "You'd rather have a small senior team than a junior agency of 30",
              "You want operators in the room, not account managers",
              "You're ready to make decisions on data, not on vibes",
            ].map((t) => (
              <li key={t} className="relative pl-6">
                <span className="absolute left-0 top-0 text-(--color-oxblood) font-bold">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border hairline bg-(--color-card) p-7 md:p-9">
          <div className="eyebrow mb-3 text-(--color-muted-2)">// not a fit</div>
          <h3 className="text-2xl font-extrabold tracking-tight">
            We're probably not a fit if
          </h3>
          <ul className="mt-5 space-y-3 text-[15px] text-(--color-muted)">
            {[
              "You want a single quick fix and you're done",
              "Budget hasn't been figured out yet",
              "You need general AI tutoring, not a system shipped",
              "You're hoping someone else can fix what only you can decide",
              "You're not ready to commit to a 90-day timeline",
            ].map((t) => (
              <li key={t} className="relative pl-6">
                <span className="absolute left-0 top-0 text-(--color-muted-2)">
                  ✕
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Application */}
      <div className="mt-24 max-w-3xl">
        <div className="eyebrow mb-3">// apply</div>
        <h2 className="display text-3xl md:text-5xl">
          Tell me what you're trying to build.
        </h2>
        <p className="mt-5 text-(--color-muted) max-w-xl">
          Serious inquiries only. We work with a small handful of clients at a
          time. If we're a good fit, we'll be in touch within 48 hours.
        </p>
        <div className="mt-10">
          <ApplicationForm />
        </div>
      </div>
    </div>
  );
}
