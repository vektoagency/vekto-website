"use client";

import Link from "next/link";
import { NAMED_CASES } from "../work/cases";
import { useEffect, useRef, useState } from "react";
import { getCalApi } from "@calcom/embed-react";
import bunnyData from "../data/bunny-clips.json";
import { useT, useLang, type Lang } from "../i18n/LangProvider";

// Lighter preview-video URL — Bunny: 1080p → 480p; local: file.mp4 → file-480p.mp4.
// Both forms exist in /public/videos for our local clips, and Bunny serves the
// 480p rendition for every uploaded clip. Lightbox keeps the original 1080p/full.
function previewVideoUrl(src: string | null): string | null {
  if (!src) return null;
  if (src.startsWith("/")) return src.replace(/\.mp4$/, "-480p.mp4");
  return src.replace("play_1080p.mp4", "play_480p.mp4");
}

export type Clip = {
  id: string;
  brand: string;
  logo?: string;
  category: string;
  description: string;
  thumbnail: string;
  previewMp4: string | null;
  hlsPlaylist: string | null;
  embedUrl: string | null;
  duration: number | null;
  width?: number | null;
  height?: number | null;
  portrait?: boolean;
  metric?: string | null;
  href?: string | null;
  featured?: boolean;
  // Hero-only flag — clip stays in bunny-clips.json so the homepage Hero
  // (heroFeaturedClipIds in hero-featured-clips.ts) can keep referencing
  // it, but it does NOT appear in the /portfolio grid. Used for the
  // no-subtitles "atmospheric" version of vekto-showreel which is
  // duplicated by the subtitled 06b550bb agency reel in the portfolio.
  excludeFromPortfolio?: boolean;
  // Real-shot clip kept in the data (homepage walls, /cv) but left out
  // of the /portfolio grid, so one brand does not fill the real tab.
  archived?: boolean;
  // Spoken / on-screen language. The site is English only, so Bulgarian
  // cuts stay in the data (hero, /hospitality) but out of the grid.
  language?: "en" | "bg";
  // Filmed with real people and places, or made with AI. Drives the
  // homepage work tabs.
  kind?: "real" | "ai";
  // Groups a clip onto /hospitality — the English-only tab we send to
  // hotels and villa owners. "hotel" = a place people stay in, "property"
  // = a building we sold on camera. Kept apart so the page never implies
  // a residential development was a hotel client.
  hospitality?: "hotel" | "property";
};

const clips = (bunnyData.clips as Clip[]).filter((c) => !c.excludeFromPortfolio && !c.archived);

// Labels for the work tabs and the clip grid, per language. `intro` is the
// short title + line shown above each tab's work, saying what it presents.
type TabIntro = { title: string; text: string };
const WORK_COPY: Record<
  Lang,
  {
    tabs: Record<WorkTabId, string>;
    intro: Record<WorkTabId, TabIntro>;
    open: string;
    tabsAria: string;
    soon: string;
    bgWork: string;
    enWork: string;
    close: string;
    closeAria: string;
  }
