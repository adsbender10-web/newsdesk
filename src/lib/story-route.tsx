import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryPage } from "@/components/story/StoryPage";
import { getAuthorsFor, getImage, getStories, getStory } from "@/lib/content";
import { storyHref } from "@/lib/content/queries";
import type { Story } from "@/lib/content/types";

type Props = { params: Promise<{ slug: string }> };

/** Shared by /story, /live and /video, which differ only in which stories they hold. */
export function storyRoute(accepts: (story: Story) => boolean) {
  async function find(params: Props["params"]) {
    const story = await getStory((await params).slug);
    return story && accepts(story) ? story : undefined;
  }

  return {
    async generateStaticParams() {
      return (await getStories()).filter(accepts).map((s) => ({ slug: s.slug }));
    },
    async generateMetadata({ params }: Props): Promise<Metadata> {
      const story = await find(params);
      if (!story) return {};
      return {
        title: story.headline,
        description: story.standfirst,
        alternates: { canonical: storyHref(story) },
        openGraph: {
          type: "article",
          title: story.headline,
          description: story.standfirst,
          url: storyHref(story),
          publishedTime: story.publishedAt,
          modifiedTime: story.updatedAt,
          authors: getAuthorsFor(story).map((a) => a.name),
          images: [getImage(story.imageId).src],
        },
      };
    },
    async Page({ params }: Props) {
      const story = await find(params);
      if (!story) notFound();
      return <StoryPage story={story} />;
    },
  };
}
