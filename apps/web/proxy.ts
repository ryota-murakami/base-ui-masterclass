import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

/**
 * i18n middleware with Phase 1 Japanese redirect.
 * English (default) has no prefix. Japanese /ja/ redirects to /
 * until Japanese copy is updated for the Headless UI Patterns pivot.
 *
 * @example
 * // / → en locale (no prefix)
 * // /ja/ → redirects to / (Phase 1)
 * // /ja/modules/... → redirects to /modules/... (Phase 1)
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Phase 1: redirect /ja paths to English equivalent
  // Remove this block when Japanese copy is ready
  if (pathname.startsWith("/ja")) {
    const englishPath = pathname.replace(/^\/ja/, "") || "/";
    return NextResponse.redirect(new URL(englishPath, request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
