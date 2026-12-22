"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Bike } from "./Bike";
import { photo, creditLine } from "@/lib/photos";
import { ROUTE_LENGTH_KM, altitudeAtKm, passes, points } from "@/lib/route";

const ROUTE = ROUTE_LENGTH_KM;
const ALT_MIN = 1900;
const ALT_MAX = 5400;

/** One photograph per stretch of road, in order. */
const SEGMENTS: { slug: string; from: number; to: number; alt: string }[] = [
  { slug: "manali", from: 0, to: 41, alt: "The Kullu valley below Manali" },
  { slug: "sissu", from: 41, to: 93, alt: "Wildflowers and peaks at Sissu in Lahaul" },
  { slug: "jispa", from: 93, to: 146, alt: "The Bhaga river running past Jispa" },
  { slug: "baralacha", from: 146, to: 179, alt: "The road over Baralacha La" },
  { slug: "sarchu", from: 179, to: 255, alt: "Tent camps on the plain at Sarchu" },
  { slug: "pang", from: 255, to: 321, alt: "Desert ridges near Pang in Ladakh" },
  { slug: "tanglang", from: 321, to: 380, alt: "Rock and snow at Tanglang La" },
  { slug: "leh", from: 380, to: ROUTE, alt: "The rooftops of Leh below the palace" },
];

function placeAt(km: number) {
  let last = points[0];
  for (const p of points) if (p.km <= km) last = p;
  return last;
}

function Hud({ progress }: { progress: MotionValue<number> }) {
  const [state, setState] = useState({ km: 0, alt: 1950, place: "Manali" });

  useMotionValueEvent(progress, "change", (p) => {
    const km = Math.round(Math.min(Math.max(p, 0), 1) * ROUTE);
    setState((prev) => {
      if (prev.km === km) return prev;
      return { km, alt: Math.round(altitudeAtKm(km)), place: placeAt(km).name };
    });
  });

  const high = state.alt > 4000;

  return (
    <div className="pointer-events-none absolute left-4 top-4 z-30 sm:left-8 sm:top-8">
      <div className="eyebrow on-photo mb-2 flex items-center gap-2 text-[0.58rem]">
        <span className="inline-block h-[1px] w-6 bg-[#ffb27a]" />
        NH 3 · Manali to Leh
      </div>
      <div className="flex items-baseline gap-2">
        <span className="num text-[clamp(2.4rem,8vw,5rem)] font-medium leading-none text-white drop-shadow-[0_3px_22px_rgba(6,10,16,0.65)]">
          {String(state.km).padStart(3, "0")}
        </span>
        <span className="num text-[0.65rem] text-white/60">KM</span>
      </div>
      <div className="display mt-1 text-[clamp(1rem,4vw,1.8rem)] text-white drop-shadow-[0_3px_22px_rgba(6,10,16,0.65)]">
        {state.place}
      </div>
      <div className="num mt-1 flex items-baseline gap-2 text-[clamp(0.75rem,2.4vw,0.95rem)]">
        <span className="text-white/75">{state.alt.toLocaleString("en-IN")} m</span>
        {high && <span className="ml-2 text-[0.7em] tracking-[0.16em] text-[#ffd9b8]">THIN AIR</span>}
      </div>
    </div>
  );
}

