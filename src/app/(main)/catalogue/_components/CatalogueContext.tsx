"use client";

import { createContext, useContext, useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";
import { NO_FILTERS, toHref, type CatalogueQuery } from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import type { ProductFilters } from "@/types/product";

interface CatalogueContextValue {
  query: CatalogueQuery;
  filters: ProductFilters;
  pending: boolean;
  change: (part: Partial<CatalogueQuery>) => void;
  clearAll: () => void;
}

const CatalogueContext = createContext<CatalogueContextValue | null>(null);

// Search box, filters, tags and sorting all change the page address through here.
export function CatalogueProvider({
  query: loadedQuery,
  filters,
  children,
}: {
  query: CatalogueQuery;
  filters: ProductFilters;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  // a box gets its tick at once, while the crafts are still loading
  const [query, showQuery] = useOptimistic(loadedQuery);

  const change = (part: Partial<CatalogueQuery>) => {
    const next = { ...query, ...part, page: 1 };
    if (toHref(next) === toHref(query)) return;
    startTransition(() => {
      showQuery(next);
      router.push(toHref(next), { scroll: false });
    });
  };

  return (
    <CatalogueContext value={{ query, filters, pending, change, clearAll: () => change(NO_FILTERS) }}>
      {children}
    </CatalogueContext>
  );
}

export function useCatalogue() {
  const context = useContext(CatalogueContext);
  if (!context) throw new Error("useCatalogue must be used inside CatalogueProvider");
  return context;
}

// the crafts, a little lighter while new ones are loading
export function Results({ children }: { children: React.ReactNode }) {
  const { pending } = useCatalogue();
  return (
    <section aria-label="Results" aria-busy={pending} className={cn("transition-opacity", pending && "opacity-50")}>
      {children}
    </section>
  );
}
