import type { Metadata } from "next";
import { ListingPage, PAGE_SIZE } from "@/components/pages/ListingPage";
import { getStories } from "@/lib/content";

export const dynamicParams = false;

async function latest() {
  return (await getStories()).filter((s) => !s.sponsor);
}

export async function generateStaticParams() {
  const pages = Math.ceil((await latest()).length / PAGE_SIZE);
  return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ page: String(i + 2) }));
}

export const metadata: Metadata = { title: "Latest" };

export default async function LatestOlderPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  return <ListingPage title="Latest" stories={await latest()} page={Number(page)} basePath="/latest" byDay />;
}
