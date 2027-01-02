"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/context/CartContext";
import { ROUTES } from "@/lib/routes";

const MAX_QUANTITY = 99; // the same as in the backend
const FEW_LEFT = 3;

const STEP_BUTTON = "flex size-11 items-center justify-center disabled:opacity-35 [&_svg]:size-4";

// Quantity, "Add to cart" and "Buy now"
export default function BuyBox({ product }: { product: { _id: string; name: string; stock: number } }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [pending, startTransition] = useTransition();
  const max = Math.min(product.stock, MAX_QUANTITY);

  if (max === 0) {
    return (
      <div className="mt-6">
        <Button size="lg" disabled className="w-full">
          Sold out
        </Button>
        <p className="mt-3 text-sm text-muted-foreground">Each piece is made by hand, so a new one takes a while.</p>
      </div>
    );
  }

  const add = () =>
    startTransition(async () => {
      const result = await addToCart(product, quantity, "add");
      if (!result.success) return void toast.error(result.message);
      toast.success(`${quantity > 1 ? `${quantity} × ` : ""}${product.name} added to your cart`);
      setQuantity(1);
    });

  const buyNow = () =>
    startTransition(async () => {
      const result = await addToCart(product, quantity, "atLeast");
      if (!result.success) return void toast.error(result.message);
      router.push(ROUTES.cart);
    });

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span id="quantity-label" className="font-semibold">
          Quantity
        </span>
        <div
          role="group"
          aria-labelledby="quantity-label"
          className="flex items-center rounded-lg border border-border"
        >
          <button
            type="button"
            aria-label="One less"
            disabled={quantity <= 1}
            onClick={() => setQuantity(quantity - 1)}
            className={STEP_BUTTON}
          >
            <Minus aria-hidden />
          </button>
          <span role="status" className="w-8 text-center text-base font-semibold">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="One more"
            disabled={quantity >= max}
            onClick={() => setQuantity(quantity + 1)}
            className={STEP_BUTTON}
          >
            <Plus aria-hidden />
          </button>
        </div>
        {product.stock <= FEW_LEFT && <p className="text-crimson">Only {product.stock} left</p>}
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <Button size="lg" disabled={pending} onClick={add}>
          <ShoppingCart aria-hidden />
          Add to cart
        </Button>
        <Button size="lg" variant="outline" disabled={pending} onClick={buyNow}>
          Buy now
          <ArrowRight aria-hidden />
        </Button>
      </div>
    </div>
  );
}
