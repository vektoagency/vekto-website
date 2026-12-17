import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  IBM_Plex_Mono,
  Comic_Neue,
  Space_Grotesk,
  Onest,
  Balsamiq_Sans,
} from "next/font/google";
import clipsData from "../../data/bunny-clips.json";
import DemoClient, { type DemoLang, type DemoOffer, type WorkClip } from "./DemoClient";

// /d/<slug> — a private demo page for one prospect.
//
// Nothing about the prospect lives in this repo (it is public). Each page is
// one JSON file in the vekto-demos Vercel Blob store, written by
// vekto-outreach/reply_kit/new_page.js next to the compressed clip and its
// poster. Slugs carry a random suffix, there is no index file, and listing
// the store needs the read-write token, so a page can only be found by
// someone who was sent its link. The route is noindex (metadata here plus
// the X-Robots-Tag header in next.config.ts), disallowed in robots.ts and
// absent from sitemap.ts.

export const dynamic = "force-dynamic";

const pixelMono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
  variable: "--f-pixel",
  display: "swap",
});
const comicLat = Comic_Neue({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--f-comic-lat",
  display: "swap",
});
const displayLat = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
  variable: "--f-display-lat",
  display: "swap",
});
const displayCyr = Onest({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--f-display-cyr",
  display: "swap",
});
const comicCyr = Balsamiq_Sans({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "700"],
  variable: "--f-comic-cyr",
  display: "swap",
});

type Entry = {
  brand: string;
  clip: string;
  poster: string;
  lang: DemoLang;
  offer: DemoOffer;
  line?: string;
  email?: string;
  portfolio?: string[];
};

const SLUG_RE = /^[a-z0-9][a-z0-9-]{2,79}$/;
const LANGS: DemoLang[] = ["en", "bg", "de"];
const DEFAULT_EMAIL = "vektoagency@gmail.com";
const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i;

// Three public portfolio clips per language. The US set matches the proof
// line (Ethan's, DUSQ) plus an English PARFEN UGC spot.
const DEFAULT_WORK: Record<DemoLang, string[]> = {
  en: ["ethans-pre-workout", "dusq-4", "parfen-script-7-en"],
  de: ["ethans-pre-workout", "dusq-4", "parfen-script-7-en"],
  bg: ["parfen-script-7", "gourmet-2", "beme-script-9"],
};

type RawClip = {
  id: string;
  brand?: string;
  thumbnail?: string;
  previewMp4?: string;
};

function blobBase(): string | null {
  const base = process.env.DEMO_BLOB_BASE?.trim().replace(/\/+$/, "");
  return base && /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/.test(base)
    ? base
    : null;
}

async function loadEntry(slug: string): Promise<Entry | null> {
  if (!SLUG_RE.test(slug)) return null;
  const base = blobBase();
  if (!base) return null;
  let raw: unknown;
  try {
    const res = await fetch(`${base}/d/${slug}.json`, { cache: "no-store" });
    if (!res.ok) return null;
    raw = await res.json();
  } catch {
    return null;
  }
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const fromStore = (u: unknown) =>
    typeof u === "string" && u.startsWith(`${base}/`) ? u : null;
  const clip = fromStore(r.clip);
  const poster = fromStore(r.poster);
  const brand = typeof r.brand === "string" ? r.brand.trim().slice(0, 80) : "";
  if (!clip || !poster || !brand) return null;
  const lang = LANGS.includes(r.lang as DemoLang) ? (r.lang as DemoLang) : "en";
  const offer: DemoOffer = r.offer === "us" || r.offer === "eur" ? r.offer : lang === "en" ? "us" : "eur";
  return {
    brand,
    clip,
    poster,
    lang,
    offer,
    line: typeof r.line === "string" && r.line.trim() ? r.line.trim().slice(0, 240) : undefined,
    email: typeof r.email === "string" && EMAIL_RE.test(r.email) ? r.email : undefined,
    portfolio: Array.isArray(r.portfolio)
      ? r.portfolio.filter((x): x is string => typeof x === "string").slice(0, 3)
      : undefined,
  };
}

function workClips(ids: string[]): WorkClip[] {
  const all = (clipsData as { clips: RawClip[] }).clips;
  const out: WorkClip[] = [];
  for (const id of ids) {
    const c = all.find((x) => x.id === id);
    if (c?.thumbnail && c.previewMp4 && c.brand) {
      out.push({ id: c.id, brand: c.brand, poster: c.thumbnail, src: c.previewMp4 });
    }
  }
  return out;
}

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = await loadEntry(slug);
  const robots = { index: false, follow: false, nocache: true };
  if (!entry) return { title: "VEKTO", robots };
  const title =
    entry.lang === "bg"
      ? `${entry.brand} · демо от VEKTO`
      : entry.lang === "de"
        ? `${entry.brand} · Demo von VEKTO`
        : `${entry.brand} · demo by VEKTO`;
  return {
    title,
    robots,
    openGraph: { title, images: [{ url: entry.poster }] },
  };
}

export default async function DemoPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const entry = await loadEntry(slug);
  if (!entry) notFound();

  // ?lang=bg|en|de overrides the language stored with the page.
  const q = (await searchParams).lang;
  const lang = typeof q === "string" && LANGS.includes(q as DemoLang) ? (q as DemoLang) : entry.lang;

  const ids = entry.portfolio && entry.portfolio.length ? entry.portfolio : DEFAULT_WORK[lang];
  let work = workClips(ids);
  if (work.length < 3) work = workClips(DEFAULT_WORK[lang]);

  return (
    <DemoClient
      fontClass={[
        pixelMono.variable,
        comicLat.variable,
        displayLat.variable,
        comicCyr.variable,
        displayCyr.variable,
      ].join(" ")}
      lang={lang}
      offer={entry.offer}
      brand={entry.brand}
      clip={entry.clip}
      poster={entry.poster}
      line={entry.line}
      email={entry.email ?? DEFAULT_EMAIL}
      work={work}
    />
  );
}
