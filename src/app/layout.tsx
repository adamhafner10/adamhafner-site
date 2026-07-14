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

const TITLE = "Adam Hafner — Turn your content into paying clients";
const DESCRIPTION =
  "I help business owners build the Operator Stack, an AI-powered content engine that turns posts into paying clients. No content team, no living in the DMs. Plus a free library of prompts, frameworks, and workflows.";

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
        <SiteNav />
        <main className="relative flex-1 pt-24">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
