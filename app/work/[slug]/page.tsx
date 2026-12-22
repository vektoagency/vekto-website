import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import SiteHeader from "../../components/SiteHeader";
import { OG_IMAGE } from "../../lib/og";
import { NAMED_CASES, getNamedCase } from "../cases";
import CaseClient from "./CaseClient";

const Footer = dynamic(() => import("../../components/Footer"));

// /work/<slug> — one named case study with the real Ads Manager numbers,
// the screen they come from and the ads we made. /work/menscare keeps its
// own static page; that route wins over this one.
export const dynamicParams = false;

export function generateStaticParams() {
  return NAMED_CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getNamedCase(slug);
  if (!cs) return {};
  const title = `${cs.brand} — VEKTO case study`;
  return {
    title,
    description: cs.headline.en,
    openGraph: { images: [OG_IMAGE], title, description: cs.headline.en, type: "article" },
  };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getNamedCase(slug)) notFound();
  return (
    <>
      <SiteHeader />
      <CaseClient slug={slug} />
      <Footer />
    </>
  );
}
