"use client";

import { useId, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { priceRange } from "@/lib/catalogue";
import { cn, formatPrice } from "@/lib/utils";
import { useCatalogue } from "./CatalogueContext";

function CheckboxGroup({
  title,
  options,
  picked,
  onChange,
}: {
  title: string;
  options: { value: string; label: string }[];
  picked: string[];
  onChange: (picked: string[]) => void;
}) {
  const id = useId();
  return (
    <fieldset className="border-b border-border py-4">
      <legend className="float-left mb-1 w-full text-sm font-semibold">{title}</legend>
      <div className="clear-both">
        {options.map(({ value, label }) => (
          <div key={value} className="flex items-center">
            <Checkbox
              id={`${id}-${value}`}
              checked={picked.includes(value)}
              onCheckedChange={(checked) =>
                onChange(checked ? [...picked, value] : picked.filter((item) => item !== value))
              }
            />
            <label htmlFor={`${id}-${value}`} className="flex-1 cursor-pointer py-2 pl-3 text-sm">
              {label}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

function PriceFilter() {
  const { query, filters, change } = useCatalogue();
  const { min, max, step } = priceRange(filters);
  const id = useId();
  // while a handle is being dragged only the numbers change; the crafts are loaded on release
  const [dragged, setDragged] = useState<number[] | null>(null);
  const value = dragged ?? [query.minPrice ?? min, query.maxPrice ?? max];

  return (
    <div role="group" aria-labelledby={id} className="border-b border-border py-4">
      <p id={id} className="text-sm font-semibold">
        Price
      </p>
      <Slider
        labels={["Lowest price", "Highest price"]}
        valueText={formatPrice}
        min={min}
        max={max}
        step={step}
        minStepsBetweenThumbs={1}
        value={value}
        onValueChange={setDragged}
        onValueCommit={([low, high]) => {
          setDragged(null);
          change({ minPrice: low > min ? low : undefined, maxPrice: high < max ? high : undefined });
        }}
      />
      <p className="flex justify-between text-sm text-muted-foreground">
        <span>{formatPrice(value[0])}</span>
        <span>{formatPrice(value[1])}</span>
      </p>
    </div>
  );
}

function FilterFields() {
  const { query, filters, change } = useCatalogue();
  const named = (names: string[]) => names.map((name) => ({ value: name, label: name }));
  return (
    <>
      <CheckboxGroup
        title="Crafts"
        options={filters.crafts.map(({ slug, name }) => ({ value: slug, label: name }))}
        picked={query.crafts}
        onChange={(crafts) => change({ crafts })}
      />
      <CheckboxGroup
        title="Region"
        options={named(filters.regions)}
        picked={query.regions}
        onChange={(regions) => change({ regions })}
      />
      <PriceFilter />
      <CheckboxGroup
        title="Goods for"
        options={named(filters.goodsFor)}
        picked={query.goodsFor}
        onChange={(goodsFor) => change({ goodsFor })}
      />
    </>
  );
}

export function ClearAllButton({
  className,
  children = "Clear all",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const { clearAll } = useCatalogue();
  return (
    <Button variant="outline" className={className} onClick={clearAll}>
      {children}
    </Button>
  );
}

// beside the crafts, on computers
export function FilterBox() {
  return (
    <aside aria-label="Filters" className="hidden rounded-lg border border-border px-5 pt-4 pb-5 lg:block">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <h2 className="text-base font-semibold">Filters</h2>
        <SlidersHorizontal aria-hidden className="size-4" />
      </div>
      <FilterFields />
      <ClearAllButton className="mt-5 w-full" />
    </aside>
  );
}

// behind a button, on phones and tablets
export function FilterSheet({ total }: { total: number }) {
  const { query, pending } = useCatalogue();
  const price = query.minPrice !== undefined || query.maxPrice !== undefined;
  const count = query.crafts.length + query.regions.length + query.goodsFor.length + (price ? 1 : 0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="lg" className="flex-1 border-border sm:flex-none lg:hidden">
          <SlidersHorizontal aria-hidden />
          Filters{count > 0 && ` (${count})`}
        </Button>
      </SheetTrigger>
      <SheetContent title="Filters" className="lg:hidden">
        <div className="flex-1 overflow-y-auto overscroll-contain px-5">
          <FilterFields />
        </div>
        <div className="flex shrink-0 gap-3 border-t border-border p-4">
          <ClearAllButton className="flex-1" />
          <SheetClose asChild>
            <Button className={cn("flex-1", pending && "opacity-60")}>
              {total === 0 ? "No crafts found" : `Show ${total} ${total === 1 ? "item" : "items"}`}
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
