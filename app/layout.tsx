import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://workwithscale.com"),
  title: "SCALE | Content and Marketing Support for Small Businesses",
  description:
    "SCALE helps local businesses create professional content, strengthen their online presence, and build consistent customer outreach.",
  keywords: [
    "small business marketing",
    "social media content",
    "short-form video",
    "local business marketing",
    "content creation",
  ],
  openGraph: {
    title: "SCALE | Content and Marketing Support for Small Businesses",
    description:
      "Practical, hands-on content and marketing support for local businesses.",
    url: "https://workwithscale.com",
    siteName: "SCALE Growth Partners",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/scale-local-business-hero.webp",
        width: 1536,
        height: 865,
        alt: "A local business owner working with a creative content partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SCALE | Content and Marketing Support for Small Businesses",
    description:
      "Practical, hands-on content and marketing support for local businesses.",
    images: ["/scale-local-business-hero.webp"],
  },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
