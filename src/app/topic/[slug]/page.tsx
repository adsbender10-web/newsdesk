import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingPage } from "@/components/pages/ListingPage";
import { getStoriesByTopic, getTopics } from "@/lib/content";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getTopics()).map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = (await getTopics()).find((t) => t.slug === slug);
  return topic ? { title: topic.name, description: topic.description } : {};
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = (await getTopics()).find((t) => t.slug === slug);
  if (!topic) notFound();
  return <ListingPage title={topic.name} intro={topic.description} stories={await getStoriesByTopic(slug)} />;
}
