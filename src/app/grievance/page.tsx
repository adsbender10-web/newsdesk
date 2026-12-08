import type { Metadata } from "next";
import { Field, PreviewForm, TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Grievance redressal" };

export default function GrievancePage() {
  return (
    <TextPage title="Grievance redressal" draft>
      <p>If you believe something we published breaks our editorial standards or harms you, you can complain.</p>
      <h2>Grievance officer</h2>
      <ul>
        <li>Name: [to be appointed]</li>
        <li>Email: [to be added]</li>
        <li>Address in India: [to be added]</li>
      </ul>
      <h2>What happens next</h2>
      <p>[To be confirmed by a lawyer: time to acknowledge, time to decide, and the self-regulating body a complaint can be taken to.]</p>
      <PreviewForm notice="Complaints cannot be sent from this preview." submit="Submit complaint">
        <Field label="Your name" name="name" autoComplete="name" />
        <Field label="Email address" name="email" type="email" autoComplete="email" />
        <Field label="Address of the story" name="url" type="url" />
        <Field label="Your complaint" name="complaint" type="textarea" />
      </PreviewForm>
    </TextPage>
  );
}
