"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sections } from "@/config/site";

const latest = { slug: "latest", name: "Latest", phoneOnly: true };
const extra = [
  { slug: "video", name: "Video", phoneOnly: true },
  { slug: "login", name: "Log in", phoneOnly: true },
];
const items = [latest, ...sections.map((s) => ({ ...s, phoneOnly: false })), ...extra];

export function SectionNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Sections" className="border-t border-rule">
      <ul className="wrap flex gap-x-5 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
        {items.map((item) => {
          const current = pathname === `/${item.slug}` || pathname.startsWith(`/${item.slug}/`);
          return (
            <li key={item.slug} className={item.phoneOnly ? "sm:hidden" : undefined}>
              <Link
                href={`/${item.slug}`}
                aria-current={current ? "page" : undefined}
                className="inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-semibold hover:border-rule aria-[current=page]:border-ink"
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
