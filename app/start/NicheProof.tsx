import Link from "next/link";
import { getNamedCase, type Lang } from "../work/cases";
import type { Niche } from "./niches";

// The proof plate under a niche headline on /start/<niche>: either one
// named case (its two Ads Manager numbers, the cropped screen they come
// from and what we changed) or a short list. Same plate language as the
// three steps under it: hairline border, mono labels, no shadow.

const L = {
  real: { bg: "Истински клиент", en: "Real client", de: "Echter Kunde" },
  screen: { bg: "Екран от Ads Manager", en: "Ads Manager screen", de: "Screenshot aus dem Ads Manager" },
  full: { bg: "Виж целия кейс", en: "See the full case", de: "Ganzen Fall ansehen" },
} as const;

const PIXEL = { fontFamily: "var(--brutal-pixel)" } as const;
const PLATE = "mt-6 md:mt-8 border border-[#f4f4f4]/20";
const PLATE_BG = { background: "rgba(13,13,13,0.55)" } as const;

export default function NicheProof({ niche, lang }: { niche: Niche; lang: Lang }) {
  const cs = niche.caseSlug ? getNamedCase(niche.caseSlug) : undefined;

  if (cs) {
    return (
      <div className={PLATE} style={PLATE_BG}>
        <div className="flex items-baseline justify-between gap-3 px-4 md:px-5 py-2.5 border-b border-[#f4f4f4]/20">
          <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.22em] opacity-60" style={PIXEL}>
            {L.real[lang]} · {cs.brand}
          </span>
          <span className="hidden sm:inline text-[10px] md:text-[11px] font-bold uppercase tracking-[0.16em] opacity-40 text-right" style={PIXEL}>
            {cs.category[lang]}
          </span>
        </div>
        <div className="grid grid-cols-2">
          {cs.stats.map((st, i) => (
            <div key={i} className={`px-4 md:px-5 py-3 md:py-4 min-w-0 ${i > 0 ? "border-l border-[#f4f4f4]/20" : ""}`}>
              <p className="font-black leading-none tracking-[-0.02em] text-[30px] md:text-[40px] tabular-nums">
                {st.value[lang]}
              </p>
              <p className="mt-1.5 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.12em] opacity-55 leading-snug" style={PIXEL}>
                {st.label[lang]}
              </p>
            </div>
          ))}
        </div>
        {cs.screenshot && (
          <figure className="border-t border-[#f4f4f4]/20">
            {/* The results block of the same Ads Manager screenshot the case
                page shows (crop x 60–975, y 255–550 of 1945×1296). */}
            <div
              role="img"
              aria-label={`${L.screen[lang]} · ${cs.brand}`}
              className="w-full max-w-full"
              style={{
                aspectRatio: "915 / 295",
                backgroundImage: `url(${cs.screenshot})`,
                backgroundSize: "212.57% auto",
                backgroundPosition: "5.83% 25.47%",
                backgroundRepeat: "no-repeat",
                backgroundColor: "#fff",
              }}
            />
            <figcaption className="px-4 md:px-5 pt-2 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.18em] opacity-40" style={PIXEL}>
              ↑ {L.screen[lang]}
            </figcaption>
          </figure>
        )}
        <p className="px-4 md:px-5 pt-2.5 text-[13px] md:text-[15px] leading-[1.5] opacity-80 text-pretty">
          {niche.line[lang]}
        </p>
        <Link
          href={`/work/${cs.slug}`}
          className="inline-flex items-center gap-2 mx-4 md:mx-5 mt-2.5 mb-3.5 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] opacity-70 hover:opacity-100 underline underline-offset-4 decoration-[#f4f4f4]/30"
          style={PIXEL}
        >
          {L.full[lang]} →
        </Link>
      </div>
    );
  }

  if (!niche.rows?.length) return null;
  return (
    <div className={PLATE} style={PLATE_BG}>
      {niche.rowsTitle && (
        <p className="px-4 md:px-5 py-2.5 border-b border-[#f4f4f4]/20 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.22em] opacity-60" style={PIXEL}>
          {niche.rowsTitle[lang]}
        </p>
      )}
      {/* One subgrid so the labels line up whatever their length. */}
      <ul className="grid grid-cols-[auto_minmax(0,1fr)_auto]">
        {niche.rows.map((r, i) => {
          const inner = (
            <>
              <span className="font-black uppercase tracking-[-0.01em] text-[15px] md:text-[18px] leading-tight whitespace-nowrap">
                {r.a[lang]}
              </span>
              <span className="min-w-0 text-[13px] md:text-[15px] leading-snug opacity-80">
                {r.b[lang]}
                {r.c && (
                  <span className="block mt-0.5 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.14em] opacity-60" style={PIXEL}>
                    {r.c[lang]}
                  </span>
                )}
              </span>
              <span className="opacity-50" aria-hidden>{r.href ? "→" : ""}</span>
            </>
          );
          const cls = `col-span-3 grid grid-cols-subgrid items-baseline gap-x-4 px-4 md:px-5 py-3 ${i > 0 ? "border-t border-[#f4f4f4]/15" : ""}`;
          return (
            <li key={i} className="col-span-3 grid grid-cols-subgrid">
              {r.href ? (
                <Link href={r.href} className={`${cls} hover:bg-[#f4f4f4]/[0.04] transition-colors`}>
                  {inner}
                </Link>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="px-4 md:px-5 py-3 border-t border-[#f4f4f4]/20 text-[13px] md:text-[15px] leading-[1.5] opacity-80 text-pretty">
        {niche.line[lang]}
      </p>
    </div>
  );
}
