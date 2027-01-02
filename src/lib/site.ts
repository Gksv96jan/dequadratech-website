/**
 * Single source of truth for everything factual about DeQuadraTech.
 * Components import from here — never hard-code emails, services, or claims.
 *
 * OWNER TODO before launch:
 *  - Domain confirmed by owner (dequadratech.com). Set NEXT_PUBLIC_SITE_URL
 *    in the production environment to the same origin.
 *  - Add a real phone number / address only when supplied by the owner.
 *  - Set NEXT_PUBLIC_SITE_URL in .env.local to the production origin.
 */
export const site = {
  name: "DeQuadraTech",
  legalName: "DeQuadraTech",
  // Confirmed by owner: production domain is dequadratech.com.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dequadratech.com",
  email: "business@dequadratech.com",
  tagline: "Four quadrants. One technology partner.",
  // Short version for search results and social previews (keep under ~155 chars).
  metaDescription:
    "DeQuadraTech — managed IT support, cloud, cybersecurity and web development for growing businesses.",
  description:
    "DeQuadraTech designs and builds websites and web apps, runs your cloud and everyday IT support, and keeps everything secure — so technology stops slowing you down.",
  // TODO(owner): fill in when supplied. Footer/social metadata render only when set.
  socials: {
    twitter: null as string | null,
    linkedin: "https://www.linkedin.com/company/dequadratech" as string | null,
  },
  // Business WhatsApp in international format, digits only (no +, spaces,
  // or dashes), supplied by owner. The "Start a conversation" CTAs link here.
  whatsapp: "919111519599" as string | null,
  location: "India · serving clients remotely",
  hours: "Mon–Sat, 9:30–18:30 IST",
} as const;

