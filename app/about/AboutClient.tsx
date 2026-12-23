"use client";

// ============================================================================
// /about — "Кои сме ние". Built from the /cv presentation page, reworked for
// our own visitors: who VEKTO is, what we make, how a project runs, the
// brands, how to reach a person. Every number and promise here already
// stands elsewhere on the public site (homepage, /start); nothing is new.
// No names of people: the face is our own ad, filmed for real.
// /cv stays as it is, since a partner agency hands that URL to its clients.
// ============================================================================

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import bunnyData from "../data/bunny-clips.json";
import { ROSTER } from "../data/roster";
import { ClipLightbox, type Clip } from "../portfolio/PortfolioClient";
import { useLang } from "../i18n/LangProvider";

const PHONE = "+359882251474";
const PHONE_DISPLAY = "+359 88 225 1474";
const EMAIL = "vektoagency@gmail.com";

// Our own ad, filmed for real: the whiteboard clip on how we test ads.
const FACE = (bunnyData.clips as Clip[]).find((c) => c.id === "real-vekto-02");

// Pictures on the four "what we do" cards, in the same order as UI.what.
// The two video cards show three stills from portfolio clips; the ads card
// shows the top of the TimberHome Ads Manager screen (already public on its
// case page); the websites card shows the MEN'S CARE store.
const thumb = (id: string) => (bunnyData.clips as Clip[]).find((c) => c.id === id)?.thumbnail;
type WhatMedia = { strip: string[] } | { ads: string } | { site: string };
const WHAT_MEDIA: WhatMedia[] = [
  { strip: ["parfen-script-7-uk", "a57d4f6d-f0a3-426a-884f-3d4f63ec24b9", "codefashion-1"].map(thumb).filter((x): x is string => !!x) },
  { strip: ["real-raboti-01", "real-avtosinhron-05", "real-menscare-12"].map(thumb).filter((x): x is string => !!x) },
  { ads: "/images/cases/stats-timberhome-2026-12.webp" },
  { site: "/images/sites/menscare-v2.webp" },
];

function WhatPicture({ media }: { media: WhatMedia }) {
  const zoom = "transition-transform duration-500 group-hover:scale-[1.04]";
  if ("strip" in media)
    return (
      <div className="absolute inset-0 grid grid-cols-3 gap-[2px] bg-[#0d0d0d]">
        {media.strip.map((src) => (
          <div key={src} className="relative overflow-hidden">
            <Image src={src} alt="" fill sizes="(min-width: 1024px) 96px, (min-width: 640px) 110px, 34vw" className={`object-cover ${zoom}`} />
          </div>
        ))}
      </div>
    );
  if ("ads" in media)
    // The Results / Cost per result / Amount spent / CPM block of the
    // 1945x1296 screenshot: x 40–1010, y 225–831 (a 16:10 window).
    return (
      <div
        role="img"
        aria-label="Ads Manager"
        className={`absolute inset-0 bg-white ${zoom}`}
        style={{ backgroundImage: `url(${media.ads})`, backgroundSize: "200.52% auto", backgroundPosition: "4.1% 32.61%", backgroundRepeat: "no-repeat" }}
      />
    );
  return <Image src={media.site} alt="" fill sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw" className={`object-cover object-[10%_0%] ${zoom}`} />;
}

