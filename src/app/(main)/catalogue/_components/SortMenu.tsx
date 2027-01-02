"use client";

import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SORTS, type SortValue } from "@/lib/catalogue";
import { useCatalogue } from "./CatalogueContext";

export default function SortMenu() {
  const { query, change } = useCatalogue();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="lg"
          className="min-w-0 flex-1 justify-between border-border px-4 sm:w-56 sm:flex-none"
        >
          <span className="truncate">Sort: {SORTS.find((sort) => sort.value === query.sort)?.label}</span>
          <ChevronDown aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={query.sort} onValueChange={(sort) => change({ sort: sort as SortValue })}>
          {SORTS.map(({ value, label }) => (
            <DropdownMenuRadioItem key={value} value={value}>
              {label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
