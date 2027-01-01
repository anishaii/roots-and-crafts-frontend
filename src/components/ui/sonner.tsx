"use client";

import { Toaster as Sonner } from "sonner";

// short messages in the corner, such as "Welcome back"
export function Toaster() {
  return (
    <Sonner
      theme="light"
      style={
        {
          "--normal-bg": "#ffffff",
          "--normal-text": "var(--foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
          fontFamily: "var(--font-dm-sans)",
        } as React.CSSProperties
      }
    />
  );
}
