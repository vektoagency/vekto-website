"use client";

// BRUTALISM-STYLED SCROLL-DRIVEN FUNNEL · v2
//
// v1 had three real problems:
//   1. "12 brands per year" scarcity was invented → dropped everywhere;
//      replaced with STAGE 5 "СТАНДАРТЪТ / THE STANDARD" (4 principles
//      that describe how we actually work).
//   2. Individual per-client ROAS lifts (+5.2× etc) were mostly
//      fabricated → dropped; the roster now lists brand + region only.
//   3. Sticky-scroll animations played in the wrong window: the section
//      progress was 0→1 across the whole (viewport + section height),
//      but sticky only latches for the middle portion. So the horizontal
//      pan and slot fill were half-empty at start-of-stick and never
//      reached full at end-of-stick. New hook `useStickyProgress` maps
//      the sticky-active window exactly to 0→1.
//
// Also: added BG/EN language toggle (persisted in localStorage), and
// rewrote the copy to be premium-agency direct instead of hype.

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import HeroCinematicBg from "../components/HeroCinematicBg";
import { trackEventBoth } from "../components/MetaPixel";
import { useLang } from "../i18n/LangProvider";
import Footer from "../components/Footer";
import LangMenu from "../components/LangMenu";
import bunnyData from "../data/bunny-clips.json";
import { ClipTile, ClipLightbox, type Clip } from "../portfolio/PortfolioClient";
import { ROSTER, type Client } from "../data/roster";

// ============================================================================
// PALETTE
// ============================================================================
// SILVER — bright brushed chrome. Use ONLY as text-fill on DARK grounds
// or as physical panel backing. Contains highlights near #f4f4f4 which
// vanish on our bone-paper bg.
const SILVER =
  "linear-gradient(180deg, #c4c4c4 0%, #f4f4f4 22%, #8a8a8a 48%, #eaeaea 52%, #6d6d6d 82%, #b0b0b0 100%)";
const SILVER_H =
  "linear-gradient(90deg, #b0b0b0 0%, #f4f4f4 22%, #8a8a8a 45%, #eaeaea 62%, #c8c8c8 78%, #ffffff 100%)";
// WORDMARK_METAL — cleaner brushed-titanium look for the VEKTO wordmark
// specifically. No mirror-shine highlights, so it reads like a real
// metallic-vinyl brand logo rather than a chrome-plated ornament.
const WORDMARK_METAL =
  "linear-gradient(180deg, #d4d4d4 0%, #a8a8a8 40%, #7a7a7a 70%, #969696 100%)";
// GRAPHITE gradients (dark chrome for light grounds) were retired with the
// bone paper era — the page now runs entirely on the film's jet ground and
// silver accents.

// ============================================================================
// REEL FRAMES — hero contact sheet.
// Real posters already shipped for the site's showreel, so the hero shows
// actual delivered work rather than another typographic slab. Captions live
// in COPY per-language and describe only what the frame demonstrably is;
// they never attach a client name or a metric to a frame.
// ============================================================================
const REEL_FRAMES = [
  { src: "/images/posters/hero/video-5s.webp" }, // creator / talking head
  { src: "/images/posters/hero/video-2s.webp" }, // product macro
  { src: "/images/posters/hero/video-7s.webp" }, // aerial / location
] as const;

// ============================================================================
// COPY (bg + en). Brand names stay Latin in both languages.
// ============================================================================
type Lang = "bg" | "en" | "de";

