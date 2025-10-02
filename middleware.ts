import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { routing } from "./i18n/routing";
import { CookiesKey } from "@/infrastructure/cookies/cookie-keys";
import {
  isPublicRoute,
  getLocaleFromPath,
  buildCleanNext,
  isJwtExpired,
} from "@/i18n/routes/custom-routes-helpers";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  // 1) Aplica i18n primero
  const response = intlMiddleware(request);

  const url = new URL(request.url);
  const pathname = request.nextUrl.pathname;

  // 2) Si es pública, deja pasar
  if (isPublicRoute(pathname, routing.locales)) return response;

  // 3) Rutas privadas → necesitan token
  const token = request.cookies.get(CookiesKey.AccessToken)?.value;
  if (!token || isJwtExpired(token)) {
    const locale = getLocaleFromPath(
      pathname,
      routing.locales,
      routing.defaultLocale,
    );
    const cleanNext = buildCleanNext(url);
    const redirectUrl = new URL(`/${locale}`, request.url);
    redirectUrl.searchParams.set("login", "1"); // abre modal en Home
    redirectUrl.searchParams.set("next", cleanNext); // volver a la ruta original
    return NextResponse.redirect(redirectUrl);
  }

  // 4) OK
  return response;
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
