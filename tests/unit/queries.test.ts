import { describe, expect, it } from "vitest";
import { parseBlock, story } from "@/content/sample/build";
import { newestFirst, paginate, relatedStories, searchStories, storyHref } from "@/lib/content/queries";
import { formatDateTime, formatShort } from "@/lib/date";

const make = (slug: string, headline: string, publishedAt: string, extra = {}) =>
  story({
    slug,
    headline,
    publishedAt,
    type: "news",
    section: "india",
    standfirst: "About water.",
    author: "a",
    imageId: "tap",
    body: ["Body text."],
    sources: ["x"],
    ...extra,
  });

const older = make("older", "River levels", "2026-12-01 10:00", { topics: ["water"] });
const newer = make("newer", "Metro opens", "2026-12-05 10:00", { topics: ["water"] });
const paid = make("paid", "River tours", "2026-12-06 10:00", { sponsor: "Someone", topics: ["water"] });

describe("dates", () => {
  it("shows India time whatever the server's zone", () => {
    expect(formatDateTime("2026-12-07T20:30:00Z")).toBe("8 Dec 2026, 2:00 am IST");
    expect(formatShort("2026-12-07T12:10:00+05:30")).toBe("7 Dec, 12:10 pm");
  });
});

describe("queries", () => {
  it("orders newest first", () => {
    expect(newestFirst([older, newer]).map((s) => s.slug)).toEqual(["newer", "older"]);
  });

  it("builds a path by story type", () => {
    expect(storyHref({ slug: "x", type: "live" })).toBe("/live/x");
    expect(storyHref({ slug: "x", type: "video" })).toBe("/video/x");
    expect(storyHref({ slug: "x", type: "opinion" })).toBe("/story/x");
  });

  it("searches headlines before body text and applies filters", () => {
    const all = [older, newer];
    expect(searchStories(all, "river")[0].slug).toBe("older");
    expect(searchStories(all, "water").length).toBe(2);
    expect(searchStories(all, "water", { since: "2026-12-04" }).map((s) => s.slug)).toEqual(["newer"]);
    expect(searchStories(all, "water", { section: "world" })).toEqual([]);
    expect(searchStories(all, "   ")).toEqual([]);
  });

  it("never recommends sponsored content", () => {
    expect(relatedStories([older, newer, paid], older).map((s) => s.slug)).toEqual(["newer"]);
  });

  it("paginates", () => {
    expect(paginate([1, 2, 3], 2, 2)).toEqual({ pages: 2, items: [3] });
  });
});

describe("corrections", () => {
  it("moves the updated time and records the change", () => {
    const corrected = make("c", "C", "2026-12-01 10:00", { correction: ["2026-12-02 09:00", "Fixed."] });
    expect(corrected.updatedAt).toBe("2026-12-02T09:00:00+05:30");
    expect(corrected.revisions.map((r) => r.summary)).toEqual(["First published.", "Correction added."]);
  });
});

describe("body shorthand", () => {
  it("reads each block type", () => {
    expect(parseBlock("## Title")).toEqual({ type: "h2", text: "Title" });
    expect(parseBlock("> Hello | A")).toEqual({ type: "quote", text: "Hello", attribution: "A" });
    expect(parseBlock("- a;; b")).toEqual({ type: "list", items: ["a", "b"] });
    expect(parseBlock("![tap] Water")).toEqual({ type: "image", imageId: "tap", caption: "Water" });
    expect(parseBlock("Plain")).toEqual({ type: "p", text: "Plain" });
  });
});
