"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** The site's languages. English is the default everywhere; German and
 *  Bulgarian are one pick away in the header's language menu. */
export type Lang = "bg" | "en" | "de";
/** Kept as an alias for code written while German lived only on /brief. */
export type AnyLang = Lang;

type Ctx = {
  lang: Lang;
  fullLang: AnyLang;
  setLang: (l: AnyLang) => void;
  /** True on routes that lock the language — consumers hide the toggle. */
  pinned: boolean;
};

const LangContext = createContext<Ctx>({ lang: "en", fullLang: "en", setLang: () => {}, pinned: false });

export function useLang() {
  return useContext(LangContext);
}

const COOKIE_KEY = "vekto-lang3";

function readCookie(): AnyLang | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(/(?:^|;\s*)vekto-lang3=(bg|en|de)/);
  return (m?.[1] as AnyLang) ?? null;
}

function writeCookie(lang: AnyLang) {
  if (typeof document === "undefined") return;
  // A session cookie on purpose: every new visit opens in English, except in
  // Bulgaria, where proxy.ts sets this same cookie to "bg" from the visitor's
  // country. A pick from the language menu holds only until the browser
  // closes. (The old one-year vekto-lang2 cookie is ignored.)
  document.cookie = `${COOKIE_KEY}=${lang}; path=/; samesite=lax`;
}

export function LangProvider({
  initialLang,
  pin = false,
  children,
}: {
  initialLang: AnyLang;
  /**
   * Locks the language to `initialLang` for this render tree. /hospitality
   * is always locked by its path (below). While locked we skip the cookie
   * sync and ignore setLang, so the visitor's own pick is neither read nor
   * overwritten there.
   */
  pin?: boolean;
  children: ReactNode;
}) {
  // English-only routes: /hospitality is the outreach link for hotels
  // abroad, so its header and cookie banner stay English whatever the
  // visitor picked elsewhere.
  const pathname = usePathname();
  const locked = pin || /^\/hospitality(\/|$)/.test(pathname ?? "");

  const [lang, setLangState] = useState<AnyLang>(initialLang);

  // The server always renders English (so pages can be cached); after
  // hydration, a German or Bulgarian pick from this browser session
  // takes over, and leaving /hospitality brings it back.
  useEffect(() => {
    const next = locked ? initialLang : readCookie() ?? initialLang;
    if (next !== lang) {
      setLangState(next);
      document.documentElement.lang = next;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locked]);

  const setLang = useCallback(
    (l: AnyLang) => {
      if (locked) return;
      writeCookie(l);
      setLangState(l);
      // Sync <html lang> for accessibility
      if (typeof document !== "undefined") {
        document.documentElement.lang = l;
      }
    },
    [locked]
  );

  return (
    <LangContext.Provider value={{ lang, fullLang: lang, setLang, pinned: locked }}>
      {children}
    </LangContext.Provider>
  );
}

/**
 * Convenience helper for components that hold their dict inline.
 * Usage:
 *   const copy = useT({ bg: {...}, en: {...} });
 */
export function useT<T>(dict: { bg: T; en: T; de?: T }): T {
  const { fullLang: lang } = useLang();
  // German exists only on the brief; any component without German copy
  // falls back to English there.
  return (lang === "de" ? dict.de : dict[lang]) ?? dict.en;
}
