import type { Metadata } from "next";
import { cookies } from "next/headers";
import SiteHeader from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Terms of Service — VEKTO",
  description: "Terms and conditions for using VEKTO services and vektoagency.com.",
};

const copy = {
  bg: {
    home: "← Към сайта",
    eyebrow: "Юридическо",
    h1: "Общи условия",
    updated: "Последно актуализирани: 19 май 2026 г.",
    intro:
      "Тези общи условия („Условията“) уреждат използването на vektoagency.com и услугите, които VEKTO предлага. С използването на сайта или подписването на договор за проект ти се съгласяваш с тях.",
    sections: [
      {
        title: "1. Кои сме",
        body: [
          "VEKTO е независима агенция за растеж, базирана в България — криейтиви, реклами, уебсайтове и AI решения на едно място.",
          "Имейл: vektoagency@gmail.com · Телефон: +359 88 225 1474",
        ],
      },
      {
        title: "2. Услуги",
        body: [
          "Предлагаме следните услуги:",
          "• Кратки видеа за социалните мрежи",
          "• AI аватари и виртуални говорители",
          "• Кинематографични филми за бизнеса",
          "• AI продуктови визуализации",
          "Конкретният обхват, цените и сроковете се определят с отделен договор за всеки проект.",
        ],
      },
      {
        title: "3. Срокове и доставки",
        body: [
          "Сроковете се определят в договора за всеки проект. Стандартното време за доставка на първия материал е 5–10 работни дни.",
          "Включени са до 2 кръга редакции в обявената цена. Допълнителни редакции се таксуват отделно.",
          "Закъснения от страна на клиента (липсващи материали, забавени одобрения) удължават срока.",
        ],
      },
      {
        title: "4. Интелектуална собственост",
        body: [
          "След пълно плащане клиентът получава пълни права за използване на финалното съдържание.",
          "VEKTO запазва правото да използва завършения материал в портфолио, примери от работата, маркетингови материали — освен при изрична писмена забрана от клиента.",
          "Изходните файлове (проектни файлове, необработени кадри, сценарии) остават собственост на VEKTO и могат да се предоставят срещу допълнителна такса.",
        ],
      },
      {
        title: "5. Конфиденциалност",
        body: [
          "Двете страни се ангажират да пазят бизнес информацията на другата страна конфиденциална. Споразумение за неразгласяване (NDA) може да бъде подписано при поискване преди стартиране на работа.",
        ],
      },
      {
        title: "6. Промени в Условията",
        body: [
          "Можем да актуализираме тези Условия. Действащите условия за всеки проект са тези, валидни към датата на подписване на договор за този проект.",
        ],
      },
      {
        title: "7. Приложимо право",
        body: [
          "Тези Условия се регулират от законодателството на Република България. Спорове се решават чрез преговори; при невъзможност — от компетентен български съд.",
        ],
      },
    ],
  },
  en: {
    home: "← Back to site",
    eyebrow: "Legal",
    h1: "Terms of Service",
    updated: "Last updated: May 19, 2026",
    intro:
      "These terms of service (\"Terms\") govern the use of vektoagency.com and the services VEKTO provides. By using the site or signing a project, you agree to them.",
    sections: [
      {
        title: "1. Who we are",
        body: [
          "VEKTO is an independent growth agency based in Bulgaria — creatives, ads, websites and AI solutions under one roof.",
          "Email: vektoagency@gmail.com · Phone: +359 88 225 1474",
        ],
      },
      {
        title: "2. Services",
        body: [
          "We offer the following services:",
          "• Short-form videos for social media",
          "• AI avatars and virtual spokespersons",
          "• Cinematic films for business",
          "• AI product visualizations",
          "Specific scope, pricing, and timelines are defined in a separate agreement for each project.",
        ],
      },
      {
        title: "3. Timelines and delivery",
        body: [
          "Timelines are defined in the project agreement. Standard first-material delivery is 5-10 business days.",
          "Up to 2 rounds of revisions are included in the stated price. Additional revisions are billed separately.",
          "Delays from the client side (missing assets, late approvals) extend the timeline.",
        ],
      },
      {
        title: "4. Intellectual property",
        body: [
          "Upon full payment, the client receives full usage rights to the final content.",
          "VEKTO retains the right to use completed work in portfolio, case studies, and marketing — unless explicitly prohibited in writing by the client.",
          "Source files (project files, raw footage, scripts) remain VEKTO property and can be provided for an additional fee.",
        ],
      },
      {
        title: "5. Confidentiality",
        body: [
          "Both parties commit to keeping each other's business information confidential. An NDA can be signed on request before work begins.",
        ],
      },
      {
        title: "6. Changes to Terms",
        body: [
          "We may update these Terms. The applicable terms for each project are those valid at the date of project agreement signature.",
        ],
      },
      {
        title: "7. Governing law",
        body: [
          "These Terms are governed by the laws of the Republic of Bulgaria. Disputes are resolved through negotiation; if not possible, by competent Bulgarian courts.",
        ],
      },
    ],
  },
  de: {
    home: "← Zurück zur Website",
    eyebrow: "Rechtliches",
    h1: "Allgemeine Geschäftsbedingungen",
    updated: "Zuletzt aktualisiert: 19. Mai 2026",
    intro:
      "Diese Allgemeinen Geschäftsbedingungen („Bedingungen“) regeln die Nutzung von vektoagency.com und der Leistungen, die VEKTO erbringt. Durch die Nutzung der Website oder die Unterzeichnung eines Projekts erklären Sie sich mit ihnen einverstanden.",
    sections: [
      {
        title: "1. Wer wir sind",
        body: [
          "VEKTO ist eine unabhängige Wachstumsagentur mit Sitz in Bulgarien — Creatives, Werbeanzeigen, Websites und KI-Lösungen aus einer Hand.",
          "E-Mail: vektoagency@gmail.com · Telefon: +359 88 225 1474",
        ],
      },
      {
        title: "2. Leistungen",
        body: [
          "Wir bieten die folgenden Leistungen an:",
          "• Kurzvideos für soziale Medien",
          "• KI-Avatare und virtuelle Sprecher",
          "• Cinematische Filme für Unternehmen",
          "• KI-Produktvisualisierungen",
          "Der konkrete Leistungsumfang, die Preise und die Fristen werden für jedes Projekt in einer gesonderten Vereinbarung festgelegt.",
        ],
      },
      {
        title: "3. Fristen und Lieferung",
        body: [
          "Die Fristen werden in der Projektvereinbarung festgelegt. Die Lieferung des ersten Materials erfolgt standardmäßig innerhalb von 5-10 Werktagen.",
          "Im angegebenen Preis sind bis zu 2 Korrekturschleifen enthalten. Weitere Korrekturen werden gesondert berechnet.",
          "Verzögerungen auf Seiten des Kunden (fehlende Materialien, verspätete Freigaben) verlängern die Frist.",
        ],
      },
      {
        title: "4. Geistiges Eigentum",
        body: [
          "Nach vollständiger Bezahlung erhält der Kunde die vollen Nutzungsrechte an den finalen Inhalten.",
          "VEKTO behält sich das Recht vor, abgeschlossene Arbeiten in Portfolio, Fallstudien und Marketing zu verwenden — es sei denn, der Kunde untersagt dies ausdrücklich schriftlich.",
          "Quelldateien (Projektdateien, Rohmaterial, Skripte) bleiben Eigentum von VEKTO und können gegen eine zusätzliche Gebühr bereitgestellt werden.",
        ],
      },
      {
        title: "5. Vertraulichkeit",
        body: [
          "Beide Parteien verpflichten sich, die Geschäftsinformationen der jeweils anderen Partei vertraulich zu behandeln. Auf Wunsch kann vor Beginn der Arbeiten eine Geheimhaltungsvereinbarung (NDA) unterzeichnet werden.",
        ],
      },
      {
        title: "6. Änderungen der Bedingungen",
        body: [
          "Wir können diese Bedingungen aktualisieren. Für jedes Projekt gelten die Bedingungen, die zum Zeitpunkt der Unterzeichnung der Projektvereinbarung gültig sind.",
        ],
      },
      {
        title: "7. Anwendbares Recht",
        body: [
          "Diese Bedingungen unterliegen dem Recht der Republik Bulgarien. Streitigkeiten werden durch Verhandlungen beigelegt; ist dies nicht möglich, durch die zuständigen bulgarischen Gerichte.",
        ],
      },
    ],
  },
};

export default async function TermsPage() {
  const cookieStore = await cookies();
  const saved = cookieStore.get("vekto-lang3")?.value;
  const lang: "bg" | "en" | "de" = saved === "bg" || saved === "de" ? saved : "en";
  const t = copy[lang];

  return (
    <div className="min-h-screen bg-[#080808] text-[#ece8e1]">
      <SiteHeader solid />

      <main className="max-w-3xl mx-auto px-5 md:px-8 py-10 md:py-16">
        <p className="font-mono text-[10px] md:text-xs text-[#f4f4f4] uppercase tracking-[0.3em] mb-3">{t.eyebrow}</p>
        <h1 className="text-3xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-3">{t.h1}</h1>
        <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#666] mb-8">{t.updated}</p>
        <p className="text-[14px] md:text-base text-[#a0a0a0] leading-relaxed mb-10 md:mb-12">{t.intro}</p>

        <div className="space-y-8 md:space-y-10">
          {t.sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-mono text-[11px] md:text-xs text-[#f4f4f4] uppercase tracking-[0.25em] mb-3">
                {s.title}
              </h2>
              <div className="space-y-2 text-[14px] md:text-[15px] text-[#cfcbc4] leading-relaxed">
                {s.body.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
