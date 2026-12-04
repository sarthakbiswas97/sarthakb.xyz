import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { work } from "@/data/work";

export default function HomeWork() {
  return (
    <section id="work" className="container p-4 flex flex-col gap-10 my-10">
      <div>
        <Link href="/work">
          <h2 className="text-6xl flex gap-2 items-end group">
            <span className="group-hover:underline">selected work</span>
            <ArrowUp
              size={48}
              className="group-hover:rotate-45 transition-transform duration-300"
            />
          </h2>
        </Link>
        <p className="mt-3 text-sm text-foreground/70">
          models i post-trained at libra ai, written up in depth
        </p>
      </div>

      <div className="hidden md:block">
        <div className="table-border-header grid grid-cols-[1fr_2fr_1.2fr_auto] p-1 text-xs text-foreground/70">
          <div>/ PERIOD</div>
          <div>/ WORK</div>
          <div>/ RESULT</div>
          <div className="w-6"></div>
        </div>
        {work.map((item) => (
          <Link
            key={item.slug}
            href={`/blog/${item.slug}`}
            className="grid grid-cols-[1fr_2fr_1.2fr_auto] px-3 group transition-colors duration-200 font-light table-border py-1.5 hover:bg-card"
          >
            <div className="text-sm">{item.period}</div>
            <div className="text-sm">{item.title}</div>
            <div className="text-sm">{item.result}</div>
            <div className="w-6 flex items-center justify-end">
              <ArrowUp
                size={14}
                className="group-hover:rotate-45 transition-transform duration-300"
              />
            </div>
          </Link>
        ))}
      </div>

      <div className="flex flex-col md:hidden">
        {work.map((item) => (
          <Link key={item.slug} href={`/blog/${item.slug}`} className="table-border py-3">
            <div className="text-sm font-medium">{item.title}</div>
            <div className="flex items-baseline justify-between gap-4 mt-1">
              <span className="text-xs text-foreground/80">{item.result}</span>
              <span className="text-xs text-foreground/70 shrink-0">{item.period}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
