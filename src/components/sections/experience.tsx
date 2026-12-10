import { FadeIn } from "@/components/fade-in";
import { SectionHeader } from "@/components/section-header";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader label="Experience" title="Where the work happened" />
        </FadeIn>

        <div>
          {experience.map((item, index) => (
            <FadeIn key={`${item.company}-${item.role}`} delay={index * 0.06}>
              <article className="grid gap-2 border-t border-foreground/12 py-8 sm:grid-cols-[8rem_1fr] sm:gap-8">
                <p className="font-heading text-lg text-mark">{item.period}</p>
                <div>
                  <h3 className="text-2xl tracking-tight text-foreground">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.company}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