> = {
  en: {
    tabs: { ai: "AI videos", real: "Real videos", sites: "Websites", cases: "Case studies" },
    intro: {
      ai: {
        title: "Ads without a shoot day",
        text: "The product, the place and the presenter are made with AI, so we can try many versions of one ad without a camera or a crew.",
      },
      real: {
        title: "People on camera",
        text: "Real people, filmed with a camera: owners, creators, presenters. We write the script.",
      },
      sites: {
        title: "Where the ads lead",
        text: "Online stores and lead pages the ads send people to. The ad brings the visitor, the site turns them into an order.",
      },
      cases: {
        title: "Numbers from the ad account",
        text: "Real clients and what their ads brought in. Every case shows the Ads Manager screen.",
      },
    },
    open: "Read the case",
    tabsAria: "Work by type",
    soon: "Coming soon.",
    bgWork: "Videos in Bulgarian",
    enWork: "Videos in English",
    close: "× close",
    closeAria: "Close preview",
  },
  de: {
    tabs: { ai: "AI-Videos", real: "Echte Videos", sites: "Websites", cases: "Case Studies" },
    intro: {
      ai: {
        title: "Werbung ohne Drehtag",
        text: "Produkt, Ort und Sprecher entstehen mit AI. So testen wir viele Versionen einer Anzeige ohne Kamera und Team.",
      },
      real: {
        title: "Menschen vor der Kamera",
        text: "Echte Menschen, mit der Kamera gedreht: Inhaber, Creator, Sprecher. Das Skript schreiben wir.",
      },
      sites: {
        title: "Wohin die Anzeigen führen",
        text: "Onlineshops und Anfrageseiten, auf die die Anzeigen führen. Die Anzeige bringt die Besucher, die Seite macht daraus Bestellungen.",
      },
      cases: {
        title: "Zahlen aus dem Werbekonto",
        text: "Echte Kunden und was ihre Anzeigen gebracht haben. Jeder Fall zeigt den Screen aus dem Ads Manager.",
      },
    },
    open: "Zur Case Study",
    tabsAria: "Arbeiten nach Typ",
    soon: "Demnächst.",
    bgWork: "Videos auf Bulgarisch",
    enWork: "Videos auf Englisch",
    close: "× schließen",
    closeAria: "Vorschau schließen",
  },
  bg: {
    tabs: { ai: "AI видеа", real: "Реални видеа", sites: "Сайтове", cases: "Резултати" },
    intro: {
      ai: {
        title: "Реклами без снимачен ден",
        text: "Продуктът, мястото и говорителят са направени с AI. Така пробваме много версии на една реклама без камера и екип.",
      },
      real: {
        title: "Хора пред камерата",
        text: "Истински хора, заснети с камера: собственици, креатори, говорители. Сценария пишем ние.",
      },
      sites: {
        title: "Къде водят рекламите",
        text: "Онлайн магазини и страници за заявки, към които водят рекламите. Рекламата довежда хората, а сайтът ги превръща в поръчки.",
      },
      cases: {
        title: "Числа от рекламния акаунт",
        text: "Истински клиенти и какво им донесоха рекламите. Всеки кейс показва екрана от Ads Manager.",
      },
    },
    open: "Виж казуса",
    tabsAria: "Работа по вид",
    soon: "Очаквайте скоро.",
    bgWork: "Видеа на български",
    enWork: "Видеа на английски",
    close: "× затвори",
    closeAria: "Затвори прегледа",
  },
};

