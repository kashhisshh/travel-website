import type { CSSProperties } from "react";

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export interface RidgeSpec {
  seed: number;
  peaks?: number;
  /** Width of the drawing box. Widen it for layers that pan across the screen. */
  width?: number;
  /** How tall the tallest peaks are, as a fraction of the box height. */
  height?: number;
  /** How much the ridge sits off the floor, as a fraction. */
  base?: number;
  jag?: number;
}

/** A deterministic mountain skyline, as an SVG path in a width x 400 box. */
export function ridgePath({
  seed,
  peaks = 9,
  width = 1200,
  height = 0.55,
  base = 0.12,
  jag = 0.06,
}: RidgeSpec): { path: string; top: number; width: number } {
  const W = width;
  const H = 400;
  const rnd = seeded(seed);
  const pts: [number, number][] = [];
  const n = peaks * 2;

  const gap = W / n;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const jitter = i === 0 || i === n ? 0 : (rnd() - 0.5) * gap * 0.7;
    const x = Math.min(Math.max(t * W + jitter, 0), W);
    const env = 0.5 + 0.5 * Math.sin(Math.PI * Math.min(Math.max(t, 0.001), 0.999));
    const peak = i % 2 === 0 ? 0.75 + rnd() * 0.35 : 0.34 + rnd() * 0.24;
    const y = H - (base * H + env * height * H * peak * (0.55 + rnd() * 0.45)) - rnd() * jag * H;
    pts.push([x, y]);
  }

  const top = Math.min(...pts.map((p) => p[1]));
  const d = [
    `M 0 ${H}`,
    ...pts.map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`),
    `L ${W} ${H}`,
    "Z",
  ].join(" ");

  return { path: d, top, width: W };
}

interface RidgeProps {
  id: string;
  spec: RidgeSpec;
  fill: string;
  snow?: number;
  snowColor?: string;
  className?: string;
  style?: CSSProperties;
  /** "none" stretches to the box, "slice" keeps peaks in proportion and crops. */
  fit?: "none" | "slice";
}

export function Ridge({
  id,
  spec,
  fill,
  snow = 0,
  snowColor = "rgba(255, 255, 255, 0.95)",
  className,
  style,
  fit = "none",
}: RidgeProps) {
  const { path, top, width } = ridgePath(spec);
  const snowLine = top + 400 * 0.09;

  return (
    <svg
      viewBox={`0 0 ${width} 400`}
      preserveAspectRatio={fit === "slice" ? "xMidYMax slice" : "none"}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`clip-${id}`}>
          <path d={path} />
        </clipPath>
        <linearGradient id={`snow-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={snowColor} stopOpacity={snow} />
          <stop offset="55%" stopColor={snowColor} stopOpacity={snow * 0.28} />
          <stop offset="100%" stopColor={snowColor} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={path} fill={fill} />
      {snow > 0 && (
        <g clipPath={`url(#clip-${id})`}>
          <rect x="0" y={Math.max(snowLine, 0)} width={width} height="90" fill={`url(#snow-${id})`} />
        </g>
      )}
    </svg>
  );
}

/** A small poster for a stop: sky, sun, two ridges. */
export function StopPoster({
  seed,
  alt,
  kind,
}: {
  seed: number;
  alt: number;
  kind: "town" | "village" | "camp" | "pass" | "landmark";
}) {
  const high = alt > 4000;
  const sky = high
    ? ["#7fb0d0", "#a6c9dc", "#cfe0e2", "#eef2ea"]
    : ["#93bcd6", "#bdd3d2", "#e3d8bc", "#f2c99c"];
  const sunY = high ? 150 : 205;
  const sunColor = high ? "#fffaf0" : "#fff0cf";

  const back = ridgePath({ seed: seed + 3, peaks: 7, width: 1200, height: 0.52, base: 0.12, jag: 0.05 });
  const front = ridgePath({ seed: seed + 11, peaks: 9, width: 1200, height: 0.34, base: 0.0, jag: 0.06 });

  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`sky-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="45%" stopColor={sky[1]} />
          <stop offset="78%" stopColor={sky[2]} />
          <stop offset="100%" stopColor={sky[3]} />
        </linearGradient>
        <radialGradient id={`glow-${seed}`}>
          <stop offset="0%" stopColor={sunColor} stopOpacity="0.85" />
          <stop offset="50%" stopColor={sunColor} stopOpacity="0.22" />
          <stop offset="100%" stopColor={sunColor} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#sky-${seed})`} />
      <circle cx="288" cy={sunY} r="92" fill={`url(#glow-${seed})`} />
      <circle cx="288" cy={sunY} r="16" fill={sunColor} opacity="0.95" />
      <path d={back.path} fill="rgba(60, 83, 71, 0.42)" transform="scale(0.3333, 0.78)" />
      <path d={front.path} fill={high ? "#3c5347" : "#3a4b41"} transform="scale(0.3333, 0.78)" />
      {kind === "pass" && (
        <g opacity="0.8">
          <path d="M 40 226 l 9 -14 l 9 14 z" fill={sunColor} opacity="0.85" />
        </g>
      )}
    </svg>
  );
}
