// Named case studies with real Meta Ads Manager results. Every figure
// below is read from the client's ad account (screenshots in
// /images/cases, range "Maximum" up to 11.12.2026). Never round up,
// never add a figure that is not on the screenshot.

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
  stats: { value: L10n; label: L10n }[];
  screenshot: string;
  storyTitle: L10n;
  story: L10n[];
  videos: CaseVideo[];
};

const same = (v: string): L10n => ({ bg: v, en: v, de: v });

export const NAMED_CASES: NamedCase[] = [
  {
    slug: "timberhome",
    brand: "TIMBERHOME",
    logo: "/images/logo-timberhome.webp",
    category: { bg: "Дървени къщи", en: "Wooden houses", de: "Holzhäuser" },
    headline: {
      bg: "919 заявки за дървени къщи по 0,54 € на заявка",
      en: "919 leads for wooden houses at €0.54 per lead",
      de: "919 Anfragen für Holzhäuser zu 0,54 € pro Anfrage",
    },
    sub: {
      bg: "Семейна фирма, която строи къщи от слепена греда и цилиндровани трупи. Започнахме от празен рекламен акаунт: без кампании и без форма за заявки.",
      en: "A family company building houses from glued spruce beams and round logs. We started from an empty ad account: no campaigns and no lead form.",
      de: "Ein Familienunternehmen, das Häuser aus Brettschichtholz und Rundstämmen baut. Wir haben mit einem leeren Werbekonto angefangen: keine Kampagnen, kein Anfrageformular.",
    },
    stats: [
      { value: same("919"), label: { bg: "заявки", en: "leads", de: "Anfragen" } },
      { value: { bg: "0,54 €", en: "€0.54", de: "0,54 €" }, label: { bg: "на заявка", en: "per lead", de: "pro Anfrage" } },
      { value: { bg: "497 €", en: "€497", de: "497 €" }, label: { bg: "рекламен бюджет", en: "ad spend", de: "Werbebudget" } },
      { value: { bg: "60 890", en: "60,890", de: "60.890" }, label: { bg: "достигнати хора", en: "people reached", de: "erreichte Personen" } },
    ],
    screenshot: "/images/cases/stats-timberhome-2026-12.webp",
    storyTitle: { bg: "Какво направихме", en: "What we did", de: "Was wir gemacht haben" },
    story: [
      {
        bg: "Десет видеореклами в три стила: строежът ден по ден, разказ пред камерата и кинематографични кадри. Най-много заявки донесе „Ден 1 → Ден 47“.",
        en: "Ten video ads in three styles: the build day by day, a person talking to camera, and cinematic shots. “Day 1 → Day 47” brought the most leads.",
        de: "Zehn Videoanzeigen in drei Stilen: der Bau Tag für Tag, eine Person vor der Kamera und filmische Aufnahmen. „Tag 1 → Tag 47“ brachte die meisten Anfragen.",
      },
      {
        bg: "Кампания за заявки с форма директно във Facebook, без сайт по средата. Заявките влизат в таблица, от която екипът звъни.",
        en: "A lead campaign with the form right inside Facebook, no website in between. Leads land in a sheet the team calls from.",
        de: "Eine Lead-Kampagne mit dem Formular direkt in Facebook, ohne Website dazwischen. Die Anfragen landen in einer Tabelle, aus der das Team anruft.",
      },
      {
        bg: "Когато заявките станаха повече, отколкото екипът успява да обработи, направихме формата по-строга: парцел, срок, материал, квадратура, проект и потвърждение на телефона по SMS. Цената на заявка остана около 0,60 €.",
        en: "When leads came in faster than the team could call them, we made the form stricter: plot, timing, material, size, plans and an SMS check of the phone number. The cost per lead stayed around €0.60.",
        de: "Als mehr Anfragen kamen, als das Team abarbeiten konnte, haben wir das Formular verschärft: Grundstück, Zeitplan, Material, Wohnfläche, Bauplan und SMS-Bestätigung der Telefonnummer. Die Kosten pro Anfrage blieben bei etwa 0,60 €.",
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
    category: { bg: "Работници от чужбина · B2B", en: "Workers from abroad · B2B", de: "Arbeitskräfte aus dem Ausland · B2B" },
    headline: {
      bg: "450 заявки от фирми по 3,72 € на заявка",
      en: "450 leads from companies at €3.72 per lead",
      de: "450 Anfragen von Unternehmen zu 3,72 € pro Anfrage",
    },
    sub: {
      bg: "Фирма, която осигурява работници от чужбина на български работодатели. Клиентът им е бизнес, не човек.",
      en: "A company that brings workers from abroad to Bulgarian employers. Their customer is a business, not a person.",
      de: "Ein Unternehmen, das bulgarischen Arbeitgebern Arbeitskräfte aus dem Ausland vermittelt. Ihr Kunde ist ein Unternehmen, keine Einzelperson.",
    },
    stats: [
      { value: same("450"), label: { bg: "заявки от фирми", en: "leads from companies", de: "Anfragen von Unternehmen" } },
      { value: { bg: "3,72 €", en: "€3.72", de: "3,72 €" }, label: { bg: "на заявка", en: "per lead", de: "pro Anfrage" } },
      { value: { bg: "1 676 €", en: "€1,676", de: "1.676 €" }, label: { bg: "рекламен бюджет", en: "ad spend", de: "Werbebudget" } },
      { value: { bg: "72 538", en: "72,538", de: "72.538" }, label: { bg: "достигнати хора", en: "people reached", de: "erreichte Personen" } },
    ],
    screenshot: "/images/cases/stats-raboti-2026-12.webp",
    storyTitle: { bg: "Три промени", en: "Three changes", de: "Drei Änderungen" },
    story: [
      {
        bg: "В началото рекламите стигаха до работници, а не до работодатели, и те звъняха. Кампанията към сайта изкара 4 дни с 0 заявки.",
        en: "At first the ads reached workers instead of employers, and the workers were the ones calling. The campaign to the website ran 4 days with 0 leads.",
        de: "Anfangs erreichten die Anzeigen Arbeitskräfte statt Arbeitgeber, und angerufen haben die Arbeitskräfte. Die Kampagne auf die Website lief 4 Tage mit 0 Anfragen.",
      },
      {
        bg: "Казахме го направо в рекламата: работници от чужбина за работодатели.",
        en: "We said it plainly in the ad: workers from abroad, for employers.",
        de: "Wir haben es in der Anzeige klar gesagt: Arbeitskräfte aus dem Ausland, für Arbeitgeber.",
      },
      {
        bg: "Махнахме сайта. Формата се попълва директно във Facebook, без да напускаш.",
        en: "We took the website out. The form is filled in right inside Facebook, without leaving it.",
        de: "Wir haben die Website herausgenommen. Das Formular wird direkt in Facebook ausgefüllt, ohne es zu verlassen.",
      },
      {
        bg: "Отделно видео за всеки сектор. Строител не се разпознава в реклама за ресторант.",
        en: "A separate video for each sector. A builder does not see himself in an ad for a restaurant.",
        de: "Ein eigenes Video für jede Branche. Ein Bauunternehmer erkennt sich in einer Anzeige für ein Restaurant nicht wieder.",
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
      bg: "133 заявки за безплатна демонстрация по 2,80 € на заявка",
      en: "133 requests for a free demo at €2.80 per lead",
      de: "133 Anfragen für eine kostenlose Vorführung zu 2,80 € pro Anfrage",
    },
    sub: {
      bg: "Оторизиран дистрибутор на прахосмукачката Ritello с водна филтрация във Варна. Целта: хора, които искат да видят уреда в действие.",
      en: "An authorised distributor of the Ritello water-filtration vacuum in Varna, Bulgaria. The goal: people who want to see the machine at work.",
      de: "Ein autorisierter Vertriebspartner des Ritello-Staubsaugers mit Wasserfilter in Warna, Bulgarien. Das Ziel: Menschen, die das Gerät in Aktion sehen wollen.",
    },
    stats: [
      { value: same("133"), label: { bg: "заявки", en: "leads", de: "Anfragen" } },
      { value: { bg: "2,80 €", en: "€2.80", de: "2,80 €" }, label: { bg: "на заявка", en: "per lead", de: "pro Anfrage" } },
      { value: { bg: "372 €", en: "€372", de: "372 €" }, label: { bg: "рекламен бюджет", en: "ad spend", de: "Werbebudget" } },
      { value: { bg: "21 589", en: "21,589", de: "21.589" }, label: { bg: "достигнати хора", en: "people reached", de: "erreichte Personen" } },
    ],
    screenshot: "/images/cases/stats-ritello-2026-12.webp",
    storyTitle: { bg: "Какво направихме", en: "What we did", de: "Was wir gemacht haben" },
    story: [
      {
        bg: "Снимахме реален човек с реалния уред: Рени показва как водата задържа праха. Това видео донесе 97 от 133-те заявки.",
        en: "We filmed a real person with the real machine: Reni shows how the water traps the dust. That one video brought 97 of the 133 leads.",
        de: "Wir haben eine echte Person mit dem echten Gerät gefilmt: Reni zeigt, wie das Wasser den Staub bindet. Dieses eine Video brachte 97 der 133 Anfragen.",
      },
      {
        bg: "До него пуснахме кинематографични AI видеа и ролик от салона, за да видим кой стил носи заявки.",
        en: "Next to it we ran cinematic AI videos and a showroom clip, to see which style brings leads.",
        de: "Daneben liefen filmische KI-Videos und ein Clip aus dem Showroom, um zu sehen, welcher Stil Anfragen bringt.",
      },
      {
        bg: "Кампания за заявки с форма директно във Facebook, без сайт по средата.",
        en: "A lead campaign with the form right inside Facebook, no website in between.",
        de: "Eine Lead-Kampagne mit dem Formular direkt in Facebook, ohne Website dazwischen.",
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
