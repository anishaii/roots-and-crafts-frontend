import { z } from "zod";

// Form rules used by more than one form. Same as the backend (user.type.ts).
export const emailField = z
  .string()
  .trim()
  .min(1, "Email is required")
  .pipe(z.email("Please enter a valid email, like name@example.com"));