function PhotoLayer({
  progress,
  slug,
  from,
  to,
  index,
  alt,
}: {
  progress: MotionValue<number>;
  slug: string;
  from: number;
  to: number;
  index: number;
  alt: string;
}) {
  const a = from / ROUTE;
  const b = to / ROUTE;
  const edge = 0.014;

  const opacity = useTransform(
    progress,
    index === 0
      ? [b - edge, b + edge]
      : index === SEGMENTS.length - 1
        ? [a - edge, a + edge]
        : [a - edge, a + edge, b - edge, b + edge],
    index === 0 ? [1, 0] : index === SEGMENTS.length - 1 ? [0, 1] : [0, 1, 1, 0],
  );

  const scale = useTransform(progress, [a, b], [1.16, 1.03]);
  const y = useTransform(progress, [a, b], ["-3%", "3%"]);
  const x = useTransform(progress, [a, b], [index % 2 ? "1.5%" : "-1.5%", index % 2 ? "-1.5%" : "1.5%"]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <motion.div style={{ scale, y, x }} className="absolute inset-0">
        <Image
          src={photo(slug, "full")}
          alt={alt}
          fill
          priority={index < 2}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

export function RideScene() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const [early, setEarly] = useState(true);
  const [callout, setCallout] = useState<{ index: number | null; opacity: number }>({
    index: null,
    opacity: 0,
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const km = Math.min(Math.max(p, 0), 1) * ROUTE;
    setEarly(p < 0.04);
    let index = -1;
    let distance = Infinity;
    passes.forEach((pass, i) => {
      const d = Math.abs(pass.km - km);
      if (d < distance) {
        distance = d;
        index = i;
      }
    });
    const window = 13;
    const raw = distance < window ? 1 - distance / window : 0;
    const opacity = Math.round(raw * 5) / 5;
    setCallout((prev) => (prev.index === index && prev.opacity === opacity ? prev : { index, opacity }));
  });

  // the rider comes forward as the ride goes on
  const bikeScale = useTransform(scrollYProgress, [0, 1], [0.82, 1.28]);
  const bikeX = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const profile = useMemo(() => {
    let d = "";
    for (let km = 0; km <= ROUTE; km += 2) {
      const alt = altitudeAtKm(km);
      const px = (km / ROUTE) * 1000;
      const py = 34 - ((alt - ALT_MIN) / (ALT_MAX - ALT_MIN)) * 30;
      d += `${km === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)} `;
    }
    return d.trim();
  }, []);

  const dotX = useTransform(scrollYProgress, (p) => `${Math.min(Math.max(p, 0), 1) * 100}%`);
  const dotY = useTransform(scrollYProgress, (p) => {
    const alt = altitudeAtKm(Math.min(Math.max(p, 0), 1) * ROUTE);
    return `${((34 - ((alt - ALT_MIN) / (ALT_MAX - ALT_MIN)) * 30) / 38) * 100}%`;
  });

  const pass = callout.index === null ? null : passes[callout.index];
  const calloutScale = useTransform(scrollYProgress, [0, 1], [1.06, 0.94]);

  return (
    <section ref={sectionRef} className="relative h-[420vh] bg-night" aria-label="The ride, in one scroll">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {SEGMENTS.map((s, i) => (
          <PhotoLayer key={s.slug} progress={scrollYProgress} slug={s.slug} from={s.from} to={s.to} index={i} alt={s.alt} />
        ))}

        {/* depth: a vignette that holds the type and the road */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,22,0.55)_0%,rgba(8,14,22,0.1)_28%,rgba(8,14,22,0.05)_55%,rgba(8,14,22,0.55)_82%,rgba(8,14,22,0.9)_100%)]" />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[64%] bg-[linear-gradient(180deg,rgba(8,14,22,0.68)_0%,rgba(8,14,22,0.34)_38%,rgba(8,14,22,0.10)_72%,transparent_100%)]" />

        <Hud progress={scrollYProgress} />

        <div className="pointer-events-none absolute right-4 top-4 z-20 hidden text-right sm:right-8 sm:top-8 sm:block">
          <div className="num text-[0.55rem] tracking-[0.26em] text-white/50">LEH–MANALI HIGHWAY</div>
          <div className="num mt-1 text-[0.55rem] tracking-[0.26em] text-white/30">NH 3 · 428 KM</div>
        </div>

        {/* the pass, coming forward */}
        <motion.div
          style={{ opacity: callout.opacity, scale: calloutScale }}
          className="pointer-events-none absolute bottom-[34%] left-4 z-20 w-[min(34rem,88vw)] origin-left sm:left-8"
        >
          {pass && (
            <div key={pass.id} className="callout-in relative -mx-2 -my-2 px-2 py-2">
              <div className="absolute inset-0 rounded-lg bg-[linear-gradient(100deg,rgba(8,12,18,0.72)_0%,rgba(8,12,18,0.44)_58%,rgba(8,12,18,0.05)_100%)]" />
              <div className="relative">
                <div className="num text-[0.62rem] tracking-[0.26em] text-[#ffd9b8]">
                  PASS {String(passes.indexOf(pass) + 1).padStart(2, "0")} / 04
                </div>
                <div className="display mt-1 text-[clamp(1.9rem,6.6vw,3.6rem)] text-white">
                  {pass.name}
                </div>
                <div className="num mt-1 text-[0.78rem] text-white/80">
                  {pass.altitude.toLocaleString("en-IN")} m · summit
                </div>
                <p className="mt-1.5 max-w-xs text-[0.76rem] leading-relaxed text-white/85">
                  {pass.note}
                </p>
              </div>
            </div>
          )}
        </motion.div>

        {/* the rider */}
        <div className="absolute bottom-[16%] left-[18%] z-10 sm:left-[24%]">
          <motion.div style={{ scale: bikeScale, x: bikeX }} className="origin-bottom">
            <div className="bob">
              <Bike className="w-[clamp(84px,14vw,158px)] drop-shadow-[0_18px_26px_rgba(0,0,0,0.55)]" />
            </div>
          </motion.div>
        </div>

        {/* ground + altitude ribbon */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-[16%] bg-[linear-gradient(180deg,rgba(12,18,26,0.0)_0%,rgba(10,15,22,0.72)_38%,rgba(8,12,18,0.94)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 z-20 flex h-[16%] flex-col justify-start px-4 pt-4 sm:px-8">
          <div className="relative h-9 shrink-0">
            <svg viewBox="0 0 1000 38" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d={profile} stroke="rgba(255,255,255,0.28)" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke" />
              <motion.path
                d={profile}
                stroke="#ffb27a"
                strokeWidth="1.8"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <motion.span
              style={{ left: dotX, top: dotY }}
              className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffb27a] shadow-[0_0_12px_3px_rgba(255,178,122,0.55)]"
            />
          </div>
          <div className="num mt-1 flex justify-between text-[0.5rem] tracking-[0.18em] text-white/45">
            <span>MANALI · 0</span>
            <span>430 · LEH</span>
          </div>
        </div>

        {early && (
          <div className="pointer-events-none absolute bottom-[24%] left-1/2 z-20 -translate-x-1/2 text-center">
            <div className="num text-[0.55rem] tracking-[0.3em] text-white/60">SCROLL TO RIDE</div>
            <div className="mx-auto mt-2 h-7 w-[1px] bg-gradient-to-b from-white/50 to-transparent" />
          </div>
        )}

        <div className="num pointer-events-none absolute bottom-2 right-4 z-20 text-[0.48rem] tracking-[0.12em] text-white/30 sm:right-8">
          PHOTOS {creditLine("highway")}
        </div>
      </div>
    </section>
  );
}
