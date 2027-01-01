import { z } from "zod";
import { emailField } from "@/lib/fields";

// Same rules as the backend (user.type.ts).
export const registerSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(80, "Full name must be at most 80 characters"),
  email: emailField,
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .refine((value) => new TextEncoder().encode(value).length <= 72, "Password is too long"),
});

export type RegisterData = z.infer<typeof registerSchema>;
