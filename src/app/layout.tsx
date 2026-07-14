import type { Metadata } from "next";
import { Fraunces, DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const TITLE = "Adam Hafner — I make AI actually work for business owners";
const DESCRIPTION =
  "I help founders build an Authority Engine, the AI-powered content system that turns posts into paying clients. Plus a free library of prompts, frameworks, and workflows.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://adamhafner.com"),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
  },
};

export const viewport = {
  themeColor: "#f4efe4",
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
      className={`${fraunces.variable} ${dmSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-(--color-bg) text-(--color-fg)">
        <SiteNav />
        <main className="relative flex-1 pt-24">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
