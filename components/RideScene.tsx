"use client";

import { useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Bike } from "./Bike";
import { Ridge } from "./Ridges";
import { ROUTE_LENGTH_KM, altitudeAtKm, passes, points } from "@/lib/route";

const ROUTE = ROUTE_LENGTH_KM;
const ALT_MIN = 1900;
const ALT_MAX = 5400;

function placeAt(km: number) {
  let last = points[0];
  for (const p of points) if (p.km <= km) last = p;
  return last;
}

function Stars() {
  const stars = useMemo(() => {
    let s = 7717;
    const rnd = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    return Array.from({ length: 52 }, () => ({
      left: rnd() * 100,
      top: rnd() * 46,
      size: rnd() * 1.7 + 0.5,
      delay: rnd() * 6,
      opacity: rnd() * 0.55 + 0.12,
    }));
  }, []);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[52%]">
      {stars.map((s, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-white"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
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
      <div className="eyebrow mb-2 flex items-center gap-2 text-[0.58rem]">
        <span className="inline-block h-[1px] w-6 bg-ember" />
        NH 3 · Manali to Leh
      </div>
      <div className="flex items-baseline gap-2">
        <span className="num text-[clamp(2.4rem,8vw,5rem)] font-medium leading-none text-ice">
          {String(state.km).padStart(3, "0")}
        </span>
        <span className="num text-[0.65rem] text-frost/70">KM</span>
      </div>
      <div className="display mt-2 text-[clamp(1rem,4vw,1.8rem)] text-ice">{state.place}</div>
      <div className="num mt-1 flex items-baseline gap-2 text-[clamp(0.75rem,2.4vw,0.95rem)]">
        <span className="text-frost">{state.alt.toLocaleString("en-IN")} m</span>
        {high && <span className="ml-2 text-[0.7em] tracking-[0.16em] text-ember">THIN AIR</span>}
      </div>
    </div>
  );
}

function PassCallout({ pass, opacity }: { pass: (typeof passes)[number] | null; opacity: number }) {
  return (
    <div
      style={{ opacity }}
      className="pointer-events-none absolute bottom-[38%] left-4 z-20 max-w-[min(26rem,74vw)] transition-opacity duration-300 sm:left-8"
      aria-hidden={opacity === 0}
    >
      {pass && (
        <div key={pass.id} className="callout-in">
          <div className="num text-[0.62rem] tracking-[0.26em] text-ember drop-shadow-[0_1px_6px_rgba(247,241,230,0.9)]">
            PASS {String(passes.indexOf(pass) + 1).padStart(2, "0")} / 04
          </div>
          <div className="display mt-1 text-[clamp(1.8rem,6.4vw,3.4rem)] text-ice drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)]">
            {pass.name}
          </div>
          <div className="num mt-1 text-[0.8rem] text-frost drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)]">
            {pass.altitude.toLocaleString("en-IN")} m
          </div>
          <p className="mt-2 max-w-xs rounded-lg bg-ink/55 px-2 py-1 text-[0.76rem] leading-relaxed text-ice/85 backdrop-blur-[2px]">
            {pass.note}
          </p>
        </div>
      )}
    </div>
  );
}

export function RideScene() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // ridge layers: 200%, 250% and 300% wide, each panning a different distance
  const farX = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const midX = useTransform(scrollYProgress, [0, 1], ["0%", "-54%"]);
  const nearX = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "3%"]);

  const sunX = useTransform(scrollYProgress, [0, 1], ["18%", "58%"]);
  const sunY = useTransform(scrollYProgress, [0, 0.55, 1], ["58%", "44%", "52%"]);
  const dusk = useTransform(scrollYProgress, [0.5, 1], [0, 0.6]);
  const cold = useTransform(scrollYProgress, (p) => {
    const alt = altitudeAtKm(Math.min(Math.max(p, 0), 1) * ROUTE);
    return Math.max(0, Math.min(1, (alt - 3600) / 1500)) * 0.3;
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

  const profile = useMemo(() => {
    let d = "";
    for (let km = 0; km <= ROUTE; km += 2) {
      const alt = altitudeAtKm(km);
      const x = (km / ROUTE) * 1000;
      const y = 34 - ((alt - ALT_MIN) / (ALT_MAX - ALT_MIN)) * 30;
      d += `${km === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)} `;
    }
    return d.trim();
  }, []);

  const dotX = useTransform(scrollYProgress, (p) => `${Math.min(Math.max(p, 0), 1) * 100}%`);
  const dotY = useTransform(scrollYProgress, (p) => {
    const alt = altitudeAtKm(Math.min(Math.max(p, 0), 1) * ROUTE);
    return `${((34 - ((alt - ALT_MIN) / (ALT_MAX - ALT_MIN)) * 30) / 38) * 100}%`;
  });

  return (
    <section ref={sectionRef} className="relative h-[380vh] bg-ink" aria-label="The ride, in one scroll">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* sky */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#6ba3c9_0%,#8fbcd6_24%,#b4d2de_46%,#d6e0d6_66%,#efe0c2_84%,#f7dcb4_100%)]" />
        <Stars />

        {/* sun behind the ridges */}
        <motion.div
          style={{ left: sunX, top: sunY }}
          className="pointer-events-none absolute h-[46vh] w-[46vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,240,205,0.9),rgba(255,205,140,0.4)_40%,transparent_68%)]"
        />
        <motion.div
          style={{ left: sunX, top: sunY }}
          className="pointer-events-none absolute h-[7vh] w-[7vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff6e2] opacity-95 blur-[1px]"
        />

        {/* cold, high-altitude wash */}
        <motion.div style={{ opacity: cold }} className="pointer-events-none absolute inset-0 bg-[#dceaf5]" />
        <motion.div
          style={{ opacity: dusk }}
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,214,170,0.15)_0%,rgba(226,168,120,0.35)_55%,rgba(178,110,70,0.45)_100%)]"
        />

        {/* ridges, panning at different speeds */}
        <motion.div
          style={{ x: farX, y: farY }}
          className="absolute bottom-[15%] left-0 h-[54%] w-[200%] opacity-80"
        >
          <Ridge
            id="ride-far"
            spec={{ seed: 91, peaks: 16, width: 2400, height: 0.6, base: 0.18, jag: 0.05 }}
            fill="#a7bfd0"
            snow={0.3}
            fit="slice"
            className="h-full w-full"
          />
        </motion.div>
        <motion.div
          style={{ x: midX, y: midY }}
          className="absolute bottom-[15%] left-0 h-[40%] w-[250%]"
        >
          <Ridge
            id="ride-mid"
            spec={{ seed: 4021, peaks: 18, width: 3000, height: 0.55, base: 0.1, jag: 0.07 }}
            fill="#6e8b7e"
            snow={0.16}
            fit="slice"
            className="h-full w-full"
          />
        </motion.div>
        <motion.div style={{ x: nearX }} className="absolute bottom-[15%] left-0 h-[26%] w-[300%]">
          <Ridge
            id="ride-near"
            spec={{ seed: 771, peaks: 22, width: 3600, height: 0.46, base: 0.02, jag: 0.1 }}
            fill="#3c5347"
            fit="slice"
            className="h-full w-full"
          />
        </motion.div>

        {/* ground and road */}
        <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[#efe3d0]" />
        <div className="absolute inset-x-0 bottom-[15%] h-9 border-t border-ice/10 bg-[linear-gradient(180deg,#4a4438,#332e26)]">
          <div className="road-line absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2" />
        </div>

        {/* the rider */}
        <div className="absolute bottom-[15%] left-[22%] z-10 sm:left-[26%]" style={{ translate: "0 7%" }}>
          <div className="bob">
            <Bike className="w-[clamp(88px,15vw,168px)] drop-shadow-[0_14px_22px_rgba(0,0,0,0.6)]" />
          </div>
          <div className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-black/50 blur-[6px]" />
        </div>

        <Hud progress={scrollYProgress} />

        <div className="pointer-events-none absolute right-4 top-4 z-20 hidden text-right sm:right-8 sm:top-8 sm:block">
          <div className="num text-[0.55rem] tracking-[0.26em] text-ice/40">LEH–MANALI HIGHWAY</div>
          <div className="num mt-1 text-[0.55rem] tracking-[0.26em] text-ice/25">NH 3 · 428 KM</div>
        </div>

        <PassCallout
          pass={callout.index === null ? null : passes[callout.index]}
          opacity={callout.opacity}
        />

        {/* altitude ribbon */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex h-[15%] flex-col justify-start px-4 pt-3 sm:px-8">
          <div className="relative h-9 shrink-0">
            <svg viewBox="0 0 1000 38" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d={profile} stroke="rgba(43,36,25,0.3)" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke" />
              <motion.path
                d={profile}
                stroke="#b5522f"
                strokeWidth="1.6"
                fill="none"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <motion.span
              style={{ left: dotX, top: dotY }}
              className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun shadow-[0_0_10px_2px_rgba(242,176,113,0.5)]"
            />
          </div>
          <div className="num mt-1 flex justify-between text-[0.5rem] tracking-[0.18em] text-ice/35">
            <span>MANALI · 0</span>
            <span>430 · LEH</span>
          </div>
        </div>

        {/* scroll hint */}
        {early && (
          <div className="pointer-events-none absolute bottom-[26%] left-1/2 z-20 -translate-x-1/2 text-center">
            <div className="num text-[0.55rem] tracking-[0.3em] text-ice/45">SCROLL TO RIDE</div>
            <div className="mx-auto mt-2 h-7 w-[1px] bg-gradient-to-b from-ice/40 to-transparent" />
          </div>
        )}
      </div>
    </section>
  );
}
