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

/** Where the road meets the sky, as a fraction of the stage height. */
const HORIZON = 0.34;
/** How fast distance compresses. Bigger = the road feels longer. */
const DEPTH = 0.07;
/** Road edge at the horizon and at the bottom of the frame, as fractions of the width. */
const EDGE_TOP = 0.475;
const EDGE_BOTTOM = 0.335;

/** 1 at the rider, shrinking toward the horizon. */
function perspective(t: number) {
  return 1 / (1 + Math.max(t, 0) * DEPTH);
}

/** Vertical position of a point `t` km up the road, in viewport height units (0-100). */
function roadY(t: number) {
  return (HORIZON + (1 - HORIZON) * perspective(t)) * 100;
}

/** Horizontal position of the left or right edge at `t` km up the road, in vw. */
function roadX(t: number, side: "l" | "r") {
  const y = HORIZON + (1 - HORIZON) * perspective(t);
  const f = (y - HORIZON) / (1 - HORIZON);
  const top = side === "l" ? EDGE_TOP : 1 - EDGE_TOP;
  const bottom = side === "l" ? EDGE_BOTTOM : 1 - EDGE_BOTTOM;
  return (top + (bottom - top) * f) * 100;
}

type Plate = { slug: string; size: "small" | "card" };

/**
 * The two flanking ranges. Each is a column of whole photographs in route order
 * (Leh at the top of the column, Manali at the bottom) sliding downward as you
 * scroll, so the range you are in leaves at the bottom and the next arrives from
 * above. The column is clipped to the shape of the valley the road runs through.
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

const softEdge =
  "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 24%, #000 76%, rgba(0,0,0,0) 100%)";

/** How far in the valley walls come at the top of the frame: it opens upward to the sky. */
const TOP_INNER = 0.27;

/** The valley the road runs through: opens to the sky above the horizon, then follows the road. */
const LEFT_CLIP = `polygon(0% 0%, ${TOP_INNER * 100}% 0%, ${EDGE_TOP * 100}% ${HORIZON * 100}%, ${
  EDGE_BOTTOM * 100
}% 100%, 0% 100%)`;
const RIGHT_CLIP = `polygon(${(1 - TOP_INNER) * 100}% 0%, 100% 0%, 100% 100%, ${
  (1 - EDGE_BOTTOM) * 100
}% 100%, ${(1 - EDGE_TOP) * 100}% ${HORIZON * 100}%)`;

