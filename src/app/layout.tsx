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

export const metadata: Metadata = {
  title: "Adam Hafner — AI for the rest of us",
  description:
    "Free AI prompts, frameworks, and systems from the founder of Cadence. Real workflows from real client work, not hype.",
  metadataBase: new URL("https://adamhafner.com"),
  openGraph: {
    title: "Adam Hafner — AI for the rest of us",
    description:
      "Free AI prompts, frameworks, and systems from the founder of Cadence.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#f5f0e8",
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
      <body className="relative min-h-full flex flex-col bg-(--color-bg) text-(--color-fg) selection:bg-(--color-oxblood)">
        <SiteNav />
        <main className="relative flex-1 pt-24">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
