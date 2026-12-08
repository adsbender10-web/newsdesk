/**
 * Pure queries over a list of stories. They have no data source of their own,
 * so the sample data and (from P3) the database can share them in tests.
 */
import type { Story } from "./types";

export function newestFirst(stories: Story[]): Story[] {
  return [...stories].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function storyHref(story: Pick<Story, "slug" | "type">): string {
  if (story.type === "live") return `/live/${story.slug}`;
  if (story.type === "video") return `/video/${story.slug}`;
  return `/story/${story.slug}`;
}

export function searchStories(
  stories: Story[],
  query: string,
  filters: { section?: string; since?: string } = {},
): Story[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const since = filters.since ? Date.parse(`${filters.since}T00:00:00+05:30`) : NaN;

  return newestFirst(stories)
    .filter((s) => !filters.section || s.section === filters.section)
    .filter((s) => Number.isNaN(since) || Date.parse(s.publishedAt) >= since)
    .map((story) => {
      const headline = story.headline.toLowerCase();
      const rest = [
        story.standfirst,
        ...story.body.map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "")),
      ]
        .join(" ")
        .toLowerCase();
      const matchesAll = terms.every((t) => headline.includes(t) || rest.includes(t));
      const score = terms.filter((t) => headline.includes(t)).length;
      return { story, matchesAll, score };
    })
    .filter((r) => r.matchesAll)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.story);
}

export function relatedStories(stories: Story[], story: Story, limit = 4): Story[] {
  return newestFirst(stories)
    .filter((s) => s.slug !== story.slug && !s.sponsor)
    .map((s) => ({
      s,
      score:
        s.topicSlugs.filter((t) => story.topicSlugs.includes(t)).length * 2 +
        (s.section === story.section ? 1 : 0),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.s);
}

export function paginate<T>(items: T[], page: number, size: number) {
  const pages = Math.max(1, Math.ceil(items.length / size));
  return { pages, items: items.slice((page - 1) * size, page * size) };
}