/** A band of haze sitting just inside each valley wall, so the join is air rather than a cut. */
const HAZE_CLIP = `polygon(${(TOP_INNER - 0.07) * 100}% 0%, ${(1 - TOP_INNER + 0.07) * 100}% 0%, ${
  (1 - EDGE_TOP + 0.1) * 100
}% ${HORIZON * 100}%, ${(1 - EDGE_BOTTOM + 0.12) * 100}% 100%, ${(EDGE_BOTTOM - 0.12) * 100}% 100%, ${
  (EDGE_TOP - 0.1) * 100
}% ${HORIZON * 100}%)`;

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
  /** Relative rate: the two ranges drift against each other so the climb is not a single slide. */
  speed: number;
  reduced: boolean;
}) {
  const columnVh = plateVh * plates.length;
  const travel = columnVh - 100;
  const y = useTransform(progress, [0, 1], ["0vh", `${travel * speed}vh`]);

  return (
    <div
      className="absolute inset-0 z-10 overflow-hidden"
      style={{ clipPath: side === "left" ? LEFT_CLIP : RIGHT_CLIP }}
    >
      <motion.div
        style={reduced ? { height: `${columnVh}vh` } : { height: `${columnVh}vh`, y }}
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

/** A kilometre marker standing at the edge of the road, moving down as you pass it. */
function Milestone({
  progress,
  km,
  side,
  reduced,
}: {
  progress: MotionValue<number>;
  km: number;
  side: "l" | "r";
  reduced: boolean;
}) {
  const t = (p: number) => km - Math.min(Math.max(p, 0), 1) * ROUTE;

  const x = useTransform(progress, (p) => `${roadX(t(p), side)}vw`);
  const y = useTransform(progress, (p) => `${roadY(t(p))}svh`);
  const scale = useTransform(progress, (p) => 0.18 + 0.82 * perspective(t(p)));
  const opacity = useTransform(progress, (p) => {
    const d = t(p);
    if (d < -1.5) return 0;
    const yv = roadY(d) / 100;
    const nearHorizon = Math.min(1, (yv - HORIZON) / 0.1);
    return Math.max(0, Math.min(1, nearHorizon));
  });

  return (
    <motion.div
      style={reduced ? { opacity: 0 } : { x, y, scale, opacity }}
      className="pointer-events-none absolute left-0 top-0 z-20"
    >
      <div className="-translate-x-1/2 -translate-y-full">
        <div className="flex flex-col items-center">
          <div className="rounded-[2px] border border-white/45 bg-[#f3ece0]/85 px-2 py-1 shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            <span className="num text-[13px] font-semibold leading-none text-[#1b1f26]">{km}</span>
          </div>
          <div className="h-3 w-[2px] bg-white/45" />
        </div>
      </div>
    </motion.div>
  );
}

/** One dash of the centre line, spaced on the road and flowing toward the rider. */
function Dash({
  progress,
  index,
  spacing,
  reduced,
}: {
  progress: MotionValue<number>;
  index: number;
  spacing: number;
  reduced: boolean;
}) {
  const at = (p: number) => {
    const phase = (Math.min(Math.max(p, 0), 1) * ROUTE) % spacing;
    return index * spacing - phase;
  };

  const x = useTransform(progress, (p) => `${(roadX(at(p), "l") + roadX(at(p), "r")) / 2}vw`);
  const y = useTransform(progress, (p) => `${roadY(at(p))}svh`);
  const height = useTransform(progress, (p) => `${1.9 * perspective(at(p)) + 0.15}svh`);
  const width = useTransform(
    progress,
    (p) => `${Math.max(0.18, (roadX(at(p), "r") - roadX(at(p), "l")) * 0.016)}vw`
  );
  const opacity = useTransform(progress, (p) => {
    const d = at(p);
    const yv = roadY(d) / 100;
    return Math.max(0, Math.min(0.85, (yv - HORIZON) / 0.08));
  });

  return (
    <motion.div
      style={reduced ? { opacity: 0 } : { x, y, height, width, opacity }}
      className="pointer-events-none absolute left-0 top-0 z-20 -translate-x-1/2 rounded-[1px] bg-[#f6e6c8]"
    />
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

const DASHES = 34;
const DASH_SPACING = 3;
const MILESTONES = Array.from({ length: 18 }, (_, i) => i * 25);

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
  const lean = useTransform(scrollYProgress, (p) => Math.sin(p * Math.PI * 13) * 4);
  const bob = useTransform(scrollYProgress, (p) => Math.sin(p * Math.PI * 26) * 1.4);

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
        {/* sky, and the light where the road disappears */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#2a6c9c_0%,#4b8cb4_20%,#7fb3cf_46%,#b3cdd8_74%,#e2e7dd_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(46%_26%_at_50%_34%,rgba(255,232,196,0.55)_0%,rgba(255,222,178,0.18)_55%,rgba(255,222,178,0)_100%)]" />

        {/* ranges on the left and on the right, sliding down as you climb */}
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

        {/* the road, receding to the horizon */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="asphalt" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#3b3f46" />
                <stop offset="55%" stopColor="#2c2f35" />
                <stop offset="100%" stopColor="#767a82" />
              </linearGradient>
              <linearGradient id="edgeFade" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="rgba(255,242,220,0.5)" />
                <stop offset="70%" stopColor="rgba(255,242,220,0.22)" />
                <stop offset="100%" stopColor="rgba(255,242,220,0)" />
              </linearGradient>
            </defs>
            <path
              d={`M ${EDGE_TOP * 100} ${HORIZON * 100} L ${(1 - EDGE_TOP) * 100} ${HORIZON * 100} L ${
                (1 - EDGE_BOTTOM) * 100
              } 100 L ${EDGE_BOTTOM * 100} 100 Z`}
              fill="url(#asphalt)"
            />
            <path
              d={`M ${EDGE_TOP * 100} ${HORIZON * 100} L ${EDGE_BOTTOM * 100} 100`}
              stroke="url(#edgeFade)"
              strokeWidth="1.4"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={`M ${(1 - EDGE_TOP) * 100} ${HORIZON * 100} L ${(1 - EDGE_BOTTOM) * 100} 100`}
              stroke="url(#edgeFade)"
              strokeWidth="1.4"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* haze where each range meets the road, so the join is air and not a cut */}
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(214,228,238,0.34)_0%,rgba(214,228,238,0)_16%,rgba(214,228,238,0)_84%,rgba(214,228,238,0.34)_100%)]"
          style={{
            clipPath: HAZE_CLIP,
          }}
        />

        {/* centre line and kilometre markers */}
        {!reduced &&
          Array.from({ length: DASHES }, (_, i) => (
            <Dash key={`dash-${i}`} progress={scrollYProgress} index={i} spacing={DASH_SPACING} reduced={reduced} />
          ))}
        {!reduced &&
          MILESTONES.map((km, i) => (
            <Milestone
              key={`km-${km}`}
              progress={scrollYProgress}
              km={km}
              side={i % 2 === 0 ? "l" : "r"}
              reduced={reduced}
            />
          ))}

        {/* the rider, on the centre line */}
        <div className="absolute bottom-[7svh] left-1/2 z-20 -translate-x-1/2">
          <div style={{ transform: "rotate(-4deg)" }}>
            <motion.div style={reduced ? undefined : { rotate: lean, y: bob }} className="origin-bottom">
              <BikeClimb
                reduced={reduced}
                className="w-[clamp(136px,18vw,204px)] drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)]"
              />
            </motion.div>
          </div>
        </div>

        {/* depth: keeps the type readable */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[46%] bg-[linear-gradient(180deg,rgba(6,12,20,0.5)_0%,rgba(6,12,20,0.24)_44%,rgba(6,12,20,0.04)_78%,transparent_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[22%] bg-[linear-gradient(0deg,rgba(6,10,16,0.86)_0%,rgba(6,10,16,0.3)_58%,transparent_100%)]" />

        <Hud progress={scrollYProgress} />

        <div className="pointer-events-none absolute right-4 top-4 z-30 hidden text-right sm:right-8 sm:top-8 sm:block">
          <div className="num text-[0.55rem] tracking-[0.26em] text-white/55">LEH–MANALI HIGHWAY</div>
          <div className="num mt-1 text-[0.55rem] tracking-[0.26em] text-white/35">NH 3 · 428 KM · 4 PASSES</div>
        </div>

        {/* the pass you are crossing */}
        <motion.div
          style={{ opacity: callout.opacity, scale: calloutScale }}
          className="pointer-events-none absolute bottom-[44%] left-4 z-30 w-[min(26rem,80vw)] origin-left sm:left-8"
        >
          {pass && (
            <div key={pass.id} className="callout-in relative -mx-2 -my-2 px-2 py-2">
              <div className="absolute inset-0 rounded-lg bg-[linear-gradient(100deg,rgba(6,10,18,0.74)_0%,rgba(6,10,18,0.46)_58%,rgba(6,10,18,0.04)_100%)]" />
              <div className="relative">
                <div className="num text-[0.6rem] tracking-[0.26em] text-[#ffd9b8]">
                  PASS {String(passes.indexOf(pass) + 1).padStart(2, "0")} / 04
                </div>
                <div className="display mt-1 text-[clamp(1.6rem,5vw,2.8rem)] text-white">{pass.name}</div>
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
