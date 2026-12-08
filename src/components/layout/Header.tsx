import Link from "next/link";
import { site } from "@/config/site";
import { getBreaking, getStory } from "@/lib/content";
import { storyHref } from "@/lib/content/queries";
import { formatTime } from "@/lib/date";
import { SectionNav } from "./SectionNav";
import { ThemeToggle } from "./ThemeToggle";

const tool = "inline-flex min-h-11 items-center px-2 text-sm font-semibold hover:underline";

export async function Header() {
  const breaking = await getBreaking();
  const target = breaking ? await getStory(breaking.storySlug) : undefined;

  return (
    <>
      <header className="border-b border-ink">
        <p className="bg-surface px-4 py-1 text-center text-xs text-muted">
          Preview: every story, person and place is invented.
        </p>
        <div className="wrap flex flex-wrap items-center justify-between gap-x-3">
          <Link href="/" className="py-2 font-serif text-[1.7rem] font-black tracking-tight md:text-4xl">
            {site.name}
          </Link>
          {/* On phones, Latest, Video and Log in sit in the strip below. */}
          <nav aria-label="Tools" className="-mr-2 flex items-center">
            <Link href="/latest" className={`${tool} max-sm:!hidden`}>
              Latest
            </Link>
            <Link href="/video" className={`${tool} max-sm:!hidden`}>
              Video
            </Link>
            <Link href="/search" className={tool}>
              Search
            </Link>
            <Link href="/saved" className={tool}>
              Saved
            </Link>
            <Link href="/login" className={`${tool} max-sm:!hidden`}>
              Log in
            </Link>
            <ThemeToggle className={tool} />
          </nav>
        </div>
        <SectionNav />
      </header>
      {breaking && target && (
        <aside aria-label="Breaking news" className="bg-alert-bg text-white">
          <p className="wrap flex flex-wrap items-baseline gap-x-3 py-2 leading-snug">
            <strong className="text-sm">Breaking</strong>
            <Link href={storyHref(target)} className="headline-link font-semibold max-sm:order-last max-sm:w-full">
              {breaking.text}
            </Link>
            <time dateTime={breaking.at} className="text-sm">
              {formatTime(breaking.at)} IST
            </time>
          </p>
        </aside>
      )}
    </>
  );
}
