import type { Metadata } from "next";
import { ListingPage } from "@/components/pages/ListingPage";
import { getStories } from "@/lib/content";

export const metadata: Metadata = { title: "Latest" };

export default async function LatestPage() {
  const stories = (await getStories()).filter((s) => !s.sponsor);
  return <ListingPage title="Latest" intro="All stories, newest first. Times are IST." stories={stories} basePath="/latest" byDay />;
}
