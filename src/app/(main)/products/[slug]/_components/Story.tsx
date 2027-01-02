import ArrowLink from "@/components/ArrowLink";
import Photo from "@/components/Photo";
import { ROUTES } from "@/lib/routes";
import type { ProductDetail } from "@/types/product";

// "Who made it" and "Where it comes from"
export default function Story({ product: { maker, craft, originText } }: { product: ProductDetail }) {
  return (
    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:mt-16 lg:gap-14">
      <section aria-labelledby="maker-title">
        <h2 id="maker-title" className="block-title">
          Who made it
        </h2>
        <div className="mt-4 flex gap-4">
          <Photo
            photo={maker.photo}
            alt=""
            width={96}
            height={96}
            className="size-24 shrink-0 rounded-full object-cover"
          />
          <div>
            <p className="text-base font-semibold">{maker.name}</p>
            <p className="text-sm text-muted-foreground">
              {maker.village === maker.region ? maker.village : `${maker.village}, ${maker.region}`}
            </p>
            <blockquote className="mt-2 text-muted-foreground">“{maker.intro}”</blockquote>
            <ArrowLink href={ROUTES.maker(maker.slug)} className="mt-3 border-b-0 text-crimson">
              See maker
            </ArrowLink>
          </div>
        </div>
      </section>

      {originText && (
        <section aria-labelledby="origin-title" className="rounded-lg bg-muted p-5 lg:p-6">
          <h2 id="origin-title" className="block-title">
            Where it comes from
          </h2>
          <p className="mt-3 text-muted-foreground">{originText}</p>
          {craft.story && (
            <ArrowLink href={ROUTES.craftStory(craft.slug)} className="mt-3 border-b-0 text-crimson">
              Read craft story
            </ArrowLink>
          )}
        </section>
      )}
    </div>
  );
}
