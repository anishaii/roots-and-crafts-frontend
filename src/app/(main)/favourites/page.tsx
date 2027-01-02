import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Heart } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import CraftCard from "@/components/CraftCard";
import LoadError from "@/components/LoadError";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { getCrafts } from "@/lib/api/craft";
import { isLoginExpired } from "@/lib/api/error";
import { getFavourites } from "@/lib/api/favourite";
import { loginPath } from "@/lib/redirect";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "My favourites" };

const CRAFTS_SHOWN = 3;

const hrefOf = (page: number) => (page > 1 ? `${ROUTES.favourites}?page=${page}` : ROUTES.favourites);

async function loadFavourites(page: number) {
  try {
    const { data, meta } = await getFavourites(page);
    return { products: data, total: meta?.total ?? data.length, totalPages: meta?.totalPages ?? 1 };
  } catch (error) {
    return isLoginExpired(error) ? "expired" : null;
  }
}

// Only for logged-in shoppers, see PROTECTED_ROUTES
export default async function FavouritesPage({ searchParams }: PageProps<"/favourites">) {
  const asked = Number((await searchParams).page);
  const page = Number.isInteger(asked) && asked >= 1 && asked <= 1000 ? asked : 1;
  const favourites = await loadFavourites(page);

  if (!favourites) return <LoadError>Your favourites</LoadError>;
  if (favourites === "expired") {
    return (
      <div className="page-width flex flex-col items-center py-24 text-center">
        <h1 className="section-title">My favourites</h1>
        <p className="mt-3 text-muted-foreground">Please log in again to see what you saved.</p>
        <Button asChild className="mt-6">
          <Link href={loginPath(ROUTES.favourites)}>Log in</Link>
        </Button>
      </div>
    );
  }

  const { products, total, totalPages } = favourites;
  // the last piece of the last page was removed
  if (page > 1 && page > totalPages) redirect(hrefOf(Math.max(1, totalPages)));

  return (
    <div className="page-width pt-5 pb-16 lg:pb-20">
      <Breadcrumb links={[{ href: ROUTES.home, label: "Home" }]} current="My favourites" />
      <h1 className="section-title mt-6 lg:mt-8">My favourites</h1>
      <p role="status" className="mt-1 text-muted-foreground">
        {total} {total === 1 ? "craft" : "crafts"}
      </p>

      {total === 0 ? (
        <NothingSaved />
      ) : (
        <>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:mt-8 lg:grid-cols-4">
            {products.map((product) => (
              <li key={product._id} className="grid">
                <ProductCard product={product} saved framed />
              </li>
            ))}
          </ul>
          <Pagination page={page} totalPages={totalPages} hrefOf={hrefOf} />
        </>
      )}
    </div>
  );
}

async function NothingSaved() {
  const crafts = await getCrafts().catch(() => null);
  return (
    <>
      <div className="mt-6 flex flex-col items-center rounded-lg border border-border bg-muted px-6 py-14 text-center lg:mt-8">
        <Heart aria-hidden className="size-12" strokeWidth={1.5} />
        <h2 className="block-title mt-4">Nothing saved yet</h2>
        <p className="mt-2 max-w-xs text-muted-foreground">
          Tap the heart on any craft you like and it will wait for you here.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href={ROUTES.catalogue}>
            Explore crafts
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>

      {crafts && (
        <section aria-labelledby="start-title" className="mt-12 lg:mt-16">
          <h2 id="start-title" className="section-title">
            Start with a craft
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {crafts.data.slice(0, CRAFTS_SHOWN).map((craft) => (
              <li key={craft._id}>
                <CraftCard craft={craft} short />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
