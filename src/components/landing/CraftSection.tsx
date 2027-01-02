import ArrowLink from "@/components/ArrowLink";
import CraftCard from "@/components/CraftCard";
import { ROUTES } from "@/lib/routes";
import type { Craft } from "@/types/craft";

// "Shop by craft"
export default function CraftSection({ crafts }: { crafts: Craft[] }) {
  return (
    <section id="shop-by-craft" aria-labelledby="shop-by-craft-title" className="scroll-mt-16 py-16 lg:py-20">
      <div className="page-width">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label text-crimson">The craft directory</p>
            <h2 id="shop-by-craft-title" className="section-title mt-3">
              Shop by craft
            </h2>
          </div>
          <ArrowLink href={ROUTES.catalogue} className="self-start sm:self-auto">
            Explore the catalogue
          </ArrowLink>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:mt-8 lg:grid-cols-4">
          {crafts.map((craft) => (
            <li key={craft._id}>
              <CraftCard craft={craft} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
