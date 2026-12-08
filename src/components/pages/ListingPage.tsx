import Link from "next/link";
import { LatestFeed, MostRead, StoryList } from "@/components/story/lists";
import { getMostRead } from "@/lib/content";
import { paginate } from "@/lib/content/queries";
import type { Story } from "@/lib/content/types";
import { formatDate } from "@/lib/date";

export const PAGE_SIZE = 20;

interface Props {
  title: string;
  intro?: string;
  stories: Story[];
  page?: number;
  /** Path of page one; later pages live at `${basePath}/page/n`. */
  basePath?: string;
  /** Show time-stamped headlines grouped by day instead of summaries. */
  byDay?: boolean;
  feedLabel?: boolean;
}

function groupByDay(stories: Story[]) {
  const days = new Map<string, Story[]>();
  for (const story of stories) {
    const day = formatDate(story.publishedAt);
    days.set(day, [...(days.get(day) ?? []), story]);
  }
  return [...days];
}

export async function ListingPage({ title, intro, stories, page = 1, basePath, byDay }: Props) {
  const { items, pages } = paginate(stories, page, PAGE_SIZE);
  const mostRead = await getMostRead();
  const pageHref = (n: number) => (n === 1 ? basePath! : `${basePath}/page/${n}`);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <h1 className="border-b-2 border-ink pb-2 font-serif text-3xl font-bold">
          {title}
          {page > 1 && <span className="text-muted">, page {page}</span>}
        </h1>
        {intro && <p className="mt-2 text-muted">{intro}</p>}

        {items.length === 0 && <p className="py-6">No stories here yet.</p>}

        {byDay ? (
          groupByDay(items).map(([day, group]) => (
            <section key={day} className="mt-5">
              <h2 className="border-b border-rule pb-1 text-sm font-bold">{day}</h2>
              <LatestFeed stories={group} />
            </section>
          ))
        ) : (
          <StoryList stories={items} />
        )}

        {basePath && pages > 1 && (
          <nav aria-label="Pages" className="mt-6 flex items-center justify-between border-t border-rule pt-3 text-sm">
            {page > 1 ? (
              <Link href={pageHref(page - 1)} className="text-link py-2">
                Newer stories
              </Link>
            ) : (
              <span />
            )}
            <span className="text-muted">
              Page {page} of {pages}
            </span>
            {page < pages ? (
              <Link href={pageHref(page + 1)} className="text-link py-2">
                Older stories
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </div>
      <aside aria-labelledby="most-read" className="lg:col-span-4">
        <h2 id="most-read" className="section-title">
          Most read
        </h2>
        <MostRead stories={mostRead} />
      </aside>
    </div>
  );
}
