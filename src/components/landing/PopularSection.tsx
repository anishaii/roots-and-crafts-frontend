import ArrowLink from "@/components/ArrowLink";
import ProductCard from "@/components/ProductCard";
import { ROUTES } from "@/lib/routes";
import type { ProductCard as ProductCardType } from "@/types/product";

// "Popular crafts"
export default function PopularSection({
  products,
  favouriteIds,
}: {
  products: ProductCardType[];
  favouriteIds: string[];
}) {
  return (
    <section id="popular-crafts" aria-labelledby="popular-crafts-title" className="scroll-mt-16 bg-sand py-16 lg:py-20">
      <div className="page-width">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label">From the workshops</p>
            <h2 id="popular-crafts-title" className="section-title mt-3">
              Popular crafts
            </h2>
          </div>
          <ArrowLink href={ROUTES.catalogue} className="self-start sm:self-auto">
            See all pieces
          </ArrowLink>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:mt-8 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product._id} className="grid">
              <ProductCard product={product} saved={favouriteIds.includes(product._id)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