const UI = {
  bg: {
    eyebrow: "Кои сме ние",
    h1: "Видео, реклами и сайтове.",
    h1b: "От един екип.",
    sub: "VEKTO е маркетинг агенция от България. Правим рекламни видеа с AI и с хора пред камера, пускаме ги в Meta и правим страниците, към които водят. Досега сме работили с над 100 бизнеса в България и САЩ.",
    stats: [
      { num: "100+", label: "бизнеса" },
      { num: "300+", label: "видеа на месец" },
      { num: "БГ · САЩ", label: "два пазара" },
    ],
    faceCaption: "От нашите реклами: как тестваме видеа",
    play: "Пусни видеото",
    whatEyebrow: "01 · Какво правим",
    what: [
      { title: "AI видеа", text: "Рекламни видеа, направени с AI, без снимачен ден.", link: "Виж AI видеата", href: "/portfolio#ai" },
      { title: "Заснети видеа", text: "Криейтъри, инфлуенсъри, актьори и модели, заснети по наш сценарий.", link: "Виж заснетите", href: "/portfolio#real" },
      { title: "Meta реклами", text: "Пускаме видеата, тестваме ги и оставяме тези, които носят заявки и продажби.", link: "Виж резултати", href: "/portfolio#cases" },
      { title: "Сайтове и форми", text: "Онлайн магазини и страници за заявки, към които водят рекламите.", link: "Виж сайтовете", href: "/portfolio#sites" },
    ],
    howEyebrow: "02 · Как работим",
    how: [
      { title: "Разговор", text: "30 минути, безплатно. Разбираме какво продавате, на кого и какво сте пробвали досега." },
      { title: "План", text: "Кои видеа правим, за кои реклами и с какъв бюджет." },
      { title: "Първи видеа", text: "Първите материали са готови до 5 дни, не седмици." },
      { title: "Тестове", text: "Пускаме, мерим и сменяме. Числата идват директно от рекламния акаунт." },
    ],
    brandsEyebrow: "03 · Бизнеси, с които сме работили",
    region: { BG: "БГ", US: "САЩ" },
    contactEyebrow: "04 · Контакт",
    contactTitle: "Да говорим.",
    contactSub: "Отговор до 24 часа, от човек, не от бот.",
    cta: "Безплатен разговор",
    channels: { call: "Обади се", whatsapp: "WhatsApp", email: "Имейл", whatsappValue: "Пиши ни в чата" },
    copy: "Копирай",
    copied: "Копирано",
  },
  en: {
    eyebrow: "About us",
    h1: "Video, ads and websites.",
    h1b: "From one team.",
    sub: "VEKTO is a marketing agency from Bulgaria. We make ad videos, with AI and with real people on camera, run them on Meta and build the pages they lead to. So far we have worked with more than 100 businesses in Bulgaria and the US.",
    stats: [
      { num: "100+", label: "businesses" },
      { num: "300+", label: "videos a month" },
      { num: "BG · US", label: "two markets" },
    ],
    faceCaption: "From our own ads: how we test videos",
    play: "Play the video",
    whatEyebrow: "01 · What we do",
    what: [
      { title: "AI videos", text: "Ad videos made with AI, without a shoot day.", link: "See the AI videos", href: "/portfolio#ai" },
      { title: "Filmed videos", text: "Creators, influencers, actors and models, filmed to our script.", link: "See the filmed ones", href: "/portfolio#real" },
      { title: "Meta ads", text: "We run the videos, test them and keep the ones that bring leads and sales.", link: "See results", href: "/portfolio#cases" },
      { title: "Websites and forms", text: "Online stores and lead pages the ads send people to.", link: "See the websites", href: "/portfolio#sites" },
    ],
    howEyebrow: "02 · How we work",
    how: [
      { title: "A call", text: "30 minutes, free. We learn what you sell, to whom, and what you have tried so far." },
      { title: "A plan", text: "Which videos we make, for which ads, on what budget." },
      { title: "First videos", text: "First deliverables in 5 days, not weeks." },
      { title: "Tests", text: "We launch, measure and swap. The numbers come straight from the ad account." },
    ],
    brandsEyebrow: "03 · Businesses we have worked with",
    region: { BG: "BG", US: "US" },
    contactEyebrow: "04 · Contact",
    contactTitle: "Let's talk.",
    contactSub: "A reply within 24 hours, from a person, not a bot.",
    cta: "Book a free call",
    channels: { call: "Call", whatsapp: "WhatsApp", email: "Email", whatsappValue: "Message us" },
    copy: "Copy",
    copied: "Copied",
  },
  de: {
    eyebrow: "Über uns",
    h1: "Video, Anzeigen und Websites.",
    h1b: "Aus einem Team.",
    sub: "VEKTO ist eine Marketingagentur aus Bulgarien. Wir produzieren Werbevideos, mit AI und mit echten Menschen vor der Kamera, schalten sie auf Meta und bauen die Seiten, auf die sie führen. Bisher haben wir mit über 100 Unternehmen in Bulgarien und den USA gearbeitet.",
    stats: [
      { num: "100+", label: "Unternehmen" },
      { num: "300+", label: "Videos im Monat" },
      { num: "BG · US", label: "zwei Märkte" },
    ],
    faceCaption: "Aus unseren eigenen Anzeigen: wie wir Videos testen",
    play: "Video abspielen",
    whatEyebrow: "01 · Was wir machen",
    what: [
      { title: "AI-Videos", text: "Werbevideos mit AI gemacht, ohne Drehtag.", link: "AI-Videos ansehen", href: "/portfolio#ai" },
      { title: "Gedrehte Videos", text: "Creator, Influencer, Schauspieler und Models nach unserem Skript.", link: "Gedrehte ansehen", href: "/portfolio#real" },
      { title: "Meta-Anzeigen", text: "Wir schalten die Videos, testen sie und behalten die, die Anfragen und Verkäufe bringen.", link: "Ergebnisse ansehen", href: "/portfolio#cases" },
      { title: "Websites und Formulare", text: "Onlineshops und Anfrageseiten, auf die die Anzeigen führen.", link: "Websites ansehen", href: "/portfolio#sites" },
    ],
    howEyebrow: "02 · Wie wir arbeiten",
    how: [
      { title: "Ein Gespräch", text: "30 Minuten, kostenlos. Wir verstehen, was Sie verkaufen, an wen und was Sie bisher versucht haben." },
      { title: "Ein Plan", text: "Welche Videos wir machen, für welche Anzeigen, mit welchem Budget." },
      { title: "Erste Videos", text: "Erste Ergebnisse in 5 Tagen, nicht in Wochen." },
      { title: "Tests", text: "Wir schalten, messen und tauschen aus. Die Zahlen kommen direkt aus dem Werbekonto." },
    ],
    brandsEyebrow: "03 · Unternehmen, mit denen wir gearbeitet haben",
    region: { BG: "BG", US: "US" },
    contactEyebrow: "04 · Kontakt",
    contactTitle: "Sprechen wir.",
    contactSub: "Antwort innerhalb von 24 Stunden, von einem Menschen, nicht von einem Bot.",
    cta: "Kostenloses Gespräch",
    channels: { call: "Anrufen", whatsapp: "WhatsApp", email: "E-Mail", whatsappValue: "Schreiben Sie uns" },
    copy: "Kopieren",
    copied: "Kopiert",
  },
};

