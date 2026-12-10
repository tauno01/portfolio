import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";
import { ResumeDownloadButton } from "@/components/resume-download-button";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${siteConfig.name} — Backend Software Engineer.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <FadeIn>
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium tracking-wider text-muted-foreground uppercase">
              Resume
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-muted-foreground">
              Backend Software Engineer · {siteConfig.location}
            </p>
          </div>
          <ResumeDownloadButton />
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <article className="rounded-xl border border-border/60 bg-card/30 p-8 sm:p-10 print:border-none print:bg-white print:p-0 print:text-black">
          <header className="border-b border-border/50 pb-8 print:border-gray-300">
            <h2 className="text-2xl font-semibold text-foreground print:text-black">
              {siteConfig.name}
            </h2>
            <p className="mt-1 text-muted-foreground print:text-gray-600">
              Software Engineer | Backend & AI Integrations
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground print:text-gray-600">
              <span>{siteConfig.location}</span>
              <span>{siteConfig.email}</span>
              <span>{siteConfig.phone}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground print:text-gray-600">
              <span>GitHub: github.com/tauno01</span>
              <span>LinkedIn: linkedin.com/in/tatu-malinen-1a0461267</span>
            </div>
          </header>

          <ResumeSection title="Profile">
            <p>
              Full-stack developer with hands-on experience building production
              SaaS applications, scalable APIs, AI-powered systems, and Azure
              deployments. Experienced in Python, FastAPI, PostgreSQL, React,
              Next.js, OAuth integrations, and asynchronous processing.
            </p>
          </ResumeSection>

          <ResumeSection title="Skills & Technologies">
            <ResumeList
              items={[
                "Languages: Python, TypeScript, JavaScript, SQL, Java, C, C++, Kotlin",
                "Frontend: React, Next.js, Tailwind CSS, Qt, jQuery",
                "Backend: FastAPI, Express.js, REST APIs, OAuth 2.0, JWT, Async Programming, SQLAlchemy, Pydantic",
                "Databases: PostgreSQL, MySQL, Redis, Firebase",
                "Cloud & DevOps: Azure Container Apps, Azure Container Registry, Azure Database for PostgreSQL, Azure Files, Docker, GitHub Actions, Vercel, Render, Neon, Upstash",
                "AI: LLM Application Development, Prompt Engineering, AI API Integrations",
              ]}
            />
          </ResumeSection>

          <ResumeSection title="Project Experience">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-foreground print:text-black">
                  Aluteräs Oy — Internal production software
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>
                    Production planner replacing Excel scheduling, with a
                    weekly plan, production dashboard, and live collaboration
                  </li>
                  <li>
                    Quality-control app for inspections, measurement reports,
                    and generated CE marks and declarations of performance
                  </li>
                  <li>
                    Time tracking against planner projects and phases, with
                    overtime, travel, absences, and supervisor review
                  </li>
                  <li>
                    Central user management with per-application view and edit
                    rights for the other internal tools
                  </li>
                  <li>
                    Practical application security: hashed passwords, HttpOnly
                    sessions, CSRF checks, login lockouts, and least-privilege
                    access between the internal tools
                  </li>
                  <li>
                    Deployed the apps to Azure Container Apps in Sweden Central
                    with public HTTPS ingress, images in Azure Container
                    Registry, and data in Azure Database for PostgreSQL.
                    GitHub Actions tags each image with the git commit
                  </li>
                </ul>
                <p className="mt-2 text-sm text-muted-foreground print:text-gray-600">
                  Tech: Python, FastAPI, PostgreSQL, React, Vite, Next.js,
                  TypeScript, Docker, Azure Container Apps, Azure Container
                  Registry, Azure Database for PostgreSQL, Azure Files, GitHub
                  Actions
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground print:text-black">
                  Raptor24 Application (Intern – Backend Software Engineer)
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Designed backend architecture for a production SaaS platform</li>
                  <li>Built scalable FastAPI services and OAuth integrations</li>
                  <li>Implemented async task processing with Redis + ARQ</li>
                  <li>Developed JWT authentication and API Gateway</li>
                </ul>
                <p className="mt-2 text-sm text-muted-foreground print:text-gray-600">
                  Tech: Python, FastAPI, PostgreSQL, Redis, ARQ, SQLAlchemy,
                  Next.js, React, TypeScript
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground print:text-black">
                  Email to CRM AI (Personal Project)
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>
                    Multi-tenant SaaS converting Gmail emails into structured
                    CRM leads using LLM extraction
                  </li>
                  <li>
                    Event-driven backend with Gmail Pub/Sub, FastAPI webhooks,
                    and history synchronization
                  </li>
                  <li>
                    Google Gmail OAuth and HubSpot API integration with Fernet
                    encrypted credential storage
                  </li>
                  <li>
                    AI pipeline for email classification, filtering, and
                    structured lead extraction
                  </li>
                </ul>
                <p className="mt-2 text-sm text-muted-foreground print:text-gray-600">
                  Tech: Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic,
                  Next.js, React, TypeScript, Google APIs, HubSpot API, LLMs,
                  Pytest
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground print:text-black">
                  Finnkino-style Web Application (School Project)
                </h3>
                <p className="mt-2">
                  Developed a dynamic web application fetching movie schedules
                  via external APIs. Backend development with Node.js and
                  PostgreSQL.
                </p>
              </div>
            </div>
          </ResumeSection>

          <ResumeSection title="Education">
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-foreground print:text-black">
                  Bachelor of Engineering, Information and Communication
                  Technology
                </h3>
                <p className="text-muted-foreground print:text-gray-600">
                  Oulu University of Applied Sciences (2023–2026)
                </p>
              </div>
              <div>
                <h3 className="font-medium text-foreground print:text-black">
                  Vocational Qualification in Logistics
                </h3>
                <p className="text-muted-foreground print:text-gray-600">
                  Kainuu Vocational College (2017–2020)
                </p>
              </div>
            </div>
          </ResumeSection>

          <ResumeSection title="Languages">
            <p>Finnish (Native) · English (Fluent)</p>
          </ResumeSection>
        </article>
      </FadeIn>
    </div>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-8">
      <h2 className="text-sm font-semibold tracking-wider text-foreground uppercase print:text-black">
        {title}
      </h2>
      <Separator className="my-4 print:bg-gray-300" />
      <div className="text-sm leading-relaxed text-muted-foreground print:text-gray-700">
        {children}
      </div>
    </section>
  );
}

function ResumeList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
