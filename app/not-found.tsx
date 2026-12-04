import type { Metadata } from "next";
import { ArrowUp } from "lucide-react";
import Link from "next/link";

/**
 * Next adds its own noindex robots tag to this page, so the site-wide robots, Open Graph and
 * Twitter tags are cleared rather than inherited: they describe the home page and say "index".
 */
export const metadata: Metadata = {
  title: "Not found",
  description: "This page does not exist, or it has moved.",
  robots: null,
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <section className="container p-4 my-10 md:my-16 lg:my-20">
      <h1 className="text-4xl md:text-6xl font-medium mb-4">page not found</h1>
      <p className="text-base md:text-lg font-light text-foreground/70 mb-16 max-w-3xl">
        this page does not exist, or it has moved.
      </p>

      <Link href="/" className="inline-flex items-center gap-2 group text-lg">
        <ArrowUp
          size={20}
          className="-rotate-90 group-hover:-translate-x-1 transition-transform duration-300"
        />
        <span className="group-hover:underline">back to home</span>
      </Link>
    </section>
  );
}
