import { FadeIn } from "@/components/fade-in";
import { siteConfig } from "@/lib/site";
import Link from "next/link";

export function Hero() {
  return (
    <section className="border-b border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-24 lg:py-32">
        <FadeIn>
          <p className="text-xs font-medium tracking-[0.22em] text-mark uppercase">
            {siteConfig.location}
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl leading-[1.05] tracking-tight text-foreground sm:text-7xl">
            Full-stack developer.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I&apos;m Tatu Malinen. I build web applications from the API through
            the interface, then deploy them. Python, TypeScript, PostgreSQL,
            and Azure.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            The work includes production APIs, AI integrations, and internal
            business systems, with the practical security that comes with
            running them.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link
              href="/#projects"
              className="border-b border-foreground pb-0.5 text-foreground"
            >
              See the work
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
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              LinkedIn
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
