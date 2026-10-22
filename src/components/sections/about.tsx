import { FadeIn } from "@/components/fade-in";
import { SectionHeader } from "@/components/section-header";

export function About() {
  return (
    <section id="about" className="scroll-mt-14 border-b border-border/50">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader
            label="About"
            title="Building reliable software at scale"
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            I&apos;m a backend-focused software engineer passionate about
            building scalable software, designing reliable architectures, and
            solving real-world problems. My experience includes production SaaS
            development, internal manufacturing systems, OAuth integrations,
            asynchronous systems, AI-powered applications, and modern
            full-stack development. On the Aluteräs tools I also handled the
            practical security around them: hashed passwords, HttpOnly
            sessions, CSRF checks, login lockouts, and access limited to the
            application a person actually needs.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
