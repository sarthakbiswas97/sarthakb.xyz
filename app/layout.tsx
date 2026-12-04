import type { Metadata } from "next";
import { Bodoni_Moda, Instrument_Serif } from "next/font/google";
import Navbar from "@/components/navbar";
import Terminal from "@/components/terminal";
import Footer from "@/components/footer";
import { siteMetadata, siteConfig, toJsonLdHtml } from "@/config/siteConfig";
import { Analytics } from "@vercel/analytics/react";
import { PostHogProvider, PostHogPageView } from "@posthog/next";
import { Suspense } from "react";
import { user } from "@/data/general";
import { Providers } from "@/providers";
import "./globals.css";

/**
 * Both serif fonts appear only in the home hero, so they are not preloaded on every page.
 */
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  preload: false,
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isGalleryEnabled = Boolean(process.env.GALLERY_JSON_ENDPOINT);
  const [city, country] = user.location
    .split(",")
    .map((part) => part.trim().replace(/^\w/, (letter) => letter.toUpperCase()));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.authors[0].name,
    jobTitle: siteConfig.currentPosition.jobTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    sameAs: [
      siteConfig.links.linkedin,
      siteConfig.links.twitter,
      siteConfig.links.github,
      siteConfig.links.huggingface,
    ],
    worksFor: {
      "@type": "Organization",
      name: siteConfig.currentPosition.employer.name,
      url: siteConfig.currentPosition.employer.url,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: city,
      addressCountry: country,
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLdHtml(jsonLd) }}
        />
      </head>
      <body className={`${bodoni.variable} ${instrumentSerif.variable} antialiased`}>
        {process.env.NEXT_PUBLIC_POSTHOG_KEY ? (
          <PostHogProvider clientOptions={{ api_host: "/ingest", custom_campaign_params: ["ref"] }}>
            <Providers>
              <Suspense fallback={null}>
                <PostHogPageView />
              </Suspense>
              <Navbar isGalleryEnabled={isGalleryEnabled} />
              {children}
              <Footer />
              <Terminal />
              <Analytics />
            </Providers>
          </PostHogProvider>
        ) : (
          <Providers>
            <Navbar isGalleryEnabled={isGalleryEnabled} />
            {children}
            <Footer />
            <Terminal />
            <Analytics />
          </Providers>
        )}
      </body>
    </html>
  );
}
