import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy — Adam Hafner",
  description: "How adamhafner.com collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="July 14, 2026">
      <p>
        This Privacy Policy explains how Adam Hafner (&quot;I&quot;, &quot;me&quot;)
        collects, uses, and protects your information when you visit
        adamhafner.com (the &quot;Site&quot;) or sign up for anything on it. By
        using the Site you agree to this policy.
      </p>

      <h2>Information I collect</h2>
      <ul>
        <li>
          <strong>Information you give me.</strong> Your email address and any
          details you submit when you request a free resource, join the
          newsletter, or fill out a form.
        </li>
        <li>
          <strong>Usage data.</strong> Basic, non-identifying analytics such as
          pages visited, referring source, device type, and approximate region,
          used to understand what is useful.
        </li>
        <li>
          <strong>Cookies.</strong> A small cookie remembers when you have
          unlocked a free resource so you do not have to enter your email again.
          Analytics may set cookies as well.
        </li>
      </ul>

      <h2>How I use it</h2>
      <ul>
        <li>To deliver the resources, prompts, and workflows you ask for.</li>
        <li>To send the newsletter and occasional updates you opted into.</li>
        <li>To respond to your messages and improve the Site.</li>
      </ul>
      <p>I do not sell or rent your personal information to anyone.</p>

      <h2>Service providers</h2>
      <p>
        I use a few trusted third parties to run the Site and its emails. They
        only process data on my behalf and may include an email and newsletter
        platform, an Instagram messaging automation tool, and a website host.
        Each has its own privacy practices.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>
          You can unsubscribe from the newsletter at any time using the link in
          any email.
        </li>
        <li>
          You can ask me to access or delete the personal information I hold
          about you by emailing the address below.
        </li>
        <li>You can block or clear cookies in your browser settings.</li>
      </ul>

      <h2>Data retention</h2>
      <p>
        I keep your information only as long as needed to provide these things
        or as required by law, then delete it.
      </p>

      <h2>Children</h2>
      <p>
        The Site is not directed to anyone under 16 and I do not knowingly
        collect their information.
      </p>

      <h2>Changes</h2>
      <p>
        I may update this policy from time to time. The date at the top shows
        when it last changed.
      </p>
    </LegalPage>
  );
}
