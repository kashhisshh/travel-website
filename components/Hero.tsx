"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { photo, creditLine } from "@/lib/photos";
import { ROUTE_LENGTH_KM, passes } from "@/lib/route";

const stats = [
  { label: "Distance", value: `${ROUTE_LENGTH_KM} km` },
  { label: "Passes", value: "4" },
  { label: "Highest", value: "5,328 m" },
  { label: "Days", value: "6 to 10" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.5]);

  return (
    <div ref={ref}>
      <section className="relative flex h-[100svh] min-h-[620px] flex-col overflow-hidden bg-ink">
        <div className="relative min-h-[240px] flex-1 overflow-hidden">
          <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
            <Image
              src={photo("highway", "full")}
              alt="The Leh-Manali highway following the Chandra river through Lahaul"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,22,0.55)_0%,rgba(8,14,22,0.12)_32%,rgba(8,14,22,0.25)_62%,rgba(8,14,22,0.82)_100%)]" />

          <motion.div
            style={{ y: copyY, opacity: fade }}
            className="absolute inset-x-0 bottom-0 z-20 px-4 pb-5 sm:px-8 sm:pb-7"
          >
            <div className="eyebrow on-photo mb-2 flex items-center gap-3">
              <span className="inline-block h-[1px] w-8 bg-ember" />
              NH 3 · a ride you can scroll
            </div>
            <h1 className="display text-[clamp(2.6rem,12vw,7.5rem)] text-white drop-shadow-[0_4px_30px_rgba(6,10,16,0.6)]">
              Manali <span className="text-[#ffb27a]">→</span> Leh
            </h1>
            <p className="balance mt-2 max-w-xl text-[0.9rem] leading-relaxed text-white/85 sm:text-base">
              {ROUTE_LENGTH_KM} km across four passes, on the one road that only opens for half the year.
            </p>
          </motion.div>

          <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 pt-5 sm:px-8 sm:pt-7">
            <div className="num text-[0.62rem] tracking-[0.28em] text-white/85">NH 3</div>
            <div className="num hidden text-[0.62rem] tracking-[0.28em] text-white/60 sm:block">
              HIMACHAL PRADESH → LADAKH
            </div>
            <div className="num text-[0.62rem] tracking-[0.28em] text-[#ffd9b8]">OPEN MAY – NOV</div>
          </div>

          <div className="num absolute bottom-2 right-4 z-20 text-[0.5rem] tracking-[0.14em] text-white/45 sm:right-8">
            PHOTO {creditLine("highway")}
          </div>
        </div>

        {/* type panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 shrink-0 border-t border-ice/15 bg-ink px-4 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-7"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="grid w-full max-w-lg grid-cols-4 gap-x-3 gap-y-2">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="num text-[clamp(0.85rem,3vw,1.3rem)] text-ice">{s.value}</div>
                  <div className="eyebrow mt-1 text-[0.5rem]">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Link
                href="/planner"
                className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ice px-5 py-3 text-sm font-medium text-ink transition hover:bg-ice/90 sm:flex-none"
              >
                Plan the ride
                <span className="transition group-hover:translate-x-0.5">→</span>
              </Link>
              <a
                href="#stops"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ice/25 px-5 py-3 text-sm text-ice/80 transition hover:border-ice/50 hover:text-ice sm:flex-none"
              >
                See the stops
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* pass strip */}
      <div className="border-y border-ice/15 bg-night">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-2 px-4 py-3 sm:px-8">
          {passes.map((p, i) => (
            <div key={p.id} className="flex items-center gap-2">
              <span className="num text-[0.55rem] text-ember">{String(i + 1).padStart(2, "0")}</span>
              <span className="num text-[0.62rem] tracking-[0.16em] text-ice/75">{p.name.toUpperCase()}</span>
              <span className="num text-[0.58rem] text-frost/60">{p.altitude.toLocaleString("en-IN")} m</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
