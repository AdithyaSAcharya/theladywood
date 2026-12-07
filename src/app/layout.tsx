import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Instrument_Sans } from "next/font/google";
import { SITE_CONFIG, whatsappHref } from "@/config/site";
import { MEMBERS } from "@/content/members";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { REVEAL_NOSCRIPT_CSS, REVEAL_SCRIPT } from "@/lib/motion/reveal";
import { musicGroupJsonLd } from "@/lib/structured-data";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-big-shoulders",
  display: "swap",
  // Next.js has no metric overrides for this family; fall back to a condensed system face instead.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: { default: SITE_CONFIG.title, template: `%s · ${SITE_CONFIG.name}` },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  keywords: [
    "The Ladywood",
    "live band",
    "all-female band",
    "Indian classical rock fusion",
    "band for wedding",
    "band for events",
    SITE_CONFIG.homeCity,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: SITE_CONFIG.title, description: SITE_CONFIG.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0e1f17",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bigShoulders.variable} ${instrumentSans.variable}`}>
      <head>
        {/* Scroll reveals: runs before first paint, never touches React-managed markup. */}
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
        <noscript dangerouslySetInnerHTML={{ __html: REVEAL_NOSCRIPT_CSS }} />
      </head>
      <body className="grain flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-[70] bg-ember px-4 py-3 font-semibold text-pine-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <ScrollProgress raised={whatsappHref() !== null} />
        <WhatsAppButton />
        <JsonLd data={musicGroupJsonLd(MEMBERS)} />
      </body>
    </html>
  );
}
