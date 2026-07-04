export const techStack = [
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "Next.js",
  "React",
  "TypeScript",
  "Docker",
  "GitHub Actions",
  "OAuth",
  "LLMs",
  "Git",
] as const;

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  featured: boolean;
  private?: boolean;
  comingSoon?: boolean;
  github?: string;
  liveDemo?: string;
  overview: string;
  problem: string;
  architecture: { label: string }[];
  features: string[];
  challenges: { title: string; description: string }[];
  learnings: string[];
  screenshots: { label: string; description: string; src?: string }[];
  screenshotsStatus?: "private" | "coming-soon";
};

export const projects: Project[] = [
  {
    slug: "raptor24",
    title: "Raptor24",
    subtitle: "Production SaaS Backend",
    description:
      "Designed and built the backend architecture for a production SaaS platform with OAuth integrations, async task processing, and JWT authentication.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "ARQ",
      "SQLAlchemy",
      "Next.js",
      "React",
      "TypeScript",
    ],
    featured: true,
    private: true,
    overview:
      "Raptor24 is a production SaaS platform developed within a company environment. I contributed as a backend software engineer intern, designing scalable services and core infrastructure.",
    problem:
      "The platform needed a reliable backend capable of handling third-party OAuth integrations, asynchronous workloads, and secure API access at production scale.",
    architecture: [
      { label: "Next.js Client" },
      { label: "API Gateway" },
      { label: "FastAPI Services" },
      { label: "Redis + ARQ" },
      { label: "PostgreSQL" },
      { label: "OAuth Providers" },
    ],
    features: [
      "Scalable FastAPI service architecture",
      "OAuth integrations with multiple third-party providers",
      "Asynchronous task processing with Redis and ARQ",
      "JWT authentication and API gateway",
      "Product architecture and UI/UX contributions",
    ],
    challenges: [
      {
        title: "Designing async task processing at scale",
        description:
          "One of the key challenges was designing a reliable asynchronous processing pipeline with Redis and ARQ that could handle background workloads without blocking API responses or losing tasks under load.",
      },
      {
        title: "Multi-provider OAuth integration",
        description:
          "Integrating multiple OAuth providers required careful credential handling, token refresh flows, and consistent error handling across different provider APIs.",
      },
    ],
    learnings: [
      "Production SaaS backend architecture",
      "OAuth 2.0 integration patterns",
      "Asynchronous job processing with ARQ",
      "API gateway design",
      "Collaborating on product architecture",
    ],
    screenshots: [],
    screenshotsStatus: "private",
  },
  {
    slug: "email-to-crm-ai",
    title: "Email to CRM AI",
    subtitle: "AI-Powered Lead Extraction",
    description:
      "Multi-tenant SaaS that converts inbound Gmail emails into structured CRM leads using LLM-based information extraction and HubSpot integration.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Next.js",
      "React",
      "TypeScript",
      "Google Gmail API",
      "Google Pub/Sub",
      "HubSpot API",
      "LLMs",
      "JWT",
      "Fernet",
      "Pytest",
    ],
    featured: true,
    github: "https://github.com/tauno01/email-to-crm-ai",
    overview:
      "Email to CRM AI is a personal project that automates lead capture from Gmail. It listens for incoming emails, extracts structured lead data using LLMs, and syncs results to HubSpot CRM.",
    problem:
      "Sales teams often receive leads via email, but manually copying information into a CRM is slow and error-prone. The project automates this workflow with reliable, event-driven email processing.",
    architecture: [
      { label: "Gmail" },
      { label: "Pub/Sub" },
      { label: "FastAPI" },
      { label: "LLM" },
      { label: "PostgreSQL" },
      { label: "HubSpot" },
    ],
    features: [
      "Multi-tenant architecture",
      "OAuth authentication with Google Gmail",
      "Gmail Pub/Sub push notifications and history sync",
      "HubSpot API integration with connect/disconnect workflows",
      "AI lead extraction, classification, and scoring",
      "Background processing with automatic watch renewal",
      "Next.js dashboard for leads, emails, and integrations",
      "Encrypted credential storage with Fernet",
      "Google OIDC webhook verification and comprehensive API validation",
    ],
    challenges: [
      {
        title: "Reliable event-driven email processing",
        description:
          "One of the biggest challenges was designing a reliable event-driven email processing pipeline while preventing duplicate processing and handling Gmail history synchronization correctly.",
      },
      {
        title: "Secure multi-tenant credential management",
        description:
          "Storing per-user OAuth tokens and API credentials required Fernet encryption, secure connect/disconnect flows, and careful isolation between tenants.",
      },
    ],
    learnings: [
      "Building scalable APIs with FastAPI",
      "Event-driven architecture with Pub/Sub",
      "OAuth flows and webhook security",
      "AI integration for structured data extraction",
      "Secure credential management",
      "Automated testing with Pytest",
    ],
    screenshots: [
      {
        label: "Dashboard & Leads",
        description: "Lead overview, metrics, and extracted lead management",
        src: "/projects/email-to-crm-ai/dashboard-and-leads.png",
      },
      {
        label: "Login",
        description: "Authentication flow",
        src: "/projects/email-to-crm-ai/login.png",
      },
      {
        label: "Integrations",
        description: "Gmail and HubSpot connections",
        src: "/projects/email-to-crm-ai/integrations.png",
      },
      {
        label: "Architecture",
        description: "System design overview",
        src: "/projects/email-to-crm-ai/architecture.png",
      },
    ],
  },
  {
    slug: "production-management",
    title: "Production Management System",
    subtitle: "Thesis Project · Company Client",
    description:
      "Custom production management platform replacing Excel spreadsheets for a manufacturing company — with scheduling and production overview built from real user feedback.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "React", "Vite"],
    featured: true,
    private: true,
    overview:
      "A production management system developed as my Bachelor's thesis project for a manufacturing company transitioning from Excel spreadsheets to a dedicated web application. The platform centralizes production tracking, scheduling, and overview in one place.",
    problem:
      "The company managed production entirely through Excel spreadsheets — a approach that doesn't scale, is hard to keep in sync, and offers no structured scheduling. They needed a purpose-built system tailored to how their production actually works.",
    architecture: [
      { label: "Vite + React Client" },
      { label: "FastAPI REST API" },
      { label: "Scheduling & Production Logic" },
      { label: "PostgreSQL" },
    ],
    features: [
      "Migration from Excel-based workflows to a centralized web platform",
      "Production scheduling system designed iteratively from user feedback",
      "Scheduling page for planning and managing production runs",
      "Dashboard for production overview and at-a-glance status",
      "Full-stack architecture with FastAPI backend and React frontend",
    ],
    challenges: [
      {
        title: "Designing a scheduling system from scratch",
        description:
          "The biggest challenge so far has been designing the scheduling system, since the company didn't have one before. There was no existing process to replicate — every design decision had to come from understanding their workflow through feedback and iteration.",
      },
      {
        title: "Replacing entrenched spreadsheet workflows",
        description:
          "Moving a company off Excel required building software that matched how they already think about production, while still improving on what spreadsheets could offer in terms of structure and visibility.",
      },
    ],
    learnings: [
      "Building features driven by real user feedback",
      "Designing domain-specific scheduling from the ground up",
      "Full-stack development with FastAPI and React",
      "Translating spreadsheet workflows into structured software",
      "Balancing thesis requirements with production-ready delivery",
    ],
    screenshots: [],
    screenshotsStatus: "coming-soon",
  },
];

export const experience = [
  {
    role: "Backend Software Engineer (Intern)",
    company: "Raptor24",
    period: "2026",
    description:
      "Designed backend architecture, built scalable FastAPI services, implemented OAuth integrations, and developed async task processing with Redis and ARQ.",
  },
  {
    role: "Bachelor of Engineering",
    company: "Oulu University of Applied Sciences",
    period: "2023–2026",
    description:
      "Information and Communication Technology student with a focus on software engineering, backend systems, and AI integrations.",
  },
] as const;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