const label = "font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-[#f4f4f4]/60";
const h2 = "font-black uppercase text-[30px] md:text-[48px] leading-none tracking-[-0.02em]";

export default function AboutClient() {
  const { lang } = useLang();
  const t = UI[lang];
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  // Same contract as the portfolio: background players pause while the
  // lightbox is open.
  useEffect(() => {
    window.dispatchEvent(new Event(playing ? "vekto:player-open" : "vekto:player-closed"));
  }, [playing]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const channels = [
    { kind: "call", name: t.channels.call, value: PHONE_DISPLAY, href: `tel:${PHONE}` },
    { kind: "whatsapp", name: t.channels.whatsapp, value: t.channels.whatsappValue, href: `https://wa.me/${PHONE.slice(1)}` },
    { kind: "email", name: t.channels.email, value: EMAIL, href: `mailto:${EMAIL}` },
  ];

  return (
    <main className="text-[#f4f4f4]">
      {/* Hero: who we are, three numbers, our own face on camera */}
      <section className="ground-ink px-5 md:px-6 pt-28 md:pt-36 pb-14 md:pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[minmax(0,1fr)_260px] gap-10 md:gap-14 items-end">
          <div className="min-w-0">
            <p className={`${label} mb-5`}>{t.eyebrow}</p>
            <h1 className="font-black uppercase text-[34px] sm:text-[48px] md:text-[64px] leading-[1.02] tracking-[-0.025em] mb-6 text-balance">
              {t.h1}
              <br />
              <span className="text-[#9a9a9a]">{t.h1b}</span>
            </h1>
            <p className="text-[#a8a8a8] text-[16px] md:text-[18px] leading-relaxed max-w-2xl mb-10">{t.sub}</p>
            <dl className="grid grid-cols-3 gap-4 md:gap-10 max-w-2xl border-t-2 border-[#f4f4f4]/20 pt-5">
              {t.stats.map((s) => (
                <div key={s.label} className="min-w-0">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-black text-[24px] sm:text-[30px] md:text-[40px] leading-none tabular-nums tracking-[-0.03em] whitespace-nowrap">
                    {s.num}
                  </dd>
                  <dd aria-hidden className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.18em] text-[#f4f4f4]/55 mt-2">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {FACE && (
            <figure className="w-[200px] md:w-full">
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`${t.play}: ${t.faceCaption}`}
                className="group relative block w-full aspect-[9/16] overflow-hidden border-2 border-[#f4f4f4]/40 bg-black transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                style={{ boxShadow: "8px 8px 0 0 #2a2a2a" }}
              >
                <Image src={FACE.thumbnail} alt="" fill sizes="(min-width: 768px) 260px, 200px" className="object-cover" priority />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 flex items-center justify-center bg-[#f4f4f4] text-black text-xl font-black border-2 border-black transition-transform group-hover:scale-105">
                    ▶
                  </span>
                </span>
                {FACE.duration != null && (
                  <span className="absolute right-2 top-2 px-1.5 py-0.5 bg-black/75 font-mono text-[10px] font-bold tabular-nums">
                    {Math.floor(FACE.duration / 60)}:{String(FACE.duration % 60).padStart(2, "0")}
                  </span>
                )}
              </button>
              <figcaption className="mt-4 font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.18em] text-[#f4f4f4]/55 leading-snug">
                {t.faceCaption}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* What we do */}
      <section className="ground-steel px-5 md:px-6 py-16 md:py-24 border-y-2 border-[#f4f4f4]/15">
        <div className="max-w-6xl mx-auto">
          <p className={`${label} mb-8 md:mb-10`}>{t.whatEyebrow}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {t.what.map((w, i) => (
              <Link
                key={w.title}
                href={w.href}
                className="group flex flex-col min-w-0 border-2 border-[#f4f4f4]/25 bg-[#0d0d0d] overflow-hidden transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
                style={{ boxShadow: "6px 6px 0 0 #2a2a2a" }}
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-[#f4f4f4]/20 bg-black">
                  {WHAT_MEDIA[i] && <WhatPicture media={WHAT_MEDIA[i]} />}
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <span className="font-mono text-[11px] font-bold tabular-nums text-[#f4f4f4]/45 mb-3">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="font-black uppercase text-[22px] md:text-[24px] leading-[1.05] tracking-[-0.01em] mb-3 text-balance">{w.title}</h2>
                  <p className="text-[15px] leading-relaxed text-[#bdbdbd] mb-6">{w.text}</p>
                  <span className="mt-auto font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#f4f4f4]/60 group-hover:text-white transition-colors">
                    {w.link} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="ground-graphite px-5 md:px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <p className={`${label} mb-8 md:mb-10`}>{t.howEyebrow}</p>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
            {t.how.map((s, i) => (
              <li key={s.title} className="min-w-0 border-t-2 border-[#f4f4f4]/25 pt-5">
                <div className="font-black text-[40px] md:text-[52px] leading-none tabular-nums tracking-[-0.03em] text-[#f4f4f4]/25 mb-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-black uppercase text-[20px] md:text-[22px] leading-tight mb-2">{s.title}</h3>
                <p className="text-[15px] md:text-[16px] leading-relaxed text-[#cfcfcf]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The roster */}
      <section className="ground-grid px-5 md:px-6 py-16 md:py-24 border-y-2 border-[#f4f4f4]/15">
        <div className="max-w-6xl mx-auto">
          <p className={`${label} mb-8 md:mb-10`}>{t.brandsEyebrow}</p>
          <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3">
            {ROSTER.map((c) => (
              <li
                key={c.name}
                className="flex flex-col border-2"
                style={{
                  background: c.dark ? "#0d0d0d" : "#ffffff",
                  borderColor: c.dark ? "rgba(244,244,244,0.45)" : "#ffffff",
                  aspectRatio: "5/4",
                  boxShadow: "4px 4px 0 0 #2a2a2a",
                }}
              >
                <div className="flex-1 flex items-center justify-center p-2 md:p-3 min-h-0">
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
                <div
                  className="hidden md:flex items-center justify-between gap-1.5 border-t-2 px-2 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] leading-none"
                  style={{ color: c.dark ? "#f4f4f4" : "#0d0d0d", borderColor: c.dark ? "rgba(244,244,244,0.35)" : "#0d0d0d" }}
                >
                  <span className="truncate">{c.name}</span>
                  <span className="shrink-0 opacity-45 font-mono">{t.region[c.region]}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact: the free call first, then a person on three channels */}
      <section className="ground-hatch px-5 md:px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <p className={`${label} mb-5`}>{t.contactEyebrow}</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
            <div className="min-w-0">
              <h2 className={`${h2} mb-4`}>{t.contactTitle}</h2>
              <p className="text-[#a8a8a8] text-[16px] md:text-[18px]">{t.contactSub}</p>
            </div>
            <Link
              href="/start"
              className="self-start md:self-auto inline-flex items-center gap-2 bg-[#f4f4f4] text-black font-black uppercase tracking-[0.12em] text-[13px] md:text-[14px] px-7 md:px-9 py-4 border-2 border-[#f4f4f4] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              style={{ boxShadow: "6px 6px 0 0 #3a3a3a" }}
            >
              <span aria-hidden>→</span> {t.cta}
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {channels.map((ch) => {
              const external = ch.href.startsWith("http");
              return (
                <div key={ch.kind} className="relative min-w-0">
                  <a
                    href={ch.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex h-full flex-col border-2 border-[#f4f4f4]/40 bg-[#0d0d0d] p-5 md:p-6 transition-colors hover:bg-white hover:text-black"
                    style={{ boxShadow: "6px 6px 0 0 #2a2a2a" }}
                  >
                    <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] opacity-60 mb-2">{ch.name}</span>
                    <span className="font-black text-[18px] md:text-[20px] leading-tight tabular-nums truncate">{ch.value}</span>
                  </a>
                  {ch.kind === "email" && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="absolute right-3 top-3 md:right-4 md:top-4 px-3 py-2.5 md:px-2 md:py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] border border-[#f4f4f4]/50 bg-[#0d0d0d] text-[#f4f4f4] transition-colors hover:bg-white hover:text-black"
                      aria-live="polite"
                    >
                      {copied ? `✓ ${t.copied}` : t.copy}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {playing && FACE && <ClipLightbox clip={FACE} onClose={() => setPlaying(false)} />}
    </main>
  );
}
