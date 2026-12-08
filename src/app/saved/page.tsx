import type { Metadata } from "next";
import { SavedList } from "./SavedList";

export const metadata: Metadata = { title: "Saved stories", robots: { index: false } };

export default function SavedPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="border-b-2 border-ink pb-2 font-serif text-3xl font-bold">Saved stories</h1>
      <p className="mt-2 text-sm text-muted">Kept in this browser only. Account syncing comes later.</p>
      <SavedList />
    </div>
  );
}
