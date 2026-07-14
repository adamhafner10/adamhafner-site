import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

const engine = [
  {
    k: "Attract",
    tag: "Content",
    v: "The signal that pulls the right owners to you, so the feed does the prospecting.",
  },
  {
    k: "Amplify",
    tag: "Ads",
    v: "Paid that pours fuel on what already works, so reach stops being random.",
  },
  {
    k: "Automate",
    tag: "AI",
    v: "The tooling that runs the engine and gives you back your week, built with you.",
  },
];

export default async function Home() {
  const featured = (await getAllResources()).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 md:px-10 pt-2 md:pt-8 pb-14 md:pb-20">
          <div className="grid gap-10 md:gap-14 md:grid-cols-[1.15fr_1fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border hairline bg-(--color-card-2) px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-(--color-accent-deep)">
                <span className="size-1.5 rounded-full bg-(--color-accent)" />
                The Authority Engine
              </span>

              <h1 className="display-serif mt-6 text-[clamp(2.6rem,6.5vw,5rem)]">
                I make AI actually
                <br />
                work for{" "}
                <span className="italic text-(--color-accent-deep)">
                  business owners.
                </span>
              </h1>

              <p className="mt-6 max-w-md text-[17px] text-(--color-muted) leading-[1.6]">
                I help founders build an Authority Engine, the AI-powered
                content system that turns posts into paying clients. No content
                team. No living in the DMs.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={BOOK}
                  className="inline-flex items-center gap-2 rounded-full bg-(--color-accent) text-(--color-fg) px-5 py-3 text-sm font-semibold hover:bg-(--color-accent-bright) transition-colors"
                >
                  Work with me
                  <ArrowUpRight className="size-4" />
                </a>
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 rounded-full border hairline bg-(--color-card) px-5 py-3 text-sm font-semibold hover:border-(--color-fg) transition-colors"
                >
                  Free resources
                </Link>
              </div>

              <div className="mt-9 flex items-center gap-5 text-(--color-muted-2)">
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

            {/* Hero identity card */}
            <div className="relative">
              <div className="rounded-[28px] border hairline bg-(--color-card) p-7 md:p-8 shadow-[0_26px_60px_-30px_rgba(20,33,61,0.4)]">
                <div className="flex flex-col items-center text-center">
                  <span className="grid place-items-center size-20 rounded-full bg-(--color-fg) text-(--color-bg) font-display text-2xl font-semibold">
                    AH
                  </span>
                  <h2 className="mt-4 text-xl font-display font-semibold">Adam Hafner</h2>
                  <p className="text-sm text-(--color-muted-2)">AI operator, not slideware</p>
                </div>
                <div className="mt-6 space-y-2.5">
                  {engine.map((e) => (
                    <div
                      key={e.k}
                      className="flex items-center justify-between rounded-xl bg-(--color-card-2) border hairline px-4 py-3"
                    >
                      <span className="font-display text-base font-semibold">{e.k}</span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-(--color-accent-deep)">
                        {e.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF / RESULTS */}
      <section className="relative bg-(--color-bg-2)">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Real results</p>
            <h2 className="display-serif text-[clamp(2rem,5vw,3.25rem)]">
              Content into clients, not just impressions.
            </h2>
          </div>

          {/* Carson case study */}
          <div className="mt-10 rounded-[28px] border hairline bg-(--color-fg) text-(--color-bg) overflow-hidden">
            <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 p-8 md:p-12 items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-(--color-accent)">
                  Founder case study
                </p>
                <h3 className="mt-3 font-display text-2xl md:text-3xl font-semibold leading-tight">
                  Carson turned a quiet feed into a growth machine.
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-(--color-bg)/70 max-w-md">
                  One video crossed 80M views. Same expertise, new engine:
                  content built to pull the right audience at scale.
                </p>
              </div>
              <div className="rounded-2xl bg-(--color-bg)/[0.06] border border-(--color-bg)/10 p-7 text-center">
                <div className="flex items-center justify-center gap-3">
                  <span className="font-display text-2xl md:text-3xl font-semibold text-(--color-bg)/50">
                    300K
                  </span>
                  <ArrowUpRight className="size-6 text-(--color-accent)" />
                  <span className="font-display text-4xl md:text-5xl font-semibold text-(--color-accent)">
                    1.7M
                  </span>
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-(--color-bg)/50">
                  Carson · followers in ~90 days
                </p>
              </div>
            </div>
          </div>

          {/* supporting proof strip — DB-verified follower growth */}
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { n: "10.5k", d: "followers", k: "Gabe · near zero to a real brand", v: "From ~100 followers in under 3 months, plus a 1.4M-view video." },
              { n: "+235%", d: "followers", k: "Sarah · coaching founder", v: "4.1k to 13.8k in six weeks, after five agencies had failed her." },
              { n: "50k", d: "followers", k: "Alber Legal · service business", v: "A law firm grown from 44k, proof the engine works past lifestyle niches." },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl border hairline bg-(--color-card) p-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-3xl font-semibold text-(--color-accent-deep)">{s.n}</span>
                  <span className="text-xs text-(--color-muted-2)">{s.d}</span>
                </div>
                <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-(--color-fg)">
                  {s.k}
                </div>
                <p className="mt-1.5 text-sm text-(--color-muted) leading-relaxed">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE AUTHORITY ENGINE */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">The mechanism</p>
            <h2 className="display-serif text-[clamp(2rem,5vw,3.25rem)]">
              One engine. Three moving parts.
            </h2>
            <p className="mt-5 text-(--color-muted) leading-relaxed text-[17px]">
              Attract, Amplify, Automate. Content that pulls the right people,
              ads that scale what works, and AI that runs it all so you get your
              week back.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {engine.map((e, i) => (
              <div key={e.k} className="rounded-2xl border hairline bg-(--color-card) p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-(--color-muted-2)">
                    0{i + 1}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-(--color-accent-deep)">
                    {e.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold">{e.k}</h3>
                <p className="mt-2 text-[15px] text-(--color-muted) leading-relaxed">
                  {e.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE RESOURCES */}
      <section className="relative bg-(--color-bg-2)">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow mb-3">Free resources</p>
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
              className="inline-flex items-center gap-2 rounded-full border hairline bg-(--color-card) px-5 py-3 text-sm font-semibold hover:border-(--color-fg) transition-colors"
            >
              See all resources
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-20 text-center">
          <p className="eyebrow mb-3">Newsletter</p>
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

      {/* WORK WITH ME CTA */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 md:px-10 pb-8">
          <div className="rounded-[28px] bg-(--color-fg) text-(--color-bg) px-8 md:px-14 py-14 md:py-16 text-center">
            <h2 className="display-serif text-[clamp(2rem,5vw,3.25rem)]">
              Ready to build your engine?
            </h2>
            <p className="mt-4 max-w-lg mx-auto text-(--color-bg)/70 leading-relaxed">
              If you are a founder with a real offer and you are the bottleneck
              on content, let us build the system that turns your posts into
              paying clients.
            </p>
            <a
              href={BOOK}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-(--color-accent) text-(--color-fg) px-6 py-3 text-sm font-semibold hover:bg-(--color-accent-bright) transition-colors"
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
