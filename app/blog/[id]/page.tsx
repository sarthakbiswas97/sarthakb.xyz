import { notFound } from "next/navigation";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { getPostById, getAllPostIds, type BlogPost } from "@/lib/blog";
import { Metadata } from "next";
import { pageMetadata, siteConfig, toJsonLdHtml } from "@/config/siteConfig";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllPostIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const id = (await params).id;
  const post = await getPostById(id);

  if (!post) notFound();

  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${id}`,
    image: post.ogImage ? { url: post.ogImage, alt: post.title } : undefined,
    article: { publishedTime: post.date, tags: post.tags },
  });
}

function blogPostingJsonLd(post: BlogPost) {
  const url = `${siteConfig.url}/blog/${post.id}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    keywords: post.tags,
    url,
    mainEntityOfPage: url,
    image: new URL(post.ogImage ?? siteConfig.ogImage, siteConfig.url).toString(),
    author: {
      "@type": "Person",
      name: siteConfig.authors[0].name,
      url: siteConfig.url,
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = (await params).id;
  const post = await getPostById(id);

  if (!post) notFound();

  return (
    <section className="container p-4 my-10 md:my-16 lg:my-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdHtml(blogPostingJsonLd(post)) }}
      />
      <Link href="/" className="inline-block mb-10 group">
        <div className="flex items-center gap-2 text-sm">
          <ArrowUp
            size={20}
            className="-rotate-90 group-hover:-translate-x-1 transition-transform duration-300"
          />
          <span className="group-hover:underline">back to home</span>
        </div>
      </Link>

      <article className="max-w-3xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl md:text-6xl font-medium mb-4">
            {post.title}
          </h1>
          <div className="flex flex-col md:flex-row md:items-center gap-4 text-sm text-foreground/70">
            <time dateTime={post.date}>{post.date}</time>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-2 py-1 border-[0.5px] border-foreground hover:bg-card transition-colors duration-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        <div
          className="prose prose-lg dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        <footer className="mt-16 pt-8 border-t-[0.5px] border-foreground/20">
          <Link
            href="/#blogs"
            className="inline-flex items-center gap-2 group text-lg"
          >
            <ArrowUp
              size={20}
              className="-rotate-90 group-hover:-translate-x-1 transition-transform duration-300"
            />
            <span className="group-hover:underline">back to home</span>
          </Link>
        </footer>
      </article>
    </section>
  );
}
