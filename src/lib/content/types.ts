import type { SectionSlug } from "@/config/site";

export type StoryType =
  | "news"
  | "breaking"
  | "live"
  | "explainer"
  | "analysis"
  | "opinion"
  | "photo"
  | "video";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; attribution: string }
  | { type: "list"; items: string[] }
  | { type: "image"; imageId: string; caption: string };

export interface ImageAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
}

export interface Source {
  label: string;
  url?: string;
}

/** One entry in the public history of a story. */
export interface Revision {
  at: string;
  summary: string;
}

export interface Correction {
  at: string;
  text: string;
}

export interface LiveUpdate {
  id: string;
  at: string;
  title: string;
  body: string;
  authorSlug: string;
}

export interface Story {
  slug: string;
  type: StoryType;
  section: SectionSlug;
  headline: string;
  standfirst: string;
  authorSlugs: string[];
  topicSlugs: string[];
  publishedAt: string;
  updatedAt: string;
  imageId: string;
  body: Block[];
  sources: Source[];
  revisions: Revision[];
  corrections: Correction[];
  sponsor?: string;
  live?: { status: "live" | "ended"; keyPoints: string[]; updates: LiveUpdate[] };
  video?: { durationSeconds: number };
}

export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
}

export interface Topic {
  slug: string;
  name: string;
  description: string;
}

export interface BreakingItem {
  text: string;
  storySlug: string;
  at: string;
}

export interface HomeConfig {
  leadSlug: string;
  secondarySlugs: string[];
  blockSections: SectionSlug[];
  mostReadSlugs: string[];
  breaking: BreakingItem | null;
}
