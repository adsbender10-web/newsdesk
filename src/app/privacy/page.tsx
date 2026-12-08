import type { Metadata } from "next";
import { TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy" draft>
      <h2>What this preview stores</h2>
      <p>
        Your theme choice and saved stories stay in your own browser. The preview has no accounts, analytics or
        advertising, and its forms send nothing. The hosting provider may keep ordinary server logs.
      </p>
      <h2>What the full site is planned to store</h2>
      <ul>
        <li>For accounts: name, email address, a hashed password and sign-in sessions.</li>
        <li>For the newsletter: email address and the time you confirmed it.</li>
        <li>Counts of story views, without a profile of who read them.</li>
      </ul>
      <h2>Your choices</h2>
      <p>[To be filled by a lawyer: access, correction, deletion, complaints, retention periods and where data is held.]</p>
    </TextPage>
  );
}
