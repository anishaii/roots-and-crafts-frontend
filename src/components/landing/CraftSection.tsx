import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ArrowLink from "@/components/ArrowLink";
import Photo from "@/components/Photo";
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
              <Link
                href={ROUTES.craftInCatalogue(craft.slug)}
                className="group flex h-full flex-col overflow-hidden rounded-lg bg-sand"
              >
                <span className="relative block aspect-[282/224] overflow-hidden bg-muted">
                  <Photo
                    photo={craft.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 282px, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-1 items-start justify-between gap-2 p-3 sm:p-4">
                  <span>
                    <span className="block text-base font-semibold">{craft.name}</span>
                    <span className="mt-0.5 block text-sm">{craft.tagline}</span>
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="hidden size-4 shrink-0 self-center transition-transform group-hover:translate-x-1 sm:block"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
