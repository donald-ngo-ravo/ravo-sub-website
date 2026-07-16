import { notFound } from "next/navigation";
import { SubPage } from "../DebonairSite";

const SUBPAGE_SLUGS = [
  "menus",
  "events",
  "about-us",
  "contact-us",
  "influencers",
  "private-events",
  "join-our-team",
  "refund-policy",
  "privacy-policy",
  "cookie-policy",
  "terms-of-service",
  "contact-info",
] as const;

export function generateStaticParams() {
  return SUBPAGE_SLUGS.map((slug) => ({ slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!SUBPAGE_SLUGS.some((item) => item === slug)) {
    notFound();
  }

  return <SubPage slug={slug} />;
}