// The work in two runs, each under its own labelled rule: English first,
// then the Bulgarian cuts. The site is English, so the English work leads;
// the Bulgarian work stays visible below its line instead of being hidden.
export function ClipSections({
  clips,
  onExpand,
}: {
  clips: Clip[];
  onExpand: (c: Clip) => void;
}) {
  const { lang } = useLang();
  const w = WORK_COPY[lang];
  const en = clips.filter((c) => c.language !== "bg");
  const bg = clips.filter((c) => c.language === "bg");
  const grid =
    "grid grid-flow-dense grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-7 auto-rows-auto";
  // A run made only of portrait clips is laid out as a centred wrap with
  // the same column widths, so a short last row sits in the middle instead
  // of leaving a hole on the right. Runs with landscape clips keep the
  // dense grid (those tiles already centre themselves on their own row).
  const portraitOnly = (list: Clip[]) => list.every((c) => c.portrait !== false);
  const wrap = "flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-7";
  const cell =
    "w-[calc(50%-8px)] sm:w-[calc((100%-32px)/3)] md:w-[calc((100%-48px)/3)] lg:w-[calc((100%-84px)/4)] [&>*]:w-full";
  const run = (list: Clip[], offset: number) =>
    portraitOnly(list) ? (
      <div className={wrap}>
        {list.map((c, i) => (
          <div key={c.id} className={cell}>
            <ClipTile clip={c} idx={offset + i} onExpand={() => onExpand(c)} />
          </div>
        ))}
      </div>
    ) : (
      <div className={grid}>
        {list.map((c, i) => (
          <ClipTile key={c.id} clip={c} idx={offset + i} onExpand={() => onExpand(c)} />
        ))}
      </div>
    );
  // The first rule sits at the top of the run; a second one gets air above.
  const rule = (label: string, count: number, first: boolean) => (
    <div
      className={`flex items-center gap-4 md:gap-6 ${first ? "mb-6 md:mb-8" : "mt-12 md:mt-16 mb-6 md:mb-8"}`}
      role="separator"
      aria-label={label}
    >
      <span aria-hidden className="h-px flex-1" style={{ background: "rgba(244,244,244,0.3)" }} />
      <span className="shrink-0 font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-[#f4f4f4]/70">
        {label} · {count}
      </span>
      <span aria-hidden className="h-px flex-1" style={{ background: "rgba(244,244,244,0.3)" }} />
    </div>
  );
  return (
    <>
      {en.length > 0 && (
        <>
          {rule(w.enWork, en.length, true)}
          {run(en, 0)}
        </>
      )}
      {bg.length > 0 && (
        <>
          {rule(w.bgWork, bg.length, en.length === 0)}
          {run(bg, en.length)}
        </>
      )}
    </>
  );
}

// The portfolio is split into tabs, one per kind of work. Tabs with
// nothing in them yet show a "Coming soon" panel until content lands. The open tab lives in the URL
// hash (/portfolio#cases), so every tab has its own link.
type WorkTabId = "ai" | "real" | "sites" | "cases";

// Websites the owner will add: a screenshot in /images/sites, name, type
// of build, a few tags; `href` only for a site on its own domain.
const SITES: { name: string; type: string; img: string; href?: string; tags: string[] }[] = [
  {
    name: "MEN'S CARE",
    type: "Shopify store",
    img: "/images/sites/menscare-v2.webp",
    href: "https://menscarebulgaria.com/",
    tags: ["Shopify", "E-commerce", "Quiz", "Blog"],
  },
];

// Case studies shown on this page: the named cases with real Ads
// Manager numbers (TimberHome, Raboti.EU, Ritello), each with its own page.
const CASES = NAMED_CASES;

