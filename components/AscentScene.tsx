"use client";

import { useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { BikeClimb } from "./BikeClimb";
import { creditLine, photo } from "@/lib/photos";
import { ROUTE_LENGTH_KM, altitudeAtKm, passes, points } from "@/lib/route";

const ROUTE = ROUTE_LENGTH_KM;
const ALT_MIN = 1900;
const ALT_MAX = 5400;

type Plate = { slug: string; size: "small" | "card" };

/**
 * Each flanking mass is a column of whole photographs. The column is taller than
 * the screen and travels downward as you scroll, so the range you are in exits
 * at the bottom and the next one comes in from above. Top of the column is Leh,
 * bottom is Manali, so the climb reads in route order.
 */
const LEFT_PLATES: Plate[] = [
  { slug: "leh", size: "card" },
  { slug: "upshi", size: "card" },
  { slug: "tanglang", size: "card" },
  { slug: "pang", size: "card" },
  { slug: "sarchu", size: "card" },
  { slug: "baralacha", size: "card" },
  { slug: "jispa", size: "card" },
  { slug: "manali", size: "card" },
];

const RIGHT_PLATES: Plate[] = [
  { slug: "highway", size: "card" },
  { slug: "more", size: "card" },
  { slug: "gata", size: "card" },
  { slug: "surajtal", size: "card" },
  { slug: "darcha", size: "card" },
  { slug: "keylong", size: "card" },
  { slug: "sissu", size: "card" },
  { slug: "atal", size: "card" },
];

/** The range seen through the corridor between the two near masses. */
const FAR_PLATES: Plate[] = [
  { slug: "tanglang", size: "small" },
  { slug: "pang", size: "small" },
  { slug: "baralacha", size: "small" },
  { slug: "sissu", size: "small" },
];

const softEdge =
  "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 24%, #000 76%, rgba(0,0,0,0) 100%)";

/** Left and right masses fade into the haze at the corridor instead of ending on a line. */
const CORRIDOR_MASK =
  "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 26%, #000 44%, #000 56%, rgba(0,0,0,0.85) 74%, rgba(0,0,0,0) 100%)";

function PlateArt({ plate, tint }: { plate: Plate; tint: string }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ maskImage: softEdge, WebkitMaskImage: softEdge }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo(plate.slug, plate.size)}
        alt=""
        className="h-full w-full object-cover"
        loading="eager"
        decoding="async"
      />
      <div className="absolute inset-0" style={{ background: tint }} />
    </div>
  );
}

