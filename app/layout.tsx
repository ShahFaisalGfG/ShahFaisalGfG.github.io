import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/lib/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Software Engineer in Lahore, Pakistan, building backend systems in Python and the AI features that run on them: FastAPI, PostgreSQL, LangChain, LLMs, and agentic AI. Maker of gfgLock, CC-Gen-Ultimate, gfg Typeface, and Demo Video.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: `${profile.name} - ${profile.role}`,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: `${profile.name} - ${profile.role}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} - ${profile.role}`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#070912",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="bg-background text-foreground min-h-full font-sans">
        <a
          href="#main"
          className="bg-surface-strong text-foreground sr-only rounded-lg px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
