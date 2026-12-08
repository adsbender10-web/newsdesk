import type { Metadata } from "next";
import { Field, PreviewForm, TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <TextPage title="Contact">
      <ul>
        <li>News tips: [email to be added]</li>
        <li>Corrections: [email to be added]</li>
        <li>Postal address: [to be added]</li>
      </ul>
      <PreviewForm notice="This form cannot send yet." submit="Send message">
        <Field label="Name" name="name" autoComplete="name" />
        <Field label="Email address" name="email" type="email" autoComplete="email" />
        <Field label="Message" name="message" type="textarea" />
      </PreviewForm>
    </TextPage>
  );
}
