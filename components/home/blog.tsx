import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { BlogPostMeta } from "@/lib/blog";

export default function HomeBlog({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <section id="blogs" className="container p-4 flex flex-col gap-10">
      <div>
        <Link href="/writes">
          <h2 className="text-6xl flex gap-2 items-end group">
            <span className="group-hover:underline">writes</span>
            <ArrowUp
              size={48}
              className="group-hover:rotate-45 transition-transform duration-300"
            />
          </h2>
        </Link>
      </div>

      <div className="flex flex-col gap-8">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.id}`}
            className="group border-b-[0.5px] border-foreground/20 pb-8 last:border-0 last:pb-0"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline gap-4">
                <h3 className="min-w-0 text-2xl font-medium group-hover:underline">
                  {post.title}
                </h3>
                <time
                  dateTime={post.date}
                  className="shrink-0 whitespace-nowrap text-sm text-foreground/70"
                >
                  {post.date}
                </time>
              </div>
              <p className="text-lg font-light">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
