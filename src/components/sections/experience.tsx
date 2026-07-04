import { FadeIn } from "@/components/fade-in";
import { SectionHeader } from "@/components/section-header";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-14 border-b border-border/50"
    >
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader label="Experience" title="Where I've worked" />
        </FadeIn>

        <div className="relative space-y-0">
          {experience.map((item, index) => (
            <FadeIn key={item.company} delay={index * 0.08}>
              <div className="relative grid gap-4 border-l border-border/60 py-8 pl-8 sm:grid-cols-[140px_1fr]">
                <div className="absolute top-8 left-0 size-2 -translate-x-1/2 rounded-full bg-foreground/80" />
                <p className="text-sm font-medium text-muted-foreground">
                  {item.period}
                </p>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.company}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
