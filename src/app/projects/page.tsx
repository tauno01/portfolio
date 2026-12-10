import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";
import { ProjectIndex } from "@/components/project-index";
import { SectionHeader } from "@/components/section-header";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack applications, production APIs, AI integrations, and Azure deployments.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <FadeIn>
        <SectionHeader
          label="Work"
          title="Projects"
          description="Client systems, production backends, and personal projects."
        />
      </FadeIn>
      <FadeIn delay={0.05}>
        <ProjectIndex projects={projects} />
      </FadeIn>
    </div>
  );
}
