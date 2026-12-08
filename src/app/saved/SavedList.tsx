"use client";

import Link from "next/link";
import { formatShort } from "@/lib/date";
import { toggleSaved, useSaved } from "@/lib/saved";

export function SavedList() {
  const saved = useSaved();
  if (saved.length === 0) {
    return <p className="py-5">Nothing saved yet. Use “Save story” on any article.</p>;
  }
  return (
    <ul className="divide-y divide-rule">
      {saved.map((story) => (
        <li key={story.slug} className="flex items-start justify-between gap-3 py-3">
          <div>
            <Link href={story.href} className="headline-link font-serif text-lg font-semibold leading-snug">
              {story.headline}
            </Link>
            <p className="mt-1 text-xs text-muted">{formatShort(story.publishedAt)}</p>
          </div>
          <button
            type="button"
            onClick={() => toggleSaved(story)}
            className="min-h-11 shrink-0 border border-rule px-3 text-sm hover:border-ink"
          >
            Remove<span className="sr-only"> {story.headline}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
