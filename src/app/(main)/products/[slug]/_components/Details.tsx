import type { ProductDetail } from "@/types/product";

// Size, material and finish, and how to take care of it
export default function Details({ product }: { product: ProductDetail }) {
  const rows = [
    { label: "Size", value: product.size },
    { label: "Material", value: product.material },
    { label: "Finish", value: product.finish },
  ].filter((row) => row.value);

  return (
    <div className="mt-10 grid gap-10 border-y border-border py-10 md:grid-cols-2 lg:gap-14">
      <section aria-labelledby="details-title">
        <h2 id="details-title" className="block-title">
          Details
        </h2>
        <dl className="mt-3">
          {rows.map(({ label, value }) => (
            <div key={label} className="flex border-b border-border py-3 last:border-b-0">
              <dt className="w-28 shrink-0 font-semibold sm:w-44">{label}</dt>
              <dd className="text-muted-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {product.aftercare.length > 0 && (
        <section aria-labelledby="aftercare-title">
          <h2 id="aftercare-title" className="block-title">
            Aftercare instructions
          </h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-muted-foreground">
            {product.aftercare.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
