"use client";

import { useState } from "react";
import { toggleSaved, useSaved, type SavedStory } from "@/lib/saved";

export function SaveButton({ story }: { story: SavedStory }) {
  const saved = useSaved().some((s) => s.slug === story.slug);
  const [failed, setFailed] = useState(false);

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        aria-pressed={saved}
        onClick={() => setFailed(!toggleSaved(story))}
        className="min-h-11 border border-rule px-3 text-sm font-semibold hover:border-ink aria-pressed:border-ink aria-pressed:bg-surface"
      >
        {saved ? "Saved" : "Save story"}
      </button>
      <span role="status" className="text-sm text-alert">
        {failed ? "Your browser blocked saving." : ""}
      </span>
    </span>
  );
}
