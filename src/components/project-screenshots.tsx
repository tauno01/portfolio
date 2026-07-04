import { Clock, Lock } from "lucide-react";
import { ProjectScreenshot } from "@/components/project-screenshot";
import type { Project } from "@/lib/data";

type ProjectScreenshotsProps = {
  project: Project;
};

const statusConfig = {
  private: {
    icon: Lock,
    title: "Screenshots unavailable",
    description:
      "This project was developed within a company environment. Screenshots and source code cannot be shared publicly.",
  },
  "coming-soon": {
    icon: Clock,
    title: "Screenshots coming soon",
    description:
      "This project is still in active development. Screenshots will be added as the build progresses.",
  },
} as const;

export function ProjectScreenshots({ project }: ProjectScreenshotsProps) {
  if (project.screenshotsStatus) {
    const config = statusConfig[project.screenshotsStatus];
    const Icon = config.icon;

    return (
      <div className="rounded-xl border border-border/60 bg-card/30 px-6 py-10 text-center">
        <div className="mx-auto mb-4 flex size-10 items-center justify-center rounded-full border border-border/60 bg-muted/50">
          <Icon className="size-4 text-muted-foreground" />
        </div>
        <p className="text-sm font-medium text-foreground">{config.title}</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {config.description}
        </p>
      </div>
    );
  }

  if (project.screenshots.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {project.screenshots.map((screenshot, index) => (
        <ProjectScreenshot
          key={screenshot.label}
          label={screenshot.label}
          description={screenshot.description}
          src={screenshot.src}
          index={index}
        />
      ))}
    </div>
  );
}
