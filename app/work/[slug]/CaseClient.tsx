"use client";

import Link from "next/link";
import { useLang } from "../../i18n/LangProvider";
import { NAMED_CASES, type NamedCase } from "../cases";
import CaseVideos from "./CaseVideos";

const UI = {
  bg: {
    back: "Всички резултати",
    eyebrow: "Казус",
    steps: ["Задачата", "Какво направихме", "Резултатът"],
    source: "Meta Ads Manager · до 11.12.2026",
    proofTitle: "Екранът от рекламния акаунт",
    proofNote: "Целият период до 11.12.2026. Числата не са редактирани.",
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
    steps: ["The problem", "What we did", "The result"],
    source: "Meta Ads Manager · up to 11 Dec 2026",
    proofTitle: "The ad account screen",
    proofNote: "The full period up to 11 Dec 2026. Numbers unedited.",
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
    steps: ["Die Aufgabe", "Was wir gemacht haben", "Das Ergebnis"],
    source: "Meta Ads Manager · bis 11.12.2026",
    proofTitle: "Der Screen aus dem Werbekonto",
    proofNote: "Gesamter Zeitraum bis 11.12.2026. Zahlen unverändert.",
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
    <main className="text-[#f4f4f4]">
      {/* Hero */}
      <section className="ground-ink px-5 md:px-6 pt-28 md:pt-36 pb-14 md:pb-20">
        <div className="max-w-6xl mx-auto">
          <Link href="/portfolio#cases" className="inline-flex items-center gap-2 py-2.5 -mt-2.5 mb-[30px] font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#f4f4f4]/60 hover:text-white transition-colors">
            <span aria-hidden>←</span> {t.back}
          </Link>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cs.logo} alt={cs.brand} className="h-14 md:h-20 w-auto max-w-[70%] object-contain object-left mb-8" />
          <p className={`${label} mb-4`}>
            {t.eyebrow} · {cs.category[lang]}
          </p>
          <h1 className="font-black text-[32px] sm:text-[44px] md:text-[60px] leading-[1.04] tracking-[-0.02em] max-w-4xl text-balance mb-6">
            {cs.headline[lang]}
          </h1>
          <p className="text-[#a8a8a8] text-[16px] md:text-[19px] leading-relaxed max-w-2xl">{cs.sub[lang]}</p>
        </div>
      </section>

      {/* Numbers */}
      <section className="ground-steel px-5 md:px-6 border-y-2 border-[#f4f4f4]/15">
        <div className="max-w-6xl mx-auto py-10 md:py-14">
          <div className="grid grid-cols-2 gap-6 md:gap-12 max-w-3xl">
            {cs.stats.map((s, i) => (
              <div key={s.label.en} className={i === 1 ? "border-l-2 border-[#f4f4f4]/15 pl-6 md:pl-12" : ""}>
                <div className="font-black text-[44px] sm:text-[56px] md:text-[80px] leading-none tabular-nums tracking-[-0.03em] mb-3">
                  {s.value[lang]}
                </div>
                <div className="font-mono text-[10px] md:text-[12px] font-bold uppercase tracking-[0.18em] text-[#f4f4f4]/60 leading-snug">
                  {s.label[lang]}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-[#f4f4f4]/40">{t.source}</p>
        </div>
      </section>

      {/* Story: problem, what we did, result */}
      <section className="ground-graphite px-5 md:px-6 py-16 md:py-24">
        <ol className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 md:gap-12">
          {cs.story.map((p, i) => (
            <li key={i} className="min-w-0 border-t-2 border-[#f4f4f4]/25 pt-5">
              <p className={`${label} mb-4`}>
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span> · {t.steps[i]}
              </p>
              <p className="text-[16px] md:text-[17px] leading-relaxed text-[#dcdcdc]">{p[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Proof */}
      <section className="ground-grid px-5 md:px-6 py-16 md:py-24 border-y-2 border-[#f4f4f4]/15">
        <figure className="max-w-4xl mx-auto">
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
      </section>

      {/* The ads */}
      <section className="ground-ink px-5 md:px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-black uppercase text-[26px] md:text-[40px] leading-none tracking-[-0.02em] mb-3">{t.videosTitle}</h2>
          <p className="text-[#8a8a8a] text-[15px] mb-8 md:mb-10">{t.videosSub}</p>
          <CaseVideos videos={cs.videos} lang={lang} realLabel={t.real} />
        </div>
      </section>

      {/* Other cases */}
      <section className="ground-hatch px-5 md:px-6 py-14 md:py-20 border-t-2 border-[#f4f4f4]/15">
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
                <span className="min-w-0 flex flex-col gap-1.5">
                  <span className="font-black text-[22px] md:text-[26px] leading-none tabular-nums">
                    {o.stats[0].value[lang]} <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] text-[#f4f4f4]/55 align-middle">{o.stats[0].label[lang]}</span>
                  </span>
                  <span className="text-[14px] leading-snug text-[#bdbdbd] text-balance">{o.headline[lang]}</span>
                </span>
                <span aria-hidden className="ml-auto font-mono text-[#f4f4f4]/50 group-hover:text-white">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ground-steel px-5 md:px-6 py-20 md:py-28 border-t-2 border-[#f4f4f4]/15 text-center">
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
