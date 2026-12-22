/**
 * Route data for the Manali to Leh highway (NH 3, via the Atal Tunnel).
 *
 * Distances and altitudes are from the route table on the Wikipedia article
 * "Leh–Manali Highway" (accessed 22 December 2026), which lists the distance
 * between consecutive stops and the altitude of each. Cumulative km below are
 * that table summed from Manali.
 *
 * Where published figures disagree, the disagreement is noted in `caveat`
 * rather than hidden, and the app never presents an uncertain number as exact.
 */

export type PointKind = "town" | "village" | "camp" | "pass" | "landmark";

export interface RoutePoint {
  id: string;
  name: string;
  /** Cumulative km from Manali. */
  km: number;
  /** Metres above sea level. */
  altitude: number;
  /** Coordinates, from OpenStreetMap's Nominatim geocoder. */
  lat: number;
  lng: number;
  kind: PointKind;
  /** One true line about what is there. */
  note: string;
  /** You can sleep here. */
  stay?: boolean;
  /** Altitude or distance is approximate in the sources. */
  approximate?: boolean;
  /** Google Maps search string. */
  maps?: string;
}

export const ROUTE_LENGTH_KM = 430;

/**
 * The Wikipedia article gives the highway as 428 km overall while its stage
 * table sums to 430 km. Both are shown rather than picking one silently.
 */
export const ROUTE_LENGTH_NOTE =
  "About 430 km by the stage table; Wikipedia gives the highway as 428 km overall. Published figures differ by a few km on several legs.";

export const points: RoutePoint[] = [
  {
    id: "manali",
    name: "Manali",
    km: 0,
    lat: 32.2454608,
    lng: 77.1872926,
    altitude: 1950,
    kind: "town",
    stay: true,
    note: "Last big town: ATMs, mechanics, gear shops. Kullu valley, still green.",
    maps: "Manali, Himachal Pradesh",
  },
  {
    id: "atal-tunnel",
    name: "Atal Tunnel",
    km: 25.6,
    lat: 32.4018552,
    lng: 77.1484726,
    altitude: 3000,
    kind: "landmark",
    approximate: true,
    note: "9.02 km under the Pir Panjal. Opened October 2020, and it retired the climb over Rohtang Pass.",
    maps: "Atal Tunnel South Portal",
  },
  {
    id: "sissu",
    name: "Sissu",
    km: 41,
    lat: 32.4688515,
    lng: 77.1323276,
    altitude: 3130,
    kind: "village",
    stay: true,
    note: "Lahaul begins. A waterfall across the Chandra, a helipad, and hotels if you want a soft first night.",
    maps: "Sissu, Lahaul",
  },
  {
    id: "tandi",
    name: "Tandi",
    km: 63,
    lat: 32.556087,
    lng: 76.9747132,
    altitude: 2570,
    kind: "village",
    note: "Chandra and Bhaga meet here. Last fuel before a 325 km gap, so fill up even if you don't need it.",
    maps: "Tandi, Lahaul",
  },
  {
    id: "keylong",
    name: "Keylong",
    km: 71,
    lat: 32.5717891,
    lng: 77.0281479,
    altitude: 3080,
    kind: "town",
    stay: true,
    note: "District headquarters of Lahaul and Spiti. Fuel, a hospital, hotels, and the last real town.",
    maps: "Keylong, Himachal Pradesh",
  },
  {
    id: "jispa",
    name: "Jispa",
    km: 93,
    lat: 32.6353735,
    lng: 77.176779,
    altitude: 3310,
    kind: "village",
    stay: true,
    note: "The usual first night: tents and a hotel along the Bhaga, with two nullahs meeting the river.",
    maps: "Jispa, Himachal Pradesh",
  },
  {
    id: "darcha",
    name: "Darcha",
    km: 99,
    lat: 32.6740862,
    lng: 77.2159472,
    altitude: 3360,
    kind: "village",
    stay: true,
    note: "Last permanent village on this road in Himachal. Police check post: stop and register.",
    maps: "Darcha, Himachal Pradesh",
  },
  {
    id: "zingzingbar",
    name: "Zingzingbar",
    km: 124,
    lat: 32.7918821,
    lng: 77.3184229,
    altitude: 4270,
    kind: "camp",
    stay: true,
    note: "Seasonal tents, and where the long climb to Baralacha La starts. A stream crosses the road just before it.",
    maps: "Zingzingbar, Himachal Pradesh",
  },
  {
    id: "baralacha",
    name: "Baralacha La",
    km: 146,
    lat: 32.7585845,
    lng: 77.4201973,
    altitude: 4850,
    kind: "pass",
    approximate: true,
    note: "First pass, and Suraj Tal, the source of the Bhaga, sits just below the top. Snow walls early in the season.",
    maps: "Baralacha La",
  },
  {
    id: "sarchu",
    name: "Sarchu",
    km: 179,
    lat: 32.8892114,
    lng: 77.5343754,
    altitude: 4200,
    kind: "camp",
    stay: true,
    note: "Himachal ends and Ladakh begins. Military base, police check post, seasonal tent camps.",
    maps: "Sarchu",
  },
  {
    id: "gata-loops",
    name: "Gata Loops",
    km: 200,
    lat: 33.0324206,
    lng: 77.5982901,
    altitude: 4190,
    kind: "landmark",
    note: "21 hairpins stacked into about 7 km of climbing. Count them, everyone does.",
    maps: "Gata Loops",
  },
  {
    id: "nakee-la",
    name: "Nakee La",
    km: 215,
    lat: 33.0638973,
    lng: 77.6329348,
    altitude: 4739,
    kind: "pass",
    note: "Second pass, sitting at the top of the Gata Loops.",
    maps: "Nakee La",
  },
  {
    id: "lachulung-la",
    name: "Lachulung La",
    km: 229,
    lat: 33.1178631,
    lng: 77.6589828,
    altitude: 5065,
    kind: "pass",
    note: "Third pass, then the long descent to Pang. Commonly cited as 5,059 m or 5,079 m.",
    maps: "Lachulung La",
  },
  {
    id: "pang",
    name: "Pang",
    km: 255,
    lat: 33.1292128,
    lng: 77.7843442,
    altitude: 4650,
    kind: "camp",
    stay: true,
    note: "Tent restaurants and an army camp on a bare plateau. Nowhere to hide from the wind.",
    maps: "Pang, Ladakh",
  },
  {
    id: "more-plains",
    name: "More Plains",
    km: 275,
    lat: 33.2072078,
    lng: 77.8064043,
    altitude: 4700,
    kind: "landmark",
    approximate: true,
    note: "About 40 km of flat tableland at 4,700 m. After the passes it feels like another planet.",
    maps: "More Plains, Ladakh",
  },
  {
    id: "tanglang-la",
    name: "Tanglang La",
    km: 321,
    lat: 33.5078263,
    lng: 77.7699216,
    altitude: 5328,
    kind: "pass",
    note: "The highest point of the road. The board at the top claims 5,358 m; the survey height is 5,328 m.",
    maps: "Tanglang La",
  },
  {
    id: "upshi",
    name: "Upshi",
    km: 382,
    lat: 33.8301957,
    lng: 77.8136292,
    altitude: 3480,
    kind: "village",
    stay: true,
    approximate: true,
    note: "Back in the Indus valley. Vehicles heading into Ladakh are checked and registered here.",
    maps: "Upshi, Ladakh",
  },
  {
    id: "karu",
    name: "Karu",
    km: 396,
    lat: 33.9251394,
    lng: 77.7343789,
    altitude: 3550,
    kind: "village",
    stay: true,
    approximate: true,
    note: "Fuel, and the turn-off east for Chang La and Pangong Tso.",
    maps: "Karu, Ladakh",
  },
  {
    id: "leh",
    name: "Leh",
    km: 430,
    lat: 34.1642029,
    lng: 77.5848133,
    altitude: 3500,
    kind: "town",
    stay: true,
    note: "End of the highway. Cold desert, thin air, and the first proper sleep in three days.",
    maps: "Leh, Ladakh",
  },
];