export const COPY = {
  bg: {
    cta: "ПИШИ НИ",
    nav: {
      langSwitch: "EN",
    },
    stages: [
      { id: "01", label: "НАЧАЛО" },
      { id: "02", label: "БИЗНЕСИ" },
      { id: "03", label: "ФОКУС" },
      { id: "04", label: "РАБОТА" },
      { id: "05", label: "ПОЛУЧАВАШ" },
      { id: "06", label: "РАЗГОВОР" },
    ],
    stage1: {
      eyebrow: "01 · ЕДИН ЧЕСТЕН ВЪПРОС",
      pill: "100+ БИЗНЕСА · 300+ ВИДЕА / МЕСЕЦ",
      headline1: "БИЗНЕСЪТ ТИ ЗАСЛУЖАВА ЛИ",
      headline2Prefix: "ДА БЪДЕ",
      headline2Highlight: "СКАЛИРАН?",
      typed: "ЕДИН ЕКИП. КРЕАТИВИ, ФУНИИ И AI.",
      scrollCue: "▼ ПРОДЪЛЖИ",
      ctaPrimary: "СВЪРЖИ СЕ С НАС",
      ctaSecondary: "ПОРТФОЛИО",
      globeTitle: "ОБХВАТ",
      globeBg: "БЪЛГАРИЯ",
      globeUs: "САЩ",
      globeNote: "БИЗНЕСА В ПОРТФОЛИОТО",
      globeLink: "ВИЖ ГИ",
      sheetTitle: "ОТ РОЛКАТА",
      sheetNote: "9:16 · ЗА СОЦИАЛНИТЕ МРЕЖИ",
      sheetCaptions: ["КРЕАТОР", "ПРОДУКТ", "ЛОКАЦИЯ"],
      sheetAlt: [
        "Кадър от рекламно видео — креатор говори пред камера",
        "Кадър от рекламно видео — макро план на продукт",
        "Кадър от рекламно видео — въздушна снимка на локация",
      ],
    },
    stage3: {
      eyebrow: "03 · ЧЕТИРИ ЕКИПА · ЕДИН ПАРТНЬОР",
      rooms: [
        { id: "01", title: "КРЕАТИВИ",   detail: "Видео · заснемане · AI ads", num: "300+", label: "ВИДЕА НА МЕСЕЦ" },
        { id: "02", title: "УЕБСАЙТОВЕ", detail: "Лендинги · е-ком · портали",      num: "12",   label: "САЙТА НА ГОДИНА" },
        { id: "03", title: "СТРАТЕГИИ",  detail: "Позициониране · оферта · план",   num: "100+",  label: "БИЗНЕСА В ПОРТФОЛИОТО" },
        { id: "04", title: "AI РЕШЕНИЯ", detail: "AI видео · автоматизации",        num: "24/7", label: "РАБОТЕЩИ АВТОМАТИЗАЦИИ" },
      ],
      roomBadge: "ЕКИП №",
    },
    stageCases: {
      eyebrow: "04 · РАБОТАТА",
      viewCase: "Виж резултатите",
      seeAll: "Цялата работа",
      headline1: "ОТ РЕКЛАМЕН БЮДЖЕТ",
      headline2Prefix: "КЪМ",
      headline2Highlight: "РАСТЕЖ.",
      cases: [
        {
          brand: "MEN'S CARE",
          slug: "menscare",
          category: "Козметика · BG",
          focus: "AI продукция",
          highlight: "Заменихме външната видеопродукция със собствен AI поток.",
        },
        {
          brand: "PARFEN",
          slug: "parfen",
          category: "Парфюмерия · BG",
          focus: "Статични банери",
          highlight: "Оферта със срок, разиграна в паралелни тестове.",
        },
        {
          brand: "beMe",
          slug: "beme",
          category: "Грижа за кожата · BG",
          focus: "От клик до поръчка",
          highlight: "Пренаписахме пътя от рекламата до количката.",
        },
      ],
    },
    stage4: {
      eyebrow: "02 · СЪСТАВЪТ",
      headline1: "100+ БИЗНЕСА В ПОРТФОЛИОТО.",
      headline2Prefix: "24",
      headline2Highlight: "ОТ ТЯХ.",
      region: { BG: "БГ", US: "САЩ" },
      coda: "ОСТАНАЛИТЕ — ПО ЗАЯВКА",
    },
    stage6: {
      eyebrow: "05 · КАКВО ПОЛУЧАВАШ",
      headlinePrefix: "ЧЕТИРИ НЕЩА, КОИТО",
      headlineHighlight: "НЕ СЕ ПРОМЕНЯТ",
      headlineSuffix: ".",
      items: [
        "Отговор до 24 часа — от човек, не от бот",
        "Един екип за криейтиви, реклами, сайтове и стратегия",
        "Първи материали до 5 дни, не седмици",
        "Числата идват от рекламния акаунт, не от разкрасен отчет",
      ],
      verdict: "ЗАПАЗИ РАЗГОВОР",
    },
    stage7: {
      eyebrow: "06 · АКО СИ СТИГНАЛ ДОТУК",
      headlinePrefix: "ТОГАВА Е ВРЕМЕ ЗА",
      headlineHighlight: "РАЗГОВОР.",
      cta: "ЗАПАЗИ РАЗГОВОР",
      callCta: "Обади се",
      formCta: "Опиши проекта си",
    },
  },
  en: {
    cta: "EMAIL US",
    nav: {
      langSwitch: "БГ",
    },
    stages: [
      { id: "01", label: "START" },
      { id: "02", label: "ROSTER" },
      { id: "03", label: "FOCUS" },
      { id: "04", label: "WORK" },
      { id: "05", label: "YOU GET" },
      { id: "06", label: "TALK" },
    ],
    stage1: {
      eyebrow: "01 · ONE HONEST QUESTION",
      pill: "100+ BRANDS · 300+ VIDEOS / MONTH",
      headline1: "DOES YOUR BUSINESS",
      headline2Prefix: "DESERVE",
      headline2Highlight: "TO SCALE?",
      typed: "ONE TEAM. CREATIVES, FUNNELS & AI.",
      scrollCue: "▼ CONTINUE",
      ctaPrimary: "CONTACT US",
      ctaSecondary: "PORTFOLIO",
      globeTitle: "REACH",
      globeBg: "BULGARIA",
      globeUs: "USA",
      globeNote: "BRANDS ON THE ROSTER",
      globeLink: "SEE THEM",
      sheetTitle: "FROM THE REEL",
      sheetNote: "9:16 · FOR REELS / TIKTOK",
      sheetCaptions: ["CREATOR", "PRODUCT", "LOCATION"],
      sheetAlt: [
        "Frame from an ad video — creator speaking to camera",
        "Frame from an ad video — macro shot of a product",
        "Frame from an ad video — aerial shot of a location",
      ],
    },
    stage3: {
      eyebrow: "03 · FOUR ROOMS · ONE ROOF",
      rooms: [
        { id: "01", title: "CREATIVE",     detail: "Video · live shoots · AI ads", num: "300+", label: "VIDEOS / MONTH" },
        { id: "02", title: "WEBSITES",     detail: "Landing · e-com · portals",    num: "12",   label: "SITES / YEAR" },
        { id: "03", title: "STRATEGY",     detail: "Positioning · offer · plan",   num: "100+",  label: "BRANDS IN PORTFOLIO" },
        { id: "04", title: "AI SOLUTIONS", detail: "AI video · automations",       num: "24/7", label: "AUTOMATIONS RUNNING" },
      ],
      roomBadge: "ROOM №",
    },
    stageCases: {
      eyebrow: "04 · THE WORK",
      viewCase: "See the results",
      seeAll: "See all work",
      headline1: "FROM AD BUDGET",
      headline2Prefix: "TO",
      headline2Highlight: "GROWTH.",
      cases: [
        {
          brand: "MEN'S CARE",
          slug: "menscare",
          category: "Beauty · BG",
          focus: "AI production",
          highlight: "Replaced outsourced video production with an in-house AI pipeline.",
        },
        {
          brand: "PARFEN",
          slug: "parfen",
          category: "Perfume · BG",
          focus: "Static creative",
          highlight: "A deadline offer, run head to head against video.",
        },
        {
          brand: "beMe",
          slug: "beme",
          category: "Skincare · BG",
          focus: "Click to order",
          highlight: "Rewrote the path from the ad to the cart.",
        },
      ],
    },
    stage4: {
      eyebrow: "02 · THE ROSTER",
      headline1: "100+ BRANDS IN THE PORTFOLIO.",
      headline2Prefix: "24",
      headline2Highlight: "OF THEM.",
      region: { BG: "BG", US: "US" },
      coda: "THE REST — ON REQUEST",
    },
    stage6: {
      eyebrow: "05 · WHAT YOU GET",
      headlinePrefix: "FOUR THINGS THAT",
      headlineHighlight: "DON'T CHANGE",
      headlineSuffix: ".",
      items: [
        "A reply within 24 hours — from a person, not a bot",
        "One team for creatives, ads, websites and strategy",
        "First deliverables in 5 days, not weeks",
        "Numbers straight from the ad account, not a dressed-up report",
      ],
      verdict: "BOOK A CALL",
    },
    stage7: {
      eyebrow: "06 · IF YOU'VE MADE IT THIS FAR",
      headlinePrefix: "THEN IT'S TIME FOR",
      headlineHighlight: "A CALL.",
      cta: "BOOK A CALL",
      callCta: "Call us",
      formCta: "Describe your project",
    },
  },
  de: {
    cta: "SCHREIBEN SIE UNS",
    nav: {
      langSwitch: "EN",
    },
    stages: [
      { id: "01", label: "START" },
      { id: "02", label: "KUNDEN" },
      { id: "03", label: "FOKUS" },
      { id: "04", label: "ARBEIT" },
      { id: "05", label: "IHR PLUS" },
      { id: "06", label: "GESPRÄCH" },
    ],
    stage1: {
      eyebrow: "01 · EINE EHRLICHE FRAGE",
      pill: "100+ MARKEN · 300+ VIDEOS / MONAT",
      headline1: "VERDIENT IHR UNTERNEHMEN",
      headline2Prefix: "ES,",
      headline2Highlight: "ZU WACHSEN?",
      typed: "EIN TEAM. CREATIVES, FUNNELS & AI.",
      scrollCue: "▼ WEITER",
      ctaPrimary: "KONTAKT",
      ctaSecondary: "PORTFOLIO",
      globeTitle: "REICHWEITE",
      globeBg: "BULGARIEN",
      globeUs: "USA",
      globeNote: "MARKEN IM PORTFOLIO",
      globeLink: "ANSEHEN",
      sheetTitle: "AUS DEM REEL",
      sheetNote: "9:16 · FÜR REELS / TIKTOK",
      sheetCaptions: ["CREATOR", "PRODUKT", "LOCATION"],
      sheetAlt: [
        "Standbild aus einem Werbevideo – Creator spricht in die Kamera",
        "Standbild aus einem Werbevideo – Makroaufnahme eines Produkts",
        "Standbild aus einem Werbevideo – Luftaufnahme einer Location",
      ],
    },
    stage3: {
      eyebrow: "03 · VIER TEAMS · EIN PARTNER",
      rooms: [
        { id: "01", title: "CREATIVE",     detail: "Video · Drehs · AI-Ads",           num: "300+", label: "VIDEOS / MONAT" },
        { id: "02", title: "WEBSITES",     detail: "Landingpages · E-Com · Portale",   num: "12",   label: "SITES / JAHR" },
        { id: "03", title: "STRATEGIE",    detail: "Positionierung · Angebot · Plan",  num: "100+", label: "MARKEN IM PORTFOLIO" },
        { id: "04", title: "AI-LÖSUNGEN",  detail: "AI-Video · Automatisierungen",     num: "24/7", label: "AKTIVE AUTOMATISIERUNGEN" },
      ],
      roomBadge: "TEAM №",
    },
    stageCases: {
      eyebrow: "04 · DIE ARBEIT",
      viewCase: "Ergebnisse ansehen",
      seeAll: "Alle Arbeiten",
      headline1: "VOM WERBEBUDGET",
      headline2Prefix: "ZUM",
      headline2Highlight: "WACHSTUM.",
      cases: [
        {
          brand: "MEN'S CARE",
          slug: "menscare",
          category: "Beauty · BG",
          focus: "AI-Produktion",
          highlight: "Externe Videoproduktion durch eine eigene AI-Pipeline ersetzt.",
        },
        {
          brand: "PARFEN",
          slug: "parfen",
          category: "Parfüm · BG",
          focus: "Statische Creatives",
          highlight: "Ein befristetes Angebot, direkt gegen Video getestet.",
        },
        {
          brand: "beMe",
          slug: "beme",
          category: "Hautpflege · BG",
          focus: "Vom Klick zur Bestellung",
          highlight: "Den Weg von der Anzeige zum Warenkorb neu geschrieben.",
        },
      ],
    },
    stage4: {
      eyebrow: "02 · DIE KUNDEN",
      headline1: "100+ MARKEN IM PORTFOLIO.",
      headline2Prefix: "24",
      headline2Highlight: "DAVON.",
      region: { BG: "BG", US: "USA" },
      coda: "DIE ÜBRIGEN – AUF ANFRAGE",
    },
    stage6: {
      eyebrow: "05 · WAS SIE BEKOMMEN",
      headlinePrefix: "VIER DINGE, DIE",
      headlineHighlight: "SICH NICHT ÄNDERN",
      headlineSuffix: ".",
      items: [
        "Antwort innerhalb von 24 Stunden – von einem Menschen, nicht von einem Bot",
        "Ein Team für Creatives, Ads, Websites und Strategie",
        "Erste Ergebnisse in 5 Tagen, nicht in Wochen",
        "Zahlen direkt aus dem Werbekonto, kein geschönter Report",
      ],
      verdict: "GESPRÄCH BUCHEN",
    },
    stage7: {
      eyebrow: "06 · WENN SIE ES BIS HIER GESCHAFFT HABEN",
      headlinePrefix: "DANN IST ES ZEIT FÜR",
      headlineHighlight: "EIN GESPRÄCH.",
      cta: "GESPRÄCH BUCHEN",
      callCta: "Anrufen",
      formCta: "Projekt beschreiben",
    },
  },
};

// Brand roster with real logo files from /public/images/logo-*.


// Derived from ROSTER rather than typed out, so the globe readout can never
// disagree with the logo grid on stage 05.
const BG_COUNT = ROSTER.filter((c) => c.region === "BG").length;
const US_COUNT = ROSTER.filter((c) => c.region === "US").length;

// ROOM_PLATES — one real frame from our own work behind each room, in
// the same order as COPY.stage3.rooms. They cross-fade with the pan, so
// the ground under the cards shows the discipline being described.
// Everything here is work we actually made; nothing is stock.
const ROOM_PLATES = [
  "/images/rooms/creatives.webp", // the camera department, mid-shoot
  "/images/rooms/websites.webp",  // a designer's desk after dark
  "/images/rooms/strategy.webp",  // the planning wall, pinned and strung
  "/images/rooms/ai.webp",        // the machines that do the rendering
] as const;


// The three case brands' marks, keyed by slug. `invert` flags dark-ink
// logos that need flipping to read on the card's jet ground — the same
// rule the social-proof marquee runs on.
const CASE_LOGOS: Record<string, { src: string; invert?: boolean }> = {
  menscare: { src: "/images/logo-menscare.png", invert: true },
  parfen: { src: "/images/logo-parfen.webp", invert: true },
  beme: { src: "/images/logo-bemeacne.webp" },
};

// ============================================================================
// HOOKS
// ============================================================================
function useLanguage(): [Lang, (l: Lang) => void] {
  // Language lives in the global LangProvider (vekto-lang3 cookie, English
  // unless the visitor picked Bulgarian) so every route stays in sync.
  const { lang, setLang } = useLang();
  return [lang, setLang];
}

// Progress 0→1 across the whole time the section overlaps the viewport
// (top hits viewport bottom → bottom leaves viewport top).

// Progress 0→1 ONLY across the sticky-active window (from when the
// section top hits viewport top, to when the section bottom hits
// viewport bottom). Outside that window, returns 0 (before) or 1 (after).
// This is what we want for horizontal pans and slot fills inside sticky.
function useStickyProgress(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Sticky is active while rect.top ∈ [-(rect.height - vh), 0]
      const range = rect.height - vh;
      if (range <= 0) { setP(rect.top < 0 ? 1 : 0); return; }
      const scrolled = -rect.top;
      setP(Math.max(0, Math.min(1, scrolled / range)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
  return p;
}

// True when the visitor has asked the OS to reduce motion. Every timed
// reveal on this page checks it: the page is animation-heavy (sticky pans,
// counters, typewriter, staggered card entries) and none of it carries
// meaning that is lost when it snaps into place instead.
function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return reduced;
}

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.35) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || v) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setV(true); },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, v]);
  return v;
}

// Number counter — animates from 0 to `to` when `trigger` flips true.
// Preserves decimals (unlike useCounter which rounds). Used by the
// case-card metrics (5.2×, 7.7×, 10×) so numbers tick up on enter
// instead of just appearing.
function useCounterFloat(trigger: boolean, to: number, ms = 1400, decimals = 1) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      const mult = Math.pow(10, decimals);
      setN(Math.round(to * eased * mult) / mult);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, to, ms, decimals]);
  return n;
}

