import Link from "next/link";
import { Kicker } from "@/components/story/Kicker";
import { LatestFeed, MostRead } from "@/components/story/lists";
import { Photo } from "@/components/story/Photo";
import { StoryItem } from "@/components/story/StoryItem";
import { sections, site } from "@/config/site";
import { getAuthorsFor, getHome } from "@/lib/content";
import { storyHref } from "@/lib/content/queries";
import { formatShort } from "@/lib/date";

export default async function HomePage() {
  const { lead, secondary, latest, blocks, mostRead } = await getHome();

  return (
    <>
      <h1 className="sr-only">{site.name}: top stories</h1>

      <div className="grid gap-x-7 gap-y-8 md:grid-cols-12">
        <article className="md:col-span-8 lg:col-span-6">
          <Kicker story={lead} showSection />
          <h2 className="font-serif text-[1.85rem] font-bold leading-[1.12] md:text-[2.35rem]">
            <Link href={storyHref(lead)} className="headline-link">
              {lead.headline}
            </Link>
          </h2>
          <p className="mt-2 text-lg leading-snug text-muted">{lead.standfirst}</p>
          <p className="mt-1.5 text-xs text-muted">
            {getAuthorsFor(lead)
              .map((a) => a.name)
              .join(", ")}{" "}
            · <time dateTime={lead.publishedAt}>{formatShort(lead.publishedAt)}</time>
          </p>
          <div className="mt-3">
            <Photo imageId={lead.imageId} sizes="(min-width: 1024px) 580px, (min-width: 768px) 62vw, 100vw" priority />
          </div>
        </article>

        <section aria-label="More top stories" className="md:col-span-4 lg:col-span-3 lg:border-l lg:border-rule lg:pl-6">
          <ul className="divide-y divide-rule border-t border-rule md:border-t-0">
            {secondary.map((story) => (
              <li key={story.slug}>
                <StoryItem story={story} standfirst showSection />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="latest" className="md:col-span-12 lg:col-span-3 lg:border-l lg:border-rule lg:pl-6">
          <h2 id="latest" className="section-title">
            <Link href="/latest" className="headline-link">
              Latest
            </Link>
          </h2>
          <LatestFeed stories={latest.slice(0, 8)} rail />
          <p className="pt-2 text-sm">
            <Link href="/latest" className="text-link">
              All latest stories
            </Link>
          </p>
        </section>
      </div>

      <div className="mt-10 grid gap-x-7 gap-y-10 lg:grid-cols-12">
        <div className="grid content-start gap-x-7 gap-y-8 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
          {blocks.map((block) => {
            const name = sections.find((s) => s.slug === block.section)!.name;
            const [first, ...rest] = block.stories;
            return (
              <section key={block.section} aria-labelledby={`block-${block.section}`}>
                <h2 id={`block-${block.section}`} className="section-title">
                  <Link href={`/${block.section}`} className="headline-link">
                    {name}
                  </Link>
                </h2>
                <Photo imageId={first.imageId} sizes="(min-width: 1024px) 270px, (min-width: 640px) 46vw, 100vw" decorative />
                <StoryItem story={first} />
                <ul className="divide-y divide-rule border-t border-rule">
                  {rest.map((story) => (
                    <li key={story.slug}>
                      <StoryItem story={story} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
        <section aria-labelledby="most-read" className="lg:col-span-3 lg:border-l lg:border-rule lg:pl-6">
          <h2 id="most-read" className="section-title">
            Most read
          </h2>
          <MostRead stories={mostRead} />
        </section>
      </div>
    </>
  );
}
