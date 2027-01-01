"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/routes";

const PICTURES = {
  login: {
    src: "/images/login.jpeg",
    alt: "A woman weaving patterned cloth on a wooden loom",
    caption: "In the studio with Pema Shrestha · Patan, Nepal",
  },
  register: {
    src: "/images/sign-up.jpeg",
    alt: "A man weaving a bamboo basket outside his house",
    caption: null, // add the maker's name and place here to show them under the quote
  },
};

export default function AuthPicture() {
  const { src, alt, caption } = PICTURES[usePathname().startsWith(ROUTES.register) ? "register" : "login"];
  return (
    <aside className="relative h-44 overflow-hidden bg-umber sm:h-60 lg:sticky lg:top-0 lg:h-screen">
      <div className="absolute inset-0">
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          preload
          quality={85}
          sizes="(min-width: 1024px) 54vw, 100vw"
          className="object-cover object-[50%_35%] lg:object-center"
        />
      </div>
      <div className="absolute inset-0 hidden bg-linear-to-t from-umber/90 via-umber/40 via-30% to-transparent to-50% lg:block" />
      <div className="absolute bottom-8 left-8 hidden max-w-[420px] pr-8 text-white lg:block">
        <p className="section-label tracking-[0.14em]">From the workshop</p>
        <p className="curly mt-2 font-heading text-4xl leading-[1.25] italic">
          Tradition lives in what we make by hand.
        </p>
        {caption && <p className="mt-4 text-sm">{caption}</p>}
      </div>
    </aside>
  );
}
