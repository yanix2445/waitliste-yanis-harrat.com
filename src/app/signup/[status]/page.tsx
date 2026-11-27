import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OUTCOME_COPY } from "@/features/waitlist/signup-outcome";
import { SIGNUP_RESULT_SLUGS, statusFromSlug } from "@/features/waitlist/signup-result-paths";
import { WaitlistResult } from "@/features/waitlist/waitlist-result";

export function generateStaticParams() {
  return Object.values(SIGNUP_RESULT_SLUGS).map((status) => ({ status }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/signup/[status]">): Promise<Metadata> {
  const { status: slug } = await params;
  const status = statusFromSlug(slug);
  const title = status ? OUTCOME_COPY[status].title.replace(/\.$/, "") : "Inscription";

  return {
    title: `${title} · Liste d'invités v2`,
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function SignupResult({ params }: PageProps<"/signup/[status]">) {
  const { status: slug } = await params;
  const status = statusFromSlug(slug);
  if (!status) notFound();

  return <WaitlistResult status={status} />;
}
