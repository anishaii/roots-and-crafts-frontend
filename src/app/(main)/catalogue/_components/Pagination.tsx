import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toHref, type CatalogueQuery } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

const CIRCLE = "flex size-11 items-center justify-center rounded-full text-sm font-semibold";

// 1 2 3 4, or 1 … 4 5 6 … 12 when there are many pages (0 stands for the dots)
function pageNumbers(current: number, last: number): number[] {
  const near = Array.from({ length: last }, (_, index) => index + 1).filter(
    (page) => last <= 7 || page === 1 || page === last || Math.abs(page - current) <= 1,
  );
  return near.flatMap((page, index) => (index > 0 && page - near[index - 1] > 1 ? [0, page] : [page]));
}

function Arrow({ href, label, children }: { href: string | null; label: string; children: React.ReactNode }) {
  const className = cn(CIRCLE, "border border-border [&_svg]:size-4");
  if (!href) {
    return (
      <span aria-hidden className={cn(className, "opacity-40")}>
        {children}
      </span>
    );
  }
  return (
    <Link href={href} aria-label={label} className={cn(className, "transition-colors hover:bg-accent")}>
      {children}
    </Link>
  );
}

export default function Pagination({ query, totalPages }: { query: CatalogueQuery; totalPages: number }) {
  if (totalPages <= 1) return null;
  const { page } = query;
  const hrefOf = (number: number) => toHref({ ...query, page: number });

  return (
    <nav aria-label="Pages" className="mt-10 flex items-center justify-center gap-2">
      <Arrow href={page > 1 ? hrefOf(page - 1) : null} label="Previous page">
        <ChevronLeft aria-hidden />
      </Arrow>

      {/* all the numbers do not fit on a phone */}
      <p className="px-3 text-sm font-semibold sm:hidden">
        Page {page} of {totalPages}
      </p>
      <ul className="hidden gap-2 sm:flex">
        {pageNumbers(page, totalPages).map((number, index) => (
          <li key={number || `dots-${index}`}>
            {number === 0 ? (
              <span className={CIRCLE}>…</span>
            ) : (
              <Link
                href={hrefOf(number)}
                aria-label={`Page ${number}`}
                aria-current={number === page ? "page" : undefined}
                className={cn(
                  CIRCLE,
                  "transition-colors",
                  number === page ? "bg-primary text-primary-foreground" : "hover:bg-accent",
                )}
              >
                {number}
              </Link>
            )}
          </li>
        ))}
      </ul>

      <Arrow href={page < totalPages ? hrefOf(page + 1) : null} label="Next page">
        <ChevronRight aria-hidden />
      </Arrow>
    </nav>
  );
}
