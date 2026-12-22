import {
  ROUTE_LENGTH_KM,
  pointByName,
  points,
  pointsBetween,
  type RoutePoint,
} from "./route";

export type DayType = "ride" | "rest";

export interface PlanDay {
  day: number;
  type: DayType;
  from: string;
  to: string;
  km: number;
  hours: number;
  /** Where you sleep, and how high that is. */
  sleepName: string;
  sleepAltitude: number;
  /** Highest point reached that day. */
  topOut: number;
  /** Notable points passed, in order. */
  via: RoutePoint[];
  /** Passes crossed, in order. */
  passes: RoutePoint[];
  note: string;
}

export interface Plan {
  days: number;
  title: string;
  summary: string;
  caution: string | null;
  itinerary: PlanDay[];
  rideDays: number;
  restDays: number;
  totalKm: number;
  highestSleep: { name: string; altitude: number };
}

/**
 * Riding time estimates in hours, for a steady pace with short stops only.
 * Wikipedia times two of these legs (Manali to Keylong about 2 h, Pang to Leh
 * under 5 h); the rest are rounded up from those at a mountain-road average of
 * roughly 30 km/h, which is what the passes and the Lahaul valley actually give
 * you. Roadworks, convoys and water crossings add hours on their own.
 */
const LEG_HOURS: Record<string, number> = {
  "Manali|Sissu": 1.5,
  "Sissu|Jispa": 1.5,
  "Manali|Jispa": 3,
  "Jispa|Sarchu": 3.5,
  "Sarchu|Pang": 3,
  "Pang|Upshi": 3.5,
  "Upshi|Leh": 1,
  "Pang|Leh": 5,
};

type Spec =
  | { ride: [string, string]; note?: string }
  | { rest: string; note?: string };

const RIDE_NOTES: Record<string, string> = {
  "Jispa|Sarchu":
    "Over Baralacha La. The 130 km from Zingzingbar to Pang is the hardest stretch on the road, so start early.",
  "Sarchu|Pang":
    "Gata Loops, Nakee La, Lachulung La. Three climbs in 76 km, and no shelter between them.",
  "Pang|Leh":
    "More Plains, then Tanglang La. Be over the pass by early afternoon; the wind builds after that.",
  "Pang|Upshi":
    "More Plains and Tanglang La, then the drop into the Indus valley.",
};

const REST_NOTES: Record<string, string> = {
  Manali:
    "A night at 1,950 m before the climb. Wikipedia's advice for this road is to acclimatise at the start, not at 4,000 m.",
  Jispa:
    "A second night at 3,310 m, so the jump to Baralacha La is less of a shock.",
  Leh: "Off the bike. Sleep, water, and nothing above 3,600 m.",
};

const SPARE_NOTE =
  "Weather buffer. Roadworks, army convoys and water crossings close this road without notice, so leave this day unbooked.";

const SPECS: Record<number, Spec[]> = {
  6: [
    { ride: ["Manali", "Jispa"] },
    { ride: ["Jispa", "Sarchu"] },
    { ride: ["Sarchu", "Pang"] },
    { ride: ["Pang", "Leh"] },
    { rest: "Leh", note: REST_NOTES.Leh },
    { rest: "Leh", note: SPARE_NOTE },
  ],
  7: [
    { rest: "Manali", note: REST_NOTES.Manali },
    { ride: ["Manali", "Jispa"] },
    { ride: ["Jispa", "Sarchu"] },
    { ride: ["Sarchu", "Pang"] },
    { ride: ["Pang", "Leh"] },
    { rest: "Leh", note: REST_NOTES.Leh },
    { rest: "Leh", note: SPARE_NOTE },
  ],
  8: [
    { rest: "Manali", note: REST_NOTES.Manali },
    { ride: ["Manali", "Jispa"] },
    { rest: "Jispa", note: REST_NOTES.Jispa },
    { ride: ["Jispa", "Sarchu"] },
    { ride: ["Sarchu", "Pang"] },
    { ride: ["Pang", "Leh"] },
    { rest: "Leh", note: REST_NOTES.Leh },
    { rest: "Leh", note: SPARE_NOTE },
  ],
  9: [
    { rest: "Manali", note: REST_NOTES.Manali },
    { ride: ["Manali", "Sissu"] },
    { ride: ["Sissu", "Jispa"] },
    { rest: "Jispa", note: REST_NOTES.Jispa },
    { ride: ["Jispa", "Sarchu"] },
    { ride: ["Sarchu", "Pang"] },
    { ride: ["Pang", "Leh"] },
    { rest: "Leh", note: REST_NOTES.Leh },
    { rest: "Leh", note: SPARE_NOTE },
  ],
  10: [
    { rest: "Manali", note: REST_NOTES.Manali },
    { ride: ["Manali", "Sissu"] },
    { ride: ["Sissu", "Jispa"] },
    { rest: "Jispa", note: REST_NOTES.Jispa },
    { ride: ["Jispa", "Sarchu"] },
    { ride: ["Sarchu", "Pang"] },
    { ride: ["Pang", "Upshi"] },
    { ride: ["Upshi", "Leh"] },
    { rest: "Leh", note: REST_NOTES.Leh },
    { rest: "Leh", note: SPARE_NOTE },
  ],
};

