import { FadeIn } from "@/components/fade-in";
import { SectionHeader } from "@/components/section-header";
import { techStack } from "@/lib/data";

export function TechStackSection() {
  return (
    <section id="tech" className="scroll-mt-16 border-b border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader
            label="Tools"
            title="What I reach for"
            description="Languages, frameworks, and the Azure services I use to run them."
          />
        </FadeIn>
        <FadeIn delay={0.05}>
          <ul className="grid grid-cols-2 gap-x-8 border-t border-foreground/12 sm:grid-cols-3">
            {techStack.map((tech) => (
              <li
                key={tech}
                className="border-b border-foreground/12 py-3 text-sm text-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
