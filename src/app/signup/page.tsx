import type { Metadata } from "next";
import Link from "next/link";
import { Field, PreviewForm, TextPage } from "@/components/pages/Page";

export const metadata: Metadata = { title: "Sign up", robots: { index: false } };

export default function SignupPage() {
  return (
    <TextPage title="Create an account">
      <PreviewForm notice="Accounts are switched off in this preview. Do not enter a real password." submit="Create account">
        <Field label="Name" name="name" autoComplete="name" />
        <Field label="Email address" name="email" type="email" autoComplete="email" />
        <Field label="Password" name="password" type="password" autoComplete="new-password" />
      </PreviewForm>
      <p className="text-base">
        Already registered?{" "}
        <Link href="/login" className="text-link">
          Log in
        </Link>
      </p>
    </TextPage>
  );
}
