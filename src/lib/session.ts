import { getMe } from "./api/auth";
import { isLoginExpired } from "./api/error";
import { getTokenCookie, getUserData } from "./cookies";
import type { User } from "@/types/user";

// Who is logged in, checked with the backend. A cookie alone proves nothing: the log in can be too old,
// or the account can be gone. "expired" means there are cookies that should be removed.
export async function getSession(): Promise<{ user: User | null; expired: boolean }> {
  if (!(await getTokenCookie())) return { user: null, expired: false };
  try {
    const { _id, fullName, email, role } = (await getMe()).data;
    return { user: { _id, fullName, email, role }, expired: false };
  } catch (error) {
    if (isLoginExpired(error)) return { user: null, expired: true };
    return { user: await getUserData(), expired: false }; // the backend is down, so nobody is logged out
  }
}
