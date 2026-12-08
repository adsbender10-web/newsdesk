import Link from "next/link";
import { storyHref } from "@/lib/content/queries";
import type { Story } from "@/lib/content/types";
import { formatDate, formatTime } from "@/lib/date";
import { StoryItem } from "./StoryItem";

export function StoryList({ stories, showSection }: { stories: Story[]; showSection?: boolean }) {
  return (
    <ul className="divide-y divide-rule">
      {stories.map((story) => (
        <li key={story.slug}>
          <StoryItem story={story} as="h2" thumb standfirst byline showSection={showSection} />
        </li>
      ))}
    </ul>
  );
}

/** Time-stamped headlines. `rail` puts the time above, for narrow columns. */
export function LatestFeed({ stories, rail }: { stories: Story[]; rail?: boolean }) {
  return (
    <ol className="divide-y divide-rule">
      {stories.map((story) => (
        <li key={story.slug} className={`flex gap-x-3 py-2.5 ${rail ? "lg:flex-col" : ""}`}>
          <time
            dateTime={story.publishedAt}
            className={`w-[4.5rem] shrink-0 pt-0.5 text-xs text-muted ${rail ? "lg:flex lg:w-auto lg:gap-x-2" : ""}`}
          >
            <span className="block font-bold text-ink">{formatTime(story.publishedAt)}</span>
            {formatDate(story.publishedAt).replace(/ \d{4}$/, "")}
          </time>
          <Link href={storyHref(story)} className="headline-link font-serif leading-snug">
            {story.headline}
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function MostRead({ stories }: { stories: Story[] }) {
  return (
    <ol className="divide-y divide-rule">
      {stories.map((story, index) => (
        <li key={story.slug} className="flex gap-3 py-2.5">
          <span aria-hidden="true" className="w-6 shrink-0 font-serif text-2xl font-bold text-muted">
            {index + 1}
          </span>
          <Link href={storyHref(story)} className="headline-link font-serif leading-snug">
            {story.headline}
          </Link>
        </li>
      ))}
    </ol>
  );
}
