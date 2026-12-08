import type { Metadata } from "next";
import { Field, PreviewForm, TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Newsletter" };

export default function NewsletterPage() {
  return (
    <TextPage title="Morning newsletter">
      <p>The main stories each morning. We will email you a link to confirm, and every issue has an unsubscribe link.</p>
      <PreviewForm notice="Sign-ups are switched off in this preview." submit="Subscribe">
        <Field label="Email address" name="email" type="email" autoComplete="email" />
      </PreviewForm>
    </TextPage>
  );
}
