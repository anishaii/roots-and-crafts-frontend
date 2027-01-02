"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronLeft, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import LoadError from "@/components/LoadError";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { CartResult } from "@/lib/actions/cart-action";
import { useCart } from "@/lib/context/CartContext";
import { loginPath } from "@/lib/redirect";
import { ROUTES } from "@/lib/routes";
import CartRow from "./CartRow";
import OrderSummary from "./OrderSummary";
import Suggestions from "./Suggestions";

export default function CartView({ favouriteIds }: { favouriteIds: string[] }) {
  const router = useRouter();
  const { cart, refresh, setQuantity, removeItem, setGift } = useCart();
  const [failed, setFailed] = useState(false);
  const [leftOut, setLeftOut] = useState(false);
  const [pending, startTransition] = useTransition();

  // prices and stock can have changed since the last visit
  useEffect(() => {
    refresh().then((result) => {
      setFailed(!result.success && !result.loginExpired);
      setLeftOut(!!result.data?.notAdded?.length);
    });
  }, [refresh]);

  const run = (change: () => Promise<CartResult>) =>
    startTransition(async () => {
      const result = await change();
      if (result.success) return;
      toast.error(result.message);
      if (result.loginExpired) router.push(loginPath(ROUTES.cart));
    });

  if (!cart) {
    if (failed) return <LoadError>Your cart</LoadError>;
    return (
      <p role="status" className="page-width py-24 text-center text-muted-foreground">
        Loading your cart…
      </p>
    );
  }

  const isEmpty = cart.items.length === 0;

  return (
    <div className="page-width pt-8 pb-16 lg:pt-10 lg:pb-20">
      <Link
        href={ROUTES.catalogue}
        className="inline-flex items-center gap-1 text-sm font-semibold text-crimson underline-offset-4 hover:underline"
      >
        <ChevronLeft aria-hidden className="size-4" />
        Back to catalogue
      </Link>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-4 border-b border-border pb-5">
        <h1 className="section-title">Your cart</h1>
        <p role="status" className="text-sm text-muted-foreground">
          {cart.itemCount} {cart.itemCount === 1 ? "item" : "items"}
        </p>
      </div>

      {leftOut && (
        <p role="status" className="mt-5 rounded-lg border border-border bg-muted px-4 py-3 text-sm">
          Something you chose is no longer for sale, so it was taken out of your cart.
        </p>
      )}

      {isEmpty ? (
        <div className="mt-7 flex flex-col items-center rounded-lg border border-border bg-muted px-6 py-14 text-center">
          <ShoppingCart aria-hidden className="size-12" strokeWidth={1.5} />
          <h2 className="block-title mt-4">Your cart is empty</h2>
          <p className="mt-2 max-w-xs text-muted-foreground">Add a craft you like and it will wait for you here.</p>
          <Button asChild size="lg" className="mt-6">
            <Link href={ROUTES.catalogue}>
              Explore crafts
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      ) : (
        <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-10">
          <div>
            <h2 className="sr-only">Crafts in your cart</h2>
            <ul className="space-y-4">
              {cart.items.map((line) => (
                <CartRow
                  key={line.product._id}
                  line={line}
                  disabled={pending}
                  onQuantity={(quantity) => run(() => setQuantity(line.product._id, quantity))}
                  onRemove={() => run(() => removeItem(line.product._id))}
                />
              ))}
            </ul>
            <div className="mt-4 flex items-center rounded-lg border border-border px-4 sm:px-5">
              <Checkbox
                id="gift"
                checked={cart.isGift}
                disabled={pending}
                onCheckedChange={(checked) => run(() => setGift(checked === true))}
              />
              <label htmlFor="gift" className="flex-1 cursor-pointer py-4 pl-3">
                This is a gift
              </label>
            </div>
          </div>
          <OrderSummary cart={cart} pending={pending} />
        </div>
      )}

      <Suggestions productIds={cart.items.map((line) => line.product._id)} favouriteIds={favouriteIds} />
    </div>
  );
}
