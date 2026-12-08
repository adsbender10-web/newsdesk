import type { Metadata } from "next";
import { TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <TextPage title="Terms of use" draft>
      <h2>This preview</h2>
      <p>Everything here is invented for testing. Do not rely on it or republish it as news.</p>
      <h2>To be written with a lawyer</h2>
      <ul>
        <li>Who may use the site and on what conditions</li>
        <li>Copyright and permitted quoting</li>
        <li>Accounts and suspension</li>
        <li>Liability, governing law and courts</li>
      </ul>
    </TextPage>
  );
}
