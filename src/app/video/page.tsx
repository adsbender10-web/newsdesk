import type { Metadata } from "next";
import { ListingPage } from "@/components/pages/ListingPage";
import { getStories } from "@/lib/content";

export const metadata: Metadata = { title: "Video" };

export default async function VideoPage() {
  return <ListingPage title="Video" stories={(await getStories()).filter((s) => s.type === "video")} />;
}
