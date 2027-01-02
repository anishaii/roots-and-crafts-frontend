import ProductBand from "@/components/ProductBand";
import { ROUTES } from "@/lib/routes";
import type { ProductCard as ProductCardType } from "@/types/product";

// "Popular crafts"
export default function PopularSection(props: { products: ProductCardType[]; favouriteIds: string[] }) {
  return (
    <ProductBand
      id="popular-crafts"
      title="Popular crafts"
      link={{ href: ROUTES.catalogue, label: "See all pieces" }}
      {...props}
    />
  );
}
