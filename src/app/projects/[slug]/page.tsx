import type { Metadata } from "next";
import {
  getProjectOrNotFound,
  ProjectPageContent,
} from "@/components/project-page-content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { projects } = await import("@/lib/data");
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectOrNotFound(slug);

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectOrNotFound(slug);

  return <ProjectPageContent project={project} />;
}
