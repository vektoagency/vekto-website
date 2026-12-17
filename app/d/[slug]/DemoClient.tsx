"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getCalApi } from "@calcom/embed-react";

// The private demo page's body. Copy is chosen by the page's own language
// (stored with the demo, or ?lang=), not by the visitor's site cookie: a US
// lead always reads English.

export type DemoLang = "en" | "bg" | "de";
export type DemoOffer = "us" | "eur";
export type WorkClip = { id: string; brand: string; poster: string; src: string };

const SILVER_H =
  "linear-gradient(90deg, #b0b0b0 0%, #f4f4f4 22%, #8a8a8a 45%, #eaeaea 62%, #c8c8c8 78%, #ffffff 100%)";
const WORDMARK_METAL =
  "linear-gradient(180deg, #d4d4d4 0%, #a8a8a8 40%, #7a7a7a 70%, #969696 100%)";

// Prices from Yavor's price list: US single $130, 10/month $800;
// EUR single 120 €, 10 at 80 € each.
const PRICES = {
  us: { single: "$130", pack: "$800", per: "$80" },
  eur: { single: "120 €", pack: "800 €", per: "80 €" },
} as const;

const COPY = {
  en: {
    eyebrow: (b: string) => `Private demo · for ${b}`,
    h1: "Your demo",
    hl: "is ready.",
    line: (b: string) => `A 9:16 video ad we made for ${b}. Built for Reels, TikTok and Shorts.`,
    play: "Play with sound",
    book: "Book a 15-min call",
    email: "Reply by email",
    subject: (b: string) => `${b} demo`,
    offerEyebrow: "The offer",
    offerH: "Start with one test video.",
    single: "One test video",
    pack: "Then 10 videos a month",
    per: (p: string, o: DemoOffer) => `${p} per video${o === "eur" ? " · excl. VAT" : ""}`,
    timing: "Ready in 5–10 days after payment.",
    note: "A fixed price for one video, so you can judge the work on your own product first.",
    proof: (o: DemoOffer) =>
      o === "us"
        ? "We've made ads for US brands including Lucky Energy, Ethan's and DUSQ"
        : "We have made ads for 100+ businesses.",
    workEyebrow: "More of our work",
    workH: "Other ads we made",
    workAll: "See the full portfolio",
    finalH: "Want more like this?",
    finalHl: "Let's talk for 15 minutes.",
    finalBody: "We'll walk you through the demo, what we would make next and how we work.",
    foot: (b: string) => `This page was made for ${b} and is not public.`,
  },
  bg: {
    eyebrow: (b: string) => `Лично демо · за ${b}`,
    h1: "Вашето демо",
    hl: "е готово.",
    line: (b: string) => `Видео реклама 9:16, която направихме за ${b}. Готова за Instagram, TikTok и YouTube.`,
    play: "Пуснете със звук",
    book: "Запазете 15 минути",
    email: "Отговорете по имейл",
    subject: (b: string) => `Демо за ${b}`,
    offerEyebrow: "Офертата",
    offerH: "Започнете с едно тестово видео.",
    single: "Едно тестово видео",
    pack: "После 10 видеа на месец",
    per: (p: string, o: DemoOffer) => `${p} на видео${o === "eur" ? " · без ДДС" : ""}`,
    timing: "Готово до 5–10 дни след плащането.",
    note: "Фиксирана цена за едно видео, за да прецените работата ни върху собствения си продукт.",
    proof: (o: DemoOffer) =>
      o === "us"
        ? "Правили сме реклами за американски марки като Lucky Energy, Ethan's и DUSQ."
        : "Направили сме реклами за над 100 бизнеса.",
    workEyebrow: "Още от работата ни",
    workH: "Други реклами, които направихме",
    workAll: "Цялото портфолио",
    finalH: "Искате още такива?",
    finalHl: "Да поговорим 15 минути.",
    finalBody: "Ще Ви покажем демото, какво бихме направили после и как работим.",
    foot: (b: string) => `Страницата е направена за ${b} и не е публична.`,
  },
  de: {
    eyebrow: (b: string) => `Persönliche Demo · für ${b}`,
    h1: "Ihre Demo",
    hl: "ist fertig.",
    line: (b: string) => `Eine 9:16-Videoanzeige, die wir für ${b} gemacht haben. Für Reels, TikTok und Shorts.`,
    play: "Mit Ton abspielen",
    book: "15-Min.-Termin buchen",
    email: "Per E-Mail antworten",
    subject: (b: string) => `Demo für ${b}`,
    offerEyebrow: "Das Angebot",
    offerH: "Starten Sie mit einem Testvideo.",
    single: "Ein Testvideo",
    pack: "Danach 10 Videos pro Monat",
    per: (p: string, o: DemoOffer) => `${p} pro Video${o === "eur" ? " · zzgl. MwSt." : ""}`,
    timing: "Fertig in 5–10 Tagen nach Zahlung.",
    note: "Ein Festpreis für ein Video, damit Sie unsere Arbeit an Ihrem eigenen Produkt beurteilen können.",
    proof: (o: DemoOffer) =>
      o === "us"
        ? "Wir haben Anzeigen für US-Marken wie Lucky Energy, Ethan's und DUSQ gemacht."
        : "Wir haben Anzeigen für über 100 Unternehmen gemacht.",
    workEyebrow: "Mehr von uns",
    workH: "Weitere Anzeigen von uns",
    workAll: "Ganzes Portfolio ansehen",
    finalH: "Mehr davon?",
    finalHl: "Sprechen wir 15 Minuten.",
    finalBody: "Wir zeigen Ihnen die Demo, was wir als Nächstes machen würden und wie wir arbeiten.",
    foot: (b: string) => `Diese Seite wurde für ${b} erstellt und ist nicht öffentlich.`,
  },
} as const;

