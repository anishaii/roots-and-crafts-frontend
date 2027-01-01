"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

const SLIDE_MS = 6000;
// To change a picture, replace its file in public/images and keep the name.
// "position" is the part that stays in view when the screen is wider or narrower than the picture.
const SLIDES = [
  { src: "/images/hero-3.jpeg", label: "A man carving wood", position: "object-[75%_50%] lg:object-[50%_50%]" },
  { src: "/images/hero-2.jpeg", label: "A woman weaving on a loom", position: "object-[70%_50%] lg:object-[50%_45%]" },
  {
    src: "/images/hero-1.png",
    label: "A woman painting a wooden mask",
    position: "object-[88%_50%] lg:object-[50%_34%]",
  },
];

// true when the person asked their device for less motion
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeToMotion = (callback: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

// The pictures fade into each other behind the words. The heading and button stay still.
export default function Hero() {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false); // the other pictures load after the first one
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const [chosen, setChosen] = useState<boolean | null>(null); // null until the person presses pause or play
  const playing = chosen ?? !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((active + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [playing, active]);

  return (
    <section aria-label="Welcome" className="relative isolate overflow-hidden bg-umber text-white">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[340px] sm:h-[56.25vw] lg:h-full">
        {SLIDES.map(({ src, position }, index) =>
          index === 0 || started ? (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              onLoad={index === 0 ? () => setStarted(true) : undefined}
              quality={85}
              sizes="(min-width: 1024px) 100vw, 190vw"
              className={cn(
                "object-cover transition-opacity duration-1000",
                position,
                index === active ? "opacity-100" : "opacity-0",
              )}
            />
          ) : null,
        )}
        <div className="hero-fade absolute inset-0" />
      </div>

      <div className="page-width flex flex-col pt-[300px] pb-20 sm:pt-[48vw] lg:min-h-[clamp(540px,min(56.25vw,100svh-72px),900px)] lg:justify-center lg:py-20">
        <p className="section-label">Handmade in Nepal</p>
        <h1 className="mt-3 font-heading text-[2.75rem] leading-[1.1] font-semibold tracking-[-0.025em] sm:text-[3.25rem] lg:text-[3.75rem]">
          Objects with <em className="curly block">a living story.</em>
        </h1>
        <p className="mt-5 max-w-[430px] text-base leading-7">
          Enduring pieces, made slowly by Nepal&apos;s independent artisans and chosen to be lived with for generations.
        </p>
        <Button asChild size="lg" className="mt-7 self-start">
          <Link href={ROUTES.catalogue}>
            Explore the collection <ArrowRight />
          </Link>
        </Button>
      </div>

      <div className="absolute inset-x-0 bottom-4">
        <div className="page-width flex lg:justify-end">
          {/* dark behind the dots, so they stay visible on a light picture */}
          <div className="-ml-2 flex items-center rounded-full bg-black/35 pl-2 lg:ml-0">
            <div role="group" aria-label="Choose a picture" className="flex">
              {SLIDES.map(({ src, label }, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => {
                    setStarted(true);
                    setActive(index);
                  }}
                  aria-label={label}
                  aria-current={index === active}
                  className="group flex h-11 items-center px-2 outline-white"
                >
                  <span
                    className={cn(
                      "h-2.5 rounded-full shadow-sm transition-all",
                      index === active ? "w-7 bg-white" : "w-2.5 bg-white/55 group-hover:bg-white/80",
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setChosen(!playing)}
              aria-label={playing ? "Stop changing pictures" : "Change pictures by themselves"}
              className="flex size-11 items-center justify-center outline-white drop-shadow-sm"
            >
              {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 fill-current" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
