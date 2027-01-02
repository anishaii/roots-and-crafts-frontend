import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FavouriteButton from "@/components/FavouriteButton";
import Photo from "@/components/Photo";
import { ROUTES } from "@/lib/routes";
import { cn, formatPrice } from "@/lib/utils";
import type { ProductCard as ProductCardType } from "@/types/product";

// "framed" is the card in the catalogue: a square picture, and a border because the page has the same colour.
export default function ProductCard({
  product,
  saved,
  framed = false,
}: {
  product: ProductCardType;
  saved: boolean;
  framed?: boolean;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg bg-background",
        framed && "border border-border",
      )}
    >
      <div className={cn("relative overflow-hidden bg-muted", framed ? "aspect-square" : "aspect-[282/224]")}>
        <Photo
          photo={product.photos[0]}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 300px, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <FavouriteButton productId={product._id} name={product.name} initialSaved={saved} />

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="text-base font-semibold">
          {/* the link covers the whole card; the heart lies on top of it */}
          <Link href={ROUTES.product(product.slug)} className="after:absolute after:inset-0 after:rounded-lg">
            {product.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Made by {product.maker.name}, {product.maker.village}
        </p>
        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between border-t border-border pt-3">
            <p className="text-base font-semibold">{formatPrice(product.price)}</p>
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </article>
  );
}
