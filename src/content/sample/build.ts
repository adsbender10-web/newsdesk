import type { Block, Story } from "@/lib/content/types";

export const SAMPLE_PREFIX = "[Sample]";

/**
 * Body shorthand:
 *   "## Heading"            subheading
 *   "> Words | Speaker"     quotation
 *   "- one;; two"           list
 *   "![imageId] Caption"    inline photograph
 */
export function parseBlock(line: string): Block {
  if (line.startsWith("## ")) return { type: "h2", text: line.slice(3) };
  if (line.startsWith("> ")) {
    const [text, attribution = ""] = line.slice(2).split(" | ");
    return { type: "quote", text, attribution };
  }
  if (line.startsWith("- ")) return { type: "list", items: line.slice(2).split(";; ") };
  const image = /^!\[([a-z0-9-]+)\] (.+)$/.exec(line);
  if (image) return { type: "image", imageId: image[1], caption: image[2] };
  return { type: "p", text: line };
}

type Input = Omit<
  Story,
  "body" | "updatedAt" | "revisions" | "corrections" | "authorSlugs" | "topicSlugs" | "sources"
> & {
  author: string;
  topics?: string[];
  body: string[];
  sources: string[];
  updates?: [at: string, summary: string][];
  correction?: [at: string, text: string];
};

/** "2026-12-07 18:40" in India Standard Time to an ISO string. */
export function ist(value: string): string {
  return `${value.replace(" ", "T")}:00+05:30`;
}

export function story(input: Input): Story {
  const { author, topics = [], body, sources, updates = [], correction, ...rest } = input;
  const publishedAt = ist(rest.publishedAt);
  const revisions = [
    { at: publishedAt, summary: "First published." },
    ...updates.map(([at, summary]) => ({ at: ist(at), summary })),
  ];
  const corrections = correction ? [{ at: ist(correction[0]), text: correction[1] }] : [];
  if (correction) revisions.push({ at: ist(correction[0]), summary: "Correction added." });
  revisions.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));

  return {
    ...rest,
    headline: `${SAMPLE_PREFIX} ${rest.headline}`,
    authorSlugs: [author],
    topicSlugs: topics,
    publishedAt,
    updatedAt: revisions[revisions.length - 1].at,
    body: body.map(parseBlock),
    sources: sources.map((label) => ({ label: `${label} (invented)` })),
    revisions,
    corrections,
  };
}
