"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Photo from "@/components/Photo";
import QuantityStepper from "@/components/QuantityStepper";
import { MAX_QUANTITY } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import { formatPrice } from "@/lib/utils";
import type { CartLine } from "@/types/cart";

const WAIT = 500; // milliseconds

const PROBLEMS = {
  unavailable: () => "This craft is no longer sold. Remove it to go on.",
  out_of_stock: () => "This craft is sold out. Remove it to go on.",
  low_stock: (stock: number) => `Only ${stock} left. Lower the quantity to go on.`,
};

export default function CartRow({
  line: { product, quantity, lineTotal, problem },
  disabled,
  onQuantity,
  onRemove,
}: {
  line: CartLine;
  disabled: boolean;
  onQuantity: (quantity: number) => void;
  onRemove: () => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const waiting = useRef<{ timer: number; send: () => void } | null>(null);
  const canBuy = problem === null || problem === "low_stock";
  const href = ROUTES.product(product.slug);

  // Several quick clicks on + become one request.
  const pick = (next: number) => {
    setPicked(next);
    if (waiting.current) window.clearTimeout(waiting.current.timer);
    const send = () => {
      waiting.current = null;
      setPicked(null);
      if (next !== quantity) onQuantity(next);
    };
    waiting.current = { timer: window.setTimeout(send, WAIT), send };
  };

  const cancel = () => {
    if (waiting.current) window.clearTimeout(waiting.current.timer);
    waiting.current = null;
  };

  // leaving the page within that half second still saves the change
  useEffect(
    () => () => {
      if (!waiting.current) return;
      window.clearTimeout(waiting.current.timer);
      waiting.current.send();
    },
    [],
  );

  return (
    <li className="flex gap-4 rounded-lg border border-border p-4 sm:gap-5 sm:p-5">
      <Link href={href} tabIndex={-1} aria-hidden className="shrink-0">
        <Photo
          photo={product.photos[0]}
          alt=""
          width={128}
          height={128}
          className="size-20 rounded-md object-cover sm:size-32"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <h3 className="text-base font-semibold">
            <Link href={href} className="underline-offset-4 hover:underline">
              {product.name}
            </Link>
          </h3>
          {canBuy && (
            <p className="text-sm font-semibold">{formatPrice(picked === null ? lineTotal : product.price * picked)}</p>
          )}
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Made by {product.maker.name}, {product.maker.village}
        </p>
        {problem && (
          <p role="alert" className="mt-2 text-sm font-semibold text-crimson">
            {PROBLEMS[problem](product.stock)}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3">
          {canBuy && (
            <QuantityStepper
              label={`Quantity of ${product.name}`}
              value={picked ?? quantity}
              max={Math.min(product.stock, MAX_QUANTITY)}
              onChange={pick}
            />
          )}
          <button
            type="button"
            aria-label={`Remove ${product.name}`}
            disabled={disabled}
            onClick={() => {
              cancel();
              onRemove();
            }}
            className="min-h-11 text-sm font-semibold text-crimson underline underline-offset-4 disabled:opacity-60"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