export const PLAN_DAYS = [6, 7, 8, 9, 10] as const;
export const DEFAULT_DAYS = 8;

const PLAN_COPY: Record<number, { title: string; summary: string }> = {
  6: {
    title: "The straight run",
    summary:
      "Four riding days and two in Leh. The classic split, and the one that puts you to sleep at 4,200 m on night two and 4,650 m on night three.",
  },
  7: {
    title: "One night to acclimatise",
    summary:
      "The same four riding days, with a first night in Manali at 1,950 m instead of straight onto the road.",
  },
  8: {
    title: "The recommended shape",
    summary:
      "Manali, then Jispa for two nights. The second night at 3,310 m is what makes Baralacha La and Sarchu survivable rather than miserable.",
  },
  9: {
    title: "Short first day",
    summary:
      "Manali to Sissu is 41 km, so the first day is short and the tunnel is not the only thing you remember of it.",
  },
  10: {
    title: "Nothing over 130 km a day",
    summary:
      "The long Pang to Leh leg gets split at Upshi, so no day is longer than 127 km and you are never riding a pass after dark.",
  },
};

function buildPlan(days: number): Plan {
  const specs = SPECS[days];
  if (!specs) throw new Error(`No plan for ${days} days`);

  const itinerary: PlanDay[] = specs.map((spec, index) => {
    if ("rest" in spec) {
      const p = pointByName(spec.rest);
      return {
        day: index + 1,
        type: "rest" as const,
        from: p.name,
        to: p.name,
        km: 0,
        hours: 0,
        sleepName: p.name,
        sleepAltitude: p.altitude,
        topOut: p.altitude,
        via: [],
        passes: [],
        note: spec.note ?? "",
      };
    }

    const [fromName, toName] = spec.ride;
    const from = pointByName(fromName);
    const to = pointByName(toName);
    const km = to.km - from.km;
    const via = pointsBetween(fromName, toName);
    const passes = via.filter((p) => p.kind === "pass");
    const topOut = Math.max(from.altitude, to.altitude, ...via.map((p) => p.altitude));
    const key = `${fromName}|${toName}`;
    const hours = LEG_HOURS[key];
    if (hours === undefined) throw new Error(`No riding time for ${key}`);

    return {
      day: index + 1,
      type: "ride" as const,
      from: from.name,
      to: to.name,
      km,
      hours,
      sleepName: to.name,
      sleepAltitude: to.altitude,
      topOut,
      via,
      passes,
      note: spec.note ?? RIDE_NOTES[key] ?? "",
    };
  });

  const rideDays = itinerary.filter((d) => d.type === "ride");
  const totalKm = rideDays.reduce((sum, d) => sum + d.km, 0);
  const highestSleep = itinerary.reduce(
    (best, d) => (d.sleepAltitude > best.altitude ? { name: d.sleepName, altitude: d.sleepAltitude } : best),
    { name: itinerary[0].sleepName, altitude: itinerary[0].sleepAltitude },
  );

  const sleepsHigh = itinerary.some((d) => d.type === "ride" && d.sleepAltitude >= 4000);

  return {
    days,
    title: PLAN_COPY[days].title,
    summary: PLAN_COPY[days].summary,
    caution: sleepsHigh
      ? "Two nights on this plan are spent above 4,000 m, at Sarchu and Pang. Wikipedia's guidance for the road is to avoid sleeping at either and to stay at Keylong, Jispa or Darcha instead. If you feel a headache coming on, ride down."
      : null,
    itinerary,
    rideDays: rideDays.length,
    restDays: itinerary.length - rideDays.length,
    totalKm,
    highestSleep,
  };
}

export const plans: Record<number, Plan> = Object.fromEntries(
  PLAN_DAYS.map((d) => [d, buildPlan(d)]),
);

export function getPlan(days: number): Plan {
  return plans[days] ?? plans[DEFAULT_DAYS];
}

export function formatHours(hours: number): string {
  if (hours === 0) return "0 h";
  const whole = Math.floor(hours);
  const mins = Math.round((hours - whole) * 60);
  if (mins === 0) return `${whole} h`;
  return `${whole} h ${mins} m`;
}

export const TOTAL_ROUTE_KM = ROUTE_LENGTH_KM;
export const STOP_COUNT = points.length;
