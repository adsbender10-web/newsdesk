import type { Metadata } from "next";
import { SearchForm } from "@/components/pages/SearchForm";
import { StoryList } from "@/components/story/lists";
import { getStories } from "@/lib/content";
import { searchStories } from "@/lib/content/queries";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = first(params.q).trim().slice(0, 100);
  const section = first(params.section);
  const since = /^\d{4}-\d{2}-\d{2}$/.test(first(params.since)) ? first(params.since) : "";
  const results = q ? searchStories(await getStories(), q, { section, since }) : [];

  return (
    <div className="max-w-3xl">
      <h1 className="mb-4 border-b-2 border-ink pb-2 font-serif text-3xl font-bold">Search</h1>
      <SearchForm q={q} section={section} since={since} />
      {q && (
        <>
          <p className="mt-5 text-sm text-muted" role="status">
            {results.length} {results.length === 1 ? "story" : "stories"} for “{q}”
          </p>
          <StoryList stories={results} showSection />
        </>
      )}
    </div>
  );
}
