const PROMISES = [
  { title: "Made by hand", text: "Every piece carries the mark of its maker, never a factory line." },
  { title: "Fair from the start", text: "Artisans set their own prices. Your purchase sustains skill and community." },
  { title: "Rooted in Nepal", text: "Materials, motifs and methods are connected to a place and a story." },
];

// "Why buy here?"
export default function PromiseSection() {
  return (
    <section aria-labelledby="promise-title" className="pt-16 pb-14 lg:pt-20">
      <div className="page-width">
        <div className="text-center">
          <p className="section-label text-crimson">Our promise</p>
          <h2 id="promise-title" className="section-title mt-3">
            Why buy here?
          </h2>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6 lg:mt-8">
          {PROMISES.map(({ title, text }, index) => (
            <li key={title} className="rounded-lg bg-sand p-5 lg:p-6">
              <p aria-hidden className="text-xs font-semibold tracking-[0.1em]">
                0{index + 1}
              </p>
              <h3 className="mt-2 text-base font-semibold">{title}</h3>
              <p className="mt-1 text-sm">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
