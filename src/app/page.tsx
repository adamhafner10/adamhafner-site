import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ResourceCard } from "@/components/resource-card";
import { NewsletterInline } from "@/components/newsletter-inline";
import { PortraitCard } from "@/components/portrait-card";
import {
  IconInstagram,
  IconTikTok,
  IconYouTube,
  IconMail,
} from "@/components/social-icons";
import { getAllResources } from "@/lib/resources";

export default async function Home() {
  const featured = (await getAllResources()).slice(0, 3);

  return (
    <>
      {/* HERO — mirrors Mav: eyebrow, simple H1, body, two CTAs, social row, portrait right */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 md:px-10 pt-2 md:pt-10 pb-16 md:pb-24">
          <div className="grid gap-10 md:gap-16 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <p className="text-[12px] font-mono uppercase tracking-[0.18em] text-(--color-accent) font-semibold mb-5">
                AI Operator & Educator
              </p>
              <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                Hey, I'm <br />
                <span>Adam.</span>
              </h1>
              <p className="mt-7 max-w-md text-[17px] text-(--color-muted) leading-[1.65]">
                I make AI work for operators. Whether you're running a franchise,
                building a service business, or just trying to keep up, I've got
                you covered. Everything I know is right here. All free.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 rounded-full bg-(--color-fg) text-(--color-bg) px-5 py-2.5 text-sm font-medium hover:bg-(--color-accent) transition-colors"
                >
                  Browse Resources
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link
                  href="/about"
                  className="text-sm font-medium text-(--color-fg) hover:text-(--color-accent) transition-colors"
                >
                  My story →
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-5 text-(--color-muted-2)">
                <a
                  href="https://www.instagram.com/adamhafnerr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-(--color-fg) transition-colors"
                >
                  <IconInstagram className="size-[18px]" />
                </a>
                <a
                  href="https://www.tiktok.com/@adamhafner"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="hover:text-(--color-fg) transition-colors"
                >
                  <IconTikTok className="size-[18px]" />
                </a>
                <a
                  href="https://www.youtube.com/@adamhafner"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="hover:text-(--color-fg) transition-colors"
                >
                  <IconYouTube className="size-[18px]" />
                </a>
                <a
                  href="mailto:adamhafner10@gmail.com"
                  aria-label="Email"
                  className="hover:text-(--color-fg) transition-colors"
                >
                  <IconMail className="size-[18px]" />
                </a>
              </div>
            </div>

            <Reveal delay={0.15}>
              <PortraitCard />
            </Reveal>
          </div>
        </div>
      </section>

      {/* RESOURCES PREVIEW */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-[12px] font-mono uppercase tracking-[0.18em] text-(--color-accent) font-semibold mb-3">
              Free Resources
            </p>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
              I'm giving away all my prompts for free.
              <br className="hidden md:block" />
              <span className="text-(--color-muted-2)"> Every single one.</span>
            </h2>
            <p className="mt-5 max-w-xl text-(--color-muted) leading-relaxed text-[17px]">
              Hundreds of hours of testing, distilled into prompts, frameworks,
              and workflows you can use today.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {featured.map((r) => (
              <ResourceCard key={r.slug} meta={r} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 rounded-full border hairline bg-(--color-card) px-5 py-2.5 text-sm font-medium hover:border-(--color-fg) transition-colors"
            >
              See all resources
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative bg-(--color-bg-2)">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-20 text-center">
          <p className="text-[12px] font-mono uppercase tracking-[0.18em] text-(--color-accent) font-semibold mb-3">
            Newsletter
          </p>
          <h2 className="text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.025em] max-w-3xl mx-auto">
            The AI breakdown that actually makes sense.
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-(--color-muted) leading-relaxed">
            Every week. The prompts, tools, and systems that actually moved the
            numbers at Cadence that week. Short, free, you can bail any time.
          </p>
          <div className="mt-8 max-w-md mx-auto">
            <NewsletterInline />
          </div>
          <p className="mt-4 text-xs text-(--color-muted-2)">
            Join the operators reading along. No spam. Unsubscribe whenever.
          </p>
        </div>
      </section>

      {/* WORK WITH ME (lighter, not full-bleed dark) */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:items-center">
            <div>
              <p className="text-[12px] font-mono uppercase tracking-[0.18em] text-(--color-accent) font-semibold mb-3">
                Cadence Solutions
              </p>
              <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
                Need AI to actually work for your business?
              </h2>
              <p className="mt-5 max-w-xl text-(--color-muted) leading-relaxed text-[17px]">
                I help operators cut through the AI hype and build the
                workflows, automations, and lead engines that actually move the
                needle. Direct, hands-on, accountable to numbers.
              </p>
              <Link
                href="/work-with-me"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-(--color-fg) text-(--color-bg) px-5 py-2.5 text-sm font-medium hover:bg-(--color-accent) transition-colors"
              >
                Get my help
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { k: "Lead Engine", v: "Full local marketing takeover for franchises and operators." },
                { k: "Advisory", v: "90 days inside your team building the system." },
                { k: "Custom Builds", v: "Internal tools, agent stacks, automations." },
                { k: "Workshops", v: "Train your team to run AI workflows themselves." },
              ].map((t) => (
                <div
                  key={t.k}
                  className="rounded-xl border hairline bg-(--color-card) p-5"
                >
                  <div className="text-[13px] font-mono uppercase tracking-[0.14em] text-(--color-accent) font-semibold">
                    {t.k}
                  </div>
                  <p className="mt-2 text-sm text-(--color-muted) leading-relaxed">
                    {t.v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="relative bg-(--color-bg-2)">
        <div className="mx-auto max-w-6xl px-5 md:px-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="text-[12px] font-mono uppercase tracking-[0.18em] text-(--color-accent) font-semibold mb-3">
              My Favorite Tools
            </p>
            <h2 className="text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
              Tools I actually use.
            </h2>
            <p className="mt-5 text-(--color-muted) leading-relaxed">
              The ones that earned a permanent spot in my workflow after I
              tested everything else.
            </p>
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Claude Code",
                what: "AI coding agent from Anthropic. Build, debug, and ship faster.",
                href: "https://claude.com/product/claude-code",
              },
              {
                name: "ManyChat",
                what: "IG DM automation. One comment becomes a qualified lead.",
                href: "https://manychat.com",
              },
              {
                name: "Hetzner",
                what: "Cheap, fast boxes. Whole products run on a €4 VPS.",
                href: "https://hetzner.com",
              },
              {
                name: "Next.js",
                what: "Frontend framework I use for every site, including this one.",
                href: "https://nextjs.org",
              },
              {
                name: "FastAPI",
                what: "Python backend. From def to a live route in seconds.",
                href: "https://fastapi.tiangolo.com",
              },
              {
                name: "Cursor",
                what: "Editor with the model in the loop. The default for me now.",
                href: "https://cursor.com",
              },
            ].map((t) => (
              <a
                key={t.name}
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border hairline bg-(--color-card) p-5 hover:border-(--color-fg) transition-colors"
              >
                <h3 className="text-base font-bold tracking-tight text-(--color-fg)">
                  {t.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--color-muted)">
                  {t.what}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-(--color-accent) group-hover:gap-1.5 transition-all">
                  Try it <ArrowUpRight className="size-3" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
