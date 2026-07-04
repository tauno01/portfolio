import { FadeIn } from "@/components/fade-in";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { techStack } from "@/lib/data";

export function TechStackSection() {
  return (
    <section id="tech" className="scroll-mt-14 border-b border-border/50">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader
            label="Tech Stack"
            title="Technologies I work with"
            description="Tools and frameworks I use to build production-ready software."
          />
        </FadeIn>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech, index) => (
            <FadeIn key={tech} delay={index * 0.03}>
              <Badge
                variant="outline"
                className="h-8 rounded-lg border-border/60 bg-card/40 px-3 text-sm font-normal"
              >
                {tech}
              </Badge>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
