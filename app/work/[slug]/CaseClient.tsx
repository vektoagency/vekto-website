"use client";

import Link from "next/link";
import { useLang } from "../../i18n/LangProvider";
import { NAMED_CASES, type NamedCase } from "../cases";
import CaseVideos from "./CaseVideos";

const UI = {
  bg: {
    back: "Всички резултати",
    eyebrow: "Казус",
    proofTitle: "Екранът от рекламния акаунт",
    proofNote: "Meta Ads Manager, целият период до 11.12.2026. Реален екран, без редакция на числата.",
    videosTitle: "Рекламите",
    videosSub: "Видеата, които направихме и пуснахме за този бизнес.",
    real: "Реално заснето",
    more: "Още резултати",
    ctaTitle: "Искаш ли същото за твоя бизнес?",
    ctaBtn: "Запази безплатен разговор",
  },
  en: {
    back: "All results",
    eyebrow: "Case study",
    proofTitle: "The ad account screen",
    proofNote: "Meta Ads Manager, the full period up to 11 Dec 2026. A real screen, numbers untouched.",
    videosTitle: "The ads",
    videosSub: "The videos we made and ran for this business.",
    real: "Filmed for real",
    more: "More results",
    ctaTitle: "Want the same for your business?",
    ctaBtn: "Book a free call",
  },
  de: {
    back: "Alle Ergebnisse",
    eyebrow: "Case Study",
    proofTitle: "Der Screen aus dem Werbekonto",
    proofNote: "Meta Ads Manager, gesamter Zeitraum bis 11.12.2026. Ein echter Screen, Zahlen unverändert.",
    videosTitle: "Die Anzeigen",
    videosSub: "Die Videos, die wir für dieses Unternehmen gemacht und geschaltet haben.",
    real: "Echt gedreht",
    more: "Weitere Ergebnisse",
    ctaTitle: "Möchten Sie das Gleiche für Ihr Unternehmen?",
    ctaBtn: "Kostenloses Gespräch buchen",
  },
};

const label = "font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-[#f4f4f4]/60";

export default function CaseClient({ slug }: { slug: string }) {
  const { lang } = useLang();
  const t = UI[lang];
  const cs = NAMED_CASES.find((c) => c.slug === slug) as NamedCase;
  const others = NAMED_CASES.filter((c) => c.slug !== slug);

  return (
    <main className="bg-[#080808] text-[#f4f4f4]">
      {/* Hero */}
      <section className="px-5 md:px-6 pt-28 md:pt-36 pb-12 md:pb-16">
        <div className="max-w-6xl mx-auto">
          <Link href="/portfolio#cases" className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#f4f4f4]/60 hover:text-white transition-colors mb-10">
            <span aria-hidden>←</span> {t.back}
          </Link>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cs.logo} alt={cs.brand} className="h-14 md:h-20 w-auto max-w-[70%] object-contain object-left mb-8" />
          <p className={`${label} mb-4`}>
            {t.eyebrow} · {cs.category[lang]}
          </p>
          <h1 className="font-black text-[34px] sm:text-[46px] md:text-[64px] leading-[1.02] tracking-[-0.02em] max-w-4xl text-balance mb-6">
            {cs.headline[lang]}
          </h1>
          <p className="text-[#a8a8a8] text-[16px] md:text-[19px] leading-relaxed max-w-2xl">{cs.sub[lang]}</p>
        </div>
      </section>

      {/* Numbers */}
      <section className="px-5 md:px-6 border-y-2 border-[#f4f4f4]/15">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {cs.stats.map((s, i) => (
            <div
              key={s.label.en}
              className={`py-7 md:py-10 px-2 md:px-6 ${i % 2 === 1 ? "border-l-2" : ""} ${i === 2 ? "md:border-l-2" : ""} ${i >= 2 ? "border-t-2 md:border-t-0" : ""} border-[#f4f4f4]/15`}
            >
              <div className="font-black text-[30px] sm:text-[38px] md:text-[48px] leading-none tabular-nums tracking-[-0.02em] mb-2">
                {s.value[lang]}
              </div>
              <div className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-[#f4f4f4]/55">
                {s.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story + proof */}
      <section className="px-5 md:px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.15fr] gap-12 md:gap-16 items-start">
          <div className="min-w-0">
            <p className={`${label} mb-6`}>{cs.storyTitle[lang]}</p>
            <ol className="flex flex-col gap-6">
              {cs.story.map((p, i) => (
                <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-3">
                  <span className="font-mono text-[13px] font-bold tabular-nums text-[#f4f4f4]/45 pt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[16px] md:text-[17px] leading-relaxed text-[#d6d6d6]">{p[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure className="min-w-0">
            <p className={`${label} mb-6`}>{t.proofTitle}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cs.screenshot}
              alt={`${cs.brand} — Meta Ads Manager`}
              width={1945}
              height={1296}
              loading="lazy"
              className="w-full h-auto border-2 border-[#f4f4f4]/30 bg-white"
              style={{ boxShadow: "8px 8px 0 0 #2a2a2a" }}
            />
            <figcaption className="mt-5 text-[13px] leading-relaxed text-[#8a8a8a]">{t.proofNote}</figcaption>
          </figure>
        </div>
      </section>

      {/* The ads */}
      <section className="px-5 md:px-6 pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-black uppercase text-[26px] md:text-[40px] leading-none tracking-[-0.02em] mb-3">{t.videosTitle}</h2>
          <p className="text-[#8a8a8a] text-[15px] mb-8 md:mb-10">{t.videosSub}</p>
          <CaseVideos videos={cs.videos} lang={lang} realLabel={t.real} />
        </div>
      </section>

      {/* Other cases */}
      <section className="px-5 md:px-6 py-14 md:py-20 border-t-2 border-[#f4f4f4]/15">
        <div className="max-w-6xl mx-auto">
          <p className={`${label} mb-6`}>{t.more}</p>
          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/work/${o.slug}`}
                className="group flex items-center gap-5 border-2 border-[#f4f4f4]/25 bg-[#111] p-5 md:p-6 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                style={{ boxShadow: "6px 6px 0 0 #2a2a2a" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.logo} alt={o.brand} className="h-10 md:h-12 w-24 md:w-28 object-contain object-left shrink-0" />
                <span className="min-w-0 font-bold text-[15px] md:text-[16px] leading-snug text-balance">{o.headline[lang]}</span>
                <span aria-hidden className="ml-auto font-mono text-[#f4f4f4]/50 group-hover:text-white">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 md:px-6 py-20 md:py-28 border-t-2 border-[#f4f4f4]/15 text-center">
        <h2 className="font-black text-[28px] md:text-[44px] leading-[1.05] tracking-[-0.02em] mb-8 text-balance max-w-3xl mx-auto">
          {t.ctaTitle}
        </h2>
        <Link
          href="/start"
          className="inline-block bg-[#f4f4f4] text-black font-black uppercase tracking-[0.12em] text-[13px] md:text-[14px] px-8 md:px-10 py-4 border-2 border-[#f4f4f4] hover:bg-white transition-colors"
          style={{ boxShadow: "6px 6px 0 0 #3a3a3a" }}
        >
          {t.ctaBtn}
        </Link>
      </section>
    </main>
  );
}
