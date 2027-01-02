import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import ArrowLink from "@/components/ArrowLink";
import Breadcrumb from "@/components/Breadcrumb";
import LoadError from "@/components/LoadError";
import Photo from "@/components/Photo";
import ProductBand from "@/components/ProductBand";
import { Button } from "@/components/ui/button";
import { getCrafts } from "@/lib/api/craft";
import { loadOne } from "@/lib/api/error";
import { getMakerBySlug } from "@/lib/api/maker";
import { getProducts } from "@/lib/api/product";
import { loadFavouriteIds } from "@/lib/favourites";
import { ROUTES } from "@/lib/routes";
import { formatDate } from "@/lib/utils";
import WorkshopSteps from "./_components/WorkshopSteps";

type Props = PageProps<"/makers/[slug]">;

const MOST_PRODUCTS = 50; // the most the backend gives at once

// "cache": the title of the browser tab and the page itself both need the maker, one request is enough
const loadMaker = cache((slug: string) => loadOne(getMakerBySlug(slug)));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const maker = await loadMaker((await params).slug);
  if (!maker) return { title: "Maker" };
  if (maker === "missing") return { title: "Page not found" };
  return { title: maker.name, description: `${maker.role} in ${maker.village}, Nepal. ${maker.intro}` };
}

export default async function MakerPage({ params }: Props) {
  const { slug } = await params;
  const [maker, products, crafts, favouriteIds] = await Promise.all([
    loadMaker(slug),
    getProducts({ maker: slug, limit: MOST_PRODUCTS }).catch(() => null),
    getCrafts().catch(() => null),
    loadFavouriteIds(),
  ]);

  if (maker === "missing") notFound();
  if (!maker) return <LoadError>This maker</LoadError>;

  const craftStory = crafts?.data.find((craft) => craft.slug === maker.craft.slug)?.story;

  return (
    <>
      <div className="page-width pt-5 pb-12 lg:pb-16">
        <Breadcrumb links={[{ href: ROUTES.craftStories, label: "Craft Stories" }]} current={maker.name} />

        <section className="mt-5 flex flex-col items-start gap-6 rounded-lg border border-border bg-muted p-6 sm:flex-row sm:items-center sm:gap-10 lg:gap-14 lg:p-12">
          <Photo
            photo={maker.photo}
            alt={maker.name}
            width={264}
            height={264}
            preload
            quality={85}
            className="size-40 shrink-0 rounded-full border-4 border-background object-cover lg:size-60"
          />
          <div>
            <p className="section-label text-crimson">Meet the maker</p>
            <h1 className="section-title mt-2">{maker.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-sm">
              <MapPin aria-hidden className="size-4 shrink-0" />
              {maker.role} in {maker.village}, Nepal
            </p>
            <p className="mt-2 text-muted-foreground">{maker.intro}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {!!products?.data.length && (
                <Button asChild>
                  <a href="#made-by-me">
                    See my products
                    <ArrowRight aria-hidden />
                  </a>
                </Button>
              )}
              {maker.isFeatured && <Badge>Featured Roots &amp; Crafts maker</Badge>}
              {maker.checkedAt && <Badge>Checked by us, {formatDate(maker.checkedAt)}</Badge>}
            </div>
          </div>
        </section>

        <section aria-labelledby="story-title" className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <div>
            <p className="section-label text-crimson">The hands behind the work</p>
            <h2 id="story-title" className="section-title mt-2">
              My story
            </h2>
          </div>
          <div>
            <div className="space-y-4 text-muted-foreground">
              {maker.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
              {maker.yearsOfExperience > 0 && (
                <div className="flex">
                  <dt className="w-28 shrink-0 font-semibold">Experience</dt>
                  <dd className="text-muted-foreground">
                    {maker.yearsOfExperience} {maker.yearsOfExperience === 1 ? "year" : "years"}
                  </dd>
                </div>
              )}
              {maker.skills.length > 0 && (
                <div className="flex">
                  <dt className="w-28 shrink-0 font-semibold">Skills</dt>
                  <dd className="text-muted-foreground">{maker.skills.join(", ")}</dd>
                </div>
              )}
            </dl>
            {craftStory && (
              <ArrowLink href={ROUTES.craftStory(maker.craft.slug)} className="mt-7 max-w-full whitespace-normal">
                Read the craft story: {craftStory.title}
              </ArrowLink>
            )}
          </div>
        </section>

        <WorkshopSteps steps={maker.workshopSteps} />
      </div>

      {!!products?.data.length && (
        <ProductBand id="made-by-me" title="Made by me" products={products.data} favouriteIds={favouriteIds} />
      )}
    </>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm">
      <BadgeCheck aria-hidden className="size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
