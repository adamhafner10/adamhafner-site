"use client";

import { useState } from "react";
import { ResourceCard } from "./resource-card";
import type { ResourceMeta } from "@/lib/resources";

const CATEGORIES = [
  "All",
  "Prompts",
  "Frameworks",
  "Workflows",
  "Tools",
  "Systems",
  "Field Notes",
] as const;

export function CategoryFilter({ resources }: { resources: ResourceMeta[] }) {
  const [active, setActive] = useState<string>("All");

  const visible =
    active === "All" ? resources : resources.filter((r) => r.category === active);

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const isActive = active === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={
                "rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors " +
                (isActive
                  ? "border-(--color-fg) bg-(--color-fg) text-(--color-bg)"
                  : "hairline bg-(--color-card) text-(--color-muted) hover:border-(--color-fg) hover:text-(--color-fg)")
              }
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((r) => (
          <ResourceCard key={r.slug} meta={r} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="text-(--color-muted) text-sm">
          Nothing in this category yet. New stuff drops every week.
        </p>
      )}
    </>
  );
}
