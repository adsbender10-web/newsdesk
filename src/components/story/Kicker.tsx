import { sections } from "@/config/site";
import type { Story } from "@/lib/content/types";

/** The words above a headline that say what kind of piece this is. */
export function storyLabels(story: Story): { text: string; tone: "alert" | "plain" | "boxed" }[] {
  const labels: { text: string; tone: "alert" | "plain" | "boxed" }[] = [];
  if (story.sponsor) labels.push({ text: "Sponsored", tone: "boxed" });
  if (story.type === "opinion") labels.push({ text: "Opinion", tone: "boxed" });
  if (story.type === "analysis") labels.push({ text: "Analysis", tone: "boxed" });
  if (story.type === "explainer") labels.push({ text: "Explainer", tone: "plain" });
  if (story.type === "breaking") labels.push({ text: "Breaking", tone: "alert" });
  if (story.type === "live")
    labels.push({ text: story.live?.status === "live" ? "Live" : "Live blog", tone: "alert" });
  if (story.type === "video") labels.push({ text: "Video", tone: "plain" });
  if (story.type === "photo") labels.push({ text: "Photos", tone: "plain" });
  return labels;
}

const tones = {
  alert: "text-alert",
  plain: "text-link",
  boxed: "border border-ink px-1",
};

export function Kicker({ story, showSection = false }: { story: Story; showSection?: boolean }) {
  const labels = storyLabels(story);
  const section = sections.find((s) => s.slug === story.section)?.name;
  // "Opinion" and "Explainers" sections would only repeat the label.
  const sectionName =
    showSection && story.section !== "opinion" && story.section !== "explainers" ? section : null;
  if (!sectionName && labels.length === 0) return null;

  return (
    <p className="mb-1 flex flex-wrap items-center gap-x-2 text-xs font-bold">
      {labels.map((l) => (
        <span key={l.text} className={tones[l.tone]}>
          {l.text}
        </span>
      ))}
      {sectionName && <span className="text-muted">{sectionName}</span>}
    </p>
  );
}
