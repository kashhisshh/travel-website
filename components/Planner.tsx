"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { PLAN_DAYS, DEFAULT_DAYS, formatHours, getPlan, type PlanDay } from "@/lib/plans";
import { mapsLink, pointByName, ROUTE_LENGTH_NOTE, googleRouteLink } from "@/lib/route";
import { RouteMap } from "@/components/RouteMap";

const ALT_FLOOR = 1500;
const ALT_CEIL = 5500;

function band(alt: number) {
  if (alt >= 4000) return { color: "#b5522f", label: "High" };
  if (alt >= 3000) return { color: "#d98a4f", label: "Mid" };
  return { color: "#5f8272", label: "Low" };
}

function SleepChart({ itinerary }: { itinerary: PlanDay[] }) {
  const lineTop = 100 - ((4000 - ALT_FLOOR) / (ALT_CEIL - ALT_FLOOR)) * 100;

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-sm font-medium text-ice/85">Altitude you sleep at</h3>
        <span className="num text-[0.6rem] tracking-[0.16em] text-frost/50">METRES</span>
      </div>

      <div className="relative mt-6 h-40">
        <div
          className="absolute inset-x-0 border-t border-dashed border-ember/40"
          style={{ top: `${lineTop}%` }}
        />

        <div className="flex h-full items-end gap-1.5 sm:gap-2">
          {itinerary.map((day) => {
            const pct = ((day.sleepAltitude - ALT_FLOOR) / (ALT_CEIL - ALT_FLOOR)) * 100;
            const b = band(day.sleepAltitude);
            const isRest = day.type === "rest";
            return (
              <div key={day.day} className="flex h-full flex-1 flex-col justify-end">
                <div className="num mb-1 text-center text-[0.5rem] text-ice/45 sm:text-[0.58rem]">
                  {(day.sleepAltitude / 1000).toFixed(1)}k
                </div>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${pct}%` }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: day.day * 0.03 }}
                  className="w-full rounded-t-[3px]"
                  style={{
                    background: isRest
                      ? `repeating-linear-gradient(45deg, ${b.color}22, ${b.color}22 4px, ${b.color}44 4px, ${b.color}44 8px)`
                      : `linear-gradient(180deg, ${b.color}, ${b.color}55)`,
                  }}
                />
                <div className="num mt-1.5 text-center text-[0.5rem] text-ice/40 sm:text-[0.58rem]">
                  D{String(day.day).padStart(2, "0")}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.6rem] text-ice/40">
        <span className="flex items-center gap-1.5">
          <span className="h-[1px] w-4 border-t border-dashed border-ember/60" /> 4,000 m
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-ember/70" /> above 4,000 m
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-[#d98a4f]/70" /> 3,000 to 4,000 m
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-[#5f8272]/70" /> below 3,000 m
        </span>
      </div>
    </div>
  );
}

function DayCard({ day }: { day: PlanDay }) {
  const isRest = day.type === "rest";
  const dest = pointByName(day.sleepName);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: day.day * 0.03 }}
      className={`relative rounded-2xl border p-4 shadow-[0_1px_2px_rgba(43,36,25,0.04)] sm:p-5 ${
        isRest ? "border-dashed border-ice/20 bg-[#f3eadb]" : "border-ice/10 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="num text-[0.6rem] tracking-[0.18em] text-ember">
              DAY {String(day.day).padStart(2, "0")}
            </span>
            <span className="num text-[0.55rem] tracking-[0.16em] text-ice/30">
              {isRest ? "REST" : "RIDE"}
            </span>
          </div>

          <h3 className="display mt-1.5 truncate text-[clamp(1.15rem,4.6vw,1.55rem)] text-ice">
            {isRest ? day.from : (
              <>
                {day.from} <span className="text-ember/80">→</span> {day.to}
              </>
            )}
          </h3>
        </div>

        {!isRest && (
          <div className="shrink-0 text-right">
            <div className="num text-lg leading-none text-ice">{day.km}</div>
            <div className="num text-[0.55rem] tracking-[0.12em] text-frost/60">KM</div>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {!isRest && (
          <>
            <span className="chip">~{formatHours(day.hours)} riding</span>
            <span className="chip">top out {day.topOut.toLocaleString("en-IN")} m</span>
          </>
        )}
        <span className="chip border-ember/30 text-ember/90">
          sleep {day.sleepAltitude.toLocaleString("en-IN")} m
        </span>
        {day.passes.map((p) => (
          <span key={p.id} className="chip">
            {p.name}
          </span>
        ))}
      </div>

      {day.note && <p className="mt-3 text-[0.8rem] leading-relaxed text-ice/55">{day.note}</p>}

      <a
        href={mapsLink(dest.maps ?? dest.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 text-[0.72rem] text-frost/70 underline-offset-4 transition hover:text-ice hover:underline"
      >
        {dest.name} on Maps
        <span aria-hidden="true">↗</span>
      </a>
    </motion.article>
  );
}

export function Planner() {
  const router = useRouter();
  const params = useSearchParams();
  const raw = Number(params.get("days"));
  const initial = (PLAN_DAYS as readonly number[]).includes(raw) ? raw : DEFAULT_DAYS;
  const [days, setDays] = useState(initial);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const next = Number(params.get("days"));
    if ((PLAN_DAYS as readonly number[]).includes(next) && next !== days) setDays(next);
  }, [params, days]);

  const plan = useMemo(() => getPlan(days), [days]);

  const choose = useCallback(
    (n: number) => {
      setDays(n);
      router.replace(`/planner?days=${n}`, { scroll: false });
    },
    [router],
  );

  const share = useCallback(async () => {
    const url = `${window.location.origin}/planner?days=${days}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `Manali to Leh in ${days} days`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }, [days]);

  return (
    <main className="min-h-screen bg-ink">
      <div className="border-b border-ice/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-8">
          <Link href="/" className="num text-[0.62rem] tracking-[0.22em] text-ice/60 transition hover:text-ice">
            ← THE RIDE
          </Link>
          <span className="num text-[0.62rem] tracking-[0.22em] text-ember/80">PLANNER</span>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-8 sm:pt-14">
        <div className="eyebrow mb-3 flex items-center gap-3">
          <span className="inline-block h-[1px] w-8 bg-ember" />
          Pick your days
        </div>
        <h1 className="display text-[clamp(2.2rem,8vw,4.4rem)] text-ice">How long have you got?</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ice/60">
          The road is {plan.totalKm} km either way. More days means shorter riding days and lower
          nights, which is the part that decides whether you enjoy this or just survive it.
        </p>

        {/* selector */}
        <div
          role="radiogroup"
          aria-label="Number of days"
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1"
        >
          {PLAN_DAYS.map((n) => {
            const active = n === days;
            return (
              <button
                key={n}
                role="radio"
                aria-checked={active}
                onClick={() => choose(n)}
                className={`relative flex-1 rounded-xl border px-3 py-3 text-center transition ${
                  active
                    ? "border-ice bg-ice text-ink"
                    : "border-ice/15 bg-white text-ice/70 hover:border-ice/40 hover:text-ice"
                }`}
              >
                <span className="num block text-xl leading-none">{n}</span>
                <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.14em] opacity-70">days</span>
              </button>
            );
          })}
        </div>

        {/* summary */}
        <div className="mt-8 grid gap-4 sm:grid-cols-[1.4fr_1fr]">
          <div className="card p-5 sm:p-6">
            <div className="num text-[0.6rem] tracking-[0.18em] text-ember">{plan.days} DAYS</div>
            <h2 className="display mt-2 text-[clamp(1.5rem,5vw,2.2rem)] text-ice">{plan.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ice/60">{plan.summary}</p>

            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-ice/10 pt-4 sm:grid-cols-4">
              <div>
                <dt className="eyebrow text-[0.5rem]">Riding</dt>
                <dd className="num mt-1 text-lg text-ice">{plan.rideDays}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.5rem]">Rest</dt>
                <dd className="num mt-1 text-lg text-ice">{plan.restDays}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.5rem]">Distance</dt>
                <dd className="num mt-1 text-lg text-ice">{plan.totalKm} km</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.5rem]">Sleep high</dt>
                <dd className="num mt-1 text-lg text-ice">{plan.highestSleep.altitude.toLocaleString("en-IN")} m</dd>
              </div>
            </dl>
          </div>

          <SleepChart itinerary={plan.itinerary} />
        </div>

        <div className="mt-4">
          <RouteMap
            height={360}
            highlight={Array.from(new Set(plan.itinerary.map((d) => d.sleepName)))}
          />
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.66rem] text-ice/40">
              Overnight stops for this plan are filled in. Map data from OpenStreetMap.
            </p>
            <a
              href={googleRouteLink(Array.from(new Set(plan.itinerary.filter((d) => d.type === "ride").map((d) => d.to))))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 text-[0.72rem] text-frost/80 underline-offset-4 transition hover:text-ice hover:underline"
            >
              Directions for this plan in Google Maps
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {plan.caution && (
          <div className="mt-4 rounded-2xl border border-ember/25 bg-ember/[0.06] p-4 sm:p-5">
            <div className="num text-[0.58rem] tracking-[0.18em] text-ember">ALTITUDE</div>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-ice/70">{plan.caution}</p>
          </div>
        )}

        {/* itinerary */}
        <div className="mt-10 space-y-3">
          {plan.itinerary.map((day) => (
            <DayCard key={`${days}-${day.day}`} day={day} />
          ))}
        </div>

        {/* share */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-ice/10 bg-white p-4 shadow-[0_1px_2px_rgba(43,36,25,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <div className="text-sm text-ice/80">Send this plan to someone</div>
            <div className="num mt-1 text-[0.7rem] text-frost/50">
              /planner?days={days}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={share}
              className="rounded-full bg-ember px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ember/90"
            >
              {copied ? "Link copied" : "Share this plan"}
            </button>
            <Link
              href="/"
              className="rounded-full border border-ice/20 px-5 py-2.5 text-sm text-ice/75 transition hover:border-ice/45 hover:text-ice"
            >
              The ride
            </Link>
          </div>
        </div>

        <div className="mt-8 space-y-2 text-[0.7rem] leading-relaxed text-ice/35">
          <p>
            Distances and altitudes come from the Leh–Manali Highway route table on Wikipedia (accessed
            22 December 2026). {ROUTE_LENGTH_NOTE}
          </p>
          <p>
            Riding times are estimates for a steady pace with short stops only. Wikipedia times two of the
            legs (Manali to Keylong at about 2 hours, Pang to Leh at under 5); the rest are rounded up from
            those at roughly 30 km/h, which is what the passes give you. Roadworks, army convoys and water
            crossings add hours on their own.
          </p>
          <p>
            The road beyond Darcha is normally open from about May to November. Check the current status
            before you ride, and never ride a pass after dark.
          </p>
        </div>
      </div>
    </main>
  );
}
