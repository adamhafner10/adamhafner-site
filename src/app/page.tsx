import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, Check } from "lucide-react";
import { ResourceCard } from "@/components/resource-card";
import { NewsletterInline } from "@/components/newsletter-inline";
import {
  IconInstagram,
  IconTikTok,
  IconYouTube,
  IconMail,
} from "@/components/social-icons";
import { getAllResources } from "@/lib/resources";

const BOOK = "https://book.adamhafner.com";

const stack = [
  {
    n: "01",
    k: "The Engine",
    tag: "AI",
    v: "The AI system underneath everything. It lets one person put out content like a ten person team, so you are never the bottleneck.",
  },
  {
    n: "02",
    k: "The Signal",
    tag: "Content",
    v: "The hooks, formats, and story that make a stranger stop scrolling and book a call. Most people have a Signal problem, not an audience problem.",
  },
  {
    n: "03",
    k: "The Amplifier",
    tag: "Ads",
    v: "Once the content converts, this is where you put money behind what already works, so your reach stops being a coin flip. It comes last on purpose.",
  },
];

const included = [
  { k: "Weekly strategy call", v: "We build your Stack and map your content, together, every week." },
  { k: "Build the systems with you", v: "We stand up your AI workflow and hook bank, templated off the exact ones I run." },
  { k: "Content review loop", v: "Async feedback on your hooks and posts between calls, so you are never guessing." },
  { k: "Keep the tools for good", v: "You own the machine and run it yourself after we are done. Not done-for-you." },
];

