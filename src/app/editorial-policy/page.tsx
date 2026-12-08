import type { Metadata } from "next";
import { TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Editorial policy" };

export default function EditorialPolicyPage() {
  return (
    <TextPage title="Editorial policy" draft>
      <h2>Accuracy and sources</h2>
      <p>Every story names its sources. Where a source cannot be named, an editor must know who it is and the story must say why.</p>
      <h2>Review</h2>
      <p>No one approves their own work. A second person reads every story before it is published.</p>
      <h2>Labels</h2>
      <ul>
        <li>News reports what happened.</li>
        <li>Analysis interprets it, using stated evidence.</li>
        <li>Opinion argues a view, which belongs to the writer.</li>
        <li>Sponsored content is paid for. The newsroom does not write it.</li>
      </ul>
      <h2>Corrections and updates</h2>
      <p>Factual errors are corrected with a visible note. Each story keeps a dated history of its changes.</p>
      <h2>Independence</h2>
      <p>[To be filled: gifts, conflicts of interest, funding disclosure.]</p>
    </TextPage>
  );
}
