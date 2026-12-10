import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { ProjectIndex } from "@/components/project-index";
import { SectionHeader } from "@/components/section-header";
import { getFeaturedProjects } from "@/lib/data";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section id="projects" className="scroll-mt-16 border-b border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader
            label="Work"
            title="Selected projects"
            description="Full-stack applications, production APIs, and the cloud setups behind them."
          />
        </FadeIn>

        <FadeIn delay={0.05}>
          <ProjectIndex projects={projects} />
        </FadeIn>

        <FadeIn delay={0.1}>
          <Link
            href="/projects"
            className="mt-8 inline-block border-b border-foreground pb-0.5 text-sm text-foreground"
          >
            All projects
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
