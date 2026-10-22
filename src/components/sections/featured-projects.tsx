import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { FadeIn } from "@/components/fade-in";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getFeaturedProjects } from "@/lib/data";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section id="projects" className="scroll-mt-14 border-b border-border/50">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader
            label="Featured Projects"
            title="Selected work"
            description="Internal tools for Aluteräs, production SaaS, and AI-powered applications."
          />
        </FadeIn>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.08}>
              <Card className="flex h-full flex-col border-border/60 bg-card/50 transition-colors hover:border-border hover:bg-card/80">
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    {project.comingSoon && (
                      <Badge variant="secondary" className="text-xs">
                        Coming Soon
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="text-xs font-medium tracking-wide uppercase">
                    {project.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="text-xs font-normal"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="outline" className="text-xs font-normal">
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2 border-t-0 bg-transparent">
                  <Button
                    render={<Link href={`/projects/${project.slug}`} />}
                    variant="default"
                    size="sm"
                  >
                    Learn More
                    <ArrowRight data-icon="inline-end" />
                  </Button>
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
                </CardFooter>
              </Card>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-10">
            <Button
              render={<Link href="/projects" />}
              variant="outline"
              size="lg"
            >
              View All Projects
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
