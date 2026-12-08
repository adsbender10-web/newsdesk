import type { Metadata } from "next";
import { TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Confirm your subscription", robots: { index: false } };

export default function ConfirmPage() {
  return (
    <TextPage title="Confirm your subscription">
      <p>Confirmation links will work once the newsletter is switched on. Nothing has been subscribed.</p>
    </TextPage>
  );
}
