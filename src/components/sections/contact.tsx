import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { SectionHeader } from "@/components/section-header";
import { siteConfig } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader
            label="Contact"
            title="Write to me"
            description="Open to full-stack roles, including positions where cloud and security are part of the work."
          />
        </FadeIn>

        <FadeIn delay={0.05}>
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-heading text-3xl tracking-tight text-foreground underline decoration-mark decoration-2 underline-offset-8 sm:text-4xl"
          >
            {siteConfig.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              LinkedIn
            </Link>
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
            </Link>
            <Link
              href="/resume"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Resume
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
