import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About — Adam Hafner",
  description:
    "I help founders build an Authority Engine, the AI-powered content system that turns posts into paying clients.",
};

const BOOK = "https://book.adamhafner.com";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 md:px-10 pt-8 pb-24">
      <div className="eyebrow mb-3">// about</div>
      <h1 className="display-serif text-[clamp(2.5rem,7vw,4.5rem)]">
        Hey, I&apos;m Adam.
      </h1>

      <div className="prose-edit mt-10 max-w-none">
        <p>
          I help founders build an Authority Engine, the AI-powered content
          system that turns posts into paying clients. No content team, no
          living in the DMs.
        </p>
        <p>
          I spent years running marketing for real businesses, building the
          systems that actually move numbers instead of just making things look
          good. Along the way I went all in on one thing: using AI to build
          content engines that turn a founder&apos;s expertise into inbound
          clients.
        </p>
        <p>
          The pattern I kept seeing was always the same. A great operator with a
          real offer, stuck being the bottleneck on content. So I built a
          repeatable engine around it. Attract with content, Amplify with ads,
          Automate with AI. Same three moving parts every time.
        </p>
        <p>
          These days I work with a small number of founders to build that engine
          with them, I build the AI tools that run it, and I give away most of
          what I learn right here for free.
        </p>
      </div>

      <div className="mt-16 rounded-2xl border hairline bg-(--color-card) p-8 md:p-12">
        <p className="eyebrow mb-3">// next step</p>
        <h2 className="display-serif text-3xl md:text-4xl max-w-2xl">
          Want an engine that turns your content into clients?
        </h2>
        <p className="mt-5 max-w-xl text-(--color-muted) leading-relaxed">
          I take on a small number of founders at a time. If you have a real
          offer and you are the bottleneck on content, let us build the system
          together.
        </p>
        <a
          href={BOOK}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-(--color-accent) text-(--color-fg) px-6 py-3 text-sm font-semibold hover:bg-(--color-accent-bright) transition-colors"
        >
          Book a call
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </div>
  );
}
