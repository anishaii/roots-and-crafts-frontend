import ArrowLink from "@/components/ArrowLink";
import ProductCard from "@/components/ProductCard";
import type { ProductCard as ProductCardType } from "@/types/product";

// Sand-coloured band with a heading and product cards, used on the home page, craft stories and maker pages.
export default function ProductBand({
  id,
  label = "From the workshops",
  title,
  link,
  products,
  favouriteIds,
}: {
  id: string;
  label?: string;
  title: string;
  link?: { href: string; label: string };
  products: ProductCardType[];
  favouriteIds: string[];
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 bg-sand py-16 lg:py-20">
      <div className="page-width">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label">{label}</p>
            <h2 id={`${id}-title`} className="section-title mt-3">
              {title}
            </h2>
          </div>
          {link && (
            <ArrowLink href={link.href} className="self-start sm:self-auto">
              {link.label}
            </ArrowLink>
          )}
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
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
