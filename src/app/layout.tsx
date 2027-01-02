import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/context/AuthContext";
import { CartProvider } from "@/lib/context/CartContext";
import { getSession } from "@/lib/session";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "WONK"], // finer letters at large sizes, and the curly italics of the design
});

export const metadata: Metadata = {
  title: { default: "Roots & Crafts · Handmade in Nepal", template: "%s · Roots & Crafts" },
  description:
    "Handmade Nepali crafts with the story behind each piece: who made it, where it comes from and how it was made.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // the logged-in user is read on the server, so the header is right from the first moment
  const { user, expired } = await getSession();
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable} h-full`}>
      {/* suppressHydrationWarning: browser extensions can add attributes to <body> before React loads */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <AuthProvider initialUser={user} expired={expired}>
          <CartProvider>{children}</CartProvider>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
