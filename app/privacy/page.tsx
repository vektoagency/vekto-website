import type { Metadata } from "next";
import { cookies } from "next/headers";
import SiteHeader from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacy Policy — VEKTO",
  description: "How VEKTO collects, uses, and protects your personal data — GDPR compliant.",
};

const copy = {
  bg: {
    home: "← Към сайта",
    eyebrow: "Юридическо",
    h1: "Политика за поверителност",
    updated: "Последно актуализирана: 19 май 2026 г.",
    intro:
      "Тази политика обяснява как VEKTO („ние“, „нашата агенция“) събира, използва, съхранява и защитава личните данни, които ни предоставяш, когато използваш vektoagency.com или нашите услуги.",
    sections: [
      {
        title: "1. Кои сме",
        body: [
          "VEKTO е независима агенция за растеж, базирана в България — криейтиви, реклами, уебсайтове и AI решения на едно място.",
          "Имейл за връзка: vektoagency@gmail.com",
          "Телефон: +359 88 225 1474",
          "За въпроси относно поверителността използвай същия имейл с тема „GDPR“.",
        ],
      },
      {
        title: "2. Какви данни събираме",
        body: [
          "Чрез формите на сайта (/start, /brief, формата за съобщение):",
          "• Име, имейл, телефон/WhatsApp",
          "• Уебсайт на бизнеса, индустрия, описание на проекта",
          "• Месечен бюджет, тип съдържание",
          "Автоматично при посещение на сайта:",
          "• IP адрес, браузър, тип устройство, страници, които посещаваш",
          "• Бисквитка за избор на език (vekto-lang3) и съгласие за бисквитки",
        ],
      },
      {
        title: "3. Защо ги събираме",
        body: [
          "• За да отговорим на твоето запитване и да изготвим оферта",
          "• За да резервираме среща чрез Cal.com",
          "• За да подобряваме сайта (анонимна аналитика)",
          "• За маркетингова оптимизация чрез Meta Pixel (само ако си се съгласил/а с cookies)",
        ],
      },
      {
        title: "4. Правно основание (GDPR Чл. 6)",
        body: [
          "• Изпълнение на договор / преддоговорна комуникация — когато попълниш форма",
          "• Легитимен интерес — за основна функционалност на сайта",
          "• Съгласие — за маркетингови бисквитки и проследяване чрез Meta Pixel",
        ],
      },
      {
        title: "5. Cookies и проследяване",
        body: [
          "Използваме следните видове cookies:",
          "• Необходими — функционалност на сайта (vekto-lang3 за език, cookie-consent)",
          "• Маркетинг — Meta Pixel за измерване на реклами и ретаргетиране (само със съгласие)",
          "Можеш да управляваш съгласието чрез банера за бисквитки на сайта или настройките на браузъра си.",
          "Meta Pixel записва: PageView, Lead (при изпращане на форма), Schedule (резервация на среща), Contact (клик върху телефона).",
        ],
      },
      {
        title: "6. Трети страни, обработващи данни",
        body: [
          "• Vercel (хостинг) — vercel.com/legal/privacy-policy",
          "• Resend (изпращане на имейли от формите) — resend.com/legal/privacy",
          "• Cal.com (резервация на срещи) — cal.com/privacy",
          "• Meta (Facebook Pixel + реклами) — facebook.com/privacy/policy",
          "• Bunny CDN (видеохостинг) — bunny.net/privacy",
          "Всички спазват GDPR и имат DPA с нас.",
        ],
      },
      {
        title: "7. Колко дълго пазим данните",
        body: [
          "• Имейли от формите — до 3 години след последния контакт",
          "• Cookie consent — 12 месеца",
          "• Meta Pixel данни — според политиката на Meta за съхранение на данни",
          "След този срок данните се изтриват автоматично.",
        ],
      },
      {
        title: "8. Твоите права (GDPR)",
        body: [
          "Имаш право да:",
          "• Поискаш достъп до данните си",
          "• Поискаш корекция или изтриване",
          "• Възразиш срещу маркетингова обработка",
          "• Поискаш преносимост на данните",
          "• Подадеш жалба до КЗЛД (Комисия за защита на личните данни)",
          "За тези права пиши на vektoagency@gmail.com с тема „GDPR“. Отговаряме в 30 дни.",
        ],
      },
      {
        title: "9. Сигурност",
        body: [
          "Данните се пренасят по HTTPS. Хостингът е на сертифицирани партньори (Vercel, Resend) с ISO 27001. Не споделяме данни с трети страни извън описаните.",
        ],
      },
      {
        title: "10. Промени в политиката",
        body: [
          "Можем да актуализираме тази политика. Датата на последната актуализация е горе. Значителни промени ще бъдат съобщени чрез сайта.",
        ],
      },
    ],
  },
  en: {
    home: "← Back to site",
    eyebrow: "Legal",
    h1: "Privacy Policy",
    updated: "Last updated: May 19, 2026",
    intro:
      "This policy explains how VEKTO (\"we\", \"our agency\") collects, uses, stores, and protects the personal data you provide when using vektoagency.com or our services.",
    sections: [
      {
        title: "1. Who we are",
        body: [
          "VEKTO is an independent growth agency based in Bulgaria — creatives, ads, websites and AI solutions under one roof.",
          "Contact email: vektoagency@gmail.com",
          "Phone: +359 88 225 1474",
          "For privacy questions, email us with the subject \"GDPR\".",
        ],
      },
      {
        title: "2. What we collect",
        body: [
          "Through forms (/start, /brief, message form):",
          "• Name, email, phone/WhatsApp",
          "• Business website, industry, project description",
          "• Monthly budget, content type",
          "Automatically during site visit:",
          "• IP, browser, device type, pages visited",
          "• Language cookie (vekto-lang3), cookie consent",
        ],
      },
      {
        title: "3. Why we collect it",
        body: [
          "• To reply to your inquiry and prepare a proposal",
          "• To schedule a meeting via Cal.com",
          "• To improve the site (anonymous analytics)",
          "• For ad optimization via Meta Pixel (only with cookie consent)",
        ],
      },
      {
        title: "4. Legal basis (GDPR Art. 6)",
        body: [
          "• Contract performance / pre-contract communication — when you fill a form",
          "• Legitimate interest — for basic site functionality",
          "• Consent — for marketing cookies and Meta Pixel tracking",
        ],
      },
      {
        title: "5. Cookies and tracking",
        body: [
          "We use the following cookie types:",
          "• Necessary — site functionality (vekto-lang3, cookie-consent)",
          "• Marketing — Meta Pixel for ad measurement and retargeting (only with consent)",
          "You can manage consent via the cookie banner or your browser settings.",
          "Meta Pixel tracks: PageView, Lead (form submit), Schedule (meeting booking), Contact (phone click).",
        ],
      },
      {
        title: "6. Third-party data processors",
        body: [
          "• Vercel (hosting) — vercel.com/legal/privacy-policy",
          "• Resend (transactional email) — resend.com/legal/privacy",
          "• Cal.com (meeting bookings) — cal.com/privacy",
          "• Meta (Pixel + ads) — facebook.com/privacy/policy",
          "• Bunny CDN (video hosting) — bunny.net/privacy",
          "All are GDPR-compliant and we have DPAs in place.",
        ],
      },
      {
        title: "7. How long we keep data",
        body: [
          "• Form emails — up to 3 years after last contact",
          "• Cookie consent — 12 months",
          "• Meta Pixel data — per Meta's retention policy",
          "Data is automatically deleted after this period.",
        ],
      },
      {
        title: "8. Your rights (GDPR)",
        body: [
          "You have the right to:",
          "• Request access to your data",
          "• Request correction or deletion",
          "• Object to marketing processing",
          "• Data portability",
          "• File a complaint with the supervisory authority",
          "For these rights, email vektoagency@gmail.com with subject \"GDPR\". We respond within 30 days.",
        ],
      },
      {
        title: "9. Security",
        body: [
          "Data is transmitted over HTTPS. Hosting is on certified partners (Vercel, Resend) with ISO 27001. We don't share data with third parties outside those described.",
        ],
      },
      {
        title: "10. Policy changes",
        body: [
          "We may update this policy. The last update date is at the top. Significant changes will be communicated through the site.",
        ],
      },
    ],
  },
  de: {
    home: "← Zurück zur Website",
    eyebrow: "Rechtliches",
    h1: "Datenschutzerklärung",
    updated: "Zuletzt aktualisiert: 19. Mai 2026",
    intro:
      "Diese Datenschutzerklärung erläutert, wie VEKTO („wir“, „unsere Agentur“) die personenbezogenen Daten erhebt, verwendet, speichert und schützt, die Sie uns bei der Nutzung von vektoagency.com oder unserer Leistungen zur Verfügung stellen.",
    sections: [
      {
        title: "1. Wer wir sind",
        body: [
          "VEKTO ist eine unabhängige Wachstumsagentur mit Sitz in Bulgarien — Creatives, Werbeanzeigen, Websites und KI-Lösungen aus einer Hand.",
          "Kontakt-E-Mail: vektoagency@gmail.com",
          "Telefon: +359 88 225 1474",
          "Bei Fragen zum Datenschutz schreiben Sie uns bitte eine E-Mail mit dem Betreff „GDPR“.",
        ],
      },
      {
        title: "2. Welche Daten wir erheben",
        body: [
          "Über Formulare (/start, /brief, Nachrichtenformular):",
          "• Name, E-Mail-Adresse, Telefon/WhatsApp",
          "• Website des Unternehmens, Branche, Projektbeschreibung",
          "• Monatliches Budget, Art der Inhalte",
          "Automatisch beim Besuch der Website:",
          "• IP-Adresse, Browser, Gerätetyp, besuchte Seiten",
          "• Sprach-Cookie (vekto-lang3), Cookie-Einwilligung",
        ],
      },
      {
        title: "3. Zu welchen Zwecken wir sie erheben",
        body: [
          "• Um Ihre Anfrage zu beantworten und ein Angebot zu erstellen",
          "• Um einen Termin über Cal.com zu vereinbaren",
          "• Um die Website zu verbessern (anonyme Analyse)",
          "• Zur Optimierung von Werbeanzeigen über das Meta Pixel (nur mit Ihrer Einwilligung in Cookies)",
        ],
      },
      {
        title: "4. Rechtsgrundlage (Art. 6 DSGVO)",
        body: [
          "• Vertragserfüllung / vorvertragliche Kommunikation — wenn Sie ein Formular ausfüllen",
          "• Berechtigtes Interesse — für die grundlegende Funktionalität der Website",
          "• Einwilligung — für Marketing-Cookies und das Tracking über das Meta Pixel",
        ],
      },
      {
        title: "5. Cookies und Tracking",
        body: [
          "Wir verwenden die folgenden Arten von Cookies:",
          "• Notwendige Cookies — Funktionalität der Website (vekto-lang3, cookie-consent)",
          "• Marketing-Cookies — Meta Pixel zur Messung von Werbeanzeigen und für Retargeting (nur mit Einwilligung)",
          "Sie können Ihre Einwilligung über das Cookie-Banner oder Ihre Browsereinstellungen verwalten.",
          "Das Meta Pixel erfasst: PageView, Lead (Absenden eines Formulars), Schedule (Terminbuchung), Contact (Klick auf die Telefonnummer).",
        ],
      },
      {
        title: "6. Auftragsverarbeiter (Drittanbieter)",
        body: [
          "• Vercel (Hosting) — vercel.com/legal/privacy-policy",
          "• Resend (Transaktions-E-Mails) — resend.com/legal/privacy",
          "• Cal.com (Terminbuchungen) — cal.com/privacy",
          "• Meta (Pixel + Werbeanzeigen) — facebook.com/privacy/policy",
          "• Bunny CDN (Video-Hosting) — bunny.net/privacy",
          "Alle Anbieter sind DSGVO-konform, und wir haben mit ihnen Auftragsverarbeitungsverträge (AVV) abgeschlossen.",
        ],
      },
      {
        title: "7. Wie lange wir Daten speichern",
        body: [
          "• E-Mails aus Formularen — bis zu 3 Jahre nach dem letzten Kontakt",
          "• Cookie-Einwilligung — 12 Monate",
          "• Meta-Pixel-Daten — gemäß den Aufbewahrungsrichtlinien von Meta",
          "Nach Ablauf dieser Frist werden die Daten automatisch gelöscht.",
        ],
      },
      {
        title: "8. Ihre Rechte (DSGVO)",
        body: [
          "Sie haben das Recht:",
          "• Auskunft über Ihre Daten zu verlangen",
          "• Berichtigung oder Löschung zu verlangen",
          "• der Verarbeitung zu Marketingzwecken zu widersprechen",
          "• auf Datenübertragbarkeit",
          "• Beschwerde bei der Aufsichtsbehörde einzulegen",
          "Zur Ausübung dieser Rechte schreiben Sie bitte eine E-Mail an vektoagency@gmail.com mit dem Betreff „GDPR“. Wir antworten innerhalb von 30 Tagen.",
        ],
      },
      {
        title: "9. Sicherheit",
        body: [
          "Daten werden über HTTPS übertragen. Das Hosting erfolgt bei nach ISO 27001 zertifizierten Partnern (Vercel, Resend). Wir geben keine Daten an Dritte außerhalb der hier beschriebenen weiter.",
        ],
      },
      {
        title: "10. Änderungen dieser Datenschutzerklärung",
        body: [
          "Wir können diese Datenschutzerklärung aktualisieren. Das Datum der letzten Aktualisierung steht oben. Wesentliche Änderungen werden über die Website mitgeteilt.",
        ],
      },
    ],
  },
};

export default async function PrivacyPage() {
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
