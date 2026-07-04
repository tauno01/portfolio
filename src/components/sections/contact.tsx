import Link from "next/link";
import { Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { FadeIn } from "@/components/fade-in";
import { SectionHeader } from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-14">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <FadeIn>
          <SectionHeader
            label="Contact"
            title="Let's connect"
            description="Open to backend engineering roles, full-time employment, and interesting projects."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-3">
            <Button
              render={<Link href={`mailto:${siteConfig.email}`} />}
              size="lg"
            >
              <Mail data-icon="inline-start" />
              {siteConfig.email}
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
            <Button render={<Link href="/resume" />} variant="outline" size="lg">
              <Download data-icon="inline-start" />
              Download Resume
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
