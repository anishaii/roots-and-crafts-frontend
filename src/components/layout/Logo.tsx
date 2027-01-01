import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

// The picture is public/images/logo.png. "unoptimized": it is a small file, and a new one shows up at once.
export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href={ROUTES.home}
      aria-label="Roots & Crafts home"
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <Image
        src="/images/logo.png"
        alt=""
        width={59}
        height={71}
        unoptimized
        loading="eager"
        className="h-10 w-auto sm:h-12"
      />
      <span>
        <span className="block font-heading text-lg leading-6 font-semibold whitespace-nowrap sm:text-xl">
          Roots & Crafts
        </span>
        <span className="block text-[10px] leading-[14px] font-semibold tracking-[0.1em] whitespace-nowrap text-crimson uppercase">
          Handmade in Nepal
        </span>
      </span>
    </Link>
  );
}
