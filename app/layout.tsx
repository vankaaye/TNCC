import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Absolute URLs for OG/Twitter cards. Override with NEXT_PUBLIC_SITE_URL in
// Vercel when the club moves to a custom domain — no code change needed.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tncc.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Tarneit North Cricket Club | Melbourne's West",
  description:
    "Tarneit North Cricket Club — a welcoming, competitive cricket community in Tarneit, Victoria. Programs for all ages from Cricket Blast to Senior competition.",
  keywords: [
    "Tarneit North Cricket Club",
    "cricket Tarneit",
    "junior cricket Melbourne west",
    "Cricket Blast",
    "girls cricket Victoria",
    "Tarneit VIC 3029",
  ],
  openGraph: {
    title: "Tarneit North Cricket Club | Melbourne's West",
    description:
      "Tarneit North Cricket Club — a welcoming, competitive cricket community in Tarneit, Victoria. Programs for all ages from Cricket Blast to Senior competition.",
    url: siteUrl,
    siteName: "Tarneit North Cricket Club",
    locale: "en_AU",
    type: "website",
    images: [
      {
        url: "/images/tncc-seniors3.jpeg",
        width: 1200,
        height: 630,
        alt: "Tarneit North Cricket Club senior squad on match day",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tarneit North Cricket Club | Melbourne's West",
    description:
      "A welcoming, competitive cricket community in Tarneit, Victoria. All ages. All abilities. One club.",
    images: ["/images/tncc-seniors3.jpeg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1b2e",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={`${bebas.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
