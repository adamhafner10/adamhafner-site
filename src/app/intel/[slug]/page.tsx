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
import { getAllIntel, getIntel, fmtDate } from "@/lib/posts";

export async function generateStaticParams() {
  const posts = await getAllIntel();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/intel/[slug]">) {
  const { slug } = await props.params;
  const post = await getIntel(slug);
  if (!post) return { title: "Not found" };
  return {
    title: `${post.title} — Adam Hafner`,
    description: post.lede,
  };
}

const mdxComponents = {
  CopyPrompt,
  Prompt,
  NumberedSteps,
  Step,
};

export default async function IntelPost(props: PageProps<"/intel/[slug]">) {
  const { slug } = await props.params;
  const post = await getIntel(slug);
  if (!post) notFound();

  const all = await getAllIntel();
  const related = all.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-3xl px-5 md:px-10 pt-8 md:pt-12 pb-16">
        <Link
          href="/intel"
          className="inline-flex items-center gap-2 text-sm text-(--color-muted) hover:text-white transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back to Intel
        </Link>

        <header className="mt-10 fade-up">
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono uppercase tracking-[0.16em]">
            <span className="rounded-full border hairline px-3 py-1 text-white/90">
              {post.category}
            </span>
            <span className="text-(--color-muted-2)">{fmtDate(post.date)}</span>
            <span className="text-(--color-muted-2)">{post.readMin} min read</span>
          </div>
          <h1 className="mt-6 display text-[clamp(2.25rem,6vw,4.5rem)]">
            {post.title}
          </h1>
          <p className="mt-6 text-xl text-(--color-muted) leading-relaxed">
            {post.lede}
          </p>
        </header>

        <div className="mt-14 prose-intel">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        {/* Related */}
        <Reveal>
          <div className="mt-24 pt-10 border-t hairline">
            <div className="eyebrow mb-4">// related briefings</div>
            <ul className="space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/intel/${r.slug}`}
                    className="group flex items-center justify-between gap-4 py-2 text-lg hover:text-white text-(--color-muted) transition-colors"
                  >
                    <span className="font-medium">{r.title}</span>
                    <ArrowUpRight className="size-4 opacity-60 group-hover:opacity-100 group-hover:text-(--color-oxblood-bright)" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={0.05}>
          <div className="mt-16 rounded-2xl border hairline bg-(--color-card) p-8 md:p-10 relative overflow-hidden">
            <div
              aria-hidden
              className="absolute -inset-px opacity-30"
              style={{
                background:
                  "radial-gradient(600px circle at 80% 20%, rgba(154,40,55,0.4), transparent 60%)",
              }}
            />
            <h3 className="relative display text-3xl md:text-4xl">
              Want this stack inside your business?
            </h3>
            <p className="relative mt-3 text-(--color-muted) max-w-xl">
              I work with a small number of operators per quarter. If your problem
              looks like the ones I write about — let's talk.
            </p>
            <a
              href="mailto:adamhafner10@gmail.com"
              className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-(--color-oxblood) text-white px-5 py-2.5 text-sm font-medium hover:bg-(--color-oxblood-bright) transition-colors"
            >
              Pitch me a problem <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </article>
    </>
  );
}
