import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/lib/profile";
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
  "AI developer in Lahore, Pakistan, building LLM agents and features with LangChain on Anthropic and OpenAI models, and the Python backends that run them: FastAPI, PostgreSQL, and Celery. Maker of CC-Gen-Ultimate, Demo Video Studio, gfgLock, gfgRoyal Media Downloader, and gfg Typeface.";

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
