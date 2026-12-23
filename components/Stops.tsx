"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { StopPoster } from "./Ridges";
import { points, type RoutePoint } from "@/lib/route";
import { stopPhotos } from "@/lib/photos";

const FEATURED = [
  "sissu",
  "keylong",
  "jispa",
  "darcha",
  "zingzingbar",
  "baralacha",
  "sarchu",
  "pang",
  "tanglang-la",
];

const KIND_LABEL: Record<RoutePoint["kind"], string> = {
  town: "Town",
  village: "Village",
  camp: "Camp",
  pass: "Pass",
  landmark: "Landmark",
};

/**
 * The photograph for a stop. Falls back to the drawn poster only if a stop has
 * no photograph, so the grid never shows a gap.
 */
function StopImage({
  id,
  sizes,
  seed,
  altitude,
  kind,
}: {
  id: string;
  sizes: string;
  seed: number;
  altitude: number;
  kind: RoutePoint["kind"];
}) {
  const photo = stopPhotos[id];
  if (!photo) return <StopPoster seed={seed} alt={altitude} kind={kind} />;
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      placeholder="blur"
      blurDataURL={photo.blurDataURL}
      className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.04]"
    />
  );
}

/** Author and licence, linked back to the Commons file page. */
function PhotoCredit({ id, className = "" }: { id: string; className?: string }) {
  const photo = stopPhotos[id];
  if (!photo) return null;
  return (
    <p className={`text-[0.6rem] leading-relaxed text-ice/35 ${className}`}>
      Photo:{" "}
      <a
        href={photo.source}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-ice/20 underline-offset-2 transition hover:text-ice/60"
      >
        {photo.author}
      </a>
      {" · "}
      <a
        href={photo.licenseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-ice/20 underline-offset-2 transition hover:text-ice/60"
      >
        {photo.license}
      </a>
    </p>
  );
}

export function Stops() {
  const featured = FEATURED.map((id) => points.find((p) => p.id === id)!).filter(Boolean);
  const leh = points.find((p) => p.id === "leh")!;

  return (
    <section id="stops" className="relative bg-ink px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 border-b border-ice/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="eyebrow mb-3 flex items-center gap-3">
              <span className="inline-block h-[1px] w-8 bg-ember" />
              The stops
            </div>
            <h2 className="display max-w-2xl text-[clamp(1.8rem,4.6vw,3.1rem)] leading-[0.98] text-ice">
              Where the road makes you stop
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ice/60">
            Nine places worth getting off the bike for, in the order you reach them. Every distance and
            altitude here is from the highway&apos;s published route table, not from memory.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((stop, i) => (
            <motion.article
              key={stop.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.06 }}
              className="card group overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-night">
                <StopImage
                  id={stop.id}
                  seed={i * 97 + 13}
                  altitude={stop.altitude}
                  kind={stop.kind}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/45 to-transparent" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
                  <span className="chip bg-ink/80 shadow-sm backdrop-blur">
                    <span className="text-ember">{String(stop.km).padStart(3, "0")}</span> km
                  </span>
                  <span className="chip bg-ink/70 shadow-sm backdrop-blur">{KIND_LABEL[stop.kind]}</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="display text-[1.35rem] text-ice">{stop.name}</h3>
                  <span className="num text-xs text-frost/80">{stop.altitude.toLocaleString("en-IN")} m</span>
                </div>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ice/60">{stop.note}</p>
                <PhotoCredit id={stop.id} className="mt-3" />
              </div>
            </motion.article>
          ))}

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="card relative overflow-hidden sm:col-span-2 lg:col-span-3"
          >
            <div className="grid gap-0 sm:grid-cols-[1.1fr_1fr]">
              <div className="relative aspect-[16/9] bg-night sm:aspect-auto">
                <StopImage
                  id={leh.id}
                  seed={991}
                  altitude={leh.altitude}
                  kind={leh.kind}
                  sizes="(min-width: 640px) 55vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/60 sm:to-ink/25" />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <span className="chip w-fit bg-ink/60">
                  <span className="text-ember">430</span> km · the end
                </span>
                <h3 className="display mt-4 text-[clamp(2rem,6vw,3.4rem)] text-ice">Leh</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ice/65">{leh.note}</p>
                <PhotoCredit id={leh.id} className="mt-2" />
                <Link
                  href="/planner?days=8"
                  className="group mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-ember px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-sun"
                >
                  Plan the ride to get here
                  <span className="transition group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </div>
          </motion.article>
        </div>

        {/* full table */}
        <div className="mt-16">
          <div className="flex items-baseline justify-between gap-4 border-b border-ice/10 pb-3">
            <h3 className="display text-lg text-ice sm:text-xl">Every stop, in order</h3>
            <span className="num text-[0.6rem] tracking-[0.18em] text-frost/50">KM FROM MANALI</span>
          </div>
          <table className="w-full border-collapse text-left">
            <tbody>
              {points.map((p) => (
                <tr key={p.id} className="border-b border-ice/[0.06]">
                  <td className="py-2.5 pr-3 text-[0.85rem] text-ice/85">{p.name}</td>
                  <td className="num py-2.5 pr-3 text-right text-[0.78rem] text-frost/80 sm:text-left">
                    {p.km.toFixed(p.km % 1 ? 1 : 0)}
                  </td>
                  <td className="num hidden py-2.5 pr-3 text-[0.78rem] text-frost/60 sm:table-cell">
                    {p.altitude.toLocaleString("en-IN")} m{p.approximate ? "*" : ""}
                  </td>
                  <td className="hidden py-2.5 text-right text-[0.7rem] uppercase tracking-[0.12em] text-ice/35 sm:table-cell">
                    {KIND_LABEL[p.kind]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[0.7rem] text-ice/35">
            * Altitude or distance is approximate in the source. Baralacha La is given as 4,850 m in the
            highway&apos;s route table and commonly cited as 4,890 m; Lachulung La appears as 5,065 m, 5,059 m
            and 5,079 m across sources.
          </p>

          <div className="mt-12 border-t border-ice/10 pt-6">
            <p className="num text-[0.58rem] tracking-[0.18em] text-ice/45">PHOTOGRAPHS</p>
            <p className="mt-2 max-w-2xl text-[0.72rem] leading-relaxed text-ice/45">
              Ten of these stops have a photograph. Each one is of that place: the files were picked from
              Wikimedia Commons around the stop&apos;s own coordinates, not from a generic Himalayan set.
              Every one is Creative Commons licensed, credited under its photograph, and listed here with
              its author. The ride scene above is drawn, not photographed.
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {[...featured, leh].map((stop) => {
                const photo = stopPhotos[stop.id];
                if (!photo) return null;
                return (
                  <li
                    key={stop.id}
                    className="text-[0.7rem] leading-relaxed text-ice/40"
                  >
                    <span className="text-ice/70">{stop.name}</span>
                    {". "}
                    <a
                      href={photo.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-ice/15 underline-offset-2 transition hover:text-ice/70"
                    >
                      {photo.title}
                    </a>
                    {", "}
                    {photo.author}
                    {", "}
                    <a
                      href={photo.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-ice/15 underline-offset-2 transition hover:text-ice/70"
                    >
                      {photo.license}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
