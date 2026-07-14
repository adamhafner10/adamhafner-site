import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Use — Adam Hafner",
  description: "The terms that govern your use of adamhafner.com.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="July 14, 2026">
      <p>
        These Terms of Use govern your access to and use of adamhafner.com (the
        &quot;Site&quot;), operated by Adam Hafner. By using the Site you agree
        to these terms. If you do not agree, please do not use the Site.
      </p>

      <h2>Use of the Site</h2>
      <p>
        You may use the Site and its free resources for your own personal and
        business use, in a lawful way. You agree not to misuse the Site,
        interfere with its operation, or attempt to access it in any way other
        than the interface provided.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The content on the Site, including the writing, prompts, frameworks, and
        workflows, is owned by me unless stated otherwise. You are welcome to
        use the free resources in your own work. You may not resell, repackage,
        or redistribute them as your own product.
      </p>

      <h2>No guarantees</h2>
      <p>
        The Site shares education and examples, not professional advice or a
        promise of results. Any outcomes described, including client case
        studies, are individual results and are not typical or guaranteed. See
        the{" "}
        <Link
          href="/disclaimer"
          className="text-(--color-fg) underline decoration-(--color-accent) underline-offset-2"
        >
          Disclaimer
        </Link>{" "}
        for details.
      </p>

      <h2>Third-party links</h2>
      <p>
        The Site may link to tools and websites I do not control. I am not
        responsible for their content or practices, and a link is not an
        endorsement of everything on the other side of it.
      </p>

      <h2>Disclaimer of warranties</h2>
      <p>
        The Site and its content are provided &quot;as is&quot; without
        warranties of any kind, express or implied. I do not warrant that the
        Site will be uninterrupted, error free, or free of harmful components.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent allowed by law, I will not be liable for any
        indirect, incidental, or consequential damages arising from your use of
        the Site or its resources.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Arizona, without
        regard to its conflict of law rules.
      </p>

      <h2>Changes</h2>
      <p>
        I may update these terms from time to time. The date at the top shows
        when they last changed. Continuing to use the Site means you accept the
        current version.
      </p>
    </LegalPage>
  );
}
