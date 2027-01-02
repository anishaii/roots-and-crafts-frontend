"use client";

import { X } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { CatalogueQuery } from "@/lib/catalogue";
import { useCatalogue } from "./CatalogueContext";

const priceLabel = (min?: number, max?: number) => {
  if (min !== undefined && max !== undefined) return `${formatPrice(min)} to ${formatPrice(max)}`;
  return min !== undefined ? `From ${formatPrice(min)}` : `Up to ${formatPrice(max ?? 0)}`;
};

// "Filtered by:" with one tag for each filter. A tap on a tag removes it.
export default function ActiveFilters() {
  const { query, filters, change, clearAll } = useCatalogue();

  const without = (list: string[], value: string) => list.filter((item) => item !== value);
  const tags: { key: string; label: string; remove: Partial<CatalogueQuery> }[] = [
    ...(query.search ? [{ key: "search", label: `“${query.search}”`, remove: { search: "" } }] : []),
    ...query.crafts.map((slug) => ({
      key: `craft-${slug}`,
      label: filters.crafts.find((craft) => craft.slug === slug)?.name ?? slug,
      remove: { crafts: without(query.crafts, slug) },
    })),
    ...query.regions.map((name) => ({
      key: `region-${name}`,
      label: name,
      remove: { regions: without(query.regions, name) },
    })),
    ...(query.minPrice !== undefined || query.maxPrice !== undefined
      ? [
          {
            key: "price",
            label: priceLabel(query.minPrice, query.maxPrice),
            remove: { minPrice: undefined, maxPrice: undefined },
          },
        ]
      : []),
    ...query.goodsFor.map((name) => ({
      key: `goods-${name}`,
      label: name,
      remove: { goodsFor: without(query.goodsFor, name) },
    })),
  ];
  if (tags.length === 0) return null;

  return (
    <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
      <span className="mr-1 text-muted-foreground">Filtered by:</span>
      {tags.map(({ key, label, remove }) => (
        <button
          key={key}
          type="button"
          aria-label={`Remove filter ${label}`}
          onClick={() => change(remove)}
          className="flex h-10 max-w-full items-center gap-2 rounded-full border border-border bg-muted px-4 font-semibold transition-colors hover:bg-sand"
        >
          <span className="truncate">{label}</span>
          <X aria-hidden className="size-3.5 shrink-0" />
        </button>
      ))}
      <button type="button" onClick={clearAll} className="h-10 px-2 font-semibold underline underline-offset-4">
        Clear all
      </button>
    </div>
  );
}
