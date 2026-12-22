"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Ridge } from "./Ridges";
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

  const farY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const nearY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  return (
    <div ref={ref}>
      <section className="relative flex h-[100svh] min-h-[620px] flex-col overflow-hidden bg-ink">
        {/* the artwork sits above a solid type panel, like a travel poster */}
        <div className="grain relative min-h-[220px] flex-1 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#4d8fbe_0%,#79afd1_26%,#a6cbdd_52%,#cfdfd8_74%,#f0e2c6_92%,#f7e2c0_100%)]" />

          <div className="absolute inset-x-0 top-0 h-[62%]">
            {Array.from({ length: 26 }).map((_, i) => {
              const left = (i * 41) % 100;
              const top = (i * 57) % 92;
              return (
                <span
                  key={i}
                  className="twinkle absolute rounded-full bg-white/60"
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    width: i % 7 === 0 ? 2 : 1.2,
                    height: i % 7 === 0 ? 2 : 1.2,
                    opacity: 0.2 + ((i * 13) % 30) / 100,
                    animationDelay: `${(i % 9) * 0.7}s`,
                  }}
                />
              );
            })}
          </div>

          {/* sun */}
          <div className="drift pointer-events-none absolute left-[72%] top-[36%] h-[42vh] w-[42vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,240,206,0.85),rgba(255,206,150,0.28)_42%,transparent_68%)]" />
          <div className="pointer-events-none absolute left-[72%] top-[36%] h-[7vh] w-[7vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fffaf0] blur-[1px]" />

          {/* ridges */}
          <motion.div style={{ y: farY }} className="absolute inset-x-0 bottom-0 h-[78%]">
            <Ridge
              id="hero-far"
              spec={{ seed: 33, peaks: 6, width: 1200, height: 0.58, base: 0.16, jag: 0.05 }}
              fill="#8fb0c6"
              snow={0.42}
              className="h-full w-full"
            />
          </motion.div>
          <motion.div style={{ y: midY }} className="absolute inset-x-0 bottom-0 h-[56%]">
            <Ridge
              id="hero-mid"
              spec={{ seed: 812, peaks: 5, width: 1200, height: 0.5, base: 0.08, jag: 0.08 }}
              fill="#5d7d70"
              snow={0.12}
              className="h-full w-full"
            />
          </motion.div>
          <motion.div style={{ y: nearY }} className="absolute inset-x-0 bottom-0 h-[31%]">
            <Ridge
              id="hero-near"
              spec={{ seed: 5501, peaks: 7, width: 1200, height: 0.38, base: 0.0, jag: 0.1 }}
              fill="#2f453b"
              className="h-full w-full"
            />
          </motion.div>

          {/* top bar */}
          <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 pt-5 sm:px-8 sm:pt-7">
            <div className="num text-[0.62rem] tracking-[0.28em] text-ice/80">NH 3</div>
            <div className="num hidden text-[0.62rem] tracking-[0.28em] text-ice/55 sm:block">
              HIMACHAL PRADESH → LADAKH
            </div>
            <div className="num text-[0.62rem] tracking-[0.28em] text-ember">OPEN MAY – NOV</div>
          </div>
        </div>

        {/* type panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 shrink-0 border-t border-ice/15 bg-ink px-4 pb-6 pt-6 sm:px-8 sm:pb-8 sm:pt-7"
        >
          <div className="eyebrow mb-3 flex items-center gap-3">
            <span className="inline-block h-[1px] w-8 bg-ember" />
            A ride you can scroll, and a plan you can take
          </div>
          <h1 className="display text-[clamp(2.5rem,11.5vw,7rem)] text-ice">
            Manali <span className="text-ember">→</span> Leh
          </h1>
          <p className="balance mt-3 max-w-xl text-[0.92rem] leading-relaxed text-ice/70">
            {ROUTE_LENGTH_KM} km across four passes, on the one road that only opens for half the year.
            Ride it as you scroll, then pick a number of days and get the plan.
          </p>

          <div className="mt-5 flex flex-col gap-4 sm:mt-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="grid w-full max-w-lg grid-cols-4 gap-x-3 gap-y-2 border-t border-ice/15 pt-3">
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
