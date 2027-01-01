import ArrowLink from "@/components/ArrowLink";
import { ROUTES } from "@/lib/routes";

// "Craft that carries culture forward."
export default function ValuesBand() {
  return (
    <section aria-labelledby="values-title" className="bg-deep-green py-16 text-ivory lg:py-20">
      <div className="page-width grid gap-8 lg:grid-cols-[714fr_486fr] lg:items-center lg:gap-0">
        <div>
          <p className="section-label text-sand">A slower way of making</p>
          <h2 id="values-title" className="section-title mt-3">
            Craft that carries <em className="block">culture forward.</em>
          </h2>
        </div>
        <div>
          <p className="text-base leading-7">
            We connect you directly with Nepal&apos;s master makers. No anonymous supply chains, no rushed production.
            Just honest materials and work with meaning.
          </p>
          <ArrowLink href={ROUTES.howWeWork} className="mt-5">
            How we work
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
