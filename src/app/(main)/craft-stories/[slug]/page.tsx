import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Clock } from "lucide-react";
import ArrowLink from "@/components/ArrowLink";
import Breadcrumb from "@/components/Breadcrumb";
import LoadError from "@/components/LoadError";
import NepalMap from "@/components/NepalMap";
import Photo, { isRealPhoto } from "@/components/Photo";
import ProductBand from "@/components/ProductBand";
import { getCraftBySlug } from "@/lib/api/craft";
import { loadOne } from "@/lib/api/error";
import { getProducts } from "@/lib/api/product";
import { loadFavouriteIds } from "@/lib/favourites";
import { ROUTES } from "@/lib/routes";

type Props = PageProps<"/craft-stories/[slug]">;

const PRODUCTS_SHOWN = 4;

// "cache": the title of the browser tab and the page itself both need the craft, one request is enough
const loadCraft = cache((slug: string) => loadOne(getCraftBySlug(slug)));

const loadProducts = async (craft: string) => {
  try {
    return (await getProducts({ craft, limit: PRODUCTS_SHOWN })).data;
  } catch {
    return []; // the story can still be read
  }
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const craft = await loadCraft((await params).slug);
  if (!craft) return { title: "Craft story" };
  if (craft === "missing" || !craft.story) return { title: "Page not found" };
  return { title: craft.story.title, description: craft.story.intro };
}

export default async function CraftStoryPage({ params }: Props) {
  const { slug } = await params;
  const [craft, products, favouriteIds] = await Promise.all([loadCraft(slug), loadProducts(slug), loadFavouriteIds()]);

  if (!craft) return <LoadError>This story</LoadError>;
  if (craft === "missing" || !craft.story) notFound();

  const { story, place, featuredMaker: maker, readingMinutes, nextStory } = craft;
  // until the story has its own picture, the picture of the craft takes its place
  const hasPhoto = isRealPhoto(story.photo);

  return (
    <>
      <div className="page-width py-5">
        <Breadcrumb links={[{ href: ROUTES.craftStories, label: "Craft Stories" }]} current={craft.name} />
      </div>

      <figure>
        <div className="relative aspect-[12/5] max-h-[480px] w-full bg-muted">
          <Photo
            photo={hasPhoto ? story.photo : craft.image}
            alt={hasPhoto ? story.caption : craft.name}
            fill
            preload
            quality={85}
            sizes="100vw"
            className="object-cover"
          />
        </div>
        {hasPhoto && (
          <figcaption className="bg-deep-green py-3 text-sm text-ivory">
            <span className="page-width block">{story.caption}</span>
          </figcaption>
        )}
      </figure>

      <div className="page-width grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-20 lg:py-16">
        <article>
          <p className="section-label text-crimson">The craft journal</p>
          <h1 className="section-title mt-2">{story.title}</h1>
          {readingMinutes && (
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock aria-hidden className="size-4" />
              {readingMinutes} minute read
            </p>
          )}
          <p className="mt-6 font-heading text-xl">{story.intro}</p>
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}
          {story.sources.length > 0 && (
            <p className="mt-6 text-xs text-muted-foreground">
              Sources:{" "}
              {story.sources.map((source, index) => (
                <span key={source}>
                  {index > 0 && ", "}
                  <a href={source} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    {new URL(source).hostname.replace(/^www\./, "")}
                  </a>
                </span>
              ))}
            </p>
          )}
          {nextStory && (
            <ArrowLink href={ROUTES.craftStory(nextStory.slug)} className="mt-8 max-w-full whitespace-normal">
              Next story: {nextStory.title}
            </ArrowLink>
          )}
        </article>

        <aside className="flex flex-col gap-5">
          <section aria-labelledby="place-title" className="rounded-lg border border-border bg-muted p-5 lg:p-6">
            <p className="section-label text-crimson">Where it comes from</p>
            <h2 id="place-title" className="block-title mt-1">
              {place.name}
            </h2>
            <div className="mx-auto mt-4 max-w-sm">
              <NepalMap place={place.name.split(",")[0]} latitude={place.latitude} longitude={place.longitude} />
            </div>
            <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">{place.note}</p>
          </section>

          {maker && (
            <section
              aria-label="Meet the maker"
              className="flex items-center gap-4 rounded-lg border border-border bg-muted p-5 lg:p-6"
            >
              <Photo
                photo={maker.photo}
                alt=""
                width={88}
                height={88}
                className="size-22 shrink-0 rounded-full object-cover"
              />
              <div>
                <p className="text-base font-semibold">{maker.name}</p>
                <p className="text-sm text-muted-foreground">
                  {maker.role} in {maker.village}
                </p>
                <ArrowLink href={ROUTES.maker(maker.slug)} className="mt-2">
                  Meet the maker
                </ArrowLink>
              </div>
            </section>
          )}
        </aside>
      </div>

      {products.length > 0 && (
        <ProductBand
          id="products"
          title={`Shop ${craft.name}`}
          link={{ href: ROUTES.craftInCatalogue(craft.slug), label: `See all ${craft.name}` }}
          products={products}
          favouriteIds={favouriteIds}
        />
      )}
    </>
  );
}
