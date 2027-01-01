"use server";

import { login, register } from "../api/auth";
import { getErrorMessage } from "../api/error";
import { clearAuthCookies, storeSession } from "../cookies";
import type { ActionResult } from "@/types/api";
import type { User } from "@/types/user";

// The backend logs a new user in straight away, so the session is stored here too.
export async function handleRegister(data: {
  fullName: string;
  email: string;
  password: string;
}): Promise<ActionResult<User>> {
  try {
    const result = await register(data);
    await storeSession(result.data.user, result.data.token);
    return { success: true, message: result.message, data: result.data.user };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Your account could not be created") };
  }
}

export async function handleLogin(data: { email: string; password: string }): Promise<ActionResult<User>> {
  try {
    const result = await login(data);
    await storeSession(result.data.user, result.data.token);
    return { success: true, message: result.message, data: result.data.user };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "You could not be logged in") };
  }
}

export async function handleLogout(): Promise<void> {
  await clearAuthCookies();
}
