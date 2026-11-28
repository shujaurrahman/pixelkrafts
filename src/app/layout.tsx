import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SkipLink } from "@/components/site/skip-link";
import { JsonLd } from "@/components/ui/json-ld";
import { organization, siteMeta, website } from "@/content/global";
import { site } from "@/lib/site";
import "./globals.css";

// Headings, figures and the wordmark.
const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  display: "swap",
  subsets: ["latin"],
});

// Body text, buttons and navigation.
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  display: "swap",
  subsets: ["latin"],
});

// Eyebrows, labels, chips and console text (font-mono).
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  display: "swap",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: site.url,
  title: {
    default: siteMeta.defaultTitle,
    template: siteMeta.titleTemplate,
  },
  description: siteMeta.description,
  applicationName: site.name,
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const ensureStatic = "navigation";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={siteMeta.lang} className={`${grotesk.variable} ${instrument.variable} ${plexMono.variable}`}>
      <body>
        <JsonLd data={organization} />
        <JsonLd data={website} />
        <SkipLink />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
