import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SIGNUP_RESULT_SLUGS, statusFromSlug } from "@/features/waitlist/signup-result-paths";
import { WaitlistResult } from "@/features/waitlist/waitlist-result";

export function generateStaticParams() {
  return Object.values(SIGNUP_RESULT_SLUGS).map((status) => ({ status }));
}

export const dynamicParams = false;

export const metadata: Metadata = {
  title: "Inscription · La v2 se prépare · Yanis HARRAT",
  robots: { index: false },
};

export default async function SignupResult({ params }: PageProps<"/signup/[status]">) {
  const { status: slug } = await params;
  const status = statusFromSlug(slug);
  if (!status) notFound();

  return <WaitlistResult status={status} />;
}
