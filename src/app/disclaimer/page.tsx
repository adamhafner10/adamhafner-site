import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Disclaimer — Adam Hafner",
  description:
    "Results, earnings, and advice disclaimer for adamhafner.com.",
};

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer" updated="July 14, 2026">
      <p>
        The information on adamhafner.com is for general education only. It is
        shared in good faith, but please read the following before acting on
        anything here.
      </p>

      <h2>Results are not typical</h2>
      <p>
        Any case studies, numbers, or client stories on this Site are individual
        results. They are not a promise, guarantee, or projection of what you
        will achieve. Outcomes depend on many things outside my control,
        including your effort, your offer, your market, and timing. Most people
        who read content or buy a program do not match the best results shown.
      </p>

      <h2>No earnings guarantee</h2>
      <p>
        Nothing on this Site should be taken as a guarantee of income, revenue,
        followers, or business growth. Building an audience and a business
        carries risk, and you are responsible for your own decisions and
        results.
      </p>

      <h2>Not professional advice</h2>
      <p>
        The content here is not legal, financial, tax, or business advice for
        your specific situation. For decisions that matter, consult a qualified
        professional who knows your circumstances.
      </p>

      <h2>Tools and recommendations</h2>
      <p>
        I sometimes mention tools and products I actually use. Some links may be
        affiliate links, which means I could earn a small commission at no extra
        cost to you. I only mention things I would use myself, and my opinions
        are my own.
      </p>

      <h2>Forward-looking statements</h2>
      <p>
        Some content may describe plans or expectations. These are not promises,
        and things change.
      </p>
    </LegalPage>
  );
}
