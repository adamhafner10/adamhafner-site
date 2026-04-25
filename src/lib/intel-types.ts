export type IntelMeta = {
  slug: string;
  title: string;
  lede: string;
  category: string;
  date: string;
  readMin: number;
};

export function fmtDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
