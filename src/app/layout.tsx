import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agents.psyverse.fun"),
  title: "AI Programming Agents · Ranked | AI编程代理排行榜",
  description:
    "36 AI coding agents ranked by overall score, code quality, and autonomy — Claude Code, Cursor, Devin, Windsurf, Aider, Cline and more. Bilingual EN/中文.",
  keywords: ["AI coding agent", "Claude Code", "Cursor", "Devin", "Windsurf", "Aider", "GitHub Copilot", "programming agent", "AI代理", "编程助手"],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "AI Agents · Ranked AI代理排行" }],
    title: "AI Programming Agents · Ranked",
    description: "36 coding agents ranked on quality, autonomy, and overall score. Claude Code, Cursor, Devin and 33 more.",
    url: "https://agents.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "AI Programming Agents · Ranked",
    description: "36 coding agents ranked — Claude Code, Cursor, Devin, Windsurf, Aider and more.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0d1117" },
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
      <body className="min-h-full flex flex-col">
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
