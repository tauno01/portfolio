import Link from "next/link";
import type { Project } from "@/lib/data";

export function ProjectIndex({ projects }: { projects: Project[] }) {
  return (
    <ol>
      {projects.map((project, index) => (
        <li key={project.slug} className="border-t border-foreground/12">
          <Link
            href={`/projects/${project.slug}`}
            className="group grid gap-2 py-8 md:grid-cols-[4rem_1fr_5.5rem] md:items-baseline md:gap-6"
          >
            <span className="font-heading text-xl text-mark">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-2xl tracking-tight text-foreground transition-colors group-hover:text-primary">
                {project.title}
              </h3>
              <p className="mt-1 text-xs tracking-[0.16em] text-muted-foreground uppercase">
                {project.subtitle}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </div>
            <span className="text-sm text-foreground md:text-right">
              Read
              <span className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