export default async function Home() {
  const featured = (await getAllResources()).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative border-b hairline">
        <div className="mx-auto max-w-6xl px-5 md:px-10 pt-4 md:pt-10 pb-14 md:pb-20">
          <div className="grid gap-10 md:gap-14 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border hairline px-3 py-1 text-[11px] font-mono uppercase tracking-[0.16em] text-(--color-accent)">
                <span className="size-1.5 rounded-full bg-(--color-accent)" />
                The Operator Stack
              </span>

              <h1 className="display-serif mt-6 text-[clamp(2.5rem,6.4vw,4.75rem)]">
                Turn your content into{" "}
                <span className="text-(--color-accent)">paying clients.</span>
              </h1>

              <p className="mt-6 max-w-lg text-[17px] text-(--color-muted) leading-[1.6]">
                I help business owners build an AI-powered content engine that
                turns posts into booked calls and signed clients. No content
                team. No living in your DMs. No guessing what to post.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={BOOK}
                  className="inline-flex items-center gap-2 rounded-lg bg-(--color-accent) text-white px-5 py-3 text-sm font-semibold hover:bg-(--color-accent-bright) transition-colors"
                >
                  Work with me
                  <ArrowUpRight className="size-4" />
                </a>
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 rounded-lg border hairline bg-(--color-card) px-5 py-3 text-sm font-semibold hover:border-(--color-fg) transition-colors"
                >
                  Free resources
                </Link>
              </div>

              <div className="mt-8 flex items-center gap-5 text-(--color-muted-2)">
                <a href="https://www.instagram.com/adam.hafner" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-(--color-fg) transition-colors">
                  <IconInstagram className="size-[18px]" />
                </a>
                <a href="https://www.youtube.com/@AdamHafner" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-(--color-fg) transition-colors">
                  <IconYouTube className="size-[18px]" />
                </a>
                <a href="https://www.tiktok.com/@adamhafner" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:text-(--color-fg) transition-colors">
                  <IconTikTok className="size-[18px]" />
                </a>
                <a href="mailto:adamhafner10@gmail.com" aria-label="Email" className="hover:text-(--color-fg) transition-colors">
                  <IconMail className="size-[18px]" />
                </a>
              </div>
            </div>

            {/* Portrait tile */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl border hairline bg-(--color-bg-2) aspect-[4/5] max-w-sm mx-auto md:ml-auto">
                <Image
                  src="/images/adam.jpg"
                  alt="Adam Hafner"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 400px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                  <div className="text-white font-semibold tracking-tight">Adam Hafner</div>
                  <div className="text-white/70 text-[13px]">AI operator, not slideware</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="relative border-b hairline bg-(--color-bg-2)">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-14 md:py-20">
          <p className="eyebrow mb-4">// the problem</p>
          <p className="display-serif text-[clamp(1.6rem,3.6vw,2.5rem)] max-w-3xl leading-[1.12]">
            Most business owners are posting into the void. Not because the
            content is bad, because there is no system underneath it.
          </p>
        </div>
      </section>

      {/* THE MECHANISM — Operator Stack */}
      <section className="relative border-b hairline">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">// the mechanism</p>
            <h2 className="display-serif text-[clamp(2rem,5vw,3.25rem)]">
              The Operator Stack.
            </h2>
            <p className="mt-5 text-(--color-muted) leading-relaxed text-[17px]">
              One system, three parts, built in order. Build the machine,
              sharpen what it says, then pour fuel on what is working.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {stack.map((s) => (
              <div key={s.k} className="rounded-xl border hairline bg-(--color-card) p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-(--color-muted-2)">{s.n}</span>
                  <span className="rounded-full border hairline px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-[0.14em] text-(--color-accent)">
                    {s.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold tracking-tight">{s.k}</h3>
                <p className="mt-2 text-[15px] text-(--color-muted) leading-relaxed">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS / WHAT YOU GET */}
      <section className="relative border-b hairline bg-(--color-bg-2)">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <div className="md:sticky md:top-28">
              <p className="eyebrow mb-3">// how it works</p>
              <h2 className="display-serif text-[clamp(2rem,4.5vw,3rem)]">
                We build it together.
              </h2>
              <p className="mt-5 text-(--color-muted) leading-relaxed text-[17px]">
                Over a few weeks we build your Stack, I hand you my tools and
                templates, and I review your content along the way so you get it
                right instead of spinning for months. The goal is simple:
                consistent 10k months from content you are basically already
                making.
              </p>
              <a
                href={BOOK}
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-(--color-fg) text-(--color-bg) px-5 py-3 text-sm font-semibold hover:bg-(--color-accent) transition-colors"
              >
                See if it is a fit
                <ArrowRight className="size-4" />
              </a>
            </div>

            <div className="grid gap-3">
              {included.map((it) => (
                <div key={it.k} className="flex gap-4 rounded-xl border hairline bg-(--color-card) p-5">
                  <span className="mt-0.5 grid place-items-center size-6 shrink-0 rounded-full bg-(--color-accent-soft) text-(--color-accent)">
                    <Check className="size-3.5" />
                  </span>
                  <div>
                    <div className="font-semibold tracking-tight">{it.k}</div>
                    <p className="mt-1 text-sm text-(--color-muted) leading-relaxed">{it.v}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROOF / RESULTS */}
      <section className="relative border-b hairline">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">// the proof</p>
            <h2 className="display-serif text-[clamp(2rem,5vw,3.25rem)]">
              Content into clients, not just impressions.
            </h2>
          </div>

          {/* Carson case study */}
          <div className="mt-10 rounded-2xl border hairline bg-(--color-fg) text-(--color-bg) overflow-hidden">
            <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 p-8 md:p-12 items-center">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-(--color-accent-bright)">
                  Founder case study
                </p>
                <h3 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight leading-tight">
                  Carson turned a quiet feed into a growth machine.
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-(--color-bg)/70 max-w-md">
                  One video crossed 80M views. Same expertise, new engine:
                  content built to pull the right audience at scale.
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.06] border border-white/10 p-7 text-center">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl md:text-3xl font-bold text-(--color-bg)/50">300K</span>
                  <ArrowRight className="size-6 text-(--color-accent-bright)" />
                  <span className="text-4xl md:text-5xl font-bold tracking-tight text-(--color-accent-bright)">1.7M</span>
                </div>
                <p className="mt-3 text-[11px] font-mono uppercase tracking-[0.16em] text-(--color-bg)/50">
                  Carson · followers in ~90 days
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { n: "10.5k", d: "followers", k: "Gabe · near zero to a real brand", v: "From ~100 followers in under 3 months, plus a 1.4M-view video." },
              { n: "+235%", d: "followers", k: "Sarah · coaching founder", v: "4.1k to 13.8k in six weeks, after five agencies had failed her." },
              { n: "50k", d: "followers", k: "Alber Legal · service business", v: "A law firm grown from 44k, proof it works past lifestyle niches." },
            ].map((s) => (
              <div key={s.k} className="rounded-xl border hairline bg-(--color-card) p-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold tracking-tight text-(--color-accent)">{s.n}</span>
                  <span className="text-xs text-(--color-muted-2)">{s.d}</span>
                </div>
                <div className="mt-3 text-[11px] font-mono uppercase tracking-[0.13em] text-(--color-fg)">{s.k}</div>
                <p className="mt-1.5 text-sm text-(--color-muted) leading-relaxed">{s.v}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-(--color-muted-2) max-w-2xl">
            The AI systems are not theory. They are the actual tools I built and
            run every day.
          </p>
        </div>
      </section>

      {/* WHO THIS IS FOR */}
      <section className="relative border-b hairline bg-(--color-bg-2)">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <p className="eyebrow mb-3">// who this is for</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border hairline bg-(--color-card) p-7">
              <h3 className="text-lg font-bold tracking-tight">This is for you if</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "You are already posting, or ready to, and it is not turning into money.",
                  "You have a real offer and want more of the right clients.",
                  "You would rather build a system once than chase trends forever.",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-(--color-muted) leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-(--color-accent)" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border hairline bg-(--color-card) p-7">
              <h3 className="text-lg font-bold tracking-tight">Not for you if</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "You want someone to just run your content for you. That is not this.",
                  "You are looking for a viral hack instead of a system.",
                  "You are not willing to show up and post while we build.",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-(--color-muted-2) leading-relaxed">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-(--color-line-2)" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FREE RESOURCES */}
      <section className="relative border-b hairline">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow mb-3">// free resources</p>
            <h2 className="display-serif text-[clamp(2rem,5vw,3.25rem)]">
              I am giving away my prompts, frameworks, and workflows for free.
            </h2>
            <p className="mt-5 max-w-xl text-(--color-muted) leading-relaxed text-[17px]">
              Hundreds of hours of testing, distilled into things you can use
              today.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {featured.map((r) => (
              <ResourceCard key={r.slug} meta={r} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 rounded-lg border hairline bg-(--color-card) px-5 py-3 text-sm font-semibold hover:border-(--color-fg) transition-colors"
            >
              See all resources
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative border-b hairline bg-(--color-bg-2)">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-20 text-center">
          <p className="eyebrow mb-3">// newsletter</p>
          <h2 className="display-serif text-[clamp(2rem,5vw,3rem)] max-w-3xl mx-auto">
            The AI breakdown that actually makes sense.
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-(--color-muted) leading-relaxed">
            Every week. The prompts, tools, and systems that actually move the
            numbers. Short, free, you can bail any time.
          </p>
          <div className="mt-8 max-w-md mx-auto">
            <NewsletterInline />
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="rounded-2xl bg-(--color-fg) text-(--color-bg) px-8 md:px-14 py-14 md:py-16 text-center">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-(--color-accent-bright)">
              Five founding spots
            </p>
            <h2 className="display-serif mt-4 text-[clamp(2rem,5vw,3.25rem)]">
              Ready to build your Stack?
            </h2>
            <p className="mt-4 max-w-lg mx-auto text-(--color-bg)/70 leading-relaxed">
              I am keeping the price low for the first five founding clients
              while I gather results. If you have a real offer and you are the
              bottleneck on content, let us build the system together.
            </p>
            <a
              href={BOOK}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-(--color-accent) text-white px-6 py-3 text-sm font-semibold hover:bg-(--color-accent-bright) transition-colors"
            >
              Book a call
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
