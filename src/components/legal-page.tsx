import Link from "next/link";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative">
      <div className="mx-auto max-w-3xl px-5 md:px-10 pt-2 md:pt-6 pb-8">
        <p className="eyebrow mb-3">Legal</p>
        <h1 className="display-serif text-[clamp(2.25rem,6vw,3.5rem)]">{title}</h1>
        <p className="mt-4 text-sm text-(--color-muted-2)">Last updated: {updated}</p>
        <div className="prose-edit mt-10 max-w-none">{children}</div>

        <div className="mt-16 border-t hairline pt-6 text-sm text-(--color-muted)">
          Questions? Email{" "}
          <a
            className="text-(--color-fg) underline decoration-(--color-accent) underline-offset-2"
            href="mailto:adamhafner10@gmail.com"
          >
            adamhafner10@gmail.com
          </a>
          . Back to{" "}
          <Link
            className="text-(--color-fg) underline decoration-(--color-accent) underline-offset-2"
            href="/"
          >
            home
          </Link>
          .
        </div>
      </div>
    </section>
  );
}
