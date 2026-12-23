import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OG_IMAGE } from "../../lib/og";
import { NICHES, getNiche } from "../niches";
import StartShell from "../StartShell";

// /start/<niche> — the same /start form behind a headline that repeats
// one Meta ad's hook. Ad traffic only, so the pages stay out of search
// (the canonical funnel is /start).
export const dynamicParams = false;

export function generateStaticParams() {
  return NICHES.map((n) => ({ niche: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ niche: string }> }): Promise<Metadata> {
  const { niche } = await params;
  const nc = getNiche(niche);
  if (!nc) return {};
  const title = `${nc.h1[0].en} ${nc.h1[1].en} — VEKTO`;
  const description =
    "A free 30-minute call about your ads. Fill in the form and a person gets in touch within 24 hours.";
  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: "/start" },
    openGraph: { images: [OG_IMAGE], title, description },
  };
}

export default async function StartNichePage({ params }: { params: Promise<{ niche: string }> }) {
  const { niche } = await params;
  if (!getNiche(niche)) notFound();
  return <StartShell niche={niche} />;
}
