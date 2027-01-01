import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5000";

// 12000 -> "Rs 12,000"
export function formatPrice(rupees: number): string {
  return `Rs ${rupees.toLocaleString("en-US")}`;
}
