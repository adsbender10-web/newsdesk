/** Vercel provides this during a build; it is the project's own address. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Everything brand-specific lives here. "Newsdesk" is a placeholder name. */
export const site = {
  name: "Newsdesk",
  tagline: "News, explained plainly",
  description: "National news, analysis and explainers.",
  locale: "en-IN",
  url: process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  /** Search engines stay out unless this is switched on deliberately. */
  allowIndexing: process.env.ALLOW_INDEXING === "true",
} as const;

export const sections = [
  { slug: "india", name: "India" },
  { slug: "world", name: "World" },
  { slug: "business", name: "Business" },
  { slug: "technology", name: "Technology" },
  { slug: "politics", name: "Politics" },
  { slug: "sports", name: "Sports" },
  { slug: "entertainment", name: "Entertainment" },
  { slug: "explainers", name: "Explainers" },
  { slug: "opinion", name: "Opinion" },
] as const;

export type SectionSlug = (typeof sections)[number]["slug"];

export const policyLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/corrections", label: "Corrections" },
  { href: "/editorial-policy", label: "Editorial policy" },
  { href: "/grievance", label: "Grievance redressal" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;
