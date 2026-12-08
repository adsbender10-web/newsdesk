import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingPage, PAGE_SIZE } from "@/components/pages/ListingPage";
import { sections } from "@/config/site";
import { getStoriesBySection } from "@/lib/content";

export const dynamicParams = false;

export async function generateStaticParams() {
  const all = await Promise.all(
    sections.map(async ({ slug }) => {
      const pages = Math.ceil((await getStoriesBySection(slug)).length / PAGE_SIZE);
      return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ section: slug, page: String(i + 2) }));
    }),
  );
  return all.flat();
}

type Props = { params: Promise<{ section: string; page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, page } = await params;
  const name = sections.find((s) => s.slug === section)?.name;
  return name ? { title: `${name}, page ${page}` } : {};
}

export default async function SectionOlderPage({ params }: Props) {
  const { section, page } = await params;
  const found = sections.find((s) => s.slug === section);
  if (!found) notFound();
  return (
    <ListingPage
      title={found.name}
      stories={await getStoriesBySection(found.slug)}
      page={Number(page)}
      basePath={`/${found.slug}`}
    />
  );
}