/** Pre-filled WhatsApp chat link, or null while no number is configured. */
export const whatsappUrl = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      "Hello DeQuadraTech, I need help with my IT or website.",
    )}`
  : null;

export type ServiceId = "managed" | "cloud" | "security" | "build";

export interface Service {
  id: ServiceId;
  /** Quadrant position in the 2x2 brand grid. */
  quadrant: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  tags: string[];
}

export const services: Service[] = [
  {
    id: "managed",
    quadrant: "Support",
    title: "Managed IT & Support",
    short: "Day-to-day IT that just works — helpdesk, maintenance, and someone accountable when something breaks.",
    description:
      "We look after the computers, accounts, networks and software your team uses every day: user support, updates, backups and routine maintenance, handled quietly in the background so your team can focus on its own work.",
    deliverables: [
      "Helpdesk and end-user support",
      "Workstation, laptop and network setup",
      "Microsoft 365 / Google Workspace administration",
      "Patching, updates and backup checks",
      "Onboarding and offboarding of staff accounts",
    ],
    tags: ["Helpdesk", "Microsoft 365", "Google Workspace", "Backups"],
  },
  {
    id: "cloud",
    quadrant: "Infrastructure",
    title: "Cloud & Infrastructure",
    short: "Cloud migration and hosting that is simpler to run and easier to budget for.",
    description:
      "We plan and run the infrastructure behind your tools — cloud servers, email, file storage and business applications — with clear costs, sensible security defaults, and room to grow without rewrites.",
    deliverables: [
      "Cloud migration (AWS, Azure, Google Cloud)",
      "Hosting, domains, DNS and email setup",
      "Remote-access and VPN setup for distributed teams",
      "Cost reviews and right-sizing",
      "Disaster recovery and backup strategy",
    ],
    tags: ["AWS", "Azure", "Google Cloud", "Migration"],
  },
  {
    id: "security",
    quadrant: "Security",
    title: "Cybersecurity",
    short: "Practical protection for your accounts, devices and data — without enterprise theatre.",
    description:
      "We harden the basics that actually get attacked: accounts, email, devices and backups. MFA, endpoint protection, patching discipline and staff guidance, sized for a small or growing business rather than a bank.",
    deliverables: [
      "Security setup and hardening review",
      "Multi-factor authentication and password policy rollout",
      "Endpoint protection and email security",
      "Backup and recovery testing",
      "Staff awareness guidance",
    ],
    tags: ["MFA", "Endpoint protection", "Email security", "Recovery"],
  },
  {
    id: "build",
    quadrant: "Build",
    title: "Web, Apps & Data",
    short: "Websites, web apps and simple data tools — built with modern stacks and made to be maintained.",
    description:
      "From a company website to an internal tool or a customer-facing web app, we design and build in Next.js, React and TypeScript, and wire up the data behind it so the result is something your team can actually run and improve over time.",
    deliverables: [
      "Company websites and landing pages",
      "Web applications and admin dashboards",
      "API integrations (payments, CRM, email, maps)",
      "Data workflows and reporting setup",
      "Performance, accessibility and SEO foundations",
    ],
    tags: ["Next.js", "React", "TypeScript", "APIs"],
  },
];

export const processSteps = [
  {
    title: "Discover",
    text: "We learn what you run today, where it hurts, and what success would actually look like. No slideware — a short, written plan with costs up front.",
  },
  {
    title: "Design",
    text: "We sketch the approach: architecture, tools, timelines and the parts we will not touch. You approve the plan before anything is built or changed.",
  },
  {
    title: "Deliver",
    text: "We build or migrate in small, checkable steps, communicate as we go, and test with your team before anything goes live.",
  },
  {
    title: "Support",
    text: "Launch is the start, not the end. We monitor, patch, back up and improve — and stay reachable when something needs attention.",
  },
] as const;

export const capabilityGroups = [
  {
    service: "Managed IT & Support",
    items: [
      "Microsoft 365 & Google Workspace",
      "Networking & remote access",
      "IT audits & roadmaps",
    ],
  },
  {
    service: "Cloud & Infrastructure",
    items: ["AWS · Azure · Google Cloud", "Backups & disaster recovery", "Node.js APIs"],
  },
  {
    service: "Cybersecurity",
    items: [
      "Endpoint & email security",
      "Web performance & accessibility",
      "Technical SEO foundations",
    ],
  },
  {
    service: "Web, Apps & Data",
    items: ["Next.js & React", "TypeScript", "Tailwind CSS"],
  },
] as const;

/**
 * Measured proof points about this very website (re-verify before editing;
 * last checked January 2027). Deliberately no invented business metrics —
 * if real client/project numbers become available, add them here with source.
 */
export const proofStats = [
  {
    value: "0",
    label: "accessibility violations",
    detail: "WCAG 2.2 AA axe scan, every page",
  },
  {
    value: "0",
    label: "known vulnerabilities",
    detail: "across 447 audited npm dependencies",
  },
  {
    value: "~70 KB",
    label: "homepage HTML",
    detail: "prerendered, served worldwide via CDN",
  },
  {
    value: "6",
    label: "security headers live",
    detail: "CSP, HSTS, frame, MIME, referrer, permissions",
  },
] as const;

export const engagementModels = [
  {
    title: "A project",
    text: "A defined piece of work with a clear finish line — a website launch, a cloud migration, a security cleanup. Fixed scope agreed in writing before we start.",
  },
  {
    title: "Managed IT",
    text: "Ongoing cover for everyday technology: support, maintenance, backups and security basics, for a predictable monthly arrangement.",
  },
  {
    title: "A retained partner",
    text: "A named technical partner for a growing company — regular reviews, a roadmap, and someone to call before decisions get expensive.",
  },
] as const;

export const faqs = [
  {
    question: "What size of company do you work with?",
    answer:
      "Mostly small and growing businesses — teams where technology matters every day but a full-time IT hire does not yet make sense. If your needs are larger or highly specialised, we will say so plainly and help you find the right fit instead of overselling.",
  },
  {
    question: "Where are you based, and how do we work together?",
    answer:
      "We are based in India and work with clients remotely. Day-to-day support, cloud work and development all happen over proven remote tooling, with scheduled calls and written summaries so nothing depends on being in the same room.",
  },
  {
    question: "Can you take over from our current IT person or vendor?",
    answer:
      "Yes. We start with an audit of what exists — accounts, devices, licences, backups and contracts — then agree a handover plan so nothing is dropped in the switch. You keep ownership of your accounts and data throughout.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on scope, which is why we quote in writing before work starts. Projects are scoped and priced up front; managed arrangements are a predictable monthly fee based on the number of users and devices. You will never get a surprise invoice for work you did not approve.",
  },
  {
    question: "We already have a website / infrastructure. Can you improve it?",
    answer:
      "Absolutely — most engagements start this way. We review what you have, fix what is urgent, and improve in small steps. You do not need to rebuild everything to get value.",
  },
  {
    question: "What happens if something breaks urgently?",
    answer:
      "Managed clients get a clear contact route and response targets agreed in your plan. We will always tell you honestly what we can cover and when, rather than promising 24/7 cover we do not staff.",
  },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
