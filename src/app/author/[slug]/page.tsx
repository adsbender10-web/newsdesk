import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingPage } from "@/components/pages/ListingPage";
import { getAuthors, getStoriesByAuthor } from "@/lib/content";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAuthors()).map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const author = (await getAuthors()).find((a) => a.slug === slug);
  return author ? { title: author.name, description: author.role } : {};
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const author = (await getAuthors()).find((a) => a.slug === slug);
  if (!author) notFound();
  return (
    <ListingPage
      title={author.name}
      intro={`${author.role}. ${author.bio}`}
      stories={await getStoriesByAuthor(slug)}
    />
  );
}
