import { cookies } from "next/headers";
import type { User } from "@/types/user";

// Only for the server: server actions, server components and the API calls they make.
// The names start with the shop's own name, because the browser shares cookies between all apps on localhost.
export const TOKEN_COOKIE = "roots_crafts_token";
export const USER_COOKIE = "roots_crafts_user";
// same as the backend's JWT_EXPIRES_IN default of 7 days
const MAX_AGE = 60 * 60 * 24 * 7;

const baseOptions = {
  httpOnly: true, // JavaScript in the browser can never read the token
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE,
};

export async function storeSession(user: User, token: string) {
  const cookieStore = await cookies();
  cookieStore.set({ name: TOKEN_COOKIE, value: token, ...baseOptions });
  // only the fields the pages need, never anything secret
  const { _id, fullName, email, role } = user;
  cookieStore.set({ name: USER_COOKIE, value: JSON.stringify({ _id, fullName, email, role }), ...baseOptions });
}

export async function getTokenCookie() {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_COOKIE)?.value;
}

export async function getUserData(): Promise<User | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(USER_COOKIE)?.value;
  if (!raw || !cookieStore.has(TOKEN_COOKIE)) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export async function clearAuthCookies() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
  cookieStore.delete(USER_COOKIE);
}
