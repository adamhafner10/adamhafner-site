import { OxbloodGlow } from "@/components/oxblood-glow";
import { IntelCard } from "@/components/intel-card";
import { Reveal } from "@/components/reveal";
import { getAllIntel } from "@/lib/posts";

export const metadata = {
  title: "Intel — Adam Hafner",
  description:
    "Field notes from an AI operator. Real prompts, real frameworks, real numbers.",
};

export default async function IntelIndex() {
  const posts = await getAllIntel();
  return (
    <section className="relative overflow-hidden">
      <OxbloodGlow className="left-[-10%] top-[-10%]" size={780} intensity={0.35} />
      <div className="mx-auto max-w-7xl px-5 md:px-10 pt-12 md:pt-20 pb-20 relative">
        <div className="eyebrow mb-4 fade-up">// briefings</div>
        <h1 className="display text-5xl md:text-7xl tracking-tight max-w-4xl fade-up">
          Intelligence Briefings.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-(--color-muted) leading-relaxed fade-up [animation-delay:200ms]">
          Deep breakdowns of what I'm running, what's working, and what just changed in
          the operator's toolbox. Sourced from live client work and shipped builds.
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <IntelCard meta={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