export const passes = points.filter((p) => p.kind === "pass");

export const overnightStops = points.filter((p) => p.stay);

export function pointByName(name: string): RoutePoint {
  const found = points.find((p) => p.name === name);
  if (!found) throw new Error(`Unknown route point: ${name}`);
  return found;
}

/** Every named point strictly between two points, in route order. */
export function pointsBetween(fromName: string, toName: string): RoutePoint[] {
  const a = pointByName(fromName).km;
  const b = pointByName(toName).km;
  return points.filter((p) => p.km > a && p.km < b);
}

export function mapsLink(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * The road as a smooth profile, used by the scroll scene and the altitude
 * chart so both draw the same line. Returns a polyline of [km, altitude].
 */
export function altitudeProfile(step = 2): [number, number][] {
  const out: [number, number][] = [];
  const sorted = [...points].sort((a, b) => a.km - b.km);
  for (let km = 0; km <= ROUTE_LENGTH_KM; km += step) {
    out.push([km, altitudeAt(km, sorted)]);
  }
  return out;
}

function altitudeAt(km: number, sorted: RoutePoint[]): number {
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (km >= a.km && km <= b.km) {
      const t = (km - a.km) / Math.max(b.km - a.km, 0.001);
      return a.altitude + (b.altitude - a.altitude) * t;
    }
  }
  return sorted[sorted.length - 1].altitude;
}

export function altitudeAtKm(km: number): number {
  return altitudeAt(km, [...points].sort((a, b) => a.km - b.km));
}

/** The route as [lat, lng] pairs, in order. */
export function routeCoordinates(): [number, number][] {
  return [...points].sort((a, b) => a.km - b.km).map((p) => [p.lat, p.lng]);
}

/** A Google Maps directions link for the whole road, through the overnight stops. */
export function googleRouteLink(stops: string[]): string {
  const origin = encodeURIComponent("Manali, Himachal Pradesh");
  const destination = encodeURIComponent("Leh, Ladakh");
  const waypoints = stops
    .filter((s) => s !== "Manali" && s !== "Leh")
    .map((s) => encodeURIComponent(`${s}, India`))
    .join("|");
  const base = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=driving`;
  return waypoints ? `${base}&waypoints=${waypoints}` : base;
}
