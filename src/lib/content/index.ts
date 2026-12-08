/**
 * The only door pages use to reach content. P1 has one source, the invented
 * sample data. P3 adds a database source behind these same functions.
 */
import "server-only";
import { homeConfig } from "@/content/sample/home";
import { images } from "@/content/sample/images";
import { authors, topics } from "@/content/sample/people";
import { featureStories } from "@/content/sample/stories-features";
import { newsStories } from "@/content/sample/stories-news";
import { newestFirst } from "./queries";
import type { Author, ImageAsset, Story, Topic } from "./types";

const stories = newestFirst([...newsStories, ...featureStories]);

export async function getStories(): Promise<Story[]> {
  return stories;
}

export async function getStory(slug: string): Promise<Story | undefined> {
  return stories.find((s) => s.slug === slug);
}

export async function getStoriesBySection(section: string): Promise<Story[]> {
  return stories.filter((s) => s.section === section);
}

export async function getStoriesByTopic(topic: string): Promise<Story[]> {
  return stories.filter((s) => s.topicSlugs.includes(topic));
}

export async function getStoriesByAuthor(author: string): Promise<Story[]> {
  return stories.filter((s) => s.authorSlugs.includes(author));
}

export async function getAuthors(): Promise<Author[]> {
  return authors;
}

export async function getTopics(): Promise<Topic[]> {
  return topics;
}

export function getImage(id: string): ImageAsset {
  const image = images.find((i) => i.id === id);
  if (!image) throw new Error(`Unknown image: ${id}`);
  return image;
}

export function getAuthorsFor(story: Story): Author[] {
  return story.authorSlugs.flatMap((slug) => authors.find((a) => a.slug === slug) ?? []);
}

export function getAuthorName(slug: string): string {
  return authors.find((a) => a.slug === slug)?.name ?? "Staff";
}

export async function getBreaking() {
  return homeConfig.breaking;
}

function pick(slugs: string[]): Story[] {
  return slugs.flatMap((slug) => stories.find((s) => s.slug === slug) ?? []);
}

export async function getMostRead(): Promise<Story[]> {
  return pick(homeConfig.mostReadSlugs);
}

export async function getHome() {
  const [lead] = pick([homeConfig.leadSlug]);
  const secondary = pick(homeConfig.secondarySlugs);
  const used = new Set([lead.slug, ...secondary.map((s) => s.slug)]);
  const blocks = homeConfig.blockSections.map((section) => ({
    section,
    stories: stories.filter((s) => s.section === section && !used.has(s.slug)).slice(0, 4),
  }));
  return {
    lead,
    secondary,
    latest: stories.filter((s) => !s.sponsor).slice(0, 12),
    blocks: blocks.filter((b) => b.stories.length > 0),
    mostRead: await getMostRead(),
  };
}
