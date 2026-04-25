import { OxbloodGlow } from "@/components/oxblood-glow";
import { Reveal } from "@/components/reveal";

const projects = [
  {
    name: "Cadence",
    role: "Founder, Operator",
    blurb:
      "Lead systems for franchises and emerging medical/wellness builders. Ad creative, dialers, AI-assisted close.",
    stack: ["Funnels", "AI scripting", "ManyChat", "Ad ops"],
  },
  {
    name: "FileStream",
    role: "Builder",
    blurb:
      "Live video-review platform for the Cadence team. Hetzner VPS, Docker Compose, FastAPI + Next.js + Celery.",
    stack: ["Next.js", "FastAPI", "Celery", "Hetzner"],
  },
  {
    name: "Reel Analyzer",
    role: "Builder",
    blurb:
      "Bulk Instagram Reels scraper, transcriber and creative-teardown system. Internal weapon, potential product.",
    stack: ["yt-dlp", "MLX-Whisper", "FastAPI", "Next.js"],
  },
  {
    name: "Hermes",
    role: "Builder",
    blurb:
      "Personal Life-OS agent on Telegram. Two-brain pattern: Claude Code builds, Hermes runs 24/7.",
    stack: ["Claude API", "Telegram", "Cron", "Memory"],
  },
];

export const metadata = {
  title: "Work — Adam Hafner",
  description: "What I'm building.",
};

export default function Work() {
  return (
    <section className="relative overflow-hidden">
      <OxbloodGlow className="right-[-15%] top-[-5%]" size={760} intensity={0.32} />
      <div className="mx-auto max-w-7xl px-5 md:px-10 pt-12 md:pt-20 pb-24 relative">
        <div className="eyebrow mb-4 fade-up">// what i'm building</div>
        <h1 className="display text-5xl md:text-7xl tracking-tight max-w-4xl fade-up">
          Work in flight.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-(--color-muted) leading-relaxed fade-up [animation-delay:200ms]">
          The companies and tools I'm shipping right now. Some you can buy, some
          power the ones you can.
        </p>

        <div className="mt-16 grid gap-px bg-(--color-line) border hairline rounded-2xl overflow-hidden md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.05}>
              <div className="bg-(--color-bg) p-8 md:p-10 h-full">
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                  {p.name}
                </h3>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-(--color-muted-2)">
                  {p.role}
                </div>
                <p className="mt-5 text-(--color-muted) leading-relaxed max-w-md">
                  {p.blurb}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border hairline px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-(--color-muted)"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
