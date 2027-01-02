"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { BadgeCheck, ChevronDown, Clock, User } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";

function Row({ icon: Icon, label, children }: { icon: typeof Clock; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center border-b border-border text-sm last:border-b-0">
      <dt className="flex w-32 shrink-0 items-center gap-2.5 text-muted-foreground sm:w-44">
        <Icon aria-hidden className="size-4" />
        {label}
      </dt>
      <dd className="flex min-h-11 min-w-0 items-center font-semibold">{children}</dd>
    </div>
  );
}

// "Craft & authenticity". A click on "Handmade in Nepal" explains what the mark means.
// A craft that was not checked does not get the mark.
export default function AuthenticityBox({ product }: { product: ProductDetail }) {
  const { maker, timeTaken, isHandmadeVerified, authenticityNote } = product;
  const [open, setOpen] = useState(false);
  const noteId = useId();

  return (
    <section aria-labelledby="authenticity-title" className="mt-5 rounded-lg bg-muted px-5 pt-5 pb-3">
      <h2 id="authenticity-title" className="section-label">
        Craft &amp; authenticity
      </h2>
      <dl className="mt-1">
        {isHandmadeVerified && (
          <Row icon={BadgeCheck} label="Proof">
            {authenticityNote ? (
              <button
                type="button"
                aria-expanded={open}
                aria-controls={noteId}
                onClick={() => setOpen(!open)}
                className="flex min-h-11 items-center gap-1.5 font-semibold"
              >
                Handmade in Nepal
                <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
              </button>
            ) : (
              "Handmade in Nepal"
            )}
          </Row>
        )}
        <Row icon={User} label="Made by">
          <Link href={ROUTES.maker(maker.slug)} className="text-crimson underline underline-offset-4">
            {maker.name}
          </Link>
        </Row>
        {timeTaken && (
          <Row icon={Clock} label="Time taken">
            {timeTaken.replace("-", "–")}
          </Row>
        )}
      </dl>
      <p id={noteId} hidden={!open} className="border-t border-border pt-3 pb-2 text-sm text-muted-foreground">
        {authenticityNote}
      </p>
    </section>
  );
}
