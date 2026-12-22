// Named case studies with real Meta Ads Manager results. Every figure
// below is read from the client's ad account (screenshots in
// /images/cases, range "Maximum" up to 11.12.2026). Never round up,
// never add a figure that is not on the screenshot.
//
// Copy rules: the headline tells the story without figures, the two
// stats carry the numbers (leads and cost per lead, plus the period
// where the campaign start date is known), and the story is three short
// paragraphs: the problem, what we did, the result.

export type Lang = "bg" | "en" | "de";
export type L10n = Record<Lang, string>;

export type CaseVideo = {
  /** File stem in /public/videos (plus -480p and thumbnails/). */
  id: string;
  title: L10n;
  duration: number;
  /** Filmed with a real person and a real product, no AI. */
  real?: boolean;
};

export type NamedCase = {
  slug: string;
  brand: string;
  /** Light logo on a transparent background, made for dark surfaces. */
  logo: string;
  category: L10n;
  headline: L10n;
  sub: L10n;
  /** Exactly two: the lead count first, the cost per lead second. */
  stats: { value: L10n; label: L10n }[];
  screenshot: string;
  /** Three paragraphs: the problem, what we did, the result. */
  story: [L10n, L10n, L10n];
  videos: CaseVideo[];
};

const same = (v: string): L10n => ({ bg: v, en: v, de: v });
const perLead: L10n = { bg: "на заявка", en: "per lead", de: "pro Anfrage" };

