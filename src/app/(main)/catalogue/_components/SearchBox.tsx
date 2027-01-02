"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { CATALOGUE_SEARCH_ID } from "@/lib/routes";
import { useCatalogue } from "./CatalogueContext";

export default function SearchBox() {
  const { query, change } = useCatalogue();
  const box = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(query.search);
  const [searched, setSearched] = useState(query.search);

  // the search was changed somewhere else: its tag was removed, or the back button was used
  if (searched !== query.search) {
    setSearched(query.search);
    setText(query.search);
  }

  // the search icon in the header opens /catalogue#search
  useEffect(() => {
    if (window.location.hash === `#${CATALOGUE_SEARCH_ID}`) box.current?.focus();
  }, []);

  return (
    <form
      role="search"
      className="relative w-full sm:w-auto sm:flex-1 lg:w-64 lg:flex-none"
      onSubmit={(event) => {
        event.preventDefault();
        change({ search: text.trim() });
      }}
    >
      <Input
        ref={box}
        id={CATALOGUE_SEARCH_ID}
        variant="box"
        type="search"
        enterKeyHint="search"
        aria-label="Search crafts"
        placeholder="Search crafts…"
        maxLength={100}
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="scroll-mt-28 border border-border pr-3 pl-12"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute inset-y-0 left-0 flex w-12 items-center justify-center rounded-lg"
      >
        <Search aria-hidden className="size-4" />
      </button>
    </form>
  );
}
