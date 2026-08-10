import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./globals.css";

const title = "SCALE Growth Partners | Business Growth, Content, and Marketing Support";
const description =
  "Bilingual, hands-on content, marketing, technology, CRM, and operations support for owner-operated businesses locally and remotely.";

export const metadata: Metadata = {
  metadataBase: new URL("https://workwithscale.com"),
  title,
  description,
  applicationName: "SCALE Growth Partners",
  keywords: [
    "local small business support",
    "remote small business services",
    "small business marketing",
    "content creation",
    "social media strategy",
    "Airtable CRM setup",
    "business systems",
    "website creation",
    "bilingual small business support",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "https://workwithscale.com",
    siteName: "SCALE Growth Partners",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/scale-workspace-editorial-v2.webp",
        width: 1536,
        height: 864,
        alt: "A professional content-creation and business-growth workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/scale-workspace-editorial-v2.webp"],
  },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#07182E",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
