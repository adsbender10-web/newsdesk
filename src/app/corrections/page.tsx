import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/pages/Page";
import { getStories } from "@/lib/content";
import { storyHref } from "@/lib/content/queries";
import { formatDateTime } from "@/lib/date";

export const metadata: Metadata = { title: "Corrections" };

export default async function CorrectionsPage() {
  const corrections = (await getStories())
    .flatMap((story) => story.corrections.map((correction) => ({ story, ...correction })))
    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at));

  return (
    <TextPage title="Corrections">
      <p>
        When we get a fact wrong we say so on the story and list it here. Published stories are not changed
        without a record.
      </p>
      <ul className="!list-none !space-y-4 !pl-0">
        {corrections.map((c) => (
          <li key={`${c.story.slug}-${c.at}`} className="border-t border-rule pt-3">
            <p className="text-sm text-muted">
              <time dateTime={c.at}>{formatDateTime(c.at)}</time>
            </p>
            <Link href={storyHref(c.story)} className="headline-link font-serif font-bold">
              {c.story.headline}
            </Link>
            <p className="text-base">{c.text}</p>
          </li>
        ))}
      </ul>
    </TextPage>
  );
}
