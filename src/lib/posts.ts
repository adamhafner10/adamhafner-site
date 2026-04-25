import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type { IntelMeta } from "./intel-types";

export { fmtDate, type IntelMeta } from "./intel-types";

export type IntelPost = IntelMeta & {
  content: string;
};

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "intel");

export async function getAllIntel(): Promise<IntelMeta[]> {
  const files = await fs.readdir(CONTENT_DIR);
  const posts = await Promise.all(
    files
      .filter((f) => f.endsWith(".mdx"))
      .map(async (file) => {
        const raw = await fs.readFile(path.join(CONTENT_DIR, file), "utf8");
        const { data } = matter(raw);
        return {
          slug: file.replace(/\.mdx$/, ""),
          title: String(data.title ?? ""),
          lede: String(data.lede ?? ""),
          category: String(data.category ?? ""),
          date: String(data.date ?? ""),
          readMin: Number(data.readMin ?? 5),
        };
      }),
  );
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getIntel(slug: string): Promise<IntelPost | null> {
  try {
    const raw = await fs.readFile(path.join(CONTENT_DIR, `${slug}.mdx`), "utf8");
    const { data, content } = matter(raw);
    return {
      slug,
      title: String(data.title ?? ""),
      lede: String(data.lede ?? ""),
      category: String(data.category ?? ""),
      date: String(data.date ?? ""),
      readMin: Number(data.readMin ?? 5),
      content,
    };
  } catch {
    return null;
  }
}

