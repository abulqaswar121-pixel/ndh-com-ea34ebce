/**
 * Home-page institutional content.
 *
 * Copy that the landing page has to state precisely (platform blurbs, roadmap
 * one-liners, trust pillars, FAQs) lives here so the visible page and the
 * JSON-LD structured data can never say different things.
 */
import { Globe, GraduationCap, Headset, Layers, Lock, Server, type LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ *
 * Live platforms
 * ------------------------------------------------------------------ */

export type PlatformGroupId = "all" | "suite" | "tech" | "agri";

export const PLATFORM_GROUPS: { id: PlatformGroupId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "suite", label: "NDH Suite" },
  { id: "tech", label: "Tech & AI" },
  { id: "agri", label: "Agri & Impact" },
];

export type LivePlatformId = "agency" | "academy" | "shopos" | "schoolos" | "farmfund";

export type PlatformGroup = Exclude<PlatformGroupId, "all">;

/** Presentation order used by the Live Platforms grid. */
export const LIVE_PLATFORM_ORDER: LivePlatformId[] = [
  "agency",
  "academy",
  "shopos",
  "schoolos",
  "farmfund",
];

export const PLATFORM_COPY: Record<
  LivePlatformId,
  { group: PlatformGroup; tag: string; blurb: string }
> = {
  agency: {
    group: "tech",
    tag: "Tech & AI",
    blurb: "Custom websites, branding, and full-stack software engineering for businesses.",
  },
  academy: {
    group: "tech",
    tag: "Tech & AI",
    blurb: "Practical tech and AI skills with verifiable digital certificates.",
  },
  shopos: {
    group: "suite",
    tag: "NDH Suite",
    blurb: "All-in-one online storefront operating system on simple monthly or yearly plans.",
  },
  schoolos: {
    group: "suite",
    tag: "NDH Suite",
    blurb:
      "Complete school management: student records, grading, report cards, fees, and parent WhatsApp alerts.",
  },
  farmfund: {
    group: "agri",
    tag: "Agri & Impact",
    blurb:
      "Fund verified agricultural cycles with open expense ledgers and harvest profit sharing.",
  },
};

/* ------------------------------------------------------------------ *
 * Roadmap (in development)
 * ------------------------------------------------------------------ */

export type RoadmapId = "mall" | "cloud" | "express" | "pay" | "travel" | "health" | "foundation";

export const ROADMAP_BADGE = "In Development";

export const ROADMAP_ORDER: RoadmapId[] = [
  "mall",
  "cloud",
  "express",
  "pay",
  "travel",
  "health",
  "foundation",
];

export const ROADMAP_COPY: Record<RoadmapId, string> = {
  mall: "Affiliate and merchant retail marketplace with one trusted checkout.",
  cloud: "Cloud hosting, APIs, and AI workflow compute for growing teams.",
  express: "Logistics and smart delivery coordination from pickup to doorstep.",
  pay: "Unified business payments and cross-border invoicing.",
  travel: "Digital flight booking and travel concierge for business travel.",
  health: "Digital clinic records and healthcare tools for practitioners.",
  foundation: "Tech literacy and youth community empowerment programmes.",
};

/* ------------------------------------------------------------------ *
 * Hero metrics
 * ------------------------------------------------------------------ */

export type HeroMetric = {
  value: string;
  label: string;
  sub: string;
  icon: LucideIcon;
  /** Long values ("Sokoto HQ") need a smaller type step than "60+". */
  wide?: boolean;
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: "5",
    label: "Live Platforms",
    sub: "Production software open today",
    icon: Layers,
  },
  {
    value: "60+",
    label: "Tech & AI Courses",
    sub: "Verifiable digital training",
    icon: GraduationCap,
  },
  {
    value: "Sokoto HQ",
    label: "Global Delivery",
    sub: "Clients worldwide across time zones",
    icon: Globe,
    wide: true,
  },
  {
    value: "24/7",
    label: "Direct Support",
    sub: "Enterprise reliability and engineer support",
    icon: Headset,
  },
];

/* ------------------------------------------------------------------ *
 * Trust & security
 * ------------------------------------------------------------------ */

export const TRUST_PILLARS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Server,
    title: "High Uptime & Cloud Reliability",
    body: "Edge infrastructure and a global CDN keep every NDH platform fast, monitored, and available around the clock.",
  },
  {
    icon: Lock,
    title: "Data Privacy & Security",
    body: "Encryption in transit and at rest, least-privilege access, NDPR compliance, and global data-protection standards built in.",
  },
  {
    icon: Headset,
    title: "Dedicated Engineering Support",
    body: "A rapid-response engineering desk for institutional, enterprise, and partner clients — across time zones.",
  },
];

/* ------------------------------------------------------------------ *
 * FAQ (mirrored in FAQPage structured data)
 * ------------------------------------------------------------------ */

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: "What does NDH do?",
    a: "NDH is a technology venture studio and software holding company. We build and operate business software suites, practical AI tools, and tech academies, and we deliver custom digital engineering for organizations in Nigeria and worldwide.",
  },
  {
    q: "Can I work with NDH outside Nigeria?",
    a: "Yes. Every NDH platform is live 24/7 and open worldwide, and our engineering and support teams deliver for clients across multiple time zones.",
  },
  {
    q: "How do I open a platform?",
    a: "Each live platform runs on its own subdomain — agency.ndhnet.com, academy.ndhnet.com, shopos.ndhnet.com, schoolos.ndhnet.com, and farmfund.ndhnet.com. Use Open Platform in the Live Platforms section.",
  },
  {
    q: "Do you build custom software for companies?",
    a: "Yes. NDH Agency designs and engineers websites, brand systems, full-stack software, and practical AI tools, with one dedicated project manager from brief to launch.",
  },
  {
    q: "How is pricing structured?",
    a: "Business software such as ShopOS and SchoolOS runs on simple monthly or yearly plans. Custom engineering and academy programmes for teams are quoted per engagement, in writing, before work begins.",
  },
  {
    q: "How do I contact NDH directly?",
    a: "Use the Talk to Us form, email contact@ndhnet.com, call +234 810 616 1121, or message us on WhatsApp. Our headquarters is Marmaron Nufawa Western Bye Pass, Sokoto, Nigeria.",
  },
];
