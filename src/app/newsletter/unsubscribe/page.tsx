import type { Metadata } from "next";
import { TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Unsubscribe", robots: { index: false } };

export default function UnsubscribePage() {
  return (
    <TextPage title="Unsubscribe">
      <p>Unsubscribe links will work once the newsletter is switched on. No addresses are stored in this preview.</p>
    </TextPage>
  );
}
