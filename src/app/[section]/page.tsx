import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingPage } from "@/components/pages/ListingPage";
import { sections } from "@/config/site";
import { getStoriesBySection } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.slug }));
}

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const found = sections.find((s) => s.slug === section);
  return found ? { title: found.name, description: `${found.name}: latest stories.` } : {};
}

export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  const found = sections.find((s) => s.slug === section);
  if (!found) notFound();
  return (
    <ListingPage
      title={found.name}
      stories={await getStoriesBySection(found.slug)}
      basePath={`/${found.slug}`}
    />
  );
}
