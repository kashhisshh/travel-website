import { photoCredits } from "@/lib/photos";

const ORDER = [
  "highway",
  "manali",
  "atal",
  "sissu",
  "keylong",
  "jispa",
  "darcha",
  "baralacha",
  "sarchu",
  "gata",
  "pang",
  "more",
  "tanglang",
  "upshi",
  "leh",
  "surajtal",
];

export function PhotoCredits() {
  const used = ORDER.filter((slug) => photoCredits[slug]);
  return (
    <section id="credits" className="border-t border-ice/10 bg-night px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="display text-lg text-ice sm:text-xl">Photographs</h2>
          <span className="num text-[0.6rem] tracking-[0.18em] text-frost/50">WIKIMEDIA COMMONS</span>
        </div>
        <p className="mt-2 max-w-2xl text-[0.75rem] leading-relaxed text-ice/50">
          Every photograph on this site is by another photographer and used under the licence shown.
          Nothing here is stock filler: each one is of the place it is labelled as. If you are one of
          these photographers and would like a change, the credit line is the place to start.
        </p>
        <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {used.map((slug) => {
            const c = photoCredits[slug];
            return (
              <li key={slug} className="text-[0.7rem] leading-relaxed text-ice/55">
                <a
                  href={c.page}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ice/80 underline decoration-ice/20 underline-offset-2 transition hover:decoration-ice/60"
                >
                  {c.title}
                </a>{" "}
                by {c.author},{" "}
                <a
                  href={c.licence_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-ice"
                >
                  {c.licence}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
