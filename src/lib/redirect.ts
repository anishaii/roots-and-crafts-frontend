import { ROUTES } from "./routes";

// "Return to the page you came from" after log in.
// The address arrives in the URL (?next=...), so anyone could put anything there.
// Only plain paths on this same site are allowed; everything else is ignored.
export function safeNext(next: string | string[] | null | undefined): string | null {
  const value = Array.isArray(next) ? next[0] : next;
  if (!value || value.length > 500) return null;
  if (!value.startsWith("/")) return null; // no "https://evil.com", no "javascript:"
  if (value.startsWith("//") || value.startsWith("/\\")) return null; // "//evil.com" is a full address
  if (/[\u0000-\u001f\u007f]/.test(value)) return null; // control characters, line breaks
  // never go back to the log in or sign up page
  const path = value.split(/[?#]/)[0].replace(/\/+$/, "");
  if (path === ROUTES.login || path === ROUTES.register) return null;
  return value;
}

const withNext = (page: string, next?: string | null): string => {
  const safe = safeNext(next);
  return safe ? `${page}?next=${encodeURIComponent(safe)}` : page;
};

// /login or /login?next=/favourites
export const loginPath = (next?: string | null) => withNext(ROUTES.login, next);
export const registerPath = (next?: string | null) => withNext(ROUTES.register, next);

// where to go once someone is logged in
export const afterAuthPath = (next?: string | null) => safeNext(next) ?? ROUTES.home;
