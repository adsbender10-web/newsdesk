import Link from "next/link";
import { policyLinks, sections, site } from "@/config/site";

const link = "inline-block py-1.5 hover:underline";

export function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-ink">
      <div className="wrap grid gap-6 py-8 text-sm sm:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-black">{site.name}</p>
          <p className="mt-2 text-muted">All content in this preview is invented.</p>
          <p className="mt-3">
            <Link href="/newsletter" className="text-link">
              Get the morning newsletter
            </Link>
          </p>
        </div>
        <nav aria-label="Sections in footer">
          <h2 className="mb-1 font-bold">Sections</h2>
          <ul className="grid grid-cols-2 gap-x-4">
            {sections.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className={link}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="About this site">
          <h2 className="mb-1 font-bold">The newsroom</h2>
          <ul>
            {policyLinks.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={link}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