function WorkTabs({ clips, onExpand }: { clips: Clip[]; onExpand: (c: Clip) => void }) {
  const { lang } = useLang();
  const w = WORK_COPY[lang];
  const ai = clips.filter((c) => c.kind !== "real");
  const real = clips.filter((c) => c.kind === "real");
  const tabs: { id: WorkTabId; label: string; count: number }[] = [
    { id: "ai", label: w.tabs.ai, count: ai.length },
    { id: "real", label: w.tabs.real, count: real.length },
    { id: "sites", label: w.tabs.sites, count: SITES.length },
    { id: "cases", label: w.tabs.cases, count: CASES.length },
  ];

  const [tab, setTab] = useState<WorkTabId>("ai");

  // Open the tab named in the hash, and follow back/forward between tabs.
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.replace("#", "") as WorkTabId;
      if (tabs.some((tb) => tb.id === h)) setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (id: WorkTabId) => {
    setTab(id);
    history.replaceState(null, "", id === "ai" ? window.location.pathname : `#${id}`);
  };

  const tag = "px-2 py-1 text-[10px] font-bold uppercase tracking-[0.16em] opacity-75 font-mono";
  const tagStyle = { border: "1px solid rgba(244,244,244,0.35)" };

  return (
    <>
      <div
        role="tablist"
        aria-label={w.tabsAria}
        className="flex gap-2 md:gap-3 overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0 mb-6 md:mb-8 [scrollbar-width:none]"
      >
        {tabs.map((tb) => {
          const active = tb.id === tab;
          return (
            <button
              key={tb.id}
              type="button"
              role="tab"
              id={`work-tab-${tb.id}`}
              aria-selected={active}
              aria-controls="work-panel"
              onClick={() => pick(tb.id)}
              className={`shrink-0 flex items-center gap-2.5 border-[1.5px] px-4 md:px-5 py-2.5 md:py-3 font-black uppercase text-[12px] md:text-[13px] tracking-[0.14em] transition-colors ${
                active
                  ? "bg-[#f4f4f4] text-[#0d0d0d] border-[#f4f4f4]"
                  : "bg-transparent text-[#f4f4f4] border-[#f4f4f4]/55 hover:bg-white hover:text-black"
              }`}
              style={{ boxShadow: active ? "4px 4px 0 0 #3a3a3a" : undefined }}
            >
              {tb.label}
              {tb.count > 0 && (
                <span className="font-mono text-[10px] font-bold tabular-nums opacity-60">{tb.count}</span>
              )}
            </button>
          );
        })}
      </div>

      <div id="work-panel" role="tabpanel" aria-labelledby={`work-tab-${tab}`}>
        <div className="mb-8 md:mb-10 max-w-[680px]">
          <h2 className="font-black uppercase text-[22px] md:text-[30px] leading-[1.05] tracking-[-0.01em] text-[#f4f4f4] text-balance">
            {w.intro[tab].title}
          </h2>
          <p className="mt-2.5 md:mt-3 text-[14px] md:text-[16px] leading-relaxed text-[#f4f4f4]/70 max-w-[60ch] text-pretty">
            {w.intro[tab].text}
          </p>
        </div>

        {(tab === "ai" || tab === "real") && (tab === "real" ? real : ai).length > 0 && (
          <ClipSections clips={tab === "real" ? real : ai} onExpand={onExpand} />
        )}

        {((tab === "real" && real.length === 0) ||
          (tab === "sites" && SITES.length === 0) ||
          (tab === "cases" && CASES.length === 0)) && (
          <div className="border-2 border-dashed border-[#f4f4f4]/25 px-6 py-16 md:py-24 flex flex-col items-center text-center gap-3">
            <p className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.35em] text-[#f4f4f4]/55">
              {w.tabs[tab]}
            </p>
            <p className="font-black uppercase text-[26px] md:text-[40px] leading-none tracking-[-0.02em] text-[#f4f4f4]">
              {w.soon}
            </p>
          </div>
        )}

        {tab === "sites" && SITES.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 md:[&>*:only-child]:col-span-2 md:[&>*:only-child]:w-full md:[&>*:only-child]:max-w-[760px] md:[&>*:only-child]:mx-auto">
            {SITES.map((st) => {
              const body = (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={st.img} alt={`${st.name} ${lang === "bg" ? "сайт" : lang === "de" ? "Website" : "website"}`} loading="lazy" className="w-full aspect-[1200/616] object-cover object-top border-b-2 border-[#f4f4f4]/25" />
                  <div className="p-5 md:p-6 flex flex-col gap-3 text-[#f4f4f4]">
                    <h3 className="font-black uppercase text-[18px] md:text-[20px]">{st.name}</h3>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] opacity-60">{st.type}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {st.tags.map((tg) => (
                        <span key={tg} className={tag} style={tagStyle}>{tg}</span>
                      ))}
                    </div>
                  </div>
                </>
              );
              const cls = "block border-2 border-[#f4f4f4]/30 bg-[#141414] overflow-hidden";
              return st.href ? (
                <a key={st.name} href={st.href} target="_blank" rel="noopener noreferrer" className={`${cls} transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5`} style={{ boxShadow: "6px 6px 0 0 #2a2a2a" }}>{body}</a>
              ) : (
                <div key={st.name} className={cls} style={{ boxShadow: "6px 6px 0 0 #2a2a2a" }}>{body}</div>
              );
            })}
          </div>
        )}

        {tab === "cases" && CASES.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
            {CASES.map((cs) => (
              <Link
                key={cs.slug}
                href={`/work/${cs.slug}`}
                className="group flex flex-col border-2 border-[#f4f4f4]/30 bg-[#141414] overflow-hidden text-[#f4f4f4] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                style={{ boxShadow: "6px 6px 0 0 #2a2a2a" }}
              >
                <div className="h-24 md:h-28 flex items-center justify-center px-8 border-b-2 bg-[#0d0d0d] border-[#f4f4f4]/20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cs.logo} alt={cs.brand} className="max-h-12 md:max-h-14 max-w-[70%] object-contain" />
                </div>
                <div className="p-5 md:p-6 flex flex-col gap-4 flex-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] opacity-60">{cs.category[lang]}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {cs.stats.map((s, i) => (
                      <div key={s.label.en} className={i === 1 ? "border-l-2 border-[#f4f4f4]/15 pl-4" : ""}>
                        <div className="font-black text-[30px] md:text-[34px] leading-none tabular-nums tracking-[-0.02em] mb-1.5">{s.value[lang]}</div>
                        <div className="font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-[0.15em] text-[#f4f4f4]/55 leading-snug">{s.label[lang]}</div>
                      </div>
                    ))}
                  </div>
                  <h3 className="text-[15px] md:text-[16px] font-bold leading-snug text-[#cfcfcf] text-balance">{cs.headline[lang]}</h3>
                  <span className="mt-auto pt-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#f4f4f4]/60 group-hover:text-white transition-colors">
                    {w.open} <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function PortfolioClient() {
  const [expanded, setExpanded] = useState<Clip | null>(null);
  const t = useT({
    bg: {
      header: "РАБОТАТА",
      clipsSuffix: "ВИДЕА",
      back: "Назад",
      filter: "> ФИЛТЪР",
      categories: [
        { id: "ALL", label: "ВСИЧКИ" },
        { id: "Product", label: "Продуктово" },
        { id: "Organic", label: "Органично" },
        { id: "UGC", label: "UGC" },
        { id: "Cinematic", label: "Кинематографично" },
        { id: "Animation", label: "Анимация" },
        { id: "Experimental", label: "Експериментално" },
      ],
      ctaH2Top: "Искаш ли да си",
      ctaH2Bottom: "следващата ни история?",
      bookCta: "Резервирай разговор",
      backToHome: "← Обратно към сайта",
    },
    en: {
      header: "THE WORK",
      clipsSuffix: "VIDEOS",
      back: "Back",
      filter: "> FILTER",
      categories: [
        { id: "ALL", label: "ALL" },
        { id: "Product", label: "Product" },
        { id: "Organic", label: "Organic" },
        { id: "UGC", label: "UGC" },
        { id: "Cinematic", label: "Cinematic" },
        { id: "Animation", label: "Animation" },
        { id: "Experimental", label: "Experimental" },
      ],
      ctaH2Top: "Want to be our",
      ctaH2Bottom: "next case study?",
      bookCta: "Book a Call",
      backToHome: "← Back to home",
    },
    de: {
      header: "DIE ARBEITEN",
      clipsSuffix: "VIDEOS",
      back: "Zurück",
      filter: "> FILTER",
      categories: [
        { id: "ALL", label: "ALLE" },
        { id: "Product", label: "Produkt" },
        { id: "Organic", label: "Organisch" },
        { id: "UGC", label: "UGC" },
        { id: "Cinematic", label: "Cinematic" },
        { id: "Animation", label: "Animation" },
        { id: "Experimental", label: "Experimentell" },
      ],
      ctaH2Top: "Möchten Sie unsere",
      ctaH2Bottom: "nächste Case Study sein?",
      bookCta: "Gespräch buchen",
      backToHome: "← Zurück zur Startseite",
    },
  });
  const visible = clips;

  // ESC closes the lightbox (page itself stays open).
  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded]);

  // Cal.com embed init — bottom CTA opens a 30-min booking modal in
  // the lime VEKTO brand colour. Same pattern as /, /start, /flashka.
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          light: { "cal-brand": "#f4f4f4" },
          dark: { "cal-brand": "#f4f4f4" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  // Signal the rest of the app (Hero R3F bg, mobile preview tiles)
  // to pause expensive work while a clip is playing in the lightbox.
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new Event(expanded ? "vekto:player-open" : "vekto:player-closed"));
    return () => {
      if (expanded) window.dispatchEvent(new Event("vekto:player-closed"));
    };
  }, [expanded]);

  return (
    <>
      {/* DB-style page header — matches the look the overlay used */}
      <div
        className="sticky top-[56px] md:top-[76px] z-30 flex items-center justify-between px-6 md:px-10 py-3 border-b border-[#f4f4f4]/45 font-mono text-[11px] uppercase tracking-[0.3em]"
        style={{
          background: "#161616",
          boxShadow: "0 2px 0 rgba(244,244,244,0.18), 0 10px 24px -12px rgba(0,0,0,0.6)",
        }}
      >
        <div className="flex items-center gap-3 text-[#f4f4f4]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f4f4f4] animate-pulse" />
          {t.header}
        </div>
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#0d0d0d] bg-[#f4f4f4] px-4 py-2 font-black transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          style={{ boxShadow: "3px 3px 0 0 #3a3a3a" }}
          aria-label={t.back}
        >
          <span aria-hidden>←</span>
          <span>{t.back}</span>
        </Link>
      </div>

      <div className="ground-grid">
        <section className="px-6 md:px-12 pt-6 md:pt-8 pb-16 max-w-[1240px] mx-auto">
          {/* grid-flow-dense lets portrait tiles backfill the empty cells
              that landscape (col-span-2) clips would otherwise leave when
              they don't fit at the end of a row. */}
          <WorkTabs clips={visible} onExpand={setExpanded} />
        </section>
      </div>

      <div className="ground-steel border-t-2 border-[#f4f4f4]/15">
      <section className="relative px-6 md:px-10 pt-16 md:pt-20 pb-20 max-w-[1100px] mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-black leading-[1.05] tracking-tight mb-5 text-[#f4f4f4] po-glow text-balance">
          {t.ctaH2Top}<br />
          <span className="text-[#f4f4f4]">{t.ctaH2Bottom}</span>
        </h2>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            data-cal-namespace="30min"
            data-cal-link="vekto/30min"
            data-cal-config='{"layout":"month_view","theme":"dark"}'
            className="inline-flex items-center justify-center gap-2 bg-[#f4f4f4] text-[#0d0d0d] font-black uppercase tracking-[0.15em] text-[13px] px-10 py-4 hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform cursor-pointer"
            style={{ boxShadow: "4px 4px 0 0 #3a3a3a" }}
          >
            {t.bookCta}
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 border-[1.5px] border-[#f4f4f4]/75 text-[#f4f4f4] px-10 py-4 hover:bg-white hover:text-black transition-colors cursor-pointer font-mono text-sm uppercase tracking-[0.2em] font-bold"
          >
            {t.backToHome}
          </Link>
        </div>
      </section>
      </div>

      {expanded && <ClipLightbox clip={expanded} onClose={() => setExpanded(null)} />}
    </>
  );
}

function formatDuration(seconds: number | null | undefined): string | null {
  if (!seconds || seconds < 1) return null;
  const s = Math.round(seconds);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

/**
 * ClipTile — interactive grid cell. Hover-to-play preview:
 *
 * - DESKTOP (fine pointer): on first mouseenter, lazy-mounts the -480p
 *   video and crossfades it in over the static thumbnail; mouseleave
 *   pauses + rewinds + crossfades back to thumb. Click → lightbox plays
 *   the full clip with audio.
 *
 * - MOBILE (coarse pointer): stays as a static thumbnail. Tap opens the
 *   lightbox where the full clip plays with audio.
 *
 * Why no autoplay on mobile: iOS Safari caps concurrent video decoders,
 * and even the -480p variants are 1-3 MB each — 20+ of them auto-fetching
 * as the user scrolls would burn ~50 MB on a metered connection for a
 * single page view.
 */
export function ClipTile({
  clip,
  idx,
  onExpand,
}: {
  clip: Clip;
  idx: number;
  onExpand: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Hover state — desktop only (devices with a fine pointer). Detected on
  // first mouseenter so we never mount the <video> on touch screens.
  const [isHovered, setIsHovered] = useState(false);
  // The <video> element only enters the DOM after the first hover.
  const [hasMountedVideo, setHasMountedVideo] = useState(false);
  // Pause our tile while a lightbox is playing (vekto:player-open event).
  // Frees the watched clip's decoder + bandwidth.
  const [coveredByOverlay, setCoveredByOverlay] = useState(false);
  // Video painted over the thumbnail (crossfade opacity target).
  const [videoVisible, setVideoVisible] = useState(false);

  const isLandscape = clip.portrait === false;
  // Landscape tiles are centered on the wider grids — looks more deliberate
  // than the dense-flow default which parks them at whichever edge has a
  // 2-wide gap. lg:col-start-2 puts a col-span-2 tile in the middle 2 of
  // 4 cols (cols 2-3). sm has 3 cols so col-span-3 takes the whole row.
  // Mobile (2 cols) is already full-width via col-span-2 alone.
  const cellClass = isLandscape
    ? "aspect-video col-span-2 sm:col-span-3 lg:col-start-2 lg:col-span-2"
    : "aspect-[9/16]";
  const tileClass = `group relative ${cellClass} overflow-hidden rounded-sm border border-[#f4f4f4]/20 hover:border-[#f4f4f4]/60 bg-black transition-colors cursor-pointer`;
  const bootDelay = Math.min(idx, 8) * 18;
  const durationLabel = formatDuration(clip.duration);
  const videoSrc = previewVideoUrl(clip.previewMp4);

  useEffect(() => {
    const onOpen = () => setCoveredByOverlay(true);
    const onClose = () => setCoveredByOverlay(false);
    window.addEventListener("vekto:player-open", onOpen);
    window.addEventListener("vekto:player-closed", onClose);
    return () => {
      window.removeEventListener("vekto:player-open", onOpen);
      window.removeEventListener("vekto:player-closed", onClose);
    };
  }, []);

  // Hover handlers — fine-pointer only. The first hover is what flips
  // hasMountedVideo, so the <video> element doesn't exist in the DOM
  // until the user actively interacts with this tile.
  const handlePointerEnter: React.PointerEventHandler<HTMLButtonElement> = (e) => {
    if (e.pointerType !== "mouse") return;
    setIsHovered(true);
    if (!hasMountedVideo) setHasMountedVideo(true);
  };
  const handlePointerLeave: React.PointerEventHandler<HTMLButtonElement> = (e) => {
    if (e.pointerType !== "mouse") return;
    setIsHovered(false);
  };

  const shouldPlay = !coveredByOverlay && isHovered;
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (shouldPlay) {
      v.play().catch(() => {});
    } else {
      v.pause();
      v.currentTime = 0;
    }
  }, [shouldPlay]);

  return (
    <button
      onClick={onExpand}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={tileClass}
      style={{
        animation: `poTileBoot 0.55s cubic-bezier(0.25,0.8,0.3,1) ${bootDelay}ms backwards`,
        transformOrigin: "center",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={clip.thumbnail}
        alt={`${clip.brand} — ${clip.description}`}
        className={`absolute inset-0 w-full h-full object-cover transition-[transform,opacity] duration-700 ${
          videoVisible ? "opacity-0" : "opacity-100"
        } ${isHovered ? "scale-[1.04]" : "scale-100"}`}
        loading={idx < 6 ? "eager" : "lazy"}
        decoding="async"
      />

      {hasMountedVideo && videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          loop
          playsInline
          preload="metadata"
          onPlaying={() => setVideoVisible(true)}
          onPause={() => setVideoVisible(false)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            videoVisible && shouldPlay ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {durationLabel && (
        <div className="absolute top-2 right-2 z-[2] font-mono text-[9px] tracking-[0.15em] text-white/90 bg-black/65 border border-[#f4f4f4]/30 px-1.5 py-0.5 rounded-sm pointer-events-none">
          {durationLabel}
        </div>
      )}

      <div
        className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.92), rgba(0,0,0,0.3) 60%, transparent)" }}
      />

      <div className="absolute bottom-2 left-2.5 right-2.5 pointer-events-none">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white font-bold leading-tight">
          {clip.brand}
        </div>
        <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#f4f4f4]/80">
          {clip.category}
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="w-12 h-12 rounded-full border border-[#f4f4f4] bg-black/50 backdrop-blur-sm flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 12 12" fill="#f4f4f4">
            <path d="M2 1l9 5-9 5V1z" />
          </svg>
        </div>
      </div>
    </button>
  );
}

export function ClipLightbox({ clip, onClose }: { clip: Clip; onClose: () => void }) {
  const { lang } = useLang();
  const w = WORK_COPY[lang];
  const isLandscape = clip.portrait === false;
  const frameStyle: React.CSSProperties = isLandscape
    ? {
        aspectRatio: "16 / 9",
        width: "min(92vw, 1280px)",
        maxHeight: "85vh",
        boxShadow: "0 30px 80px -20px rgba(244,244,244,0.35)",
      }
    : {
        aspectRatio: "9 / 16",
        height: "min(85vh, 780px)",
        maxWidth: "92vw",
        boxShadow: "0 30px 80px -20px rgba(244,244,244,0.35)",
      };
  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative rounded-sm overflow-hidden border border-[#f4f4f4]/40 bg-black vekto-player"
        onClick={(e) => e.stopPropagation()}
        style={frameStyle}
      >
        {clip.embedUrl ? (
          <iframe
            src={(() => {
              const u = new URL(clip.embedUrl);
              u.searchParams.delete("preload");
              u.searchParams.set("iframe_color", "f4f4f4");
              return u.toString();
            })()}
            className="absolute inset-0 w-full h-full"
            loading="eager"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={`${clip.brand} — ${clip.description}`}
          />
        ) : clip.previewMp4 ? (
          <video
            src={clip.previewMp4}
            poster={clip.thumbnail}
            className="absolute inset-0 w-full h-full object-cover vekto-native-video"
            autoPlay
            playsInline
            controls
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={clip.thumbnail} alt={clip.brand} className="absolute inset-0 w-full h-full object-cover" />
        )}

        <div className="absolute top-0 left-0 right-0 z-10 flex items-start justify-between gap-2 p-2.5 bg-gradient-to-b from-black/85 via-black/40 to-transparent pointer-events-none">
          <div className="min-w-0 flex-1 py-1.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-white font-bold leading-tight truncate">
              {clip.brand}
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#f4f4f4]/80 truncate">
              {clip.category}
            </div>
          </div>
          <button
            onClick={onClose}
            className="pointer-events-auto shrink-0 font-mono text-[10px] uppercase tracking-[0.25em] border border-[#f4f4f4]/50 text-[#f4f4f4] bg-black/60 px-3 py-1.5 rounded-sm hover:bg-[#f4f4f4]/10"
            aria-label={w.closeAria}
          >
            {w.close}
          </button>
        </div>
      </div>
    </div>
  );
}
