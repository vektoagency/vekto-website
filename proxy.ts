import { NextRequest, NextResponse } from "next/server";

// Runs before every page request (Next 16 calls middleware "proxy").
// 1. On dashboard.vektoagency.com — rewrite all paths to /dashboard/*
//    internally, so the user sees clean URLs (dashboard.vektoagency.com/login)
//    but the content is served from the /dashboard/login route.
// 2. Visitors in Bulgaria get the site in Bulgarian, everyone else in English.

export const config = {
  matcher: [
    // Match all paths except API routes, _next internals, and static files
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|webm)$).*)",
  ],
};

const LANG_COOKIE = "vekto-lang3";

export function proxy(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  const url = req.nextUrl.clone();

  if (host.startsWith("dashboard.")) {
    // If path doesn't already start with /dashboard, prepend it
    if (!url.pathname.startsWith("/dashboard")) {
      url.pathname = `/dashboard${url.pathname === "/" ? "" : url.pathname}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

  // Language by country. Pages stay CDN-cached in English; this only sets
  // the same session cookie the header's language menu writes, and
  // LangProvider applies it in the browser. A visitor who already has the
  // cookie (their own pick this session) is left alone, and /hospitality
  // stays English because LangProvider locks it by path.
  // Vercel fills x-vercel-ip-country from the visitor's IP.
  if (!req.cookies.has(LANG_COOKIE) && req.headers.get("x-vercel-ip-country") === "BG") {
    // Also hand the cookie to this request, so server pages that read it
    // (privacy, terms, case studies) render Bulgarian on the first visit.
    req.cookies.set(LANG_COOKIE, "bg");
    const res = NextResponse.next({ request: { headers: req.headers } });
    res.cookies.set(LANG_COOKIE, "bg", { path: "/", sameSite: "lax" });
    return res;
  }

  return NextResponse.next();
}
