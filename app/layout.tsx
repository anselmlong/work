import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { brandName, siteUrl } from "@/lib/site";
import "./globals.css";

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans-face",
  display: "swap",
});

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz", "wdth"],
  variable: "--font-display-face",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

const title = "Advocata Studios, websites and AI for Singapore businesses";
const description =
  "Advocata Studios builds websites, bots and practical AI assistants for small businesses in Singapore. Run directly by Anselm Long.";

const directionContract = `<!--
THESIS: Advocata Studios as a live kinetic type specimen where moving the pointer or typing your own brand name morphs monumental variable lettering in real time, refusing dark-mode SaaS dot-grids, status pills, and soft-shadow card templates.
OWN-WORLD: Uncoated foundry white (#FAFAF8), matte secondary (#F0F0EE), crisp 1px architectural hairlines (#D8D8D6), rich ink (#0D0D0D), and Swiss cobalt (#1E40AF) on sharp 4px controls with right-aligned arrows, Bricolage Grotesque variable display (wght + wdth + opsz), Geist body, and Geist Mono strictly for axis and price readouts.
STORY: A Singapore small business owner sees studio-grade craft live in the first viewport, tests AI ideas for their own business, inspects live shipped work, picks a clear monthly or one-off plan, and submits a fixed-quote brief.
FIRST VIEWPORT: Full-bleed 12-column hairline-ruled grid: left 5 columns hold the monumental headline, concise offer, rectangular cobalt Start a project and WhatsApp controls, and Visa/OGP trust line; right 7 columns hold the live interactive variable-type specimen stage with pointer tracking, vertical blue axis gauge, click-to-type brand preview, and weight/width sliders.
FORM: Kinetic Type Specimen (challenger variable-font-specimen, winning both audience and clarity axes), seed: d656021e.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
-->`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${brandName}`,
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_SG",
    url: siteUrl,
    siteName: brandName,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#fafaf8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-SG" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="min-h-dvh bg-paper text-ink antialiased">
        <template id="impeccable-contract" dangerouslySetInnerHTML={{ __html: directionContract }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