export const NAMED_CASES: NamedCase[] = [
  {
    slug: "timberhome",
    brand: "TIMBERHOME",
    logo: "/images/logo-timberhome.webp",
    category: { bg: "Дървени къщи", en: "Wooden houses", de: "Holzhäuser" },
    headline: {
      bg: "Толкова заявки, че трябваше да затегнем формата",
      en: "So many leads we had to make the form harder",
      de: "So viele Anfragen, dass wir das Formular verschärfen mussten",
    },
    sub: {
      bg: "TimberHome е семейна фирма, която строи къщи от дърво.",
      en: "TimberHome is a family company that builds wooden houses.",
      de: "TimberHome ist ein Familienunternehmen, das Holzhäuser baut.",
    },
    stats: [
      { value: same("919"), label: { bg: "заявки за 5 седмици", en: "leads in 5 weeks", de: "Anfragen in 5 Wochen" } },
      { value: { bg: "0,54 €", en: "€0.54", de: "0,54 €" }, label: perLead },
    ],
    screenshot: "/images/cases/stats-timberhome-2026-12.webp",
    story: [
      {
        bg: "Рекламният акаунт беше празен: без кампании и без форма за заявки. Започнахме от нула.",
        en: "The ad account was empty: no campaigns, no lead form. We started from zero.",
        de: "Das Werbekonto war leer: keine Kampagnen, kein Anfrageformular. Wir haben bei null angefangen.",
      },
      {
        bg: "Направихме десет видеа в три стила. Най-силно се представи „Ден 1 → Ден 47“: строежът ден след ден. Формата е във Facebook, а всяка заявка отива направо в таблицата, от която екипът звъни.",
        en: "We made ten videos in three styles. The strongest was “Day 1 → Day 47”: the build, day by day. The form sits inside Facebook, and every lead goes straight into the sheet the team calls from.",
        de: "Wir haben zehn Videos in drei Stilen gemacht. Am stärksten war „Tag 1 → Tag 47“: der Bau, Tag für Tag. Das Formular liegt direkt in Facebook, jede Anfrage landet sofort in der Tabelle, aus der das Team anruft.",
      },
      {
        bg: "Заявките започнаха да идват по-бързо, отколкото екипът успява да звъни. Затова добавихме въпроси за парцела, срока и материала и потвърждение на телефона по SMS.",
        en: "Leads came in faster than the team could call them back. So we added questions about the plot, timing and material, plus an SMS check of the phone number.",
        de: "Die Anfragen kamen schneller, als das Team zurückrufen konnte. Also haben wir Fragen zu Grundstück, Zeitplan und Material ergänzt, dazu eine SMS-Bestätigung der Telefonnummer.",
      },
    ],
    videos: [
      { id: "case-timberhome-01", title: { bg: "Ден 1 → Ден 47", en: "Day 1 → Day 47", de: "Tag 1 → Tag 47" }, duration: 30 },
      { id: "case-timberhome-05", title: { bg: "Бетон или смърч", en: "Concrete or spruce", de: "Beton oder Fichte" }, duration: 34 },
    ],
  },
  {
    slug: "raboti",
    brand: "RABOTI.EU",
    logo: "/images/logo-raboti.webp",
    category: { bg: "Работници от чужбина", en: "Workers from abroad", de: "Arbeitskräfte aus dem Ausland" },
    headline: {
      bg: "Рекламите стигаха до работници. Обърнахме ги към работодателите",
      en: "The ads were reaching workers. We turned them to employers",
      de: "Die Anzeigen erreichten Arbeitskräfte. Wir haben sie auf Arbeitgeber ausgerichtet",
    },
    sub: {
      bg: "Raboti.EU намира работници от чужбина за български фирми.",
      en: "Raboti.EU finds workers from abroad for Bulgarian companies.",
      de: "Raboti.EU vermittelt Arbeitskräfte aus dem Ausland an bulgarische Unternehmen.",
    },
    stats: [
      { value: same("450"), label: { bg: "заявки от фирми за 4 месеца", en: "company leads in 4 months", de: "Firmenanfragen in 4 Monaten" } },
      { value: { bg: "3,72 €", en: "€3.72", de: "3,72 €" }, label: perLead },
    ],
    screenshot: "/images/cases/stats-raboti-2026-12.webp",
    story: [
      {
        bg: "Първите реклами виждаха хора, които търсят работа, и звъняха именно те. Кампанията към сайта изкара 4 дни без нито една заявка.",
        en: "The first ads reached people looking for work, and they were the ones calling. The campaign to the website ran for 4 days without a single lead.",
        de: "Die ersten Anzeigen erreichten Arbeitsuchende, und genau die riefen an. Die Kampagne auf die Website lief 4 Tage ohne eine einzige Anfrage.",
      },
      {
        bg: "Написахме го направо в рекламата: работници от чужбина за работодатели. Махнахме сайта и оставихме формата във Facebook. Всеки бранш получи свое видео, защото строителят не се разпознава в реклама за ресторант.",
        en: "We said it plainly in the ad: workers from abroad, for employers. We dropped the website and kept the form inside Facebook. Each industry got its own video, because a builder does not see himself in an ad for a restaurant.",
        de: "Wir haben es in der Anzeige klar gesagt: Arbeitskräfte aus dem Ausland, für Arbeitgeber. Die Website flog raus, das Formular blieb in Facebook. Jede Branche bekam ihr eigenes Video, denn ein Bauunternehmer erkennt sich in einer Restaurant-Anzeige nicht wieder.",
      },
      {
        bg: "Заявките вече идват от фирми, които търсят хора, а не от кандидати за работа.",
        en: "Leads now come from companies that need staff, not from job seekers.",
        de: "Die Anfragen kommen jetzt von Firmen, die Personal suchen, nicht von Jobsuchenden.",
      },
    ],
    videos: [
      { id: "case-raboti-oct07", title: { bg: "Собственичката", en: "The owner", de: "Die Inhaberin" }, duration: 29 },
      { id: "case-raboti-09", title: { bg: "Ти само заявяваш", en: "You just place the order", de: "Sie bestellen nur" }, duration: 30 },
      { id: "case-raboti-05", title: { bg: "Цехът", en: "The shop floor", de: "Die Werkhalle" }, duration: 26 },
      {
        id: "real-vekto-01",
        title: { bg: "Нашата реклама за този казус", en: "Our own ad about this case", de: "Unsere eigene Anzeige zu diesem Fall" },
        duration: 46,
        real: true,
      },
    ],
  },
  {
    slug: "ritello",
    brand: "RITELLO",
    logo: "/images/logo-ritello.webp",
    category: { bg: "Уреди за дома", en: "Home appliances", de: "Haushaltsgeräte" },
    headline: {
      bg: "Най-силната реклама беше най-простата: човек показва уреда",
      en: "The strongest ad was the simplest: a person showing the machine",
      de: "Die stärkste Anzeige war die einfachste: Eine Person zeigt das Gerät",
    },
    sub: {
      bg: "Оторизиран дистрибутор на прахосмукачките Ritello с водна филтрация във Варна.",
      en: "An authorised distributor of Ritello water-filtration vacuums in Varna.",
      de: "Ein autorisierter Vertriebspartner der Ritello-Staubsauger mit Wasserfilter in Warna.",
    },
    stats: [
      { value: same("133"), label: { bg: "заявки за демонстрация", en: "demo requests", de: "Anfragen für eine Vorführung" } },
      { value: { bg: "2,80 €", en: "€2.80", de: "2,80 €" }, label: perLead },
    ],
    screenshot: "/images/cases/stats-ritello-2026-12.webp",
    story: [
      {
        bg: "Ritello се продава на демонстрация у дома. Трябваха ни хора, които искат да видят уреда в действие.",
        en: "Ritello sells through a demo at home. We needed people who want to see the machine at work.",
        de: "Ritello wird über eine Vorführung zu Hause verkauft. Wir brauchten Menschen, die das Gerät in Aktion sehen wollen.",
      },
      {
        bg: "Пуснахме три вида видеа едно до друго: Рени, която показва как водата задържа праха, кинематографични AI видеа и ролик от салона. Формата е във Facebook, без сайт.",
        en: "We ran three kinds of video side by side: Reni showing how the water traps the dust, cinematic AI videos, and a showroom clip. The form sits inside Facebook, no website.",
        de: "Drei Arten von Videos liefen nebeneinander: Reni, die zeigt, wie das Wasser den Staub bindet, filmische KI-Videos und ein Clip aus dem Showroom. Das Formular liegt in Facebook, ohne Website.",
      },
      {
        bg: "Видеото с Рени донесе 97 от 133-те заявки, повече от всички останали заедно.",
        en: "The video with Reni brought 97 of the 133 leads, more than all the others combined.",
        de: "Das Video mit Reni brachte 97 der 133 Anfragen, mehr als alle anderen zusammen.",
      },
    ],
    videos: [
      { id: "real-ritello-01", title: { bg: "Рени показва уреда", en: "Reni demos the machine", de: "Reni führt das Gerät vor" }, duration: 46, real: true },
      { id: "case-ritello-kino02", title: { bg: "Една прашинка", en: "One speck of dust", de: "Ein Staubkorn" }, duration: 24 },
      { id: "case-ritello-salon", title: { bg: "Доставка и монтаж", en: "Delivery and setup", de: "Lieferung und Aufbau" }, duration: 50 },
    ],
  },
];

export const getNamedCase = (slug: string) => NAMED_CASES.find((c) => c.slug === slug);
