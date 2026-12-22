"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { STOP_PHOTO, creditLine, photo } from "@/lib/photos";
import { points, type RoutePoint } from "@/lib/route";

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
          {featured.map((stop, i) => {
            const slug = STOP_PHOTO[stop.id] ?? "highway";
            return (
              <motion.article
                key={stop.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.06 }}
                className="card group overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-night">
                  <Image
                    src={photo(slug, "card")}
                    alt={stop.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
                    <span className="chip bg-white/85 backdrop-blur">
                      <span className="text-ember">{String(stop.km).padStart(3, "0")}</span> km
                    </span>
                    <span className="chip bg-white/75 backdrop-blur">{KIND_LABEL[stop.kind]}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="display text-[1.35rem] text-ice">{stop.name}</h3>
                    <span className="num text-xs text-frost/80">{stop.altitude.toLocaleString("en-IN")} m</span>
                  </div>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ice/60">{stop.note}</p>
                  <p className="num mt-3 text-[0.55rem] tracking-[0.06em] text-ice/30">
                    Photo: {creditLine(slug)}
                  </p>
                </div>
              </motion.article>
            );
          })}

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="card relative overflow-hidden sm:col-span-2 lg:col-span-3"
          >
            <div className="grid gap-0 sm:grid-cols-[1.1fr_1fr]">
              <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto sm:min-h-[280px]">
                <Image
                  src={photo("leh", "card")}
                  alt="Leh"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <span className="chip w-fit">
                  <span className="text-ember">430</span> km · the end
                </span>
                <h3 className="display mt-4 text-[clamp(2rem,6vw,3.4rem)] text-ice">Leh</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ice/65">{leh.note}</p>
                <p className="num mt-3 text-[0.55rem] tracking-[0.06em] text-ice/30">
                  Photo: {creditLine("leh")}
                </p>
                <Link
                  href="/planner?days=8"
                  className="group mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-ember px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ember/90"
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
        </div>
      </div>
    </section>
  );
}
