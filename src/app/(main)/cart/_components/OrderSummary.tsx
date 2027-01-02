"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context/AuthContext";
import { ROUTES } from "@/lib/routes";
import { cn, formatPrice } from "@/lib/utils";
import type { Cart } from "@/types/cart";

export default function OrderSummary({ cart, pending }: { cart: Cart; pending: boolean }) {
  const { user } = useAuth();
  const isFree = cart.itemsTotal > 0 && cart.estimatedDelivery === 0;

  return (
    <section
      aria-labelledby="summary-title"
      aria-busy={pending}
      className="rounded-lg border border-border bg-muted p-5 lg:sticky lg:top-24 lg:p-6"
    >
      <h2 id="summary-title" className="block-title">
        Order summary
      </h2>
      <dl className={cn("mt-4 text-sm transition-opacity", pending && "opacity-50")}>
        <div className="flex justify-between">
          <dt>Items ({cart.itemCount})</dt>
          <dd>{formatPrice(cart.itemsTotal)}</dd>
        </div>
        <div className="mt-3 flex justify-between">
          <dt>Estimated delivery</dt>
          <dd>{isFree ? "Free" : formatPrice(cart.estimatedDelivery)}</dd>
        </div>
        <div className="mt-4 flex justify-between border-t border-border pt-4 text-base font-semibold">
          <dt>Total</dt>
          <dd>{formatPrice(cart.total)}</dd>
        </div>
      </dl>
      {cart.canCheckout ? (
        <Button asChild size="lg" className="mt-5 w-full">
          {/* not loaded ahead: for a visitor that would already be the log in page */}
          <Link href={ROUTES.checkout} prefetch={false}>
            Go to checkout
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      ) : (
        <Button size="lg" disabled className="mt-5 w-full">
          Go to checkout
        </Button>
      )}
      <div className="mt-4 space-y-2 text-sm text-muted-foreground">
        {!cart.canCheckout && <p>Something in your cart needs a change first.</p>}
        {!user && cart.canCheckout && <p>You&apos;ll log in or sign up first. Your cart comes with you.</p>}
        {!isFree && <p>Free standard delivery on orders of {formatPrice(cart.freeStandardFrom)} or more.</p>}
      </div>
    </section>
  );
}
