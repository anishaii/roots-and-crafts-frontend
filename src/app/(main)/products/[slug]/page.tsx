import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { isAxiosError } from "axios";
import Breadcrumb from "@/components/Breadcrumb";
import FavouriteButton from "@/components/FavouriteButton";
import Stars from "@/components/Stars";
import { getProductBySlug } from "@/lib/api/product";
import { getReviews } from "@/lib/api/review";
import { loadFavouriteIds } from "@/lib/favourites";
import { ROUTES } from "@/lib/routes";
import { formatPrice } from "@/lib/utils";
import AuthenticityBox from "./_components/AuthenticityBox";
import BuyBox from "./_components/BuyBox";
import Details from "./_components/Details";
import Gallery from "./_components/Gallery";
import Reviews from "./_components/Reviews";
import Story from "./_components/Story";

type Props = PageProps<"/products/[slug]">;

// "missing": there is no such product. null: the backend is down.
// "cache": the title of the browser tab and the page itself both need the product, one request is enough.
const loadProduct = cache(async (slug: string) => {
  try {
    return (await getProductBySlug(slug)).data;
  } catch (error) {
    return isAxiosError(error) && error.response?.status === 404 ? "missing" : null;
  }
});

const loadReviews = async (slug: string) => {
  try {
    return (await getReviews(slug)).data;
  } catch {
    return null; // the rest of the page still works
  }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await loadProduct((await params).slug);
  if (!product) return { title: "Product" };
  if (product === "missing") return { title: "Page not found" };
  return { title: product.name, description: product.originText || undefined };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [product, reviews, favouriteIds] = await Promise.all([
    loadProduct(slug),
    loadReviews(slug),
    loadFavouriteIds(),
  ]);

  if (product === "missing") notFound();
  if (!product) {
    return (
      <p role="alert" className="page-width py-24 text-center text-muted-foreground">
        This craft can&apos;t be shown right now. Please refresh the page in a moment.
      </p>
    );
  }

  const { craft, maker, ratingAverage, reviewCount } = product;

  return (
    <div className="page-width pt-8 pb-16 lg:pt-10 lg:pb-20">
      <Breadcrumb
        links={[
          { href: ROUTES.home, label: "Home" },
          { href: ROUTES.craftInCatalogue(craft.slug), label: craft.name },
        ]}
        current={product.name}
      />

      <div className="mt-6 grid gap-8 md:grid-cols-2 lg:gap-14">
        <Gallery photos={product.photos} name={product.name}>
          <FavouriteButton
            productId={product._id}
            name={product.name}
            initialSaved={favouriteIds.includes(product._id)}
          />
        </Gallery>

        <div className="min-w-0">
          <p className="section-label text-crimson">
            {craft.name} · {maker.village}
          </p>
          <h1 className="section-title mt-2">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
            {reviewCount > 0 ? (
              <>
                <Stars rating={ratingAverage} />
                <a href="#reviews" className="underline-offset-4 hover:underline">
                  {ratingAverage} ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
                </a>
              </>
            ) : (
              "No reviews yet"
            )}
          </div>
          <p className="mt-4 text-xl font-semibold">{formatPrice(product.price)}</p>
          <AuthenticityBox product={product} />
          <BuyBox product={{ _id: product._id, name: product.name, stock: product.stock }} />
        </div>
      </div>

      <Story product={product} />
      <Details product={product} />
      <Reviews slug={product.slug} average={ratingAverage} total={reviewCount} firstPage={reviews} />
    </div>
  );
}
