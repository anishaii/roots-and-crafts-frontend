import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import LoadError from "@/components/LoadError";
import Photo, { isRealPhoto } from "@/components/Photo";
import { getCrafts } from "@/lib/api/craft";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Craft stories",
  description: "Where Nepal's crafts come from, how they are made and who keeps them alive.",
};

export default async function CraftStoriesPage() {
  const crafts = await getCrafts().catch(() => null);
  if (!crafts) return <LoadError>The craft stories</LoadError>;

  return (
    <div className="page-width pt-10 pb-16 lg:pt-14 lg:pb-20">
      <p className="section-label text-crimson">The craft journal</p>
      <h1 className="section-title mt-3">Craft stories</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Where each craft comes from, how it is made, and the people who keep it alive.
      </p>

      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:gap-8">
        {crafts.data.map(({ _id, name, slug, image, place, story }) =>
          story ? (
            <li key={_id}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border">
                <div className="relative aspect-[2/1] overflow-hidden bg-muted">
                  <Photo
                    photo={isRealPhoto(story.photo) ? story.photo : image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 lg:p-6">
                  <p className="section-label text-crimson">{name}</p>
                  <h2 className="block-title mt-1">
                    <Link href={ROUTES.craftStory(slug)} className="after:absolute after:inset-0 after:rounded-lg">
                      {story.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-muted-foreground">{story.intro}</p>
                  <div className="mt-auto flex items-center justify-between pt-4 text-sm">
                    <p className="flex items-center gap-2">
                      <MapPin aria-hidden className="size-4" />
                      {place.name}
                    </p>
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
            </li>
          ) : null,
        )}
      </ul>
    </div>
  );
}
