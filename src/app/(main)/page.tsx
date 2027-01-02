import CraftSection from "@/components/landing/CraftSection";
import Hero from "@/components/landing/Hero";
import JournalSection from "@/components/landing/JournalSection";
import PopularSection from "@/components/landing/PopularSection";
import PromiseSection from "@/components/landing/PromiseSection";
import ValuesBand from "@/components/landing/ValuesBand";
import { getCrafts } from "@/lib/api/craft";
import { getProductsBySlugs } from "@/lib/api/product";
import { HOME_PRODUCTS } from "@/lib/constants";
import { loadFavouriteIds } from "@/lib/favourites";

const CRAFTS_SHOWN = 4;

// If the backend is down, the rest of the page still works.
async function loadCatalogue() {
  try {
    const [crafts, products] = await Promise.all([getCrafts(), getProductsBySlugs(HOME_PRODUCTS)]);
    return { crafts: crafts.data.slice(0, CRAFTS_SHOWN), products };
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const [catalogue, favouriteIds] = await Promise.all([loadCatalogue(), loadFavouriteIds()]);

  return (
    <>
      <Hero />
      {catalogue ? (
        <>
          <CraftSection crafts={catalogue.crafts} />
          <PopularSection products={catalogue.products} favouriteIds={favouriteIds} />
        </>
      ) : (
        <p role="alert" className="page-width py-20 text-center text-muted-foreground">
          Our crafts can&apos;t be shown right now. Please refresh the page in a moment.
        </p>
      )}
      <PromiseSection />
      <ValuesBand />
      <JournalSection />
    </>
  );
}
