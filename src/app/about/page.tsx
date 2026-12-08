import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/pages/Page";
import { site } from "@/config/site";
import { getAuthors } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const authors = await getAuthors();
  return (
    <TextPage title="About" draft>
      <p>
        {site.name} is a placeholder name for a national news site. This preview shows how the newsroom will
        publish. Its stories and staff are invented.
      </p>
      <h2>Who publishes it</h2>
      <p>[To be filled: legal name of the publisher, ownership, registered address.]</p>
      <h2>Newsroom (invented)</h2>
      <ul>
        {authors.map((a) => (
          <li key={a.slug}>
            <Link href={`/author/${a.slug}`} className="text-link">
              {a.name}
            </Link>
            , {a.role.toLowerCase()}
          </li>
        ))}
      </ul>
    </TextPage>
  );
}
