import { FadeIn } from "@/components/fade-in";
import { SectionHeader } from "@/components/section-header";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-b border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader
            label="About"
            title="APIs, interfaces, and the deploy"
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            I&apos;m a full-stack developer. I design APIs, build the
            interfaces in front of them, and take the result through testing
            and deployment. That includes production SaaS, OAuth and async
            processing, AI integrations, and internal business applications.
            On Azure I have deployed FastAPI, Vite, and Next.js apps to
            Container Apps, with images in Container Registry and data in
            Azure Database for PostgreSQL. Security shows up in the same work:
            hashed passwords, HttpOnly sessions, CSRF checks, and access
            limited to what a person needs.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
