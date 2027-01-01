"use server";

import { getErrorMessage } from "../api/error";
import { joinJournal } from "../api/subscriber";
import type { ActionResult } from "@/types/api";

export async function handleJoinJournal(email: string): Promise<ActionResult> {
  try {
    const result = await joinJournal(email);
    return { success: true, message: result.message };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "You could not be added to the journal") };
  }
}
