import "@fontsource-variable/inter";
import "@fontsource-variable/raleway";
import "@fontsource-variable/source-serif-4";
import "@/styles/globals.css";

import type { Metadata } from "next";

import { siteUrl } from "@/sanity/env";
import { SanityLive } from "@/sanity/lib/live";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TSU Journals | Taraba State University",
    template: "%s | TSU Journals",
  },
  description:
    "Open-access, peer-reviewed academic journals published by the departments of Taraba State University, Jalingo.",
  openGraph: {
    type: "website",
    siteName: "TSU Journals",
    locale: "en_NG",
  },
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
