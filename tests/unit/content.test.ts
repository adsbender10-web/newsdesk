import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sections } from "@/config/site";
import { SAMPLE_PREFIX } from "@/content/sample/build";
import { homeConfig } from "@/content/sample/home";
import { images } from "@/content/sample/images";
import { authors, topics } from "@/content/sample/people";
import { featureStories } from "@/content/sample/stories-features";
import { newsStories } from "@/content/sample/stories-news";

const stories = [...newsStories, ...featureStories];
const slugs = new Set(stories.map((s) => s.slug));
const imageIds = new Set(images.map((i) => i.id));

describe("sample content", () => {
  it("has unique slugs", () => {
    expect(slugs.size).toBe(stories.length);
  });

  it("covers every section and story type", () => {
    for (const s of sections) expect(stories.some((x) => x.section === s.slug), s.slug).toBe(true);
    const types = ["news", "breaking", "live", "explainer", "analysis", "opinion", "photo", "video"];
    for (const type of types) expect(stories.some((x) => x.type === type), type).toBe(true);
  });

  it.each(stories.map((s) => [s.slug, s] as const))("%s is complete", (_slug, story) => {
    expect(story.headline.startsWith(SAMPLE_PREFIX)).toBe(true);
    expect(story.sources.length).toBeGreaterThan(0);
    expect(story.authorSlugs.every((a) => authors.some((x) => x.slug === a))).toBe(true);
    expect(story.topicSlugs.every((t) => topics.some((x) => x.slug === t))).toBe(true);
    expect(imageIds.has(story.imageId)).toBe(true);
    for (const block of story.body) {
      if (block.type === "image") expect(imageIds.has(block.imageId)).toBe(true);
    }
    expect(Date.parse(story.publishedAt)).not.toBeNaN();
    expect(Date.parse(story.updatedAt)).toBeGreaterThanOrEqual(Date.parse(story.publishedAt));
    // A change after publication must leave a record.
    expect(story.revisions.at(-1)?.at).toBe(story.updatedAt);
    expect(story.live !== undefined).toBe(story.type === "live");
    expect(story.video !== undefined).toBe(story.type === "video");
  });

  it("points the home page only at real stories", () => {
    const referenced = [
      homeConfig.leadSlug,
      ...homeConfig.secondarySlugs,
      ...homeConfig.mostReadSlugs,
      homeConfig.breaking!.storySlug,
    ];
    for (const slug of referenced) expect(slugs.has(slug), slug).toBe(true);
    expect(homeConfig.breaking!.text.startsWith(SAMPLE_PREFIX)).toBe(true);
  });

  it("has a file for every image", () => {
    for (const image of images) expect(existsSync(`public${image.src}`), image.src).toBe(true);
  });
});
