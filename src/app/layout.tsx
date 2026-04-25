import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { AmbientBackground } from "@/components/ambient-background";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adam Hafner — AI Operator",
  description:
    "Builder's log from the chair where the prompts get written. Field notes on AI, growth, and the systems that make them ship.",
  metadataBase: new URL("https://adamhafner.com"),
  openGraph: {
    title: "Adam Hafner — AI Operator",
    description:
      "Builder's log from the chair where the prompts get written. Field notes on AI, growth, and the systems that make them ship.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#000000",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="grain relative min-h-full flex flex-col bg-(--color-bg) text-(--color-fg) selection:bg-(--color-oxblood)">
        <AmbientBackground />
        <SiteNav />
        <main className="relative z-10 flex-1 pt-24">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
