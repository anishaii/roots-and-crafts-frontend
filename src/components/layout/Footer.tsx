import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: ROUTES.catalogue, label: "Catalogue" },
      { href: "/#shop-by-craft", label: "Shop by craft" },
      { href: "/#popular-crafts", label: "Popular crafts" },
    ],
  },
  {
    title: "About",
    links: [
      { href: ROUTES.ourStory, label: "Our Story" },
      { href: ROUTES.craftStories, label: "Craft Stories" },
      { href: ROUTES.howWeWork, label: "How we work" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: ROUTES.contact, label: "Contact" },
      { href: ROUTES.delivery, label: "Delivery" },
      { href: ROUTES.returns, label: "Returns" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-deep-green text-ivory">
      <div className="page-width pt-12 pb-6">
        <div className="grid grid-cols-3 gap-x-4 gap-y-10 text-sm lg:grid-cols-[486fr_214fr_214fr_214fr]">
          <div className="col-span-full flex items-start gap-4 lg:col-span-1">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-md bg-ivory">
              <Image src="/images/logo-footer.png" alt="Roots & Crafts" width={116} height={117} className="w-[85%]" />
            </div>
            <p className="pt-2">
              Thoughtfully made in Nepal.
              <br />
              Shared with the world.
            </p>
          </div>
          {COLUMNS.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="font-semibold text-sand">{title}</h2>
              <ul className="mt-1.5">
                {links.map(({ href, label }) => (
                  <li key={label}>
                    <Link href={href} className="inline-block py-1 underline-offset-4 hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-10 border-t border-ivory/25 pt-5 text-xs">© {new Date().getFullYear()} Roots & Crafts</p>
      </div>
    </footer>
  );
}
