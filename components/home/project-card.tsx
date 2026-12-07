import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Project } from "@/data/projects";

export default function HomeProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="grid grid-cols-[1fr_2fr_1fr_auto] px-3 group transition-colors duration-200 font-light table-border py-1.5 hover:bg-card"
    >
      <div className="text-sm">{project.date}</div>
      <div className="text-sm">{project.name}</div>
      <div className="text-sm text-foreground">{project.type}</div>
      <div className="w-6 flex items-center justify-end">
        <ArrowUp
          size={14}
          className="group-hover:rotate-45 transition-transform duration-300 text-foreground hidden md:block"
        />
      </div>
    </Link>
  );
}
