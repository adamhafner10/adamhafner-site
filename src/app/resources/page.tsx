import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllResources } from "@/lib/resources";
import { CategoryFilter } from "@/components/category-filter";

export const metadata: Metadata = {
  title: "Free AI Resources — Adam Hafner",
  description:
    "Every prompt, framework, and system I use to run Cadence. All of it free.",
};

export default async function ResourcesPage() {
  const resources = await getAllResources();

  return (
    <div className="mx-auto max-w-7xl px-5 md:px-10 pt-8 pb-24">
      <div className="max-w-3xl">
        <div className="eyebrow mb-3">// resources</div>
        <h1 className="display text-[clamp(2.5rem,7vw,5rem)]">
          All of my best AI resources, in one place.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-(--color-muted) leading-relaxed">
          Prompts, frameworks, workflows, and field notes from real client work
          at Cadence. Nothing behind a paywall. Drop your email or grab them via
          IG DM.
        </p>
        <Link
          href="/work-with-me"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-(--color-oxblood) text-white px-5 py-2.5 text-sm font-medium hover:bg-(--color-oxblood-bright) transition-colors"
        >
          Need help running this in your business?
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      <div className="mt-16">
        <CategoryFilter resources={resources} />
      </div>
    </div>
  );
}
