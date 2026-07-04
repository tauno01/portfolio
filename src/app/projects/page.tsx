import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Featured projects including production SaaS backends, AI-powered applications, and thesis work.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <FadeIn>
        <SectionHeader
          label="Projects"
          title="All projects"
          description="Production systems, personal SaaS applications, and academic work."
        />
      </FadeIn>

      <div className="grid gap-6">
        {projects.map((project, index) => (
          <FadeIn key={project.slug} delay={index * 0.06}>
            <Card className="border-border/60 bg-card/50 transition-colors hover:border-border hover:bg-card/80">
              <CardHeader className="sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    {project.comingSoon && (
                      <Badge variant="secondary">Coming Soon</Badge>
                    )}
                    {project.private && (
                      <Badge variant="outline">Private</Badge>
                    )}
                  </div>
                  <CardDescription className="text-xs font-medium tracking-wide uppercase">
                    {project.subtitle}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="text-xs font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="border-t-0 bg-transparent">
                <Button
                  render={<Link href={`/projects/${project.slug}`} />}
                  size="sm"
                >
                  Learn More
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
