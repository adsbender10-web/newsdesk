import Link from "next/link";
import { getAuthorsFor } from "@/lib/content";
import { storyHref } from "@/lib/content/queries";
import type { Story } from "@/lib/content/types";
import { formatShort } from "@/lib/date";
import { Kicker } from "./Kicker";
import { Photo } from "./Photo";

interface Props {
  story: Story;
  thumb?: boolean;
  standfirst?: boolean;
  showSection?: boolean;
  byline?: boolean;
  as?: "h2" | "h3";
}

export function StoryItem({ story, thumb, standfirst, showSection, byline, as: Heading = "h3" }: Props) {
  return (
    <article className="flex gap-3 py-3">
      <div className="min-w-0 flex-1">
        <Kicker story={story} showSection={showSection} />
        <Heading className="font-serif text-lg font-semibold leading-snug">
          <Link href={storyHref(story)} className="headline-link">
            {story.headline}
          </Link>
        </Heading>
        {standfirst && <p className="mt-1 text-[0.95rem] leading-snug text-muted">{story.standfirst}</p>}
        <p className="mt-1 text-xs text-muted">
          {byline && <>{getAuthorsFor(story).map((a) => a.name).join(", ")} · </>}
          <time dateTime={story.publishedAt}>{formatShort(story.publishedAt)}</time>
        </p>
      </div>
      {thumb && (
        <div className="w-24 shrink-0 sm:w-32">
          <Photo imageId={story.imageId} sizes="128px" decorative className="aspect-4/3" />
        </div>
      )}
    </article>
  );
}
