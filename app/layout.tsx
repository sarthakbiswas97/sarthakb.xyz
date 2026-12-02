import type { Metadata } from "next";
import { Bodoni_Moda, Hubot_Sans, Instrument_Serif } from "next/font/google";
import Navbar from "@/components/navbar";
import Terminal from "@/components/terminal";
import Footer from "@/components/footer";
import { siteMetadata, siteConfig } from "@/config/siteConfig";
import { Analytics } from "@vercel/analytics/react";
import { PostHogProvider, PostHogPageView } from "@posthog/next";
import { Suspense } from "react";
import { user } from "@/data/general";
import { experiences } from "@/data/experience";
import { Providers } from "@/providers";
import "./globals.css";

const hubotSans = Hubot_Sans({
  variable: "--font-hubot-sans",
  subsets: ["latin"],
});


const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentExperience = experiences.reduce((latest, experience) =>
    experience.id > latest.id ? experience : latest
  );
  const [city, country] = user.location
    .split(",")
    .map((part) => part.trim().replace(/^\w/, (letter) => letter.toUpperCase()));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.authors[0].name,
    jobTitle: currentExperience.roles[0]?.title,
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
      name: currentExperience.company,
      url: currentExperience.website,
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${hubotSans.variable} ${bodoni.variable} ${instrumentSerif.variable} antialiased`}>
        {process.env.NEXT_PUBLIC_POSTHOG_KEY ? (
          <PostHogProvider clientOptions={{ api_host: "/ingest", custom_campaign_params: ["ref"] }}>
            <Providers>
              <Suspense fallback={null}>
                <PostHogPageView />
              </Suspense>
              <Navbar />
              {children}
              <Footer />
              <Terminal />
              <Analytics />
            </Providers>
          </PostHogProvider>
        ) : (
          <Providers>
            <Navbar />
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
