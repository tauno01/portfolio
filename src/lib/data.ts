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
  "Azure Container Apps",
  "Azure Container Registry",
  "Azure Database for PostgreSQL",
  "Azure Files",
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
  security?: string;
  cloud?: string;
  screenshots: { label: string; description: string; src?: string }[];
  screenshotsStatus?: "private" | "coming-soon";
};

const azureSkills =
  "Azure Container Apps · Azure Container Registry · Azure Database for PostgreSQL · GitHub Actions";

const azureDeployment =
  "Deployed with the other apps to Azure Container Apps in Sweden Central, each with public HTTPS ingress. Linux images are built and pushed to Azure Container Registry, then run against Azure Database for PostgreSQL Flexible Server, with a separate database, a database role, and schema permissions. Database passwords and signing secrets stay in Container Apps secrets. GitHub Actions builds the image, tags it with the git commit, pushes it to the registry, and updates the container app.";

function azureNote(extra?: string) {
  return `${azureDeployment}${extra ? ` ${extra}` : ""} ${azureSkills}.`;
}

export const projects: Project[] = [
  {
    slug: "aluteras-production-planner",
    title: "Aluteräs Production Planner",
    subtitle: "Aluteräs Oy · Production planning",
    description:
      "Excel-style production planning system for Aluteräs Oy, with weekly scheduling, a production overview, and live collaboration across the shop floor.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "WebSockets",
      "Azure Container Apps",
      "Azure Container Registry",
      "Azure Database for PostgreSQL",
      "GitHub Actions",
    ],
    featured: true,
    private: true,
    overview:
      "The production planner is the core planning tool for Aluteräs Oy. It replaces spreadsheet-based scheduling with a web app for weekly production, project data, capacity, and shop-floor phases — sawing, machining, assembly, and installation.",
    problem:
      "Production was planned in Excel, with no shared schedule and no single view of what the floor was running. The company needed a system that matched how they already plan work, and that other internal tools could rely on for project data.",
    architecture: [
      { label: "Vite + React" },
      { label: "FastAPI" },
      { label: "WebSocket updates" },
      { label: "PostgreSQL" },
      { label: "Quality control & time tracking" },
    ],
    features: [
      "Production dashboard for weekly hours by phase",
      "Weekly planning and installation scheduling",
      "Excel-like project grid with copy-paste and autosave",
      "Capacity planning and work-phase breakdown",
      "Design and procurement tracking for profiles, fittings, glass, and doors",
      "Meeting memos and a shared todo list",
      "Realtime presence so several people can edit without overwriting each other",
    ],
    challenges: [
      {
        title: "Designing the schedule from shop-floor feedback",
        description:
          "Aluteräs did not have a scheduling system to copy. The weekly plan and production dashboard were shaped from how the team actually runs sawing, machining, assembly, and installation, then revised as they used it.",
      },
      {
        title: "Keeping a shared plan consistent",
        description:
          "Several people edit the same weeks. The planner uses live updates so hour changes, presence, and planning views stay in sync instead of turning into conflicting spreadsheet copies.",
      },
    ],
    learnings: [
      "Designing a domain-specific schedule with the people who use it",
      "Excel-like editing on top of a relational database",
      "Realtime collaboration with WebSockets",
      "A shared project model that quality control and time tracking can read",
    ],
    security:
      "The planning API is not open. Passwords are stored as hashes, and data routes require a valid JWT before they run. Browser access is limited to known origins, so another website cannot call the API from a user's browser. The schedule is internal company data, and an unauthenticated endpoint would expose it.",
    cloud: azureNote(),
    screenshots: [],
    screenshotsStatus: "private",
  },
  {
    slug: "aluteras-laadunvalvonta",
    title: "Aluteräs Quality Control",
    subtitle: "Aluteräs Oy · Quality documentation",
    description:
      "Quality-control app for project documents, inspections, measurement reports, and generated CE marks and declarations of performance.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "PDF generation",
      "Azure Container Apps",
      "Azure Container Registry",
      "Azure Database for PostgreSQL",
      "Azure Files",
      "GitHub Actions",
    ],
    featured: true,
    private: true,
    overview:
      "Laadunvalvonta is Aluteräs Oy's quality documentation system. It follows job numbers from the production planner and keeps inspections, drawings, measurement reports, and product declarations with the project they belong to.",
    problem:
      "Quality records were scattered across files and were hard to match to a specific product piece. The team needed one place to file documents, record inspections, and produce the marks and declarations that go out with the work.",
    architecture: [
      { label: "Next.js" },
      { label: "PostgreSQL" },
      { label: "Production planner job data" },
      { label: "Generated PDFs" },
    ],
    features: [
      "Project list driven by production-planner job numbers",
      "Project documents filtered by product and document category",
      "Inspection checklists, inspection minutes, and measurement reports",
      "Generated CE marks and declarations of performance per product piece",
      "Type-approval labels from product settings",
      "Company and product settings for standards and certificate numbers",
      "Sign-in against the central personnel directory, with separate rights for installation, production, and admin",
    ],
    challenges: [
      {
        title: "Attaching documents to the right product piece",
        description:
          "A job contains many product rows and pieces. Filters and generated documents had to follow the planner's product categories, while still allowing project-wide files that are not tied to a single piece.",
      },
      {
        title: "Generating the paperwork from product data",
        description:
          "CE marks, declarations of performance, and type-approval labels are produced from product settings and piece data, so the output stays tied to the piece it describes.",
      },
    ],
    learnings: [
      "Modeling manufacturing quality records around existing production data",
      "PDF generation for marks, labels, and declarations",
      "Permission-aware document and inspection workflows",
    ],
    security:
      "Quality control signs in against the same personnel directory as the other tools. Passwords are checked with bcrypt, and the session cookie stores a hash of the token rather than the token itself. The central account is checked again when the session is used, so a lock or a removed permission takes effect before the cookie expires. A shop-floor account cannot raise itself into the admin role.",
    cloud: azureNote("Uploaded files are stored on Azure Files."),
    screenshots: [],
    screenshotsStatus: "private",
  },
  {
    slug: "aluteras-tuntikirjaus",
    title: "Aluteräs Time Tracking",
    subtitle: "Aluteräs Oy · Shop-floor hours",
    description:
      "Time-tracking app where employees log hours, overtime, travel, and absences against production projects and phases.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Azure Container Apps",
      "Azure Container Registry",
      "Azure Database for PostgreSQL",
      "GitHub Actions",
    ],
    featured: true,
    private: true,
    overview:
      "Tuntikirjaus is Aluteräs Oy's hour-entry system. Employees record time against planner projects and production phases. Supervisors review entries, and sign-in is checked against the central user directory rather than a separate account list.",
    problem:
      "Hours, overtime, travel, and absences needed to land on the same projects and phases used in production planning, with permissions that match who is allowed to view or edit them.",
    architecture: [
      { label: "Vite + React" },
      { label: "FastAPI" },
      { label: "PostgreSQL" },
      { label: "User management (read-only)" },
      { label: "Production planner projects" },
    ],
    features: [
      "Hour entry by project, phase, and cost center",
      "Overtime, extra work, daily allowance, and travel kilometers",
      "Absence types alongside productive work",
      "Supervisor views with an audit trail of edits",
      "Login against the central employee and manager directory",
      "Read-only access to planner projects when the planner is deployed",
    ],
    challenges: [
      {
        title: "One employee directory, separate sessions",
        description:
          "Time tracking does not keep its own passwords. It checks the central user tables with a read-only database role, then issues its own session. Account locks in user management still apply, without turning the two apps into single sign-on.",
      },
      {
        title: "Hours that match how production is planned",
        description:
          "Entries use the same phases and projects as the planner, including shop-floor work, travel, packing, and other non-project time, so reported hours can be read next to the plan.",
      },
    ],
    learnings: [
      "Sharing identity data across internal apps without SSO",
      "Permission checks that are revalidated on every request",
      "Audit-friendly edits for supervisor corrections",
    ],
    security:
      "Time tracking does not keep its own passwords. It checks the central directory through a read-only database role, then sets its own HttpOnly session cookie. Permissions and account status are checked again on later requests, including locks set in user management. Changes that carry the session cookie are refused unless the request comes from an allowed origin, and self-registration is disabled.",
    cloud: azureNote(),
    screenshots: [],
    screenshotsStatus: "private",
  },
  {
    slug: "aluteras-kayttajanhallinta",
    title: "Aluteräs User Management",
    subtitle: "Aluteräs Oy · Access control",
    description:
      "Central directory for employees and managers, with per-application read and write access for the other Aluteräs tools.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "JWT",
      "Docker",
      "Azure Container Apps",
      "Azure Container Registry",
      "Azure Database for PostgreSQL",
      "GitHub Actions",
    ],
    featured: true,
    private: true,
    overview:
      "Käyttäjänhallinta is the source of employee and manager accounts for Aluteräs Oy's internal tools. Managers sign in here to maintain people and to grant each person access to specific applications. Other apps read those accounts instead of keeping their own user lists.",
    problem:
      "Each new internal tool needed the same people, with different rights. Passwords and access could not be copied into every app, and employees who only log hours should not need accounts in the planning or quality tools.",
    architecture: [
      { label: "FastAPI" },
      { label: "PostgreSQL" },
      { label: "Employee & manager tables" },
      { label: "Per-app access control" },
      { label: "Time tracking & other tools" },
    ],
    features: [
      "Employee records: name, contact details, username, role, and active status",
      "Manager accounts with bcrypt passwords and JWT sessions",
      "Per-application access, split into view and edit rights",
      "Login lockout and IP throttling stored in the database",
      "Alembic migrations and an audit log of changes",
      "Read-only database access for time tracking",
    ],
    challenges: [
      {
        title: "Access that other apps can trust",
        description:
          "A manager's access is stored as a flexible map: which applications they can open, and whether that access is view-only or edit. Older true/false values still work, so apps that only check “can this person sign in?” do not break when finer permissions are added.",
      },
      {
        title: "Lockouts that survive restarts",
        description:
          "Failed logins are counted in PostgreSQL, not in process memory, so a lock still holds across workers and restarts. Time tracking honors manager lockouts from this directory while keeping its own failure counters.",
      },
    ],
    learnings: [
      "A shared personnel model for several internal applications",
      "Read/write permissions without forcing single sign-on",
      "Database-backed rate limiting and account lockout",
    ],
    security:
      "This directory is the account boundary for the other tools. Passwords are bcrypt hashes and have to meet a length and complexity check. The session is an HttpOnly cookie, and state-changing requests also need a CSRF token. Failed logins lock the account, and the counter is stored in the database so a restart does not clear it. In production the database role cannot be a superuser, signing keys are read from secret files so they can be rotated, and responses include hardening headers such as HSTS and a content security policy. A manager only receives the applications they need, as view or edit.",
    cloud: azureNote(),
    screenshots: [],
    screenshotsStatus: "private",
  },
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
];

export const experience = [
  {
    role: "Full-Stack Developer",
    company: "Aluteräs Oy",
    period: "2026",
    description:
      "Full-stack development for a manufacturing company: planning, quality control, time tracking, and user management. Deployed the apps to Azure Container Apps in Sweden Central, with images in Azure Container Registry and data in Azure Database for PostgreSQL.",
  },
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
