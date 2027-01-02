import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Photo from "@/components/Photo";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Craft } from "@/types/craft";

// A craft with its picture, opens that craft in the catalogue. "short" leaves out the line under the name.
export default function CraftCard({ craft, short = false }: { craft: Craft; short?: boolean }) {
  return (
    <Link
      href={ROUTES.craftInCatalogue(craft.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-lg bg-sand"
    >
      <span className={cn("relative block overflow-hidden bg-muted", short ? "aspect-[3/2]" : "aspect-[282/224]")}>
        <Photo
          photo={craft.image}
          alt=""
          fill
          sizes={short ? "(min-width: 640px) 384px, 100vw" : "(min-width: 1024px) 282px, 50vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="flex flex-1 items-start justify-between gap-2 p-3 sm:p-4">
        <span>
          <span className="block text-base font-semibold">{craft.name}</span>
          {!short && <span className="mt-0.5 block text-sm">{craft.tagline}</span>}
        </span>
        <ArrowRight
          aria-hidden
          className={cn(
            "size-4 shrink-0 self-center transition-transform group-hover:translate-x-1 sm:block",
            !short && "hidden",
          )}
        />
      </span>
    </Link>
  );
}
