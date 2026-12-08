import type { Metadata } from "next";
import { SearchForm } from "@/components/pages/SearchForm";
import { LatestFeed } from "@/components/story/lists";
import { getStories } from "@/lib/content";

export const metadata: Metadata = { title: "Page not found" };

export default async function NotFound() {
  const latest = (await getStories()).filter((s) => !s.sponsor).slice(0, 6);
  return (
    <div className="max-w-3xl">
      <h1 className="font-serif text-3xl font-bold">Page not found</h1>
      <p className="mb-5 mt-2 text-muted">The address may be mistyped, or the page may have moved.</p>
      <SearchForm />
      <h2 className="section-title mt-8">Latest stories</h2>
      <LatestFeed stories={latest} />
    </div>
  );
}
