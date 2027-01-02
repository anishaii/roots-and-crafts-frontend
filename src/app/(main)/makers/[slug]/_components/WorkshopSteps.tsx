import Photo, { isRealPhoto } from "@/components/Photo";
import type { Maker } from "@/types/maker";

// "See how I work". The pictures appear once every step has one. Until then the steps are shown as text.
export default function WorkshopSteps({ steps }: { steps: Maker["workshopSteps"] }) {
  if (steps.length === 0) return null;
  const withPhotos = steps.every((step) => isRealPhoto(step.photo));

  return (
    <section aria-labelledby="workshop-title" className="mt-12 lg:mt-16">
      <p className="section-label text-crimson">Inside the workshop</p>
      <h2 id="workshop-title" className="section-title mt-2">
        See how I work
      </h2>
      <ol className="mt-7 grid gap-4 sm:gap-6 md:grid-cols-3">
        {steps.map(({ title, caption, photo }, index) => (
          <li key={title} className="overflow-hidden rounded-lg border border-border">
            {withPhotos && (
              <div className="relative aspect-[3/2] bg-muted">
                <Photo
                  photo={photo}
                  alt={title}
                  fill
                  sizes="(min-width: 768px) 384px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-5">
              <p aria-hidden className="section-label text-crimson">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-base font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{caption}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
