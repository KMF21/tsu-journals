import "@fontsource-variable/inter";
import "@fontsource-variable/raleway";
import "@fontsource-variable/source-serif-4";
import "@/styles/globals.css";

import type { Metadata, Viewport } from "next";

import { OG_DEFAULT, SITE, ogImages } from "@/lib/seo";

import { siteUrl } from "@/sanity/env";
import { SanityLive } from "@/sanity/lib/live";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: SITE.name,
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.publisher, url: SITE.universityUrl }],
  creator: SITE.developer.name,
  publisher: SITE.publisher,
  category: "education",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    title: SITE.title,
    description: SITE.description,
    images: ogImages([OG_DEFAULT], SITE.title),
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.shortDescription,
    images: ogImages([OG_DEFAULT], SITE.title),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "light",
};

export default function SiteRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        {children}
        <SanityLive includeDrafts={false} />
      </body>
    </html>
  );
}
