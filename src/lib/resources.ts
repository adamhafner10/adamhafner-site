import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

export type ResourceCategory =
  | "Prompts"
  | "Frameworks"
  | "Workflows"
  | "Tools"
  | "Systems"
  | "Field Notes";

export type ResourceMeta = {
  slug: string;
  title: string;
  lede: string;
  category: ResourceCategory;
  date: string;
  readMin: number;
  pdf?: string;
  igKeyword?: string;
  preview: string;
  includes: string[];
};

export type Resource = ResourceMeta & {
  content: string;
};

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "resources");

function normalizeDate(raw: unknown): string {
  if (raw instanceof Date) {
    return raw.toISOString().slice(0, 10);
  }
  const s = String(raw ?? "");
  // pull leading YYYY-MM-DD if a longer date string slipped in
  const m = s.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : s;
}

function parseFile(file: string, raw: string): Resource {
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.mdx$/, ""),
    title: String(data.title ?? ""),
    lede: String(data.lede ?? ""),
    category: (data.category ?? "Prompts") as ResourceCategory,
    date: normalizeDate(data.date),
    readMin: Number(data.readMin ?? 5),
    pdf: data.pdf ? String(data.pdf) : undefined,
    igKeyword: data.igKeyword ? String(data.igKeyword) : undefined,
    preview: String(data.preview ?? ""),
    includes: Array.isArray(data.includes) ? data.includes.map(String) : [],
    content,
  };
}

export async function getAllResources(): Promise<ResourceMeta[]> {
  const files = await fs.readdir(CONTENT_DIR);
  const resources = await Promise.all(
    files
      .filter((f) => f.endsWith(".mdx"))
      .map(async (file) => {
        const raw = await fs.readFile(path.join(CONTENT_DIR, file), "utf8");
        const r = parseFile(file, raw);
        // strip content for list view
        const { content: _content, ...meta } = r;
        return meta;
      }),
  );
  return resources.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getResource(slug: string): Promise<Resource | null> {
  try {
    const raw = await fs.readFile(path.join(CONTENT_DIR, `${slug}.mdx`), "utf8");
    return parseFile(`${slug}.mdx`, raw);
  } catch {
    return null;
  }
}

export const ALL_CATEGORIES: ResourceCategory[] = [
  "Prompts",
  "Frameworks",
  "Workflows",
  "Tools",
  "Systems",
  "Field Notes",
];
