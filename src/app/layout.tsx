import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = "https://adamhafner.com";
const TITLE = "Adam Hafner — Turn your content into paying clients";
const DESCRIPTION =
  "I help business owners build the Operator Stack, an AI-powered content engine that turns posts into paying clients. No content team, no living in the DMs. Plus a free library of prompts, frameworks, and workflows.";

export const metadata: Metadata = {
  title: {
    default: TITLE,
    template: "%s | Adam Hafner",
  },
  description: DESCRIPTION,
  metadataBase: new URL(SITE),
  applicationName: "Adam Hafner",
  authors: [{ name: "Adam Hafner", url: SITE }],
  creator: "Adam Hafner",
  keywords: [
    "Adam Hafner",
    "AI content engine",
    "AI for business owners",
    "content that gets clients",
    "AI operator",
    "the Operator Stack",
    "AI marketing systems",
    "Claude for business",
  ],
  alternates: { canonical: SITE },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE,
    siteName: "Adam Hafner",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@adam.hafner",
  },
};

// Structured data for search + AI answer engines.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#adam`,
      name: "Adam Hafner",
      url: SITE,
      image: `${SITE}/images/adam.jpg`,
      jobTitle: "AI operator and content systems consultant",
      description:
        "Adam Hafner helps business owners build the Operator Stack, an AI-powered content engine that turns posts into paying clients.",
      knowsAbout: [
        "AI content systems",
        "Content marketing",
        "Lead generation",
        "Claude and AI automation",
        "Personal brand for founders",
      ],
      sameAs: [
        "https://www.instagram.com/adam.hafner",
        "https://www.youtube.com/@AdamHafner",
        "https://www.tiktok.com/@adamhafner",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Adam Hafner",
      description: DESCRIPTION,
      publisher: { "@id": `${SITE}/#adam` },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#service`,
      name: "The Operator Stack",
      url: SITE,
      provider: { "@id": `${SITE}/#adam` },
      areaServed: "US",
      serviceType: "AI-powered content systems for business owners",
      description:
        "A done-with-you build of an AI-powered content engine (Engine, Signal, Amplifier) that turns a business owner's posts into paying clients.",
    },
  ],
};

export const viewport = {
  themeColor: "#faf8f4",
  viewportFit: "cover" as const,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-(--color-bg) text-(--color-fg)">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteNav />
        <main className="relative flex-1 pt-24">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
