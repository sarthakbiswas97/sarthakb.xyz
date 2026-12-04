import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { work } from "@/data/work";
import { pageMetadata } from "@/config/siteConfig";

export const metadata = pageMetadata({
  title: "Selected work",
  description:
    "Models Sarthak Biswas post-trained at Libra AI: an agentic LLM, a document note-taking model, an NLI encoder classifier and a slide-design model.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <section className="container p-4 my-10 md:my-16 lg:my-20">
      <Link href="/" className="inline-block mb-10 group">
        <div className="flex items-center gap-2 text-sm">
          <ArrowUp
            size={20}
            className="-rotate-90 group-hover:-translate-x-1 transition-transform duration-300"
          />
          <span className="group-hover:underline">back to home</span>
        </div>
      </Link>

      <h1 className="text-4xl md:text-6xl font-medium mb-4">selected work</h1>
      <p className="text-base md:text-lg font-light text-foreground/70 mb-16 max-w-3xl">
        models i post-trained as an applied ai engineer at libra ai. each one is written up in
        depth: the data, the training runs, the evals, what broke and what i learned.
      </p>

      <div className="max-w-3xl mx-auto flex flex-col">
        {work.map((item, index) => (
          <Link
            key={item.slug}
            href={`/blog/${item.slug}`}
            className={`group py-10 ${index !== work.length - 1 ? "border-b border-foreground/10" : ""}`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-2xl md:text-3xl font-medium group-hover:underline">
                  {item.title}
                </h2>
                <ArrowUp
                  size={18}
                  className="shrink-0 group-hover:rotate-45 transition-transform duration-300 hidden md:block"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/70">
                <span>{item.period}</span>
                <span className="text-xs px-2 py-0.5 border-[0.5px] border-foreground/30">
                  {item.area}
                </span>
                <span className="text-foreground/80">{item.result}</span>
              </div>
              <p className="text-sm md:text-base font-light text-foreground/70 leading-relaxed">
                {item.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <footer className="max-w-3xl mx-auto mt-16 pt-8 border-t border-foreground/10">
        <Link href="/" className="inline-flex items-center gap-2 group text-lg">
          <ArrowUp
            size={20}
            className="-rotate-90 group-hover:-translate-x-1 transition-transform duration-300"
          />
          <span className="group-hover:underline">back to home</span>
        </Link>
      </footer>
    </section>
  );
}
