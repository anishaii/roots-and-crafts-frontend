import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { cache } from "react";
import { ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { getCrafts } from "@/lib/api/craft";
import { getProductFilters, getProducts } from "@/lib/api/product";
import { readQuery, toHref, toParams } from "@/lib/catalogue";
import { loadFavouriteIds } from "@/lib/favourites";
import { ROUTES } from "@/lib/routes";
import ActiveFilters from "./_components/ActiveFilters";
import { CatalogueProvider, Results } from "./_components/CatalogueContext";
import { ClearAllButton, FilterBox, FilterSheet } from "./_components/Filters";
import Pagination from "./_components/Pagination";
import SearchBox from "./_components/SearchBox";
import SortMenu from "./_components/SortMenu";

type Props = PageProps<"/catalogue">;

// "cache": the title of the browser tab and the page itself both need these, one request is enough
const loadOptions = cache(async () => {
  const [filters, crafts] = await Promise.all([getProductFilters(), getCrafts()]);
  return { filters: filters.data, crafts: crafts.data };
});

async function loadCatalogue(params: Awaited<Props["searchParams"]>) {
  try {
    const { filters, crafts } = await loadOptions();
    const query = readQuery(params, filters);
    const { data: products, meta } = await getProducts(toParams(query));
    const total = meta?.total ?? products.length;
    return {
      filters,
      query,
      products,
      total,
      totalPages: meta?.totalPages ?? 1,
      craft: onlyCraft(query.crafts, crafts),
    };
  } catch {
    return null; // the backend is down
  }
}

// with one craft picked, the page is about that craft
const onlyCraft = <T extends { slug: string }>(slugs: string[], crafts: T[]) =>
  slugs.length === 1 ? crafts.find((craft) => craft.slug === slugs[0]) : undefined;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const options = await loadOptions().catch(() => null);
  const craft = options && onlyCraft(readQuery(params, options.filters).crafts, options.crafts);
  return { title: craft ? craft.name : "Catalogue" };
}

export default async function CataloguePage({ searchParams }: Props) {
  const [catalogue, favouriteIds] = await Promise.all([loadCatalogue(await searchParams), loadFavouriteIds()]);

  if (!catalogue) {
    return (
      <div className="page-width py-24 text-center">
        <h1 className="section-title">Catalogue</h1>
        <p role="alert" className="mt-4 text-muted-foreground">
          Our crafts can&apos;t be shown right now. Please refresh the page in a moment.
        </p>
      </div>
    );
  }

  const { filters, query, products, total, totalPages, craft } = catalogue;
  // an old link can ask for a page that no longer exists
  if (query.page > 1 && query.page > totalPages) redirect(toHref({ ...query, page: Math.max(1, totalPages) }));

  return (
    <CatalogueProvider query={query} filters={filters}>
      <div className="page-width pt-8 pb-16 lg:pt-10 lg:pb-20">
        {craft && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm">
            <ol className="flex items-center gap-2">
              <li>
                <Link href={ROUTES.catalogue} className="text-muted-foreground hover:underline">
                  Catalogue
                </Link>
              </li>
              <ChevronRight aria-hidden className="size-4 text-muted-foreground" />
              <li aria-current="page" className="font-semibold">
                {craft.name}
              </li>
            </ol>
          </nav>
        )}

        <div className="flex flex-col gap-6 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between lg:pb-8">
          <div>
            <div className="flex flex-wrap items-baseline gap-x-4">
              <h1 className="section-title">{craft ? craft.name : "Catalogue"}</h1>
              <p role="status" className="text-sm text-muted-foreground">
                {total} {total === 1 ? "item" : "items"}
              </p>
            </div>
            <p className="mt-2 max-w-xl text-muted-foreground">
              {craft ? craft.description : "Every piece is made by hand in Nepal."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SearchBox />
            <FilterSheet total={total} />
            <SortMenu />
          </div>
        </div>

        <div className="mt-6 lg:mt-8 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-10">
          <FilterBox />
          <Results>
            <ActiveFilters />
            {products.length > 0 ? (
              <>
                <h2 className="sr-only">Crafts</h2>
                <ul className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
                  {products.map((product) => (
                    <li key={product._id} className="grid">
                      <ProductCard product={product} saved={favouriteIds.includes(product._id)} framed />
                    </li>
                  ))}
                </ul>
                <Pagination query={query} totalPages={totalPages} />
              </>
            ) : (
              <div className="flex flex-col items-center rounded-lg border border-border px-6 py-16 text-center">
                <h2 className="text-base font-semibold">No crafts found</h2>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  {query.search
                    ? `Nothing matches “${query.search}” here. Check the spelling, or try fewer filters.`
                    : "No craft fits all of these filters together. Try removing one."}
                </p>
                <ClearAllButton className="mt-6">See all crafts</ClearAllButton>
              </div>
            )}
          </Results>
        </div>
      </div>
    </CatalogueProvider>
  );
}