function Mass({
  side,
  progress,
  plates,
  plateVh,
  tint,
  speed,
  reduced,
}: {
  side: "left" | "right";
  progress: MotionValue<number>;
  plates: Plate[];
  plateVh: number;
  tint: string;
  /** Relative rate: the two masses drift against each other so the road reads as winding. */
  speed: number;
  reduced: boolean;
}) {
  const columnVh = plateVh * plates.length;
  const travel = columnVh - 100;
  const y = useTransform(progress, [0, 1], ["0vh", `${travel * speed}vh`]);
  const x = useTransform(progress, (p) =>
    `${Math.sin(p * Math.PI * 2.1 + (side === "left" ? 0 : Math.PI)) * 1.6}vw`
  );
  return (
    <div
      className={`absolute inset-y-0 z-10 w-[58%] overflow-hidden ${
        side === "left" ? "left-0 mass-mask-l" : "right-0 mass-mask-r"
      }`}
    >
      <motion.div
        style={reduced ? { height: `${columnVh}vh` } : { height: `${columnVh}vh`, y, x }}
        className="absolute inset-x-0 bottom-0"
      >
        {plates.map((plate, i) => (
          <div
            key={plate.slug}
            className="absolute inset-x-0"
            style={{
              top: `calc(${(i * 100) / plates.length}% - ${16 / plates.length}%)`,
              height: `calc(${132 / plates.length}%)`,
            }}
          >
            <PlateArt plate={plate} tint={tint} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function FarRange({
  progress,
  reduced,
}: {
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const columnVh = 88 * FAR_PLATES.length;
  const y = useTransform(progress, [0, 1], ["0vh", `${(columnVh - 100) * 0.3}vh`]);

  return (
    <div
      className="absolute inset-y-0 left-0 z-0 w-full"
      style={{ maskImage: CORRIDOR_MASK, WebkitMaskImage: CORRIDOR_MASK }}
    >
      <motion.div
        style={reduced ? { height: `${columnVh}vh` } : { height: `${columnVh}vh`, y }}
        className="absolute inset-x-0 bottom-0"
      >
        {FAR_PLATES.map((plate, i) => (
          <div
            key={plate.slug}
            className="absolute inset-x-0"
            style={{
              top: `calc(${(i * 100) / FAR_PLATES.length}% - ${16 / FAR_PLATES.length}%)`,
              height: `calc(${132 / FAR_PLATES.length}%)`,
            }}
          >
            <PlateArt plate={plate} tint="rgba(158, 186, 208, 0.34)" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function Hud({ progress }: { progress: MotionValue<number> }) {
  const [state, setState] = useState({ km: 0, alt: 1950, place: "Manali" });

  useMotionValueEvent(progress, "change", (p) => {
    const km = Math.round(Math.min(Math.max(p, 0), 1) * ROUTE);
    setState((prev) => {
      if (prev.km === km) return prev;
      let last = points[0];
      for (const stop of points) if (stop.km <= km) last = stop;
      return { km, alt: Math.round(altitudeAtKm(km)), place: last.name };
    });
  });

  return (
    <div className="pointer-events-none absolute left-4 top-4 z-30 sm:left-8 sm:top-8">
      <div className="eyebrow on-photo mb-2 flex items-center gap-2 text-[0.58rem]">
        <span className="inline-block h-[1px] w-6 bg-[#ffb27a]" />
        Climbing to Leh
      </div>
      <div className="flex items-baseline gap-2">
        <span className="num text-[clamp(2.2rem,7.6vw,4.6rem)] font-medium leading-none text-white drop-shadow-[0_3px_22px_rgba(6,10,16,0.75)]">
          {state.alt.toLocaleString("en-IN")}
        </span>
        <span className="num text-[0.65rem] text-white/65">M</span>
      </div>
      <div className="display mt-1 text-[clamp(0.95rem,3.6vw,1.6rem)] text-white drop-shadow-[0_3px_22px_rgba(6,10,16,0.75)]">
        {state.place}
      </div>
      <div className="num mt-1 text-[0.72rem] text-white/75">
        {state.km} km from Manali{state.alt > 4000 ? " · thin air" : ""}
      </div>
    </div>
  );
}

export function AscentScene() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const [callout, setCallout] = useState<{ index: number | null; opacity: number }>({ index: null, opacity: 0 });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const km = Math.min(Math.max(p, 0), 1) * ROUTE;
    let index = -1;
    let best = Infinity;
    passes.forEach((pass, i) => {
      const d = Math.abs(pass.km - km);
      if (d < best) {
        best = d;
        index = i;
      }
    });
    const window = 11;
    const raw = best < window ? 1 - best / window : 0;
    const opacity = Math.round(raw * 5) / 5;
    setCallout((prev) => (prev.index === index && prev.opacity === opacity ? prev : { index, opacity }));
  });

  const pass = callout.index === null ? null : passes[callout.index];
  const calloutScale = useTransform(scrollYProgress, [0, 1], [1.03, 0.98]);
  const lean = useTransform(scrollYProgress, (p) => Math.sin(p * Math.PI * 13) * 5);
  const bob = useTransform(scrollYProgress, (p) => Math.sin(p * Math.PI * 26) * 1.6);
  const dash = useTransform(scrollYProgress, (p) => -(p * 3400));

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

  return (
    <section
      ref={sectionRef}
      className="relative h-[520vh] bg-[#0b1420]"
      aria-label="The climb from Manali to Leh, in one scroll"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* sky */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0c1828_0%,#1d3d59_26%,#5486ac_56%,#a7c4d4_80%,#d6ded7_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_60%_at_70%_72%,rgba(255,214,160,0.22)_0%,rgba(255,214,160,0)_62%)]" />

        {/* the range you can see between the two near masses */}
        <FarRange progress={scrollYProgress} reduced={reduced} />

        {/* mountains on the left and on the right, sliding down as you climb */}
        <Mass
          side="left"
          progress={scrollYProgress}
          plates={LEFT_PLATES}
          plateVh={92}
          tint="rgba(30, 48, 62, 0.12)"
          speed={1}
          reduced={reduced}
        />
        <Mass
          side="right"
          progress={scrollYProgress}
          plates={RIGHT_PLATES}
          plateVh={92}
          tint="rgba(52, 44, 34, 0.14)"
          speed={0.88}
          reduced={reduced}
        />

        {/* haze in the corridor, so the road sits in the gap between the masses */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(190,214,232,0)_0%,rgba(190,214,232,0.1)_44%,rgba(214,228,236,0.14)_50%,rgba(190,214,232,0.1)_56%,rgba(190,214,232,0)_100%)] mix-blend-screen" />

        {/* the road between them */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[22svh]">
          <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#35373c" />
                <stop offset="45%" stopColor="#212327" />
                <stop offset="100%" stopColor="#111316" />
              </linearGradient>
            </defs>
            <path d="M 0 118 L 1200 34 L 1200 128 L 0 190 Z" fill="url(#asphalt)" />
            <path d="M 0 118 L 1200 34" stroke="rgba(255,242,220,0.45)" strokeWidth="2.5" />
            <path d="M 0 190 L 1200 128" stroke="rgba(255,242,220,0.12)" strokeWidth="2" />
            <motion.path
              d="M 0 154 L 1200 81"
              stroke="rgba(255,206,150,0.6)"
              strokeWidth="3"
              strokeDasharray="30 38"
              style={reduced ? undefined : { strokeDashoffset: dash }}
            />
          </svg>
        </div>

        {/* the rider, between the masses */}
        <div className="absolute bottom-[9svh] left-[34%] z-30 sm:left-[38%]">
          <div style={{ transform: "rotate(-4deg)" }}>
            <motion.div style={reduced ? undefined : { rotate: lean, y: bob }} className="origin-bottom">
              <BikeClimb
                reduced={reduced}
                className="w-[clamp(132px,19vw,214px)] drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)]"
              />
            </motion.div>
          </div>
        </div>

        {/* depth: keeps the type readable */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[50%] bg-[linear-gradient(180deg,rgba(6,12,20,0.62)_0%,rgba(6,12,20,0.24)_44%,rgba(6,12,20,0.04)_78%,transparent_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[24%] bg-[linear-gradient(0deg,rgba(6,10,16,0.86)_0%,rgba(6,10,16,0.3)_58%,transparent_100%)]" />

        <Hud progress={scrollYProgress} />

        <div className="pointer-events-none absolute right-4 top-4 z-30 hidden text-right sm:right-8 sm:top-8 sm:block">
          <div className="num text-[0.55rem] tracking-[0.26em] text-white/55">LEH–MANALI HIGHWAY</div>
          <div className="num mt-1 text-[0.55rem] tracking-[0.26em] text-white/35">NH 3 · 428 KM · 4 PASSES</div>
        </div>

        {/* the pass you are crossing */}
        <motion.div
          style={{ opacity: callout.opacity, scale: calloutScale }}
          className="pointer-events-none absolute bottom-[46%] left-4 z-30 w-[min(30rem,86vw)] origin-left sm:left-8"
        >
          {pass && (
            <div key={pass.id} className="callout-in relative -mx-2 -my-2 px-2 py-2">
              <div className="absolute inset-0 rounded-lg bg-[linear-gradient(100deg,rgba(6,10,18,0.74)_0%,rgba(6,10,18,0.46)_58%,rgba(6,10,18,0.04)_100%)]" />
              <div className="relative">
                <div className="num text-[0.6rem] tracking-[0.26em] text-[#ffd9b8]">
                  PASS {String(passes.indexOf(pass) + 1).padStart(2, "0")} / 04
                </div>
                <div className="display mt-1 text-[clamp(1.7rem,6vw,3.2rem)] text-white">{pass.name}</div>
                <div className="num mt-1 text-[0.76rem] text-white/80">
                  {pass.altitude.toLocaleString("en-IN")} m · summit
                </div>
                <p className="mt-1.5 max-w-xs text-[0.75rem] leading-relaxed text-white/85">{pass.note}</p>
              </div>
            </div>
          )}
        </motion.div>

        {/* altitude ribbon */}
        <div className="absolute inset-x-0 bottom-0 z-30 px-4 pb-3 pt-6 sm:px-8">
          <div className="relative h-9">
            <svg viewBox="0 0 1000 38" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d={profile} stroke="rgba(255,255,255,0.26)" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke" />
              <motion.path
                d={profile}
                stroke="#ffb27a"
                strokeWidth="1.8"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={reduced ? undefined : { pathLength: scrollYProgress }}
              />
            </svg>
            <motion.div
              style={reduced ? { left: "0%" } : { left: dotX, top: dotY }}
              className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffb27a] shadow-[0_0_12px_3px_rgba(255,178,122,0.55)]"
            />
          </div>
          <div className="num mt-1 flex justify-between text-[0.5rem] tracking-[0.18em] text-white/45">
            <span>MANALI · 1,950 M</span>
            <span>LEH · 3,500 M</span>
          </div>
        </div>

        <div className="num pointer-events-none absolute bottom-14 right-4 z-30 hidden text-[0.46rem] tracking-[0.12em] text-white/25 sm:right-8 sm:block">
          PHOTOS {creditLine("highway")} AND OTHERS · CREDITS BELOW
        </div>
      </div>
    </section>
  );
}
