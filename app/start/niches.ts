// /start/<slug> — one landing per business type, each the next step of
// one Meta ad. The headline repeats the ad's hook word for word (message
// match), the plate under it carries the proof, and the form is the
// same /start form. Figures come only from app/work/cases.ts (Ads
// Manager) or the public site stats (100+ businesses, 300+ videos a
// month). Never add a figure that is not there.

import type { L10n } from "../work/cases";

export type NicheRow = { a: L10n; b: L10n; c?: L10n; href?: string };

export type Niche = {
  slug: string;
  /** Eyebrow above the headline: who this page is for. */
  eyebrow: L10n;
  /** The ad's hook in two lines; the second line is set in silver. */
  h1: [L10n, L10n];
  /** A named case with stats + Ads Manager screenshot, or a list plate. */
  caseSlug?: "timberhome" | "raboti" | "ritello";
  rowsTitle?: L10n;
  rows?: NicheRow[];
  /** One line under the proof: what we changed, or what happens next. */
  line: L10n;
};

const same = (v: string): L10n => ({ bg: v, en: v, de: v });

export const NICHES: Niche[] = [
  {
    slug: "magazini",
    eyebrow: { bg: "Онлайн магазини", en: "Online stores", de: "Onlineshops" },
    h1: [
      { bg: "Продажби има.", en: "Sales come in.", de: "Verkäufe gibt es." },
      { bg: "Пари не остават?", en: "Money doesn't stay?", de: "Geld bleibt keins?" },
    ],
    rowsTitle: { bg: "Какво сменихме при магазини", en: "What we changed for stores", de: "Was wir bei Shops geändert haben" },
    rows: [
      { a: same("PARFEN"), b: { bg: "Оферта със срок, разиграна в паралелни тестове.", en: "A deadline offer, run head to head against video.", de: "Ein befristetes Angebot, direkt gegen Video getestet." } },
      { a: same("beMe"), b: { bg: "Пренаписахме пътя от рекламата до количката.", en: "Rewrote the path from the ad to the cart.", de: "Den Weg von der Anzeige bis zum Warenkorb neu geschrieben." } },
      { a: same("MEN'S CARE"), b: { bg: "Заменихме външната видеопродукция със собствен AI поток.", en: "Replaced outsourced video production with an in-house AI pipeline.", de: "Externe Videoproduktion durch eine eigene AI-Pipeline ersetzt." } },
    ],
    line: {
      bg: "Рекламата е само един ред от сметката. На разговора гледаме цената на една поръчка, офертата и видеата заедно.",
      en: "The ad is only one line of the bill. On the call we look at the cost of one order, the offer and the videos together.",
      de: "Die Anzeige ist nur eine Zeile der Rechnung. Im Gespräch sehen wir uns die Kosten einer Bestellung, das Angebot und die Videos gemeinsam an.",
    },
  },
  {
    slug: "uslugi",
    eyebrow: { bg: "Фирми за услуги", en: "Service businesses", de: "Dienstleister" },
    h1: [
      { bg: "Харчиш за реклами,", en: "Paying for ads", de: "Du zahlst für Werbung," },
      { bg: "а телефонът не звъни?", en: "and the phone stays quiet?", de: "und das Telefon bleibt still?" },
    ],
    caseSlug: "timberhome",
    line: {
      bg: "Какво направихме: десет видеа в три стила и форма във Facebook, която праща всяка заявка направо в таблицата, от която екипът звъни.",
      en: "What we did: ten videos in three styles and a Facebook form that sends every lead straight to the sheet the team calls from.",
      de: "Was wir getan haben: zehn Videos in drei Stilen und ein Facebook-Formular, das jede Anfrage direkt in die Tabelle schickt, aus der das Team anruft.",
    },
  },
  {
    slug: "zayavki",
    eyebrow: { bg: "Фирми за услуги", en: "Service businesses", de: "Dienstleister" },
    h1: [
      { bg: "Звъниш на заявки,", en: "Calling leads", de: "Du rufst Anfragen an," },
      { bg: "които не са сериозни?", en: "that aren't serious?", de: "die nicht ernst gemeint sind?" },
    ],
    caseSlug: "timberhome",
    line: {
      bg: "Заявките идваха по-бързо, отколкото екипът успява да звъни. Добавихме във формата въпроси за парцела, срока и материала и потвърждение на телефона по SMS.",
      en: "Leads came in faster than the team could call. We added questions about the plot, the timeline and the material, plus an SMS check of the phone number.",
      de: "Die Anfragen kamen schneller, als das Team anrufen konnte. Wir haben Fragen zu Grundstück, Zeitrahmen und Material ergänzt, dazu eine SMS-Bestätigung der Nummer.",
    },
  },
  {
    slug: "b2b",
    eyebrow: { bg: "Продаваш на фирми", en: "You sell to companies", de: "Du verkaufst an Firmen" },
    h1: [
      { bg: "Лайковете не плащат", en: "Likes don't pay", de: "Likes zahlen" },
      { bg: "сметките.", en: "the bills.", de: "keine Rechnungen." },
    ],
    caseSlug: "raboti",
    line: {
      bg: "Обърнахме рекламите от хората, които търсят работа, към фирмите, които търсят хора. Всеки бранш получи свое видео.",
      en: "We turned the ads away from people looking for work and toward the companies looking for people. Every industry got its own video.",
      de: "Wir haben die Anzeigen von Arbeitssuchenden weg und auf Firmen ausgerichtet, die Leute suchen. Jede Branche bekam ihr eigenes Video.",
    },
  },
  {
    slug: "demo",
    eyebrow: { bg: "Скъп продукт, демонстрация", en: "Big-ticket product, demos", de: "Teures Produkt, Vorführung" },
    h1: [
      { bg: "Най-много заявки донесе", en: "The most leads came from", de: "Die meisten Anfragen brachte" },
      { bg: "най-простото видео.", en: "the simplest video.", de: "das einfachste Video." },
    ],
    caseSlug: "ritello",
    line: {
      bg: "Пуснахме три вида видеа едно до друго. Видеото, в което Рени просто показва уреда, донесе 97 от 133-те заявки.",
      en: "We ran three kinds of video side by side. The one where Reni simply shows the appliance brought 97 of the 133 leads.",
      de: "Wir haben drei Arten von Videos nebeneinander laufen lassen. Das Video, in dem Reni einfach das Gerät zeigt, brachte 97 der 133 Anfragen.",
    },
  },
  {
    slug: "saloni",
    eyebrow: { bg: "Салони, клиники, студиа", en: "Salons, clinics, studios", de: "Salons, Praxen, Studios" },
    h1: [
      { bg: "Празни часове", en: "Empty slots", de: "Leere Termine" },
      { bg: "в графика?", en: "in the calendar?", de: "im Kalender?" },
    ],
    rowsTitle: { bg: "С това започваме", en: "Where we start", de: "Damit fangen wir an" },
    rows: [
      { a: same("01"), b: { bg: "Кратко видео с теб и мястото ти.", en: "A short video of you and your place.", de: "Ein kurzes Video mit dir und deinem Laden." } },
      { a: same("02"), b: { bg: "Пускаме го към хора наблизо.", en: "We show it to people nearby.", de: "Wir zeigen es Menschen in der Nähe." } },
      { a: same("03"), b: { bg: "Заявки за час направо във Facebook и Instagram.", en: "Booking requests right inside Facebook and Instagram.", de: "Terminanfragen direkt in Facebook und Instagram." } },
    ],
    line: {
      bg: "Хората избират салон, когато видят мястото и човека, при когото отиват. Първите видеа са готови до 5 дни.",
      en: "People pick a salon once they see the place and the person they'll see. The first videos are ready within 5 days.",
      de: "Menschen wählen einen Salon, wenn sie den Ort und die Person sehen, zu der sie gehen. Die ersten Videos sind in 5 Tagen fertig.",
    },
  },
  {
    slug: "agentsia",
    eyebrow: { bg: "Цифри от Ads Manager", en: "Numbers from Ads Manager", de: "Zahlen aus dem Ads Manager" },
    h1: [
      { bg: "Пробвал си агенция", en: "Tried an agency", de: "Schon eine Agentur probiert" },
      { bg: "и не стана?", en: "and it didn't work?", de: "und es hat nicht geklappt?" },
    ],
    rowsTitle: { bg: "Трима наши клиенти", en: "Three of our clients", de: "Drei unserer Kunden" },
    rows: [
      { a: same("TimberHome"), b: { bg: "919 заявки", en: "919 leads", de: "919 Anfragen" }, c: { bg: "0,54 € на заявка", en: "€0.54 per lead", de: "0,54 € pro Anfrage" }, href: "/work/timberhome" },
      { a: same("Raboti.EU"), b: { bg: "450 заявки от фирми", en: "450 company leads", de: "450 Firmenanfragen" }, c: { bg: "3,72 € на заявка", en: "€3.72 per lead", de: "3,72 € pro Anfrage" }, href: "/work/raboti" },
      { a: same("Ritello"), b: { bg: "133 заявки", en: "133 leads", de: "133 Anfragen" }, c: { bg: "2,80 € на заявка", en: "€2.80 per lead", de: "2,80 € pro Anfrage" }, href: "/work/ritello" },
    ],
    line: {
      bg: "Числата идват от рекламния акаунт, не от разкрасен отчет. Всеки кейс показва екрана от Ads Manager.",
      en: "The numbers come from the ad account, not from a polished report. Each case shows the Ads Manager screen.",
      de: "Die Zahlen kommen aus dem Werbekonto, nicht aus einem geschönten Bericht. Jeder Fall zeigt den Screenshot aus dem Ads Manager.",
    },
  },
  {
    slug: "video",
    eyebrow: { bg: "Видеа за реклами", en: "Videos for ads", de: "Videos für Anzeigen" },
    h1: [
      { bg: "Нямаш време", en: "No time", de: "Keine Zeit," },
      { bg: "да снимаш видеа?", en: "to film videos?", de: "Videos zu drehen?" },
    ],
    rowsTitle: { bg: "Правим ги ние", en: "We make them", de: "Wir machen sie" },
    rows: [
      { a: same("100+"), b: { bg: "бизнеса, с които сме работили", en: "businesses we have worked with", de: "Unternehmen, mit denen wir gearbeitet haben" } },
      { a: same("300+"), b: { bg: "видеа на месец", en: "videos a month", de: "Videos im Monat" } },
      { a: { bg: "5 дни", en: "5 days", de: "5 Tage" }, b: { bg: "до първите готови видеа", en: "to the first finished videos", de: "bis zu den ersten fertigen Videos" } },
    ],
    line: {
      bg: "Сценарий, снимки с хора или AI, монтаж: правим ги ние. Ти отговаряш на заявките.",
      en: "Script, filming with people or AI, editing: we do it. You answer the leads.",
      de: "Skript, Dreh mit Menschen oder AI, Schnitt: machen wir. Du beantwortest die Anfragen.",
    },
  },
];

export const getNiche = (slug: string) => NICHES.find((n) => n.slug === slug);
