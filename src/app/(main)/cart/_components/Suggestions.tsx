"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { handleGetSuggestions } from "@/lib/actions/cart-action";
import type { ProductCard as ProductCardType } from "@/types/product";

// "You may also like": loaded once, so the crafts do not jump around while the cart is changed
export default function Suggestions({ productIds, favouriteIds }: { productIds: string[]; favouriteIds: string[] }) {
  const [products, setProducts] = useState<ProductCardType[]>([]);
  const [inCart] = useState(productIds);

  useEffect(() => {
    handleGetSuggestions(inCart)
      .then(setProducts)
      .catch(() => {});
  }, [inCart]);

  if (products.length === 0) return null;

  return (
    <section aria-labelledby="suggestions-title" className="mt-12 border-t border-border pt-10">
      <p className="section-label text-crimson">From the workshops</p>
      <h2 id="suggestions-title" className="section-title mt-2">
        You may also like
      </h2>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {products.map((product) => (
          <li key={product._id} className="grid">
            <ProductCard product={product} saved={favouriteIds.includes(product._id)} framed />
          </li>
        ))}
      </ul>
    </section>
  );
}
