import Link from "next/link";
import { ChevronRight } from "lucide-react";

// Home > Pottery > Clay vase
export default function Breadcrumb({ links, current }: { links: { href: string; label: string }[]; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        {links.map(({ href, label }) => (
          <li key={href} className="flex items-center gap-2 text-muted-foreground">
            <Link href={href} className="hover:underline">
              {label}
            </Link>
            <ChevronRight aria-hidden className="size-4" />
          </li>
        ))}
        <li aria-current="page" className="font-semibold">
          {current}
        </li>
      </ol>
    </nav>
  );
}
