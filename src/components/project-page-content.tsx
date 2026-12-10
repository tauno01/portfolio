import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { FadeIn } from "@/components/fade-in";
import { ProjectScreenshots } from "@/components/project-screenshots";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getProject, type Project } from "@/lib/data";

type ProjectPageContentProps = {
  project: Project;
};

export function ProjectPageContent({ project }: ProjectPageContentProps) {
  return (
    <article>
      <div className="border-b border-border/50">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <FadeIn>
            <Button
              render={<Link href="/projects" />}
              variant="ghost"
              size="sm"
              className="mb-8 -ml-2"
            >
              <ArrowLeft data-icon="inline-start" />
              Back to Projects
            </Button>

            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
                {project.subtitle}
              </p>
              {project.comingSoon && (
                <Badge variant="secondary">Coming Soon</Badge>
              )}
              {project.private && (
                <Badge variant="outline">Private</Badge>
              )}
            </div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground">
              {project.title}
            </h1>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.github && (
                <Button
                  render={
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  variant="outline"
                  size="sm"
                >
                  <GitHubIcon className="size-4" data-icon="inline-start" />
                  GitHub
                </Button>
              )}
              {project.liveDemo && (
                <Button
                  render={
                    <Link
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  variant="outline"
                  size="sm"
                >
                  <ExternalLink data-icon="inline-start" />
                  Live Demo
                </Button>
              )}
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <ProjectSection title="Overview">
          <p className="leading-relaxed text-muted-foreground">
            {project.overview}
          </p>
        </ProjectSection>

        <ProjectSection title="Problem">
          <p className="leading-relaxed text-muted-foreground">
            {project.problem}
          </p>
        </ProjectSection>

        <ProjectSection title="Architecture">
          <ArchitectureDiagram steps={project.architecture} />
        </ProjectSection>

        <ProjectSection title="Features">
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-muted-foreground"
              >
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/60" />
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </ProjectSection>

        <ProjectSection title="Tech Stack">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="rounded-lg px-3 py-1 text-sm font-normal"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </ProjectSection>

        {project.cloud && (
          <ProjectSection title="Cloud">
            <p className="leading-relaxed text-muted-foreground">
              {project.cloud}
            </p>
          </ProjectSection>
        )}

        {project.security && (
          <ProjectSection title="Security">
            <p className="leading-relaxed text-muted-foreground">
              {project.security}
            </p>
          </ProjectSection>
        )}

        <ProjectSection title="Challenges">
          <div className="space-y-6">
            {project.challenges.map((challenge) => (
              <div key={challenge.title}>
                <h3 className="text-base font-medium text-foreground">
                  {challenge.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {challenge.description}
                </p>
              </div>
            ))}
          </div>
        </ProjectSection>

        <ProjectSection title="What I Learned">
          <ul className="space-y-2">
            {project.learnings.map((learning) => (
              <li
                key={learning}
                className="flex items-start gap-3 text-muted-foreground"
              >
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/60" />
                <span className="leading-relaxed">{learning}</span>
              </li>
            ))}
          </ul>
        </ProjectSection>

        <ProjectSection title="Screenshots">
          <ProjectScreenshots project={project} />
        </ProjectSection>
      </div>
    </article>
  );
}

function ProjectSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <FadeIn>
      <section className="mb-16">
        <h2 className="mb-4 text-xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <Separator className="mb-6" />
        {children}
      </section>
    </FadeIn>
  );
}

export function getProjectOrNotFound(slug: string): Project {
  const project = getProject(slug);
  if (!project) notFound();
  return project;
}
