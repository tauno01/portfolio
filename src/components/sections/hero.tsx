import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.15),transparent)]" />

      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-24 lg:grid-cols-[1fr_340px] lg:items-center lg:py-32">
        <FadeIn>
          <p className="mb-4 text-sm font-medium text-muted-foreground">
            Hi, I&apos;m Tatu.
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Backend Software Engineer.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            I build scalable backend systems, AI-powered applications, and
            modern full-stack software.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button render={<Link href="/#projects" />} size="lg">
              View Projects
              <ArrowDown data-icon="inline-end" />
            </Button>
            <Button
              render={
                <Link
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
              size="lg"
            >
              <GitHubIcon className="size-4" data-icon="inline-start" />
              GitHub
            </Button>
            <Button
              render={
                <Link
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              variant="outline"
              size="lg"
            >
              <LinkedInIcon className="size-4" data-icon="inline-start" />
              LinkedIn
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="rounded-xl border border-border/60 bg-card/50 p-5 font-mono text-sm shadow-sm backdrop-blur-sm">
            <div className="mb-4 flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-red-500/80" />
              <span className="size-2.5 rounded-full bg-yellow-500/80" />
              <span className="size-2.5 rounded-full bg-green-500/80" />
            </div>
            <div className="space-y-2 text-muted-foreground">
              <p>
                <span className="text-emerald-400">$</span> whoami
              </p>
              <p className="text-foreground">Tatu Malinen</p>
              <p className="text-foreground">Backend Software Engineer</p>
              <p className="pt-2 text-muted-foreground">
                Python • FastAPI • PostgreSQL
              </p>
              <p className="text-muted-foreground">
                Building AI-powered SaaS applications
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
