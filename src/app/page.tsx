import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OxbloodGlow } from "@/components/oxblood-glow";
import { TextScramble } from "@/components/text-scramble";
import { TypingPrompt } from "@/components/typing-prompt";
import { Reveal } from "@/components/reveal";
import { IntelCard } from "@/components/intel-card";
import { getAllIntel } from "@/lib/posts";

export default async function Home() {
  const posts = (await getAllIntel()).slice(0, 2);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <OxbloodGlow className="left-1/2 -translate-x-1/2 top-[-12%]" size={1100} intensity={0.45} />
        <div className="mx-auto max-w-7xl px-5 md:px-10 pt-12 md:pt-28 pb-20 md:pb-36 relative">
          <h1 className="display text-[clamp(3.25rem,10vw,8.5rem)] tracking-[-0.04em] max-w-[14ch] text-balance">
            <TextScramble text="Adam Hafner." durationMs={1200} />
            <br />
            <span className="text-(--color-muted) font-extrabold">
              <TextScramble text="AI Operator." durationMs={1300} delayMs={400} />
            </span>
          </h1>

          <div className="mt-10 grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
            <p className="max-w-xl text-lg text-(--color-muted) leading-relaxed fade-up [animation-delay:600ms]">
              I run the chair where the prompts get written. Building Cadence (lead
              systems for franchises), FileStream (live video review), and a stack of
              tools that turn one operator into a team. This is the briefing room.
            </p>
            <div className="fade-up [animation-delay:900ms]">
              <TypingPrompt />
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3 fade-up [animation-delay:1100ms]">
            <Link
              href="/intel"
              className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-(--color-oxblood) hover:text-white transition-colors"
            >
              Read the Intel
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border hairline px-5 py-2.5 text-sm font-medium text-white/85 hover:bg-white hover:text-black transition-colors"
            >
              See what I'm building
            </Link>
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-20 md:py-28">
          <Reveal>
            <div className="eyebrow mb-3">// the operator stack</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display text-4xl md:text-6xl tracking-tight max-w-3xl">
              Three muscles. One operator.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-(--color-line) border hairline rounded-2xl overflow-hidden md:grid-cols-3">
            {[
              {
                k: "01",
                title: "Build",
                body: "Ship the system before the meeting ends. Next.js, FastAPI, Claude Code, every tool I can put in a loop.",
              },
              {
                k: "02",
                title: "Operate",
                body: "Run real client funnels — Cadence dialers, ManyChat trees, ad creative pipelines. Numbers in the room, not in a deck.",
              },
              {
                k: "03",
                title: "Document",
                body: "Every prompt that earned its keep gets pinned here. Copy it. Run it. Beat it.",
              },
            ].map((b, i) => (
              <Reveal key={b.k} delay={i * 0.07}>
                <div className="bg-(--color-bg) p-7 md:p-8 h-full">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-(--color-muted-2)">
                    {b.k}
                  </div>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight">{b.title}</h3>
                  <p className="mt-3 text-(--color-muted) leading-relaxed">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INTEL TEASER */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow mb-3">// briefings</div>
              <h2 className="display text-4xl md:text-6xl tracking-tight">
                Intelligence Briefings.
              </h2>
              <p className="mt-4 max-w-xl text-(--color-muted) leading-relaxed">
                The signals shaping what I build. Real prompts, real frameworks, real numbers.
              </p>
            </div>
            <Link
              href="/intel"
              className="inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-sm text-white/85 hover:bg-white hover:text-black transition-colors"
            >
              All briefings <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((p) => (
              <IntelCard key={p.slug} meta={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden">
        <OxbloodGlow className="right-[-8%] bottom-[-20%]" size={900} intensity={0.5} />
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-20 md:py-32 relative">
          <Reveal>
            <h2 className="display text-4xl md:text-7xl tracking-tight max-w-4xl">
              Working on something AI-shaped?
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-5 max-w-xl text-lg text-(--color-muted) leading-relaxed">
              I take on a small number of operator engagements per quarter. Funnels,
              tooling, internal AI systems. If the problem is real, the bar is whether
              I can ship something you can touch in a week.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="mailto:adamhafner10@gmail.com"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-(--color-oxblood) text-white px-6 py-3 text-sm font-medium hover:bg-(--color-oxblood-bright) transition-colors"
            >
              Pitch me a problem <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