type Props = {
  fontClass: string;
  lang: DemoLang;
  offer: DemoOffer;
  brand: string;
  clip: string;
  poster: string;
  line?: string;
  email: string;
  work: WorkClip[];
};

const CAL_NS = "15min";
const CAL_LINK = "vekto/15min";
const CAL_CONFIG = '{"layout":"month_view","theme":"dark"}';

const PRIMARY_BTN =
  "inline-flex items-center justify-center gap-2 bg-[#f4f4f4] text-[#0d0d0d] font-black uppercase tracking-[0.14em] px-6 py-4 text-[13px] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform cursor-pointer";
const OUTLINE_BTN =
  "inline-flex items-center justify-center gap-2 border-[1.5px] border-[#f4f4f4]/70 text-[#f4f4f4] font-bold uppercase tracking-[0.12em] px-6 py-4 text-[12px] hover:bg-white hover:text-black transition-colors";

const silverText = {
  background: SILVER_H,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
} as const;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.32em] opacity-55 mb-4"
      style={{ fontFamily: "var(--brutal-pixel)" }}
    >
      {children}
    </p>
  );
}

export default function DemoClient({ fontClass, lang, offer, brand, clip, poster, line, email, work }: Props) {
  const t = COPY[lang];
  const price = PRICES[offer];
  const mailto = `mailto:${email}?subject=${encodeURIComponent(t.subject(brand))}`;

  const heroRef = useRef<HTMLVideoElement | null>(null);
  const [heroStarted, setHeroStarted] = useState(false);
  const [playingWork, setPlayingWork] = useState<string | null>(null);

  // Cal.com popup for the 15-minute call, registered when the browser is idle.
  useEffect(() => {
    let done = false;
    const init = async () => {
      if (done) return;
      done = true;
      const cal = await getCalApi({ namespace: CAL_NS });
      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: { light: { "cal-brand": "#f4f4f4" }, dark: { "cal-brand": "#f4f4f4" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    };
    type W = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const w = window as W;
    if (w.requestIdleCallback) w.requestIdleCallback(init, { timeout: 2500 });
    else setTimeout(init, 1200);
  }, []);

  const startHero = () => {
    const v = heroRef.current;
    if (!v) return;
    setPlayingWork(null);
    v.muted = false;
    void v.play();
    setHeroStarted(true);
  };

  const ctas = (
    <div className="flex flex-col sm:flex-row gap-3">
      <button
        type="button"
        data-cal-namespace={CAL_NS}
        data-cal-link={CAL_LINK}
        data-cal-config={CAL_CONFIG}
        className={PRIMARY_BTN}
        style={{ boxShadow: "4px 4px 0 0 #3a3a3a" }}
      >
        <span aria-hidden>▦</span>
        {t.book}
      </button>
      <a href={mailto} className={OUTLINE_BTN}>
        <span aria-hidden>✉</span>
        {t.email}
      </a>
    </div>
  );

  return (
    <div
      className={fontClass}
      style={
        {
          "--brutal-display": "var(--f-display-lat), var(--f-display-cyr), system-ui, sans-serif",
          "--brutal-pixel": "var(--f-pixel), ui-monospace, monospace",
          "--brutal-comic": "var(--f-comic-lat), var(--f-comic-cyr), system-ui, sans-serif",
          "--bgk": lang === "bg" ? "0.9" : "1",
          background: "#0d0d0d",
          color: "#f4f4f4",
          fontFamily: "var(--brutal-display), system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      {/* Wordmark only: this page is a dead end on purpose, the two asks are the exits. */}
      <header className="px-5 md:px-8 pt-5 md:pt-7">
        <Link
          href="/"
          aria-label="VEKTO"
          className="block h-7 md:h-9 w-[100px] md:w-[140px]"
          style={{
            background: WORDMARK_METAL,
            WebkitMaskImage: "url(/images/logo.png)",
            maskImage: "url(/images/logo.png)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "left center",
            maskPosition: "left center",
            WebkitMaskSize: "contain",
            maskSize: "contain",
          }}
        />
      </header>

      <main>
        {/* ── HERO: the prospect's clip + the two asks ── */}
        <section className="max-w-6xl mx-auto px-5 md:px-8 pt-8 md:pt-14 pb-14 md:pb-20 grid md:grid-cols-[minmax(0,400px)_minmax(0,1fr)] gap-8 md:gap-14 items-center">
          <div className="md:order-2">
            <Eyebrow>{t.eyebrow(brand)}</Eyebrow>
            <h1
              className="font-black uppercase leading-[1.02] tracking-[-0.03em] mb-5 text-balance"
              style={{ fontSize: "calc(clamp(38px, 6.4vw, 88px) * var(--bgk, 1))" }}
            >
              {t.h1}{" "}
              <span className="italic pr-[0.08em]" style={silverText}>
                {t.hl}
              </span>
            </h1>
            <p
              className="text-[15px] md:text-[17px] leading-relaxed max-w-[520px] opacity-75 font-medium md:mb-9"
              style={{ fontFamily: "var(--brutal-comic)" }}
            >
              {line ?? t.line(brand)}
            </p>
            <div className="hidden md:block">{ctas}</div>
          </div>

          <div className="md:order-1 w-full max-w-[400px] mx-auto md:mx-0">
            <div className="relative w-full aspect-[9/16] bg-black overflow-hidden">
              <video
                ref={heroRef}
                src={clip}
                poster={poster}
                controls={heroStarted}
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover"
                onPlay={() => {
                  setHeroStarted(true);
                  setPlayingWork(null);
                }}
              />
              {!heroStarted && (
                <button
                  type="button"
                  onClick={startHero}
                  className="absolute inset-0 flex items-end justify-center pb-10 bg-gradient-to-t from-black/70 via-black/0 to-black/0 cursor-pointer group"
                >
                  <span className="inline-flex items-center gap-3 bg-[#f4f4f4] text-[#0d0d0d] font-black uppercase tracking-[0.14em] px-5 py-3.5 text-[12px] group-hover:-translate-y-0.5 transition-transform">
                    <span aria-hidden>▶</span>
                    {t.play}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="md:hidden">{ctas}</div>
        </section>

        {/* ── THE OFFER ── */}
        <section className="max-w-6xl mx-auto px-5 md:px-8 pb-16 md:pb-24">
          <div className="h-px w-full bg-[#f4f4f4]/15 mb-10 md:mb-14" />
          <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 md:gap-14">
            <div>
              <Eyebrow>{t.offerEyebrow}</Eyebrow>
              <h2
                className="font-black uppercase leading-[1.06] tracking-[-0.02em] text-balance mb-5"
                style={{ fontSize: "calc(clamp(28px, 4vw, 52px) * var(--bgk, 1))" }}
              >
                {t.offerH}
              </h2>
              <p
                className="text-[14px] md:text-[16px] leading-relaxed max-w-[460px] opacity-70"
                style={{ fontFamily: "var(--brutal-comic)" }}
              >
                {t.note}
              </p>
            </div>
            <div>
              <dl>
                <div className="flex items-baseline justify-between gap-4 py-5 border-b border-[#f4f4f4]/15">
                  <dt className="text-[13px] md:text-[15px] font-bold uppercase tracking-[0.1em]">{t.single}</dt>
                  <dd className="font-black tracking-[-0.02em] text-[34px] md:text-[44px] leading-none" style={silverText}>
                    {price.single}
                  </dd>
                </div>
                <div className="py-5 border-b border-[#f4f4f4]/15">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[13px] md:text-[15px] font-bold uppercase tracking-[0.1em]">{t.pack}</dt>
                    <dd className="font-black tracking-[-0.02em] text-[34px] md:text-[44px] leading-none" style={silverText}>
                      {price.pack}
                    </dd>
                  </div>
                  <p
                    className="mt-2 text-right text-[11px] uppercase tracking-[0.2em] opacity-55"
                    style={{ fontFamily: "var(--brutal-pixel)" }}
                  >
                    {t.per(price.per, offer)}
                  </p>
                </div>
              </dl>
              <p className="mt-5 text-[13px] md:text-[14px] opacity-70" style={{ fontFamily: "var(--brutal-comic)" }}>
                {t.timing}
              </p>
            </div>
          </div>
          <p className="mt-10 md:mt-14 text-[15px] md:text-[18px] font-bold leading-snug max-w-[760px] opacity-90">
            {t.proof(offer)}
          </p>
        </section>

        {/* ── MORE OF OUR WORK: three public portfolio clips ── */}
        {work.length > 0 && (
          <section className="max-w-6xl mx-auto pb-16 md:pb-24">
            <div className="px-5 md:px-8">
              <div className="h-px w-full bg-[#f4f4f4]/15 mb-10 md:mb-14" />
              <Eyebrow>{t.workEyebrow}</Eyebrow>
              <h2
                className="font-black uppercase leading-[1.06] tracking-[-0.02em] mb-8"
                style={{ fontSize: "calc(clamp(26px, 3.4vw, 44px) * var(--bgk, 1))" }}
              >
                {t.workH}
              </h2>
            </div>
            <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-pl-5 px-5 md:px-8 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {work.map((w) => (
                <WorkTile
                  key={w.id}
                  clip={w}
                  playing={playingWork === w.id}
                  onPlay={() => {
                    heroRef.current?.pause();
                    setPlayingWork(w.id);
                  }}
                />
              ))}
            </div>
            <div className="px-5 md:px-8 mt-6">
              <Link
                href="/portfolio"
                className="text-[12px] font-bold uppercase tracking-[0.2em] underline underline-offset-4 decoration-[#f4f4f4]/40 hover:decoration-[#f4f4f4] transition-colors"
              >
                {t.workAll} →
              </Link>
            </div>
          </section>
        )}

        {/* ── FINAL ASK ── */}
        <section className="max-w-6xl mx-auto px-5 md:px-8 pb-16 md:pb-24">
          <div className="h-px w-full bg-[#f4f4f4]/15 mb-10 md:mb-14" />
          <h2
            className="font-black uppercase leading-[1.02] tracking-[-0.03em] mb-5 text-balance"
            style={{ fontSize: "calc(clamp(30px, 5vw, 68px) * var(--bgk, 1))" }}
          >
            {t.finalH}{" "}
            <span className="italic pr-[0.08em]" style={silverText}>
              {t.finalHl}
            </span>
          </h2>
          <p
            className="text-[14px] md:text-[16px] leading-relaxed max-w-[560px] mb-8 opacity-70"
            style={{ fontFamily: "var(--brutal-comic)" }}
          >
            {t.finalBody}
          </p>
          {ctas}
        </section>
      </main>

      <footer className="px-5 md:px-8 pb-10 pt-2">
        <p
          className="text-[10px] uppercase tracking-[0.25em] opacity-40"
          style={{ fontFamily: "var(--brutal-pixel)" }}
        >
          © VEKTO · {t.foot(brand)}
        </p>
      </footer>
    </div>
  );
}

function WorkTile({ clip, playing, onPlay }: { clip: WorkClip; playing: boolean; onPlay: () => void }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (playing) {
      v.muted = false;
      void v.play();
    } else if (!v.paused) {
      v.pause();
    }
  }, [playing]);

  return (
    <figure className="shrink-0 w-[62vw] max-w-[260px] md:w-auto md:max-w-none snap-start">
      <div className="relative w-full aspect-[9/16] bg-black overflow-hidden">
        <video
          ref={ref}
          src={clip.src}
          poster={clip.poster}
          controls={playing}
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover"
          onPlay={() => {
            if (!playing) onPlay();
          }}
        />
        {!playing && (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`▶ ${clip.brand}`}
            className="absolute inset-0 flex items-center justify-center cursor-pointer group"
          >
            <span
              aria-hidden
              className="flex h-14 w-14 items-center justify-center bg-[#f4f4f4]/90 text-[#0d0d0d] text-[18px] group-hover:scale-105 transition-transform"
            >
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption
        className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] opacity-70"
        style={{ fontFamily: "var(--brutal-pixel)" }}
      >
        {clip.brand}
      </figcaption>
    </figure>
  );
}
