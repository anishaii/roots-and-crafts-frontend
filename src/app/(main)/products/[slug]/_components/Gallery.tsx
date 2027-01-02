"use client";

import { useState } from "react";
import { Dialog } from "radix-ui";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Photo from "@/components/Photo";
import { cn } from "@/lib/utils";
import type { ProductPhoto } from "@/types/product";

const VIEWS = { main: "", above: ", from above", closeup: ", close-up" };
const ROUND_BUTTON =
  "flex size-11 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-accent [&_svg]:size-5";

// One big picture, small ones under it to switch, and a click on the big one shows it over the whole screen.
// "children" lies on top of the big picture (the heart).
export default function Gallery({
  photos,
  name,
  children,
}: {
  photos: ProductPhoto[];
  name: string;
  children: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const several = photos.length > 1;
  const altOf = (item?: ProductPhoto) => name + (item ? VIEWS[item.view] : "");
  const move = (steps: number) => setIndex((index + steps + photos.length) % photos.length);

  return (
    <div className="min-w-0">
      <Dialog.Root>
        <div className="relative">
          <Dialog.Trigger
            aria-label={`Enlarge the picture: ${altOf(photo)}`}
            className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-lg bg-muted"
          >
            <Photo
              photo={photo}
              alt={altOf(photo)}
              fill
              preload
              quality={85}
              sizes="(min-width: 1248px) 572px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <span
              aria-hidden
              className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-background transition-transform group-hover:scale-110"
            >
              <Maximize2 className="size-4" />
            </span>
          </Dialog.Trigger>
          {children}
        </div>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-umber/95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex flex-col p-4 text-ivory outline-none sm:p-6"
            onKeyDown={(event) => {
              if (several && event.key === "ArrowLeft") move(-1);
              if (several && event.key === "ArrowRight") move(1);
            }}
          >
            <div className="flex shrink-0 items-center justify-between gap-4">
              <Dialog.Title className="text-sm font-semibold">{altOf(photo)}</Dialog.Title>
              <Dialog.Close aria-label="Close" className={ROUND_BUTTON}>
                <X aria-hidden />
              </Dialog.Close>
            </div>
            <div className="relative my-4 min-h-0 flex-1">
              <Photo photo={photo} alt={altOf(photo)} fill quality={85} sizes="100vw" className="object-contain" />
              {/* a click beside the buttons closes it, like on most websites */}
              <Dialog.Close aria-hidden tabIndex={-1} className="absolute inset-0 cursor-zoom-out" />
            </div>
            {several && (
              <div className="flex shrink-0 items-center justify-center gap-5">
                <button type="button" aria-label="Previous picture" onClick={() => move(-1)} className={ROUND_BUTTON}>
                  <ChevronLeft aria-hidden />
                </button>
                <p role="status" className="text-sm">
                  Photo {index + 1} of {photos.length}
                </p>
                <button type="button" aria-label="Next picture" onClick={() => move(1)} className={ROUND_BUTTON}>
                  <ChevronRight aria-hidden />
                </button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {several && (
        <ul aria-label="Pictures" className="mt-4 flex flex-wrap gap-3">
          {photos.map((item, number) => (
            <li key={item.url}>
              <button
                type="button"
                aria-label={`Show picture ${number + 1}: ${altOf(item)}`}
                aria-pressed={number === index}
                onClick={() => setIndex(number)}
                className={cn(
                  "relative block size-20 overflow-hidden rounded-md bg-muted outline-offset-2 transition-opacity sm:size-22",
                  number === index ? "outline-2 outline-primary" : "opacity-80 hover:opacity-100",
                )}
              >
                <Photo photo={item} alt="" fill sizes="88px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
