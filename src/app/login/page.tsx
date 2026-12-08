import type { Metadata } from "next";
import Link from "next/link";
import { Field, PreviewForm, TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default function LoginPage() {
  return (
    <TextPage title="Log in">
      <PreviewForm notice="Accounts are switched off in this preview. Do not enter a real password." submit="Log in">
        <Field label="Email address" name="email" type="email" autoComplete="email" />
        <Field label="Password" name="password" type="password" autoComplete="current-password" />
      </PreviewForm>
      <p className="text-base">
        New here?{" "}
        <Link href="/signup" className="text-link">
          Create an account
        </Link>
      </p>
    </TextPage>
  );
}
