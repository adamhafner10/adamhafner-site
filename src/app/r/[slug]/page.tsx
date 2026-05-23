import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { CopyPrompt } from "@/components/copy-prompt";
import { Prompt } from "@/components/prompt";
import { NumberedSteps, Step } from "@/components/numbered-steps";
import { ReadingProgress } from "@/components/reading-progress";
import { Reveal } from "@/components/reveal";
import { GateForm, UnlockedDownload } from "@/components/gate-form";
import { getAllResources, getResource } from "@/lib/resources";
import { isUnlocked } from "@/lib/gate";

export async function generateStaticParams() {
  const resources = await getAllResources();
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata(props: PageProps<"/r/[slug]">) {
  const { slug } = await props.params;
  const r = await getResource(slug);
  if (!r) return { title: "Not found" };
  return {
    title: `${r.title} — Adam Hafner`,
    description: r.lede,
  };
}

const mdxComponents = {
  CopyPrompt,
  Prompt,
  NumberedSteps,
  Step,
};

function fmtDate(d: string) {
  // gray-matter may give us "2026-05-03" or a full ISO/Date.toString().
  // Pick out the YYYY-MM-DD prefix or extract from a parsable date.
  const isoMatch = d.match(/^(\d{4})-(\d{2})-(\d{2})/);
  let y: number, m: number, day: number;
  if (isoMatch) {
    [, , ,] = isoMatch;
    y = parseInt(isoMatch[1], 10);
    m = parseInt(isoMatch[2], 10);
    day = parseInt(isoMatch[3], 10);
  } else {
    const parsed = new Date(d);
    if (isNaN(parsed.getTime())) return d;
    y = parsed.getUTCFullYear();
    m = parsed.getUTCMonth() + 1;
    day = parsed.getUTCDate();
  }
  const date = new Date(Date.UTC(y, m - 1, day));
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function ResourcePage(props: PageProps<"/r/[slug]">) {
  const { slug } = await props.params;
  const resource = await getResource(slug);
  if (!resource) notFound();

  const unlocked = await isUnlocked();
  const all = await getAllResources();
  const related = all.filter((r) => r.slug !== slug).slice(0, 3);

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-3xl px-5 md:px-10 pt-8 md:pt-12 pb-16">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-sm text-(--color-muted) hover:text-(--color-fg) transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Resources
        </Link>

        <header className="mt-10 fade-up">
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono uppercase tracking-[0.18em]">
            <span className="rounded-full border hairline bg-(--color-card) px-3 py-1 text-(--color-oxblood)">
              {resource.category}
            </span>
            <span className="text-(--color-muted-2)">{fmtDate(resource.date)}</span>
            <span className="text-(--color-muted-2)">{resource.readMin} min read</span>
          </div>
          <h1 className="mt-6 display text-[clamp(2rem,5.5vw,3.75rem)]">
            {resource.title}
          </h1>
          <p className="mt-6 text-xl text-(--color-muted) leading-relaxed">
            {resource.lede}
          </p>
        </header>

        {/* Gate or unlocked downloader, only shown when there is a PDF */}
        {resource.pdf ? (
          unlocked ? (
            <UnlockedDownload pdf={resource.pdf} title={resource.title} />
          ) : (
            <GateForm igKeyword={resource.igKeyword} pdf={resource.pdf} />
          )
        ) : null}

        <div className="mt-10 prose-edit">
          <MDXRemote
            source={resource.content}
            components={mdxComponents}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        {/* "What's in the full PDF" recap, only when gated */}
        {resource.pdf && resource.includes.length > 0 && (
          <div className="mt-14 rounded-2xl border hairline bg-(--color-card) p-7 md:p-9">
            <div className="eyebrow mb-3">// what's in the full pdf</div>
            <h3 className="text-2xl font-extrabold tracking-tight">
              The complete version goes deeper.
            </h3>
            <ul className="mt-5 space-y-2.5">
              {resource.includes.map((item) => (
                <li
                  key={item}
                  className="relative pl-6 text-[15px] leading-relaxed text-(--color-fg)"
                >
                  <span className="absolute left-0 top-0 text-(--color-oxblood) font-bold">→</span>
                  {item}
                </li>
              ))}
            </ul>
            {!unlocked && (
              <p className="mt-6 text-sm text-(--color-muted)">
                Scroll up to grab it. Or comment{" "}
                {resource.igKeyword && (
                  <span className="font-mono text-(--color-fg) bg-(--color-bg-2) px-1.5 py-0.5 rounded">
                    {resource.igKeyword}
                  </span>
                )}{" "}
                on Instagram.
              </p>
            )}
          </div>
        )}

        {/* Related */}
        <Reveal>
          <div className="mt-20 pt-10 border-t hairline">
            <div className="eyebrow mb-4">// more resources</div>
            <ul className="space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/r/${r.slug}`}
                    className="group flex items-center justify-between gap-4 py-2 text-lg text-(--color-fg) transition-colors"
                  >
                    <span className="font-medium">{r.title}</span>
                    <ArrowUpRight className="size-4 opacity-60 transition-opacity group-hover:opacity-100 group-hover:text-(--color-oxblood)" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Work CTA */}
        <Reveal delay={0.05}>
          <div className="mt-16 rounded-2xl border hairline bg-(--color-card) p-8 md:p-10">
            <p className="eyebrow mb-3">// work with me</p>
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Want this stack inside your business?
            </h3>
            <p className="mt-3 text-(--color-muted) max-w-xl">
              I work with a small number of operators per quarter. If your
              problem looks like the ones I write about, let's talk.
            </p>
            <Link
              href="/work-with-me"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-(--color-fg) text-(--color-bg) px-5 py-2.5 text-sm font-medium hover:bg-(--color-accent) transition-colors"
            >
              Work with me <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </article>
    </>
  );
}
