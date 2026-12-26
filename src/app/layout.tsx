import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { NetworkBackground } from "@/components/network-background";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

function normalizeUrl(value: string | undefined) {
  const trimmed = value?.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/*
 * Canonical site URL for metadata:
 * 1. NEXT_PUBLIC_SITE_URL (explicit custom domain, optional protocol)
 * 2. Vercel's production domain (VERCEL_PROJECT_PRODUCTION_URL)
 * 3. Vercel's per-deployment URL (VERCEL_URL, preview builds)
 * 4. Local development fallback
 */
const siteUrl =
  normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL) ||
  normalizeUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  normalizeUrl(process.env.VERCEL_URL) ||
  "http://localhost:3000";

const title = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} — ${site.role}`,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "security operations",
    "SecOps",
    "detection engineering",
    "incident response",
    "cloud security",
    "threat hunting",
    "Muhammad Amir",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: title,
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0A0A0C",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-svh bg-obsidian font-sans text-paper antialiased">
        <SmoothScroll>
          <NetworkBackground />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <div className="relative z-10">{children}</div>
        </SmoothScroll>
      </body>
    </html>
  );
}
