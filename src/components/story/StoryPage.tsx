import Link from "next/link";
import { sections, site } from "@/config/site";
import { getAuthorName, getAuthorsFor, getImage, getStories, getTopics } from "@/lib/content";
import { relatedStories, storyHref } from "@/lib/content/queries";
import type { Block, Story } from "@/lib/content/types";
import { formatDateTime, formatTime } from "@/lib/date";
import { Kicker } from "./Kicker";
import { Photo } from "./Photo";
import { SaveButton } from "./SaveButton";
import { StoryItem } from "./StoryItem";

function BodyBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="pt-2 font-serif text-2xl font-bold leading-tight">{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="border-l-4 border-ink pl-4">
          <p>“{block.text}”</p>
          <footer className="mt-1 font-sans text-sm text-muted">{block.attribution}</footer>
        </blockquote>
      );
    case "list":
      return (
        <ul className="list-disc space-y-2 pl-6">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure>
          <Photo imageId={block.imageId} sizes="(min-width: 768px) 680px, 100vw" />
          <figcaption className="mt-1.5 font-sans text-sm text-muted">
            {block.caption} Illustrative photo. {getImage(block.imageId).credit}.
          </figcaption>
        </figure>
      );
    default:
      return <p>{block.text}</p>;
  }
}

function LiveUpdates({ story }: { story: Story }) {
  const live = story.live!;
  return (
    <>
      <section aria-labelledby="key-points" className="my-5 bg-surface p-4">
        <h2 id="key-points" className="font-bold">
          Key points
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {live.keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="updates">
        <h2 id="updates" className="section-title">
          Updates, newest first
        </h2>
        <ol>
          {live.updates.map((update) => (
            <li key={update.id} id={update.id} className="border-b border-rule py-4">
              <p className="text-sm font-bold">
                <a href={`#${update.id}`} className="hover:underline">
                  <time dateTime={update.at}>{formatTime(update.at)} IST</time>
                </a>
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold leading-snug">{update.title}</h3>
              <p className="mt-1.5 font-serif text-lg leading-relaxed">{update.body}</p>
              <p className="mt-1 text-sm text-muted">{getAuthorName(update.authorSlug)}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function VideoFrame({ story }: { story: Story }) {
  const seconds = story.video!.durationSeconds;
  return (
    <figure className="my-5">
      <div className="relative">
        <Photo imageId={story.imageId} sizes="(min-width: 768px) 680px, 100vw" priority />
        <p className="absolute inset-x-0 bottom-0 bg-black/80 px-3 py-2 text-sm text-white">
          No video file in this preview. Length {Math.floor(seconds / 60)}:
          {String(seconds % 60).padStart(2, "0")}
        </p>
      </div>
    </figure>
  );
}

export async function StoryPage({ story }: { story: Story }) {
  const authors = getAuthorsFor(story);
  const allTopics = await getTopics();
  const topics = allTopics.filter((t) => story.topicSlugs.includes(t.slug));
  const related = relatedStories(await getStories(), story);
  const section = sections.find((s) => s.slug === story.section)!;
  const image = getImage(story.imageId);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: story.headline,
    description: story.standfirst,
    datePublished: story.publishedAt,
    dateModified: story.updatedAt,
    author: authors.map((a) => ({ "@type": "Person", name: a.name, url: `${site.url}/author/${a.slug}` })),
    publisher: { "@type": "Organization", name: site.name },
    image: [`${site.url}${image.src}`],
    mainEntityOfPage: `${site.url}${storyHref(story)}`,
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,42.5rem)_minmax(0,1fr)]">
      <article>
        {/* "<" is escaped so story text can never close the script element. */}
        {!story.sponsor && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
        )}
        <p className="mb-2 text-sm">
          <Link href={`/${section.slug}`} className="text-link">
            {section.name}
          </Link>
        </p>
        {story.sponsor && (
          <p className="mb-3 border-2 border-ink p-3 text-sm font-semibold">
            Sponsored content, paid for by {story.sponsor}. The newsroom had no part in it.
          </p>
        )}
        <Kicker story={story} />
        <h1 className="font-serif text-[1.9rem] font-bold leading-[1.15] md:text-[2.5rem]">
          {story.headline}
        </h1>
        <p className="mt-3 text-lg leading-snug text-muted md:text-xl">{story.standfirst}</p>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-y border-rule py-3">
          <div className="text-sm">
            <p className="font-bold">
              By{" "}
              {authors.map((a, i) => (
                <span key={a.slug}>
                  {i > 0 && ", "}
                  <Link href={`/author/${a.slug}`} className="text-link">
                    {a.name}
                  </Link>
                </span>
              ))}
            </p>
            <p className="text-muted">
              Published <time dateTime={story.publishedAt}>{formatDateTime(story.publishedAt)}</time>
            </p>
            <p className="text-muted">
              Updated <time dateTime={story.updatedAt}>{formatDateTime(story.updatedAt)}</time>
            </p>
          </div>
          <SaveButton
            story={{
              slug: story.slug,
              href: storyHref(story),
              headline: story.headline,
              publishedAt: story.publishedAt,
            }}
          />
        </div>

        {story.corrections.map((c) => (
          <aside key={c.at} aria-label="Correction" className="mt-4 border-l-4 border-alert bg-surface p-3">
            <p className="text-sm font-bold">
              Correction, <time dateTime={c.at}>{formatDateTime(c.at)}</time>
            </p>
            <p className="mt-1 text-sm">{c.text}</p>
          </aside>
        ))}

        {story.type === "video" ? (
          <VideoFrame story={story} />
        ) : (
          <figure className="my-5">
            <Photo imageId={story.imageId} sizes="(min-width: 768px) 680px, 100vw" priority />
            <figcaption className="mt-1.5 text-sm text-muted">
              Illustrative photo. {image.credit}.
            </figcaption>
          </figure>
        )}

        <div className="prose-story font-serif text-[1.15rem] leading-[1.65]">
          {story.body.map((block, i) => (
            <BodyBlock key={i} block={block} />
          ))}
        </div>

        {story.live && <LiveUpdates story={story} />}

        <section aria-labelledby="sources" className="mt-8">
          <h2 id="sources" className="section-title">
            Sources
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {story.sources.map((s) => (
              <li key={s.label}>{s.label}</li>
            ))}
          </ul>
        </section>

        <details className="mt-5 border-y border-rule py-1 text-sm">
          <summary className="flex min-h-11 cursor-pointer items-center font-bold">
            Revision history ({story.revisions.length})
          </summary>
          <ol className="space-y-2 pb-3">
            {story.revisions.map((r) => (
              <li key={`${r.at}-${r.summary}`}>
                <time dateTime={r.at} className="text-muted">
                  {formatDateTime(r.at)}
                </time>
                <br />
                {r.summary}
              </li>
            ))}
          </ol>
        </details>

        {topics.length > 0 && (
          <nav aria-label="Topics" className="mt-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-bold">Topics</span>
            {topics.map((t) => (
              <Link
                key={t.slug}
                href={`/topic/${t.slug}`}
                className="inline-flex min-h-11 items-center border border-rule px-3 hover:border-ink"
              >
                {t.name}
              </Link>
            ))}
          </nav>
        )}
        <p className="mt-4 text-sm">
          Seen a mistake?{" "}
          <Link href="/contact" className="text-link">
            Tell us
          </Link>
          .
        </p>
      </article>

      {related.length > 0 && (
        <aside aria-labelledby="related">
          <h2 id="related" className="section-title">
            Related
          </h2>
          <ul className="divide-y divide-rule">
            {related.map((s) => (
              <li key={s.slug}>
                <StoryItem story={s} thumb showSection />
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}
