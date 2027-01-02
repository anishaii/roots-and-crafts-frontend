"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { handleSetFavourite } from "@/lib/actions/favourite-action";
import { useAuth } from "@/lib/context/AuthContext";
import { loginPath } from "@/lib/redirect";
import { cn } from "@/lib/utils";

// The heart on a product card. Visitors are asked to log in first.
export default function FavouriteButton({
  productId,
  name,
  initialSaved,
}: {
  productId: string;
  name: string;
  initialSaved: boolean;
}) {
  const { user, setUser } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [saved, setSaved] = useState(initialSaved);
  const [pending, startTransition] = useTransition();
  const shown = saved && !!user; // after log out every heart is empty

  const askToLogin = (message: string) => {
    toast.info(message);
    router.push(loginPath(pathname + window.location.search)); // with the filters of the catalogue
  };

  const toggle = () => {
    if (!user) return askToLogin("Log in to save your favourites");
    const next = !shown;
    setSaved(next); // show it at once, and put it back if saving fails
    startTransition(async () => {
      const result = await handleSetFavourite(productId, next).catch(() => ({
        success: false,
        message: "Something went wrong. Please try again.",
        loginExpired: false,
      }));
      if (result.success) return;
      setSaved(!next);
      if (result.loginExpired) {
        setUser(null);
        askToLogin(result.message);
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      aria-pressed={shown}
      aria-label={`Save ${name} to favourites`}
      className="absolute top-3 right-3 z-10 flex size-10 items-center justify-center rounded-full bg-background transition-transform hover:scale-110"
    >
      <Heart className={cn("size-5", shown && "fill-crimson text-crimson")} />
    </button>
  );
}
