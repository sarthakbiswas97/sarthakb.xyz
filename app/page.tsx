import { Metadata } from "next";
import { siteMetadata, siteConfig } from "@/config/siteConfig";
import Hero from "@/components/home/hero";
import HomeProjects from "@/components/home/projects";
import Skills from "@/components/home/skills";
import Experience from "@/components/home/experience";
import Blog from "@/components/home/blog";
import HomeWork from "@/components/home/work";
import CurrentlyWorkingOn from "@/components/home/current";
import { getAllPostsMeta } from "@/lib/blog";
import { work } from "@/data/work";

const HOME_POST_COUNT = 4;

export const metadata: Metadata = {
  ...siteMetadata,
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    ...siteMetadata.openGraph,
    type: "website",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    ...siteMetadata.twitter,
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default async function Home() {
  const workSlugs = new Set(work.map((item) => item.slug));
  const posts = getAllPostsMeta()
    .filter((post) => !workSlugs.has(post.id))
    .slice(0, HOME_POST_COUNT);

  return (
    <main className="relative">
      <Hero />
      <div className="relative z-10 bg-background">
        <HomeWork />
        <Experience />
        {posts.length > 0 && <Blog posts={posts} />}
        <HomeProjects />
        <CurrentlyWorkingOn />
        <Skills />
      </div>
    </main>
  );
}
