import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, supportedLocales } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const localeSegment = segments[0];

  if (!localeSegment) {
    return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
  }

  if (!supportedLocales.includes(localeSegment)) {
    const nextUrl = request.nextUrl.clone();
    nextUrl.pathname = `/${defaultLocale}`;
    return NextResponse.redirect(nextUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