function useCurrentStage(refs: React.RefObject<HTMLElement | null>[]) {
  const [i, setI] = useState(0);
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      const mid = window.innerHeight * 0.4;
      let best = 0;
      let bestDist = Infinity;
      refs.forEach((r, idx) => {
        const el = r.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const d = Math.abs(center - mid);
        if (d < bestDist) { bestDist = d; best = idx; }
      });
      setI(best);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [refs]);
  return i;
}

// ============================================================================
// COMPONENT
// ============================================================================
export default function BrutalismHomepage() {
  const [lang, setLang] = useLanguage();
  const t = COPY[lang];

  const s1 = useRef<HTMLElement>(null);
  const s3 = useRef<HTMLElement>(null);
  const sCases = useRef<HTMLElement>(null);
  const s4 = useRef<HTMLElement>(null);
  const s6 = useRef<HTMLElement>(null);
  const s7 = useRef<HTMLElement>(null);
  // Memoised: useCurrentStage takes the array as an effect dependency, so a
  // fresh literal on every render tore down and re-attached the scroll
  // listener continuously.
  const stageRefs = useMemo(
    () => [s1, s4, s3, sCases, s6, s7],
    [],
  );
  const stage = useCurrentStage(stageRefs);

  // Action-oriented nav — real destinations only.
  //
  // "Работа"/"Work" was dropped: /work is nothing but a redirect to
  // /portfolio, so the nav carried a link pointing at another link in the
  // same nav. Three near-synonyms (Work / Portfolio / Case Studies) also
  // gave a visitor no way to tell them apart. Two distinct destinations
  // remain — the reel (its tabs include the cases) and who we are. The form
  // is the white CTA only: a "Brief" nav link pointed at /start as well, two
  // buttons, one place.
  const NAV_LINKS =
    lang === "bg"
      ? [
          { label: "Портфолио", href: "/portfolio"    },
          { label: "Кои сме ние", href: "/about" },
        ]
      : lang === "de"
      ? [
          { label: "Portfolio",    href: "/portfolio"    },
          { label: "Über uns", href: "/about" },
        ]
      : [
          { label: "Portfolio",    href: "/portfolio"    },
          { label: "About", href: "/about" },
        ];

  // One button, one action: every "ЗАПАЗИ РАЗГОВОР" opens the cal.com
  // calendar DIRECTLY; the header's "ОПИШИ ПРОЕКТА СИ" opens the lead-form
  // modal. The embed API loads lazily after mount so any data-cal-* button
  // works without the modal ever opening first.
  // Same words as the /start headline it leads to ("Безплатен разговор · 30 минути").
  const headerCtaLabel = lang === "bg" ? "Безплатен разговор" : lang === "de" ? "Kostenloses Gespräch" : "Book a free call";
  const [bookOpen, setBookOpen] = useState(false);
  const openBook = useCallback(() => {
    setBookOpen(true);
    trackEventBoth("Contact", { contentName: "contact-hub" });
  }, []);
  const closeBook = useCallback(() => setBookOpen(false), []);
  const [menuOpen, setMenuOpen] = useState(false);

  // Transparent header only makes sense over the hero — as the visitor
  // scrolls, it fills to jet with a hairline so it stops fighting whatever
  // stage is underneath. The fill follows the scroll (--hdr 0 → 1 over the
  // first 64 px), not a timer: the old 300 ms fade lagged the page and
  // showed a blurred, see-through bar for its first half-second. Same
  // mechanism as SiteHeader.
  const headerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const apply = () => {
      frame = 0;
      const p = Math.min(Math.max(window.scrollY / 64, 0), 1);
      headerRef.current?.style.setProperty("--hdr", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const { getCalApi } = await import("@calcom/embed-react");
        const cal = await getCalApi({ namespace: "30min" });
        cal("ui", {
          theme: "dark",
          cssVarsPerTheme: {
            light: { "cal-brand": "#0d0d0d" },
            dark: { "cal-brand": "#f4f4f4" },
          },
          hideEventTypeDetails: false,
        });
        // A booked meeting is the page's highest-value conversion — mirror
        // it into Meta (browser + CAPI) so campaigns can optimise on it.
        cal("on", {
          action: "bookingSuccessful",
          callback: () => trackEventBoth("Schedule", { contentName: "cal-30min" }),
        });
      } catch {}
    })();
  }, []);

  return (
    <div
      className="relative"
      style={{
        // The film's palette, page-wide: jet ground, silver accents, white
        // ink. The bone paper era is over — both previews live in the same
        // world as the hero film now.
        background: "#0d0d0d",
        fontFamily: "var(--brutal-display), system-ui, sans-serif",
        color: "#f4f4f4",
        // Cyrillic (Onest fallback) sets ~8% wider than Space Grotesk, so
        // at equal clamps the Bulgarian page reads oversized and wraps
        // more. Every display fontSize multiplies by this factor.
        ...({
          "--bgk": lang === "bg" ? "0.92" : "1",
          // Headings that mix scripts ("AI РЕШЕНИЯ") use this instead of
          // --brutal-display: on BG it leads with the Cyrillic-capable
          // face so Latin fragments are drawn by it too, rather than
          // falling back to a second typeface mid-word.
          "--brutal-display-mixed":
            lang === "bg"
              ? "var(--f-display-cyr), var(--f-display-lat), system-ui, sans-serif"
              : "var(--f-display-lat), var(--f-display-cyr), system-ui, sans-serif",
        } as React.CSSProperties),
        // Several stages enter by sliding in from off-axis
        // (translateX(±50px) in Process, rotate in Roster, translateX(-30px)
        // in Why). Those pre-entry transforms widened the document, which
        // gave the whole page a horizontal scroll on phones — 403px of
        // scrollable width in a 390px viewport. `clip` rather than `hidden`
        // because `hidden` would make this a scroll container and break
        // every position:sticky stage inside it.
        overflowX: "clip",
      }}
    >
      {/* ============= CRT SCANLINES OVERLAY =============
          90s CRT-monitor texture — thin horizontal lines every 3px.
          Set to fixed so it stays anchored to the viewport as you
          scroll (the effect would break if it tracked the page).
          Pointer-events-none = never intercepts clicks. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[2]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* ============= SINGLE-ROW HEADER =============
          Masthead + nav in one strip on dark bg:
            [LOGO] | [nav links] | [БГ|EN] [→ Резервирай разговор]
          Nav links are lg+ only (at 768 the links + CTA overflowed the bar). Below that the header used flex-wrap,
          which stacked logo / four links / language / CTA into a
          three-row block that ate a third of a phone viewport. On mobile
          the header is now one non-wrapping row and the same
          destinations stay reachable from the footer CTA block. */}
      <MobileProgress />

      {/* Same header grammar as the cinematic preview: wordmark alone on
          the left, nav + language + CTA grouped right. Transparent over
          the hero, solid jet with a hairline once scrolled. */}
      <div
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50"
        style={{
          background: "rgba(13,13,13,calc(0.94 * var(--hdr, 0)))",
          borderBottom: "1px solid rgba(244,244,244,calc(0.18 * var(--hdr, 0)))",
          backdropFilter: "blur(calc(8px * var(--hdr, 0)))",
          WebkitBackdropFilter: "blur(calc(8px * var(--hdr, 0)))",
        }}
      >
        <div className="px-4 md:px-6 py-3 md:py-4 flex items-center gap-x-5 md:gap-x-7">
          <Link
            href="/"
            aria-label="VEKTO"
            className="h-8 md:h-11 w-[112px] md:w-[180px] shrink-0 mr-auto"
            style={{
              background: WORDMARK_METAL,
              filter: "drop-shadow(0 0 1px rgba(13,13,13,0.95)) drop-shadow(0 1px 5px rgba(13,13,13,0.75))",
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
          <nav
            aria-label={lang === "bg" ? "Основна навигация" : lang === "de" ? "Hauptnavigation" : "Main navigation"}
            className="hidden lg:contents"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hidden lg:inline text-sm font-bold uppercase tracking-[0.2em] opacity-95 hover:opacity-100 transition-opacity"
                style={{ color: "#f4f4f4", textShadow: "0 0 1px #0d0d0d, 0 0 3px rgba(13,13,13,0.9), 0 1px 6px rgba(13,13,13,0.55)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <LangMenu />
          {/* The intake lives at /start — the page the ad traffic already
              lands on. One funnel, one form, one pixel stream; a full page
              beats a modal for a multi-field intake. */}
          <Link
            href="/start"
            className="hidden sm:inline-flex items-center gap-2 px-3 md:px-4 py-2 uppercase text-[12px] md:text-[13px] tracking-[0.2em] font-black transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 shrink-0"
            style={{
              background: "#f4f4f4",
              color: "#0d0d0d",
              boxShadow: "3px 3px 0 0 #3a3a3a",
            }}
          >
            <span aria-hidden>→</span>
            <span>{headerCtaLabel}</span>
          </Link>
          {/* Mobile menu trigger — desktop shows the links inline. */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={lang === "bg" ? "Меню" : lang === "de" ? "Menü" : "Menu"}
            className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] shrink-0"
            style={{ border: "1.5px solid rgba(244,244,244,0.75)" }}
          >
            <span className="block w-4 h-[2px]" style={{ background: "#f4f4f4" }} />
            <span className="block w-4 h-[2px]" style={{ background: "#f4f4f4" }} />
            <span className="block w-4 h-[2px]" style={{ background: "#f4f4f4" }} />
          </button>
        </div>
      </div>

      {/* ============= MOBILE MENU OVERLAY ============= */}
      {menuOpen && (
        <div className="fixed inset-0 z-[120] flex flex-col lg:hidden" style={{ background: "rgba(13,13,13,0.97)" }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid rgba(244,244,244,0.18)" }}>
            <span className="text-xs font-bold uppercase tracking-[0.35em] opacity-60" style={{ fontFamily: "var(--brutal-pixel)", color: "#f4f4f4" }}>
              VEKTO
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={lang === "bg" ? "Затвори" : lang === "de" ? "Schließen" : "Close"}
              className="w-9 h-9 font-black text-xl leading-none"
              style={{ border: "1.5px solid rgba(244,244,244,0.75)", color: "#f4f4f4" }}
            >
              ×
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center gap-7 px-8">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-black uppercase tracking-tight text-4xl"
                style={{ color: "#f4f4f4" }}
              >
                <span className="text-sm align-middle mr-4 opacity-40" style={{ fontFamily: "var(--brutal-pixel)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="px-8 pb-10">
            <Link
              href="/start"
              onClick={() => setMenuOpen(false)}
              className="block w-full py-4 text-center font-black uppercase text-base tracking-[0.12em]"
              style={{ background: "#f4f4f4", color: "#0d0d0d", boxShadow: "5px 5px 0 0 #3a3a3a" }}
            >
              → {headerCtaLabel}
            </Link>
          </div>
        </div>
      )}

      {/* ============= RIGHT-RAIL FUNNEL INDICATOR =============
          Was aria-hidden + pointer-events-none: it looks exactly like a
          section index, so visitors tried to click it and nothing
          happened. Every stage already has an id, so the rail is now a
          real jump nav. */}
      <nav
        aria-label={lang === "bg" ? "Секции" : lang === "de" ? "Abschnitte" : "Sections"}
        className="fixed right-3 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col gap-1.5"
      >
        {t.stages.map((s, i) => {
          const active = i === stage;
          return (
            <a
              key={s.id}
              href={`#stage-${s.id}`}
              aria-current={active ? "true" : undefined}
              aria-label={`${s.id} — ${s.label}`}
              className="flex items-center gap-2 justify-end group"
            >
              <span
                className="text-[12px] font-bold tracking-[0.2em] group-hover:opacity-100"
                style={{
                  fontFamily: "var(--brutal-pixel)",
                  opacity: active ? 1 : 0,
                  transition: "opacity 180ms ease",
                }}
              >
                {s.label}
              </span>
              <span
                className="w-6 h-6 border-2 flex items-center justify-center text-[12px] font-black transition-all"
                style={{
                  borderColor: "#f4f4f4",
                  background: active ? "#f4f4f4" : "rgba(13,13,13,0.55)",
                  color: active ? "#0d0d0d" : "#f4f4f4",
                  boxShadow: active ? "3px 3px 0 0 #3a3a3a" : "1px 1px 0 0 #3a3a3a",
                  transform: active ? "translate(-2px,-2px)" : "translate(0,0)",
                }}
              >
                {s.id}
              </span>
            </a>
          );
        })}
      </nav>

      <StageHook  targetRef={s1} t={t.stage1} lang={lang} openBook={openBook} />
      <HazardStrip />
      <StageCast  targetRef={s4} t={t.stage4} />
      <HazardStrip />
      <StageRooms targetRef={s3} t={t.stage3} />
      <HazardStrip />
      <StageCases targetRef={sCases} t={t.stageCases} />
      <HazardStrip />
      <StageQualify targetRef={s6} t={t.stage6} openBook={openBook} />
      <HazardStrip />
      <StageAsk   targetRef={s7} t={t.stage7} openBook={openBook} />
      {/* The real footer — navigation, contact and legal, same structure
          the rest of the site carries. */}
      <Footer />

      <style jsx global>{`
        /* Smooth scrolling is a preference, not a given — the right-rail
           jump nav would otherwise fling a motion-sensitive visitor
           across nine full-height stages. */
        @media (prefers-reduced-motion: no-preference) {
          html { scroll-behavior: smooth; }
        }
        /* This page is animation-dense (sticky pans, counters, staggered
           card entries, pulsing carets). None of it encodes meaning, so
           under reduce it all resolves to its end state immediately. */
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* Brutalist contact modal — same behaviour as the main site
          (email/phone/WhatsApp/lead form), styled to match this page.
          Opens when any 'Book a call' button fires openBook(). */}
      <BookModal open={bookOpen} onClose={closeBook} lang={lang} />
    </div>
  );
}

// ============================================================================
// BOOK MODAL — brutalist contact modal
// Same shape as the main site's ContactModal (phone / WhatsApp / email /
// lead form → sendContactEmail server action), but rendered in brutalist
// language so it stays consistent with the rest of the preview.
// ============================================================================
function BookModal({ open, onClose, lang }: { open: boolean; onClose: () => void; lang: Lang }) {
  const panelRef = useRef<HTMLDivElement>(null);

  // cal("ui", …) is initialised once at page level; the modal's booking
  // slab reuses that namespace via its data-cal-* attributes.

  useEffect(() => {
    if (!open) return;

    // Remember who opened the modal so focus can be handed back on close —
    // otherwise a keyboard user is dropped at the top of the document.
    const opener = document.activeElement as HTMLElement | null;

    const FOCUSABLE =
      'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      // Trap Tab inside the panel. Without this, tabbing walks straight
      // out of an aria-modal dialog and into the page behind the backdrop.
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
        .filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, [open, onClose]);

  const bg = lang === "bg";
  const s = bg
    ? {
        title: "СВЪРЖИ СЕ С НАС",
        subtitle: "ИЗБЕРИ КАК ТИ Е УДОБНО",
        formCta: "ОПИШИ ПРОЕКТА СИ",
        formMeta: "≈1 МИНУТА",
        calCta: "РЕЗЕРВИРАЙ СРЕЩА",
        calMeta: "30 МИН · БЕЗПЛАТНО",
        orForm: "ИЛИ ОПИШИ ПРОЕКТА СИ · ≈1 МИНУТА",
        trust: "ОТГОВОР ДО 24\u00A0Ч · БЕЗ ОБВЪРЗВАНЕ",
        call: "ОБАДИ СЕ", callSub: "+359 88 225 1474",
        wa: "WHATSAPP", waSub: "МОМЕНТАЛЕН ЧАТ",
        email: "ИМЕЙЛ", emailSub: "vektoagency@gmail.com",
        or: "ИЛИ ДИРЕКТНО:",
        name: "Име", namePh: "Иван Иванов",
        phone: "Телефон", phonePh: "+359 88 000 0000",
        emailField: "Имейл", emailPh: "ти@brand.bg",
        company: "Бизнес", companyPh: "Име на бизнеса или сайт",
        message: "Кратко за проекта", messagePh: "Имам онлайн магазин, искам да пусна кампания...",
        submit: "→ ПРАТИ ЗАЯВКА",
        submitting: "ПРАЩАМЕ...",
        sent: "ПОЛУЧИХМЕ ЗАЯВКАТА",
        sentSub: "Отговаряме до 24 часа. Или си запази час веднага:",
        sentCal: "ИЗБЕРИ ЧАС ЗА РАЗГОВОРА",
        errorMsg: "Нещо се обърка. Опитай пак.",
      }
    : lang === "de"
    ? {
        title: "KONTAKT",
        subtitle: "WÄHLEN SIE, WAS IHNEN PASST",
        formCta: "PROJEKT BESCHREIBEN",
        formMeta: "≈1 MINUTE",
        calCta: "TERMIN BUCHEN",
        calMeta: "30 MIN · KOSTENLOS",
        orForm: "ODER PROJEKT BESCHREIBEN · ≈1 MINUTE",
        trust: "ANTWORT IN 24 STD. · UNVERBINDLICH",
        call: "TELEFON", callSub: "+359 88 225 1474",
        wa: "WHATSAPP", waSub: "SOFORT-CHAT",
        email: "E-MAIL", emailSub: "vektoagency@gmail.com",
        or: "ODER DIREKT:",
        name: "Name", namePh: "Max Mustermann",
        phone: "Telefon", phonePh: "+49 000 0000000",
        emailField: "E-Mail", emailPh: "sie@marke.de",
        company: "Marke", companyPh: "Markenname oder Website",
        message: "Kurz zum Projekt", messagePh: "Wir betreiben einen Onlineshop und möchten eine Kampagne starten...",
        submit: "→ ANFRAGE SENDEN",
        submitting: "WIRD GESENDET...",
        sent: "ANFRAGE ERHALTEN",
        sentSub: "Wir antworten innerhalb von 24 Stunden. Oder sichern Sie sich gleich einen Termin:",
        sentCal: "TERMIN FÜR DAS GESPRÄCH WÄHLEN",
        errorMsg: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
      }
    : {
        title: "CONTACT US",
        subtitle: "PICK WHAT WORKS FOR YOU",
        formCta: "DESCRIBE YOUR PROJECT",
        formMeta: "≈1 MINUTE",
        calCta: "BOOK A MEETING",
        calMeta: "30 MIN · FREE",
        orForm: "OR DESCRIBE YOUR PROJECT · ≈1 MINUTE",
        trust: "REPLY WITHIN 24H · NO STRINGS",
        call: "PHONE", callSub: "+359 88 225 1474",
        wa: "WHATSAPP", waSub: "INSTANT CHAT",
        email: "EMAIL", emailSub: "vektoagency@gmail.com",
        or: "OR DIRECTLY:",
        name: "Name", namePh: "Jane Doe",
        phone: "Phone", phonePh: "+1 000 000 0000",
        emailField: "Email", emailPh: "you@brand.com",
        company: "Brand", companyPh: "Brand name or website",
        message: "Short project note", messagePh: "We run e-com, want to launch a campaign...",
        submit: "→ SEND BRIEF",
        submitting: "SENDING...",
        sent: "GOT IT",
        sentSub: "We reply within 24 hours. Or lock a slot right now:",
        sentCal: "PICK A TIME FOR THE CALL",
        errorMsg: "Something went wrong. Try again.",
      };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop owns the click-to-close, so the dialog element itself is
          not also the dismiss target. role/aria-modal moved onto the panel
          where assistive tech expects them, and the panel is labelled by
          its own heading rather than announcing as an unnamed dialog. */}
      <button
        type="button"
        aria-label={bg ? "Затвори" : lang === "de" ? "Schließen" : "Close"}
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default"
        style={{ background: "rgba(0,0,0,0.82)" }}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-modal-title"
        className="relative w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col"
        style={{
          background: "#0d0d0d",
          color: "#f4f4f4",
          border: "1px solid rgba(244,244,244,0.28)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
        }}
      >
        {/* Header — naked type over the same ground, one hairline below. */}
        <div
          className="flex items-start justify-between px-5 md:px-7 py-4"
          style={{ borderBottom: "1px solid rgba(244,244,244,0.18)" }}
        >
          <div>
            <div
              className="text-[12px] font-semibold uppercase tracking-[0.18em] opacity-70 mb-1"
              style={{ fontFamily: "var(--brutal-display)" }}
            >
              {s.subtitle}
            </div>
            <h2
              id="book-modal-title"
              className="font-black text-lg md:text-2xl uppercase tracking-tight"
              style={{
                background: SILVER_H,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {s.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bg ? "Затвори" : lang === "de" ? "Schließen" : "Close"}
            className="w-9 h-9 md:w-10 md:h-10 border-2 border-white font-black text-lg leading-none flex items-center justify-center transition-colors hover:bg-white hover:text-black flex-shrink-0"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 md:p-7">
          {/* UNIVERSAL HUB — every way in, one surface, each option
              labelled with exactly what it does. No forms here: the
              intake lives at /start, the calendar opens in place. */}
          <div className="space-y-3">
            {/* Phones: deliberate two-line stack (label / meta), each
                line nowrap so nothing breaks mid-phrase on any width;
                md+: the original single row. */}
            <button
              type="button"
              data-cal-namespace="30min"
              data-cal-link="vekto/30min"
              data-cal-config={JSON.stringify({ theme: "dark" })}
              className="group w-full py-4 md:py-5 font-black uppercase transition-transform hover:-translate-y-0.5 flex flex-col items-center gap-1.5 md:flex-row md:justify-center md:gap-3"
              style={{
                background: "#f4f4f4",
                color: "#0d0d0d",
                boxShadow: "0 8px 30px rgba(244,244,244,0.14)",
              }}
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap text-base md:text-lg tracking-[0.1em]">
                <span aria-hidden>▦</span>
                {s.calCta}
              </span>
              <span
                className="flex items-center gap-2 whitespace-nowrap text-[12px] font-semibold tracking-[0.08em] opacity-60"
                style={{ fontFamily: "var(--brutal-display)" }}
              >
                {s.calMeta}
                <span aria-hidden className="transition-transform group-hover:translate-x-1.5">→</span>
              </span>
            </button>

            <Link
              href="/start"
              onClick={onClose}
              className="group w-full py-4 md:py-5 font-black uppercase transition-colors text-[#f4f4f4] hover:bg-white hover:text-black flex flex-col items-center gap-1.5 md:flex-row md:justify-center md:gap-3 border-2"
              style={{ borderColor: "rgba(244,244,244,0.55)" }}
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap text-base md:text-lg tracking-[0.1em]">
                <span aria-hidden>✎</span>
                {s.formCta}
              </span>
              <span
                className="flex items-center gap-2 whitespace-nowrap text-[12px] font-semibold tracking-[0.08em] opacity-60"
                style={{ fontFamily: "var(--brutal-display)" }}
              >
                {s.formMeta}
                <span aria-hidden className="transition-transform group-hover:translate-x-1.5">→</span>
              </span>
            </Link>
          </div>

          {/* Direct channels — proper buttons, same outline language as
              the describe-project slab. */}
          <div className="mt-6 pt-5" style={{ borderTop: "1px solid rgba(244,244,244,0.14)" }}>
            <div
              className="text-[12px] font-semibold uppercase tracking-[0.14em] opacity-50 text-center mb-3"
              style={{ fontFamily: "var(--brutal-display)" }}
            >
              {s.or}
            </div>
            {/* Phones: full-width rows (label left, value right) so
                nothing truncates; md+: the original three columns. */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <a
                href="tel:+359882251474"
                className="flex items-center justify-between gap-3 px-4 py-3 md:flex-col md:justify-center md:gap-1 md:py-4 md:px-1 border-2 transition-colors text-[#f4f4f4] hover:bg-white hover:text-black md:text-center"
                style={{ borderColor: "rgba(244,244,244,0.55)" }}
              >
                <span className="flex items-center gap-2.5 md:flex-col md:gap-1">
                  <span className="text-lg md:text-2xl leading-none" aria-hidden>☎</span>
                  <span className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.08em]" style={{ fontFamily: "var(--brutal-display)" }}>
                    {s.call}
                  </span>
                </span>
                <span className="text-[12px] md:text-[11px] opacity-60 tabular-nums md:w-full md:truncate md:px-1" style={{ fontFamily: "var(--brutal-display)" }}>
                  {s.callSub}
                </span>
              </a>
              <a
                href="https://wa.me/359882251474"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-4 py-3 md:flex-col md:justify-center md:gap-1 md:py-4 md:px-1 border-2 transition-colors text-[#f4f4f4] hover:bg-white hover:text-black md:text-center"
                style={{ borderColor: "rgba(244,244,244,0.55)" }}
              >
                <span className="flex items-center gap-2.5 md:flex-col md:gap-1">
                  <span className="text-lg md:text-2xl leading-none" aria-hidden>◉</span>
                  <span className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.08em]" style={{ fontFamily: "var(--brutal-display)" }}>
                    {s.wa}
                  </span>
                </span>
                <span className="text-[12px] md:text-[11px] opacity-60 md:w-full md:truncate md:px-1" style={{ fontFamily: "var(--brutal-display)" }}>
                  {s.waSub}
                </span>
              </a>
              <a
                href="mailto:vektoagency@gmail.com"
                className="flex items-center justify-between gap-3 px-4 py-3 md:flex-col md:justify-center md:gap-1 md:py-4 md:px-1 border-2 transition-colors text-[#f4f4f4] hover:bg-white hover:text-black md:text-center"
                style={{ borderColor: "rgba(244,244,244,0.55)" }}
              >
                <span className="flex items-center gap-2.5 md:flex-col md:gap-1">
                  <span className="text-lg md:text-2xl leading-none" aria-hidden>✉</span>
                  <span className="text-[12px] md:text-[13px] font-bold uppercase tracking-[0.08em]" style={{ fontFamily: "var(--brutal-display)" }}>
                    {s.email}
                  </span>
                </span>
                <span className="text-[12px] md:text-[11px] opacity-60 break-all text-right md:break-normal md:text-center md:w-full md:truncate md:px-1" style={{ fontFamily: "var(--brutal-display)" }}>
                  {s.emailSub}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// HAZARD STRIP — 6px diagonal safety-tape (silver + jet-black) used
// between stages. Very 90s / industrial / brutalist. Replaces the
// plain black border-b that was between each stage before.
// ============================================================================
function HazardStrip() {
  return (
    <div
      aria-hidden
      className="h-2 w-full relative z-[3]"
      style={{
        background:
          "repeating-linear-gradient(-45deg, #0d0d0d, #0d0d0d 10px, #b0b0b0 10px, #b0b0b0 20px)",
      }}
    />
  );
}

// Phone-only journey indicator: the stage rail is hidden below sm, which
// left phones with no sense of position in a nine-stage funnel. A 2px
// silver hairline pinned to the very top edge reads the whole document's
// scroll — same instrument the cinematic preview uses over its film.
function MobileProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] sm:hidden"
      style={{ background: "rgba(244,244,244,0.15)" }}
    >
      <div className="h-full" style={{ width: `${p * 100}%`, background: "#f4f4f4" }} />
    </div>
  );
}

// ============================================================================
// STAGE 01 · HOOK
// ============================================================================
function StageHook({ targetRef, t, lang, openBook }: { targetRef: React.RefObject<HTMLElement | null>; t: (typeof COPY)["bg"]["stage1"]; lang: Lang; openBook: () => void }) {
  // Single-screen centred hero (acquisition.com layout): shout headline,
  // calm typed subline, one big ask. The scroll-driven globe stage is gone;
  // `p` only fades the scroll cue once the visitor moves.
  const p = useStickyProgress(targetRef);
  const inView = useInView(targetRef, 0.2);
  const reduced = useReducedMotion();

  // null until the media query resolves so neither background mounts (and
  // neither downloads) on the wrong device class.
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setIsDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Typewriter: types character-by-character once the section is in view.
  // The old approach was tied to useScrollProgress, but the hero starts
  // at the top of the page so p immediately jumps to ~0.5 on first paint,
  // which meant ~70% of the text was already 'typed' before the user did
  // anything — no visible animation. Time-based reveal fixes it.
  const graphemes = Array.from(t.typed);
  const [typedCount, setTypedCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    // Reduced motion: the line is content, so it still appears — it just
    // appears whole instead of being animated in.
    if (reduced) { setTypedCount(graphemes.length); return; }
    setTypedCount(0);
    let i = 0;
    // Small pre-delay so the first character appears just after the CTAs
    // finish their entry-fade, then ~55ms per character.
    const startAfter = setTimeout(() => {
      const tick = setInterval(() => {
        i += 1;
        setTypedCount(i);
        if (i >= graphemes.length) clearInterval(tick);
      }, 55);
      // Cleanup for the interval when the effect re-runs / unmounts.
      cleanup = () => clearInterval(tick);
    }, 600);
    let cleanup: (() => void) | undefined;
    return () => {
      clearTimeout(startAfter);
      cleanup?.();
    };
  }, [inView, reduced, graphemes.length]);
  const typed = graphemes.slice(0, typedCount).join("");

  return (
    <section
      id="stage-01"
      ref={targetRef}
      className="relative flex flex-col overflow-hidden"
      style={{ minHeight: "100dvh", background: "#0d0d0d", color: "#f4f4f4" }}
    >
      {/* THE REEL — desktop runs the July brand spot; phones keep the
          clients-reel rotation (the spot is a web-only asset, and the
          conditional mount means phones never download its mp4). */}
      <div className="absolute inset-0 z-0">
        {isDesktop === true && (
          <video
            src="/videos/hero-bg-brutal.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
        )}
        {isDesktop === false && <HeroCinematicBg />}
      </div>
      <div aria-hidden className="absolute inset-0 z-[1] pointer-events-none" style={{ background: "rgba(13,13,13,0.62)" }} />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[38%] z-[1] pointer-events-none"
        style={{ background: "linear-gradient(to bottom, rgba(13,13,13,0.96) 0%, rgba(13,13,13,0.6) 55%, transparent 100%)" }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[34%] z-[1] pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(13,13,13,0.96) 0%, rgba(13,13,13,0.6) 55%, transparent 100%)" }}
      />

      {/* MAIN. Desktop: one centred column, acquisition.com-style. Phones:
          a TWO-ANCHOR layout — the question owns the upper third right
          under the header, the ask owns the thumb zone at the bottom, and
          the spacer between them turns the dead void into deliberate
          breathing room instead of a floating island. */}
      <div className="relative z-10 flex-1 flex flex-col items-center md:justify-center text-center px-5 md:px-14 pt-24 md:pt-24 pb-0 md:pb-[7vh] max-w-[1320px] mx-auto w-full min-h-0">
        <div className="w-full">
          {/* Stage marker + positioning plate — stripped to essentials:
              the marker indexes, the plate positions. No era stamp, no
              geography pair, no "AI" prefix. */}
          <div
            className="text-[10px] md:text-xs font-bold uppercase tracking-[0.22em] md:tracking-[0.35em] mb-4 md:mb-8 opacity-60"
            style={{ fontFamily: "var(--brutal-pixel)" }}
          >
            {t.eyebrow}
          </div>

          {/* No positioning plate above the question — a label was filler,
              numbers were noise; both diluted the hook. The eyebrow indexes,
              the question does the talking, the stats live in the rooms. */}

          {/* whitespace-nowrap used to be pinned on both lines while the
              section clipped overflow, so any width where the line did
              not fit silently cut the headline off. That was already a
              risk in English and is a certainty in Bulgarian: Cyrillic
              runs materially wider here (longer strings, and Onest sets
              wider than Space Grotesk). The lines now wrap, and the type
              scale is sized against the Bulgarian string, not the
              English one. */}
          <h1
            className="font-black tracking-[-0.03em] max-w-full"
            style={{
              // Sized so the longest Bulgarian line ("БИЗНЕСЪТ ТИ ЗАСЛУЖАВА
              // ЛИ", 24 chars) holds ONE line inside the 1320px column at
              // the cap. The 32px floor holds the phone stack at THREE
              // lines max in both languages — lines wrap at spaces,
              // nothing can clip.
              fontSize: "calc(clamp(32px, 5vw, 86px) * var(--bgk, 1))",
              lineHeight: 0.96,
              overflowWrap: "break-word",
              hyphens: "none",
            }}
          >
            <span className="block">{t.headline1}</span>
            <span className="block">
              {t.headline2Prefix}{" "}
              <span
                className="italic pr-[0.08em]"
                style={{
                  background: SILVER_H,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t.headline2Highlight}
              </span>
            </span>
          </h1>

          {/* Typewriter line — now the calm centred subline under the
              shout, where acquisition.com runs its supporting sentence. */}
          <div
            className="mt-5 md:mt-7 flex items-center justify-center gap-2 md:gap-3 font-bold uppercase text-[12px] md:text-lg tracking-[0.12em] md:tracking-[0.25em] whitespace-nowrap px-2"
            style={{
              opacity: inView ? 0.75 : 0,
              transition: "opacity 400ms ease",
              minHeight: "1.4em",
            }}
          >
            <span className="inline-block h-[0.85em] w-[3px]" style={{ background: "#f4f4f4" }} />
            <span>{typed}</span>
            <span
              className="inline-block h-[0.85em] w-[8px] animate-pulse"
              style={{ background: "#f4f4f4" }}
            />
          </div>
        </div>

        {/* Mobile spacer — pushes the ask into the thumb zone; gone on md
            where the column centres as one block. */}
        <div className="flex-1 md:hidden" aria-hidden />

        <div className="w-full md:w-auto flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4 mb-[6vh] md:mb-0 mt-6 md:mt-10">
          {/* Primary — the universal contact hub: calendar, intake and
              direct channels behind one honest label. */}
          <button
            type="button"
            onClick={openBook}
            className="group w-full max-w-[380px] md:w-auto md:max-w-none inline-flex items-center justify-center gap-4 px-8 md:px-14 py-5 md:py-6 font-black uppercase text-lg md:text-2xl tracking-tight transition-transform hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: "#f4f4f4",
              color: "#0d0d0d",
              boxShadow: "8px 8px 0 0 #3a3a3a",
            }}
          >
            {t.ctaPrimary}
            <span aria-hidden className="transition-transform group-hover:translate-x-2">→</span>
          </button>
          {/* Secondary — the work, one click away. */}
          <Link
            href="/portfolio"
            className="w-full max-w-[380px] md:w-auto md:max-w-none inline-flex items-center justify-center gap-3 px-8 md:px-10 py-5 md:py-6 border-2 font-black uppercase text-base md:text-xl tracking-tight transition-colors text-[#f4f4f4] hover:bg-white hover:text-black"
            style={{ borderColor: "rgba(244,244,244,0.6)" }}
          >
            <span aria-hidden>▶</span>
            {t.ctaSecondary}
          </Link>
        </div>

      </div>

    </section>
  );
}

// ============================================================================
// STAGE 03 · FOUR ROOMS · sticky horizontal pan (progress now normalized)
// ============================================================================
function StageRooms({ targetRef, t }: { targetRef: React.RefObject<HTMLElement | null>; t: (typeof COPY)["bg"]["stage3"] }) {
  const p = useStickyProgress(targetRef);
  const translate = -300 * p;
  const currentRoom = Math.min(4, Math.round(p * 3) + 1);

  return (
    <section
      id="stage-03"
      ref={targetRef}
      className="relative h-[300vh] md:h-[400vh] ground-ink"
    >
      <div className="sticky top-0 h-screen" style={{ overflowX: "clip" }}>
        {/* ROOM PLATES — room i is centred at p = i/3, so each plate peaks
            exactly when its card lands and hands over at the midpoint.
            Desaturated and scrimmed: the film's world stays jet + silver,
            the frame underneath is texture, never a competing picture. */}
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          {ROOM_PLATES.map((src, i) => {
            const o = Math.max(0, Math.min(1, 1 - Math.abs(p - i / 3) * 3));
            return (
              <div
                key={src}
                className="absolute inset-0"
                style={{
                  opacity: o * 0.5,
                  transform: `scale(${(1.05 - 0.05 * o).toFixed(4)})`,
                  transition: "opacity 120ms linear",
                  willChange: "opacity, transform",
                }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                  style={{ filter: "contrast(1.08)" }}
                  priority={false}
                />
              </div>
            );
          })}
          {/* Scrim — keeps the cards readable and pulls the edges back to jet. */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #141414 0%, rgba(20,20,20,0.35) 30%, rgba(20,20,20,0.35) 70%, #141414 100%), linear-gradient(180deg, #141414 0%, rgba(20,20,20,0.12) 32%, rgba(20,20,20,0.28) 70%, #141414 100%)",
            }}
          />
        </div>

        {/* Pushed below the fixed transparent header — at top-6 the eyebrow
            sat directly under the wordmark. */}
        <div className="absolute top-20 md:top-24 left-6 md:left-14 z-10">
          <div
            className="text-xs font-bold uppercase tracking-[0.35em] mb-2"
            style={{ fontFamily: "var(--brutal-pixel)" }}
          >
            {t.eyebrow}
          </div>
          <div
            className="inline-flex items-center gap-2 px-2 py-1 border-2 border-black text-[11px] font-bold uppercase tracking-[0.2em]"
            style={{ background: SILVER_H, color: "#0d0d0d", boxShadow: "3px 3px 0 0 #3a3a3a" }}
          >
            {String(currentRoom).padStart(2, "0")} / 04
          </div>
        </div>

        <div className="absolute bottom-8 left-6 md:left-14 z-10 flex gap-2">
          {t.rooms.map((_, i) => {
            const active = i + 1 === currentRoom;
            return (
              <span
                key={i}
                className="h-[3px] border-2 transition-all"
                style={{
                  width: active ? 56 : 16,
                  borderColor: "rgba(244,244,244,0.5)",
                  background: active ? SILVER_H : "transparent",
                }}
              />
            );
          })}
        </div>

        <div
          className="flex h-full"
          style={{
            width: "400vw",
            transform: `translateX(${translate}vw)`,
            willChange: "transform",
          }}
        >
          {t.rooms.map((r) => (
            <div
              key={r.id}
              // Extra right padding from lg up so a room panel never slides
              // under the fixed stage rail — which now takes clicks, so
              // overlapping it would swallow them.
              className="w-screen h-full flex-shrink-0 flex items-center justify-center px-6 md:px-16 lg:pr-28"
            >
              <div className="max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 w-full items-center">
                <div
                  className="border-2 p-6 md:p-8"
                  style={{
                    background: "#0d0d0d",
                    color: "#f4f4f4",
                    borderColor: "rgba(244,244,244,0.3)",
                    boxShadow: "8px 8px 0 0 #2a2a2a",
                    overflow: "hidden",
                  }}
                >
                  <div
                    className="inline-block px-2 py-1 border-2 border-black text-[12px] font-bold uppercase tracking-[0.25em] mb-6"
                    style={{ background: SILVER_H, color: "#0d0d0d" }}
                  >
                    {t.roomBadge}{r.id}
                  </div>
                  <h3
                    className="font-black leading-[0.9] tracking-[-0.03em] mb-6 break-words"
                    style={{
                      fontSize: "calc(clamp(34px, 4.6vw, 68px) * var(--bgk, 1))",
                      fontFamily: "var(--brutal-display-mixed)",
                    }}
                  >
                    {r.title}
                  </h3>
                  <div
                    className="text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ fontFamily: "var(--brutal-pixel)" }}
                  >
                    {r.detail}
                  </div>
                </div>

                <div
                  className="border-2 p-6 md:p-10"
                  style={{
                    background: "#0d0d0d",
                    color: "#f4f4f4",
                    borderColor: "rgba(244,244,244,0.3)",
                    boxShadow: "8px 8px 0 0 #2a2a2a",
                  }}
                >
                  <div
                    className="text-[11px] font-bold uppercase tracking-[0.25em] opacity-70 mb-4"
                    style={{ fontFamily: "var(--brutal-pixel)" }}
                  >
                    {r.label}
                  </div>
                  <div
                    className="font-black leading-none tabular-nums"
                    style={{
                      fontSize: "calc(clamp(72px, 12vw, 200px) * var(--bgk, 1))",
                      letterSpacing: "-0.03em",
                      background: SILVER_H,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {r.num}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// STAGE 04 · ROSTER · brand + region only, no fabricated per-client stats
// ============================================================================
// ============================================================================
// STAGE 04 · CASES — 3 real case cards, before/duration/highlight
// Reveals as a stagger on scroll-in. Each card = hard-bordered plate
// with big silver metric on dark ground, brand + duration + one-liner.
// ============================================================================
// First four English clips, portrait only, in portfolio order.
const HOME_WORK: Clip[] = (bunnyData.clips as Clip[])
  .filter((c) => !c.excludeFromPortfolio && c.language === "en" && c.portrait !== false)
  .slice(0, 4);

export function StageCases({ targetRef, t }: { targetRef: React.RefObject<HTMLElement | null>; t: (typeof COPY)["bg"]["stageCases"] }) {
  const [expanded, setExpanded] = useState<Clip | null>(null);
  return (
    <section
      id="stage-04"
      ref={targetRef}
      className="ground-graphite"
      style={{ color: "#f4f4f4", minHeight: "100vh" }}
    >
      <div className="px-6 md:px-14 py-20 md:py-28 max-w-[1400px] mx-auto">
        <div
          className="text-xs font-bold uppercase tracking-[0.35em] mb-6 opacity-60"
          style={{ fontFamily: "var(--brutal-pixel)" }}
        >
          {t.eyebrow}
        </div>

        {/* The work itself: the first English clips of the portfolio, in
            its order, playable on the spot. The case cards that stood here
            pointed at results the site no longer shows. */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-7 mt-4">
          {HOME_WORK.map((c, i) => (
            <ClipTile key={c.id} clip={c} idx={i} onExpand={() => setExpanded(c)} />
          ))}
        </div>
        <div className="mt-10 md:mt-12 flex justify-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 border-[1.5px] border-[#f4f4f4]/75 px-6 py-3.5 font-black uppercase text-[12px] md:text-[13px] tracking-[0.16em] transition-colors text-[#f4f4f4] hover:bg-white hover:text-black"
          >
            {t.seeAll}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
      {expanded && <ClipLightbox clip={expanded} onClose={() => setExpanded(null)} />}
    </section>
  );
}

// Individual case card — extracted so it can own its own counter + enter
// animation. Card enters with rotate+scale+translate (alternating rotate
// direction per card for punchy variation), metric number ticks up from
// 0 to target after the card lands.
function CaseCard({
  c,
  inView,
  idx,
  viewLabel,
}: {
  c: { brand: string; slug: string; category: string; focus: string; highlight: string };
  inView: boolean;
  idx: number;
  viewLabel: string;
}) {
  // Alternate rotation direction for a livelier grid entry.
  const rot = idx % 2 === 0 ? -1.5 : 1.5;

  return (
    <Link
      href={`/case-studies#${c.slug}`}
      className="group border-2 flex flex-col overflow-hidden hover:-translate-x-0.5 hover:-translate-y-0.5"
      style={{
        background: "#0d0d0d",
        color: "#f4f4f4",
        borderColor: "rgba(244,244,244,0.3)",
        boxShadow: "8px 8px 0 0 #2a2a2a",
        opacity: inView ? 1 : 0,
        transform: inView
          ? "translateY(0) scale(1) rotate(0deg)"
          : `translateY(60px) scale(0.92) rotate(${rot}deg)`,
        transition: inView
          ? "transform 180ms ease, opacity 200ms ease"
          : `opacity 620ms cubic-bezier(0.16,1,0.3,1) ${idx * 160}ms, transform 720ms cubic-bezier(0.16,1,0.3,1) ${idx * 160}ms`,
      }}
    >
      {/* Header — brand + category */}
      <div className="px-5 py-4 border-b-2 flex items-center justify-between" style={{ borderColor: "rgba(244,244,244,0.25)" }}>
        {(() => {
          const mark = CASE_LOGOS[c.slug];
          return mark ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={mark.src}
              alt={c.brand}
              loading="lazy"
              decoding="async"
              className="h-5 md:h-6 w-auto max-w-[130px] object-contain"
              style={{ filter: mark.invert ? "invert(1) hue-rotate(180deg) saturate(1.15)" : undefined }}
            />
          ) : (
            <div className="font-black text-lg uppercase tracking-tight">{c.brand}</div>
          );
        })()}
        <div
          className="text-[12px] uppercase tracking-[0.2em] opacity-60"
          style={{ fontFamily: "var(--brutal-pixel)" }}
        >
          {c.category}
        </div>
      </div>

      {/* The card's centre: what the work was, in the same silver the
          counter used to hold. */}
      <div className="px-5 py-8 md:py-10 flex-1 flex items-center">
        <div
          className="font-black uppercase leading-[0.98] tracking-[-0.02em]"
          style={{
            fontSize: "calc(clamp(26px, 3vw, 40px) * var(--bgk, 1))",
            background: SILVER_H,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {c.focus}
        </div>
      </div>

      {/* Duration + highlight */}
      <div className="p-5 space-y-3">
        <p className="text-[13px] leading-[1.5] font-medium">
          {c.highlight}
        </p>
        <span
          className="flex items-center gap-2 pt-1 text-[11px] font-bold uppercase tracking-[0.2em] opacity-55 group-hover:opacity-100 transition-opacity"
          style={{ fontFamily: "var(--brutal-pixel)" }}
        >
          {viewLabel}
          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}


export function StageCast({ targetRef, t }: { targetRef: React.RefObject<HTMLElement | null>; t: (typeof COPY)["bg"]["stage4"] }) {
  const inView = useInView(targetRef, 0.15);
  return (
    <section
      id="stage-02"
      ref={targetRef}
      className="ground-grid"
      style={{ color: "#f4f4f4", minHeight: "100vh" }}
    >
      <div className="px-6 md:px-14 py-20 md:py-28 max-w-[1400px] mx-auto">
        <div
          className="text-xs font-bold uppercase tracking-[0.35em] mb-6 opacity-60"
          style={{ fontFamily: "var(--brutal-pixel)" }}
        >
          {t.eyebrow}
        </div>
        <h2
          className="font-black leading-[0.94] tracking-[-0.03em] uppercase mb-14 md:whitespace-nowrap"
          style={{
            // One line from md up. The cap and the vw coefficient are set
            // by the LONGER of the two headlines ("100+ BRANDS IN THE
            // PORTFOLIO." in Latin), so neither language can wrap inside
            // the 1400px container; phones still wrap freely.
            fontSize: "calc(clamp(36px, 4.64vw, 71px) * var(--bgk, 1))",
          }}
        >
          {t.headline1}
        </h2>

        {/* Four per row on EVERY viewport — on phones the tiles drop their
            name plates and badges and read as a pure logo wall: mass is
            the message. */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-1.5 md:gap-3">
          {ROSTER.map((c, i) => {
            // Alternate rotation direction per column for a punchier
            // pop-into-place feel across the whole grid.
            const rot = i % 2 === 0 ? -2 : 2;
            return (
            <div
              key={c.name}
              className="border-2 border-white bg-white flex flex-col relative"
              style={{
                // dark:true = the logo file is white/light-native and made
                // for dark grounds — the tile flips to jet and shows the
                // ORIGINAL colors instead of a broken invert.
                background: c.dark ? "#0d0d0d" : undefined,
                borderColor: c.dark ? "rgba(244,244,244,0.45)" : undefined,
                aspectRatio: "5/4",
                boxShadow: "5px 5px 0 0 #8a8a8a",
                opacity: inView ? 1 : 0,
                transform: inView
                  ? "translateY(0) scale(1) rotate(0deg)"
                  : `translateY(30px) scale(0.85) rotate(${rot}deg)`,
                transition: `opacity 620ms cubic-bezier(0.16,1,0.3,1) ${i * 55}ms, transform 720ms cubic-bezier(0.16,1,0.3,1) ${i * 55}ms`,
              }}
            >
              {/* Logo panel — object-contain across the FULL panel, so every
                  mark scales to the largest size its own aspect ratio allows.
                  The old fixed h-78% inside a p-6 box left tall logos tiny and
                  wide ones floating in whitespace. */}
              <div className="flex-1 flex items-center justify-center p-1.5 md:p-3 min-h-0">
                <Image
                  src={c.logo}
                  alt={c.name}
                  width={220}
                  height={110}
                  className="w-full h-full object-contain"
                  style={{ filter: c.invert ? "invert(1)" : undefined }}
                  unoptimized
                />
              </div>

              {/* Name plate — region moved here from a floating corner badge,
                  which used to sit on top of the mark and cost the panel its
                  whole top-right corner. */}
              <div
                className="hidden md:flex items-center justify-between gap-1.5 border-t-2 border-black px-2 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] leading-none"
                style={{ color: c.dark ? "#f4f4f4" : "#0d0d0d", borderColor: c.dark ? "rgba(244,244,244,0.35)" : undefined }}
              >
                <span className="truncate">{c.name}</span>
                <span
                  className="shrink-0 opacity-45 text-[10px] tracking-[0.12em]"
                  style={{ fontFamily: "var(--brutal-pixel)" }}
                >
                  {t.region[c.region]}
                </span>
              </div>
            </div>
          );
          })}
        </div>


      </div>
    </section>
  );
}

// ============================================================================
// STAGE 05 · THE STANDARD (replaces the fake "12 slots" scarcity)
// 4 principles fill in as scroll progresses through this section.
// ============================================================================

// ============================================================================
// STAGE 06 · QUALIFY
// ============================================================================
// A contact sheet of the actual work: every portfolio cover in a tight
// greyscale grid, like frames laid out on a light table. It sits behind
// the stage-05 pass so "what you get" stands on what we have made, and it
// never repeats a room plate from stage 03. Covers are repeated to fill
// the frame on any screen; CSS backgrounds keep every tile full-size
// even before its picture arrives.
const SHEET_COVERS: string[] = (
  bunnyData.clips as { thumbnail: string; excludeFromPortfolio?: boolean }[]
)
  .filter((c) => !c.excludeFromPortfolio && c.thumbnail)
  // 200 px greyscale copies (public/videos/thumbnails/sm): the sheet shows
  // them dimmed and small, so the full covers would be wasted bytes.
  .map((c) => c.thumbnail.replace(/^\/videos\/thumbnails\/([^/]+)\.(webp|jpg)$/, "/videos/thumbnails/sm/$1.webp"));

function ContactSheet({ p = 0 }: { p?: number }) {
  const covers = [...SHEET_COVERS, ...SHEET_COVERS, ...SHEET_COVERS].slice(0, 36);
  // The sheet sits four screens down: its pictures load only once the
  // stage comes within a screen of the viewport, not with the first paint.
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); }
    }, { rootMargin: "100% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  return (
    <div ref={ref} aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute -inset-[4%] grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-9 gap-[6px] md:gap-2 content-center"
        // Drifts slowly up and across as the visitor scrolls, so the sheet
        // reads as film moving past the pass rather than a frozen wall.
        style={{
          transform: `rotate(-4deg) scale(1.12) translate3d(${(p - 0.5) * -3}%, ${(p - 0.5) * -9}%, 0)`,
          willChange: "transform",
        }}
      >
        {covers.map((src, i) => (
          <div
            key={i}
            className="w-full aspect-[9/16] bg-center bg-cover"
            style={{
              backgroundImage: near ? `url(${src})` : undefined,
              backgroundColor: "#1c1c1c",
              filter: "contrast(1.1) brightness(0.8)",
              opacity: 0.55,
            }}
          />
        ))}
      </div>
      {/* Scrim: darker toward the middle where the pass sits, fading to the
          section ground at every edge so the sheet has no hard border. */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 55% 60% at 50% 50%, rgba(20,20,20,0.82) 0%, rgba(20,20,20,0.55) 60%, rgba(20,20,20,0.35) 100%)",
            "linear-gradient(180deg, #141414 0%, transparent 18%, transparent 82%, #141414 100%)",
            "linear-gradient(90deg, #141414 0%, transparent 10%, transparent 90%, #141414 100%)",
          ].join(", "),
        }}
      />
    </div>
  );
}

function StageQualify({ targetRef, t, openBook }: { targetRef: React.RefObject<HTMLElement | null>; t: (typeof COPY)["bg"]["stage6"]; openBook: () => void }) {
  // The qualification is one physical OBJECT — an access pass being
  // stamped criterion by criterion as the visitor scrolls — instead of a
  // third page-wide list in a row (06 draws a line, 07 is display type).
  const p = useStickyProgress(targetRef);
  // Stamps follow the scroll both ways: scrolling down stamps the next
  // criterion, scrolling back up lifts it again. Spread evenly across the
  // run: first at ~10%, then one every ~17%, no dead stretch between.
  const checked = Math.min(t.items.length, Math.max(0, Math.floor((p - 0.1) / 0.17) + 1));
  const all = checked >= t.items.length;
  return (
    <section
      id="stage-05"
      ref={targetRef}
      className="relative h-[190vh] md:h-[240vh] ground-steel" style={{ color: "#f4f4f4" }}
    >
      <style>{`
        @keyframes q-stamp {
          0%   { transform: translateY(-40%) scale(1.7) rotate(-10deg); opacity: 0; }
          55%  { transform: translateY(0) scale(0.9) rotate(2deg); opacity: 1; }
          100% { transform: none; opacity: 1; }
        }
        @keyframes q-tick { to { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) {
          [style*="q-stamp"], [style*="q-tick"] { animation-duration: 1ms !important; animation-delay: 0ms !important; }
        }
      `}</style>
      <div className="sticky top-0 h-screen flex items-center justify-center px-6 md:px-14 pt-[56px] md:pt-[76px] overflow-hidden">
        <ContactSheet p={p} />
        <div
          className="relative z-10 w-full max-w-xl flex flex-col border-2"
          style={{
            background: "rgba(13,13,13,0.9)",
            borderColor: "rgba(244,244,244,0.45)",
            boxShadow: "10px 10px 0 0 #2a2a2a",
          }}
        >
          {/* Pass header — stage marker left, stamp counter right. */}
          <div
            className="flex items-center justify-between px-4 md:px-6 py-3 border-b-2"
            style={{ borderColor: "rgba(244,244,244,0.25)" }}
          >
            <span
              className="text-[11px] md:text-xs font-bold uppercase tracking-[0.3em] opacity-70"
              style={{ fontFamily: "var(--brutal-pixel)" }}
            >
              {t.eyebrow}
            </span>
            <span
              className="text-[11px] md:text-xs font-bold uppercase tracking-[0.3em] tabular-nums"
              style={{
                fontFamily: "var(--brutal-pixel)",
                background: SILVER_H,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {String(checked).padStart(2, "0")}/{String(t.items.length).padStart(2, "0")}
            </span>
          </div>

          <div className="px-4 md:px-6 pt-5 pb-1">
            <h2
              className="font-black uppercase tracking-tight leading-[1.05]"
              style={{ fontSize: "calc(clamp(21px, 2.4vw, 32px) * var(--bgk, 1))" }}
            >
              {t.headlinePrefix}{" "}
              <span
                className="italic pr-[0.08em]"
                style={{
                  background: SILVER_H,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t.headlineHighlight}
              </span>
              {t.headlineSuffix}
            </h2>
          </div>

          <div className="px-4 md:px-6 py-3">
            {t.items.map((q, i) => {
              const done = i < checked;
              return (
                <div
                  key={q}
                  className="flex items-start gap-4 py-3.5 transition-all duration-500"
                  style={{
                    borderBottom:
                      i < t.items.length - 1 ? "1px solid rgba(244,244,244,0.14)" : "none",
                    opacity: done ? 1 : 0.4,
                  }}
                >
                  {/* The box never changes size, so rows stay aligned. A
                      stamp lands inside it: the silver plate drops in from
                      above, tilted and oversized, and settles; the tick
                      then draws itself across it. Both run once, when the
                      criterion is stamped; scrolling back up lifts the stamp. */}
                  <span
                    className="relative mt-0.5 w-7 h-7 flex-shrink-0 border-2"
                    style={{ borderColor: done ? "rgba(244,244,244,0.85)" : "rgba(244,244,244,0.5)" }}
                  >
                    {done && (
                      <>
                        <span
                          aria-hidden
                          className="absolute inset-0"
                          style={{ background: SILVER, animation: "q-stamp 420ms cubic-bezier(0.2, 1.3, 0.4, 1) both" }}
                        />
                        <svg
                          className="absolute inset-0 m-auto"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden
                        >
                          <path
                            d="M3 8L7 12L13 4"
                            stroke="#0d0d0d"
                            strokeWidth="2.5"
                            strokeLinecap="square"
                            style={{
                              strokeDasharray: 18,
                              strokeDashoffset: 18,
                              animation: "q-tick 320ms ease-out 260ms forwards",
                            }}
                          />
                        </svg>
                      </>
                    )}
                  </span>
                  <span className="text-sm md:text-base leading-[1.4] font-bold uppercase">
                    {q}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Verdict — arms only once every criterion is stamped; opens the
              calendar directly, same action as every "запази разговор". */}
          <button
            type="button"
            data-cal-namespace="30min"
            data-cal-link="vekto/30min"
            data-cal-config={JSON.stringify({ theme: "dark" })}
            className="m-4 md:m-6 mt-2 border-2 py-3.5 font-black uppercase text-sm md:text-base tracking-[0.15em] transition-all duration-500"
            style={{
              background: all ? "#f4f4f4" : "transparent",
              color: all ? "#0d0d0d" : "rgba(244,244,244,0.45)",
              borderColor: all ? "#f4f4f4" : "rgba(244,244,244,0.3)",
              boxShadow: all ? "5px 5px 0 0 #6d6d6d" : "none",
            }}
          >
            → {t.verdict}
          </button>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// STAGE 07 · ASK
// ============================================================================
function StageAsk({ targetRef, t, openBook }: { targetRef: React.RefObject<HTMLElement | null>; t: (typeof COPY)["bg"]["stage7"]; openBook: () => void }) {
  const inView = useInView(targetRef, 0.35);
  return (
    <section
      id="stage-06"
      ref={targetRef}
      className="relative ground-hatch"
      style={{ color: "#f4f4f4", minHeight: "100vh" }}
    >
      <div className="px-6 md:px-14 py-16 md:py-40 max-w-[1400px] mx-auto text-center relative">
        {/* A soft radial bloom used to sit behind this block and an 80px
            glow around the CTA. Both are the generic dark-page-with-a-glow
            look this design is explicitly built against, and neither
            survives the "no gradients on physical elements" rule. The
            hazard rules below do the same framing job with hard edges. */}
        <div
          aria-hidden
          className="absolute inset-x-6 md:inset-x-14 top-10 bottom-10 pointer-events-none border-y-2 border-dashed transition-opacity duration-700"
          style={{ borderColor: "rgba(244,244,244,0.14)", opacity: inView ? 1 : 0 }}
        />

        <div className="relative">
          <div
            className="text-xs font-bold uppercase tracking-[0.35em] mb-10 opacity-60"
            style={{ fontFamily: "var(--brutal-pixel)" }}
          >
            {t.eyebrow}
          </div>
          <h2
            className="font-black leading-[0.9] tracking-[-0.03em] uppercase mb-12 md:mb-16"
            style={{ fontSize: "calc(clamp(38px, 8vw, 128px) * var(--bgk, 1))" }}
          >
            {t.headlinePrefix}{" "}
            <span
              className="italic pr-[0.08em]"
              style={{
                background: SILVER_H,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t.headlineHighlight}
            </span>
          </h2>

          <button
            type="button"
            data-cal-namespace="30min"
            data-cal-link="vekto/30min"
            data-cal-config={JSON.stringify({ theme: "dark" })}
            className="group inline-flex items-center gap-4 px-8 md:px-14 py-5 md:py-8 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: "#f4f4f4",
              color: "#0d0d0d",
              boxShadow: "10px 10px 0 0 #3a3a3a",
            }}
          >
            <span className="font-black text-xl md:text-3xl uppercase tracking-tight">
              {t.cta}
            </span>
            <span className="font-black text-xl md:text-3xl transition-transform group-hover:translate-x-2">
              →
            </span>
          </button>

          {/* Secondary ways in — same shape the old theme used under its
              primary CTA (call with the number, then the written brief),
              instead of a bare dotted line of contacts. */}
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href="tel:+359882251474"
              className="inline-flex items-center gap-2.5 border-[1.5px] px-6 py-3 text-[12px] font-black uppercase tracking-[0.14em] transition-colors text-[#f4f4f4] hover:bg-white hover:text-black"
              style={{ borderColor: "rgba(244,244,244,0.6)" }}
            >
              <span aria-hidden>☎</span>
              {t.callCta}
              <span className="tabular-nums opacity-60">+359 88 225 1474</span>
            </a>
            <Link
              href="/start"
              className="inline-flex items-center gap-2.5 border-[1.5px] px-6 py-3 text-[12px] font-black uppercase tracking-[0.14em] transition-colors text-[#f4f4f4] hover:bg-white hover:text-black"
              style={{ borderColor: "rgba(244,244,244,0.6)" }}
            >
              <span aria-hidden>✎</span>
              {t.formCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
