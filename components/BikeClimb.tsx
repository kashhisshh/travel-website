"use client";

import type { MotionValue } from "framer-motion";

/**
 * The rider, side view facing right, with both wheels spinning and the whole
 * bike leaning into the climb. Everything is SVG, nothing traced.
 */
export function BikeClimb({
  reduced,
  className,
}: {
  reduced: boolean;
  className?: string;
}) {

  const spokes = (cx: number, cy: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i;
      return (
        <line
          key={i}
          x1={cx + Math.cos(a) * 6}
          y1={cy + Math.sin(a) * 6}
          x2={cx + Math.cos(a) * 27}
          y2={cy + Math.sin(a) * 27}
          stroke="#b9a482"
          strokeOpacity="0.5"
          strokeWidth="1.4"
        />
      );
    });

  return (
    <svg viewBox="0 0 260 150" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cb-body" x1="0.1" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#6b5a44" />
          <stop offset="38%" stopColor="#3a3024" />
          <stop offset="100%" stopColor="#16120d" />
        </linearGradient>
        <linearGradient id="cb-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6e4" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#c9b08c" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#fff6e4" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="cb-lamp">
          <stop offset="0%" stopColor="#ffeccb" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffeccb" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cb-rider" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b2419" />
          <stop offset="100%" stopColor="#14100b" />
        </linearGradient>
      </defs>

      {/* rear wheel */}
      <g className={reduced ? undefined : "bike-wheel bike-wheel-rear"}>
        <circle cx="58" cy="100" r="31" fill="#1d1712" />
        <circle cx="58" cy="100" r="31" stroke="url(#cb-rim)" strokeWidth="1.4" />
        {spokes(58, 100)}
        <circle cx="58" cy="100" r="5" fill="#d8c3a0" />
      </g>

      {/* front wheel */}
      <g className={reduced ? undefined : "bike-wheel bike-wheel-front"}>
        <circle cx="212" cy="100" r="31" fill="#1d1712" />
        <circle cx="212" cy="100" r="31" stroke="url(#cb-rim)" strokeWidth="1.4" />
        {spokes(212, 100)}
        <circle cx="212" cy="100" r="5" fill="#d8c3a0" />
      </g>

      {/* frame */}
      <g stroke="#241d16" strokeLinecap="round">
        <path d="M58 100 L108 88" strokeWidth="7" />
        <path d="M74 74 L98 62" strokeWidth="5" />
        <path d="M212 100 L194 58" strokeWidth="6" />
        <path d="M203 98 L186 62" strokeWidth="3" stroke="#4a3d2c" />
      </g>
      <path d="M40 82 A 30 30 0 0 1 80 76" stroke="#241d16" strokeWidth="6" strokeLinecap="round" />
      <path d="M184 82 A 32 32 0 0 1 240 88" stroke="#241d16" strokeWidth="6" strokeLinecap="round" />

      {/* bodywork */}
      <path
        d="M78 44 L96 41 L112 47 L128 45 L146 34 L164 34 L176 41 L184 33 L190 24 L197 31
           L204 43 L211 53 L199 63 L187 73 L171 86 L150 93 L121 93 L108 86 L103 74 L97 60 L88 50 Z"
        fill="url(#cb-body)"
        stroke="url(#cb-rim)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M100 45 L128 45 L127 51 L101 51 Z" fill="#080b10" opacity="0.85" />
      <path d="M184 33 L190 24 L197 31 L190 34 Z" fill="#fff6e4" fillOpacity="0.22" />
      <circle cx="208" cy="54" r="12" fill="url(#cb-lamp)" />
      <path d="M78 44 L85 43 L85 49 L79 49 Z" fill="#b5522f" opacity="0.9" />
      <rect x="86" y="57" width="26" height="7" rx="3.5" fill="#1d1712" stroke="#6b5a44" strokeWidth="0.8" />

      {/* rider: hips, back, helmet, arm, leg */}
      <g fill="url(#cb-rider)">
        <path d="M120 50 L140 40 L152 30 L166 24 L176 30 L170 42 L156 52 L140 58 L126 58 Z" />
        <circle cx="176" cy="22" r="9" />
        <path d="M168 50 L196 44 L199 50 L172 57 Z" />
        <path d="M124 56 L140 74 L134 80 L116 62 Z" />
      </g>
      <circle cx="176" cy="22" r="9" fill="none" stroke="#d8c3a0" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M168 18 A 10 10 0 0 1 185 20" stroke="#ffd9b8" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
