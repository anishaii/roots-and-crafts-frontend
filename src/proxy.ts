import { NextRequest, NextResponse } from "next/server";
import { TOKEN_COOKIE, USER_COOKIE } from "@/lib/cookies";
import { loginPath } from "@/lib/redirect";
import { PROTECTED_ROUTES, PUBLIC_ONLY_ROUTES, ROUTES } from "@/lib/routes";

const matches = (pathname: string, list: string[]) =>
  list.some((route) => pathname === route || pathname.startsWith(`${route}/`));

// Runs before a page is made. It only decides where the visitor may go;
// the backend still checks the log in on every real request.
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const loggedIn = request.cookies.has(TOKEN_COOKIE) && request.cookies.has(USER_COOKIE);
  const redirect = (path: string) => NextResponse.redirect(new URL(path, request.url));

  if (!loggedIn && matches(pathname, PROTECTED_ROUTES)) {
    return redirect(loginPath(pathname + search)); // log in brings them back to this page
  }
  if (loggedIn && matches(pathname, PUBLIC_ONLY_ROUTES)) return redirect(ROUTES.home);

  return NextResponse.next();
}

export const config = {
  // everything except Next's own files and files with an extension (pictures, fonts, icon)
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
