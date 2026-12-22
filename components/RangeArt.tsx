"use client";

/**
 * Illustrated mountain ranges for the climb scene. Everything here is drawn:
 * no photographs, no textures. Each band is one wall of peaks in a single flat
 * colour family, with a snow line and a few rock facets, so stacking bands at
 * different rates gives depth the way a screen print would.
 */

export type RangeLayer = "far" | "mid" | "near";

export const RANGE_PALETTE: Record<
  RangeLayer,
  { top: string; bottom: string; snow: string; rock: string; haze: string }
> = {
  far: { top: "#d3e2ec", bottom: "#a8c2d4", snow: "#f4f8fb", rock: "#b8cddc", haze: "rgba(214,229,238,0.8)" },
  mid: { top: "#a8bfb1", bottom: "#6d8a7c", snow: "#f2f5ee", rock: "#87a08f", haze: "rgba(196,212,206,0.5)" },
  near: { top: "#5f7f68", bottom: "#26332a", snow: "#f7f5ec", rock: "#7c6a52", haze: "rgba(150,168,152,0.32)" },
};

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Point = { x: number; y: number; peak: boolean };

/** A zigzag ridgeline: high at the frame edge, falling away toward the corridor. */
function ridgePoints(seed: number, side: "left" | "right", bias = 0, count = 21): Point[] {
  const rand = mulberry(seed);
  const points: Point[] = [];
  for (let i = 0; i < count; i++) {
    const x = (i / (count - 1)) * 100;
    const inward = side === "left" ? x / 100 : 1 - x / 100;
    const trend = 10 + 36 * Math.pow(inward, 0.7);
    const peak = i % 2 === 0;
    const amp = peak ? -(3 + rand() * 11) : 5 + rand() * 9;
    points.push({
      x,
      y: Math.max(2, Math.min(88, trend + amp + bias + (rand() - 0.5) * 5)),
      peak,
    });
  }
  return points;
}

function bodyPath(points: Point[]) {
  let d = `M -3 ${points[0].y.toFixed(1)}`;
  for (const p of points) d += ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  d += ` L 103 ${points[points.length - 1].y.toFixed(1)} L 103 104 L -3 104 Z`;
  return d;
}

/** Snow sitting on a peak, with a broken lower edge so it does not look like a triangle. */
function snowPath(points: Point[], i: number) {
  const p = points[i];
  const left = points[i - 1] ?? p;
  const right = points[i + 1] ?? p;
  const w = Math.min(Math.abs(p.x - left.x), Math.abs(right.x - p.x)) * 0.9 + 1.5;
  const depth = 5 + (p.y % 4);
  const mid = p.x;
  return [
    `M ${(mid - w).toFixed(1)} ${(p.y + depth * 0.9).toFixed(1)}`,
    `L ${mid.toFixed(1)} ${p.y.toFixed(1)}`,
    `L ${(mid + w).toFixed(1)} ${(p.y + depth).toFixed(1)}`,
    `L ${(mid + w * 0.45).toFixed(1)} ${(p.y + depth * 0.55).toFixed(1)}`,
    `L ${(mid + w * 0.1).toFixed(1)} ${(p.y + depth * 1.15).toFixed(1)}`,
    `L ${(mid - w * 0.35).toFixed(1)} ${(p.y + depth * 0.6).toFixed(1)}`,
    "Z",
  ].join(" ");
}

export function RangeBand({
  seed,
  side,
  layer,
  className,
}: {
  seed: number;
  side: "left" | "right";
  layer: RangeLayer;
  className?: string;
}) {
  const palette = RANGE_PALETTE[layer];
  const bias = layer === "far" ? -12 : layer === "near" ? 30 : 6;
  const points = ridgePoints(seed, side, bias);
  const backPoints = ridgePoints(seed + 991, side, bias - 13);
  const body = bodyPath(points);
  const backBody = bodyPath(backPoints);
  const id = `${layer}-${side}-${seed}`;

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`body-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.top} />
          <stop offset="70%" stopColor={palette.bottom} />
          <stop offset="100%" stopColor={palette.bottom} />
        </linearGradient>
        <linearGradient id={`haze-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor={palette.haze} />
        </linearGradient>
      </defs>
      <path d={backBody} fill={palette.top} opacity={0.42} />
      <path d={body} fill={`url(#body-${id})`} />
      <path
        d={body}
        fill="none"
        stroke={palette.snow}
        strokeOpacity={0.3}
        strokeWidth={0.4}
        vectorEffect="non-scaling-stroke"
      />
      {points.map((p, i) =>
        p.peak && p.y < 40 ? (
          <path key={`snow-${i}`} d={snowPath(points, i)} fill={palette.snow} opacity={0.92} />
        ) : null
      )}
      {points.map((p, i) =>
        p.peak && i % 4 === 0 ? (
          <path
            key={`rock-${i}`}
            d={`M ${p.x.toFixed(1)} ${(p.y + 1).toFixed(1)} L ${(p.x + 3.4).toFixed(1)} ${(
              p.y + 15
            ).toFixed(1)} L ${(p.x + 0.8).toFixed(1)} ${(p.y + 17).toFixed(1)} Z`}
            fill={palette.rock}
            opacity={0.28}
          />
        ) : null
      )}
      <rect x="0" y="62" width="100" height="38" fill={`url(#haze-${id})`} opacity={0.5} />
    </svg>
  );
}
