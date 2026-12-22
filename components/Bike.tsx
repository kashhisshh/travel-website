/**
 * A stylised Kawasaki Ninja H2 silhouette, drawn from scratch as vector art
 * (no photograph, nothing traced). Side view, facing right.
 */
export function Bike({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 150" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bike-body" x1="0.1" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#584a38" />
          <stop offset="38%" stopColor="#352c21" />
          <stop offset="100%" stopColor="#1b1610" />
        </linearGradient>
        <linearGradient id="bike-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6e4" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#c9b08c" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff6e4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bike-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6e4" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fff6e4" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="bike-lamp">
          <stop offset="0%" stopColor="#ffeccb" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffeccb" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bike-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffdcaa" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffdcaa" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* wheels */}
      <g>
        <circle cx="58" cy="100" r="31" fill="#241d16" />
        <circle cx="58" cy="100" r="31" stroke="url(#bike-rim)" strokeWidth="1.4" />
        <circle cx="58" cy="100" r="18" fill="none" stroke="#b9a482" strokeWidth="2.4" />
        <circle cx="58" cy="100" r="5" fill="#d8c3a0" />
        <circle cx="212" cy="100" r="31" fill="#241d16" />
        <circle cx="212" cy="100" r="31" stroke="url(#bike-rim)" strokeWidth="1.4" />
        <circle cx="212" cy="100" r="18" fill="none" stroke="#b9a482" strokeWidth="2.4" />
        <circle cx="212" cy="100" r="12" fill="none" stroke="#8a7658" strokeWidth="1.6" />
        <circle cx="212" cy="100" r="5" fill="#d8c3a0" />
      </g>

      {/* swingarm and fork */}
      <g stroke="#2e2519" strokeLinecap="round">
        <path d="M58 100 L108 88" strokeWidth="7" />
        <path d="M74 74 L98 62" strokeWidth="5" />
        <path d="M212 100 L194 58" strokeWidth="6" />
        <path d="M203 98 L186 62" strokeWidth="3" stroke="#4a3d2c" />
      </g>

      {/* rear hugger */}
      <path d="M40 82 A 30 30 0 0 1 80 76" stroke="#2e2519" strokeWidth="6" strokeLinecap="round" />

      {/* front fender */}
      <path d="M184 82 A 32 32 0 0 1 240 88" stroke="#2e2519" strokeWidth="6" strokeLinecap="round" />

      {/* body: tail, seat, tank, fairing, belly */}
      <path
        d="M78 44
           L96 41
           L112 47
           L128 45
           L146 34
           L164 34
           L176 41
           L184 33
           L190 24
           L197 31
           L204 43
           L211 53
           L199 63
           L187 73
           L171 86
           L150 93
           L121 93
           L108 86
           L103 74
           L97 60
           L88 50
           Z"
        fill="url(#bike-body)"
        stroke="url(#bike-rim)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* seat pad */}
      <path d="M100 45 L128 45 L127 51 L101 51 Z" fill="#0a0e14" opacity="0.85" />

      {/* tank highlight */}
      <path d="M146 35 L164 35 L170 41" stroke="#d8c3a0" strokeOpacity="0.6" strokeWidth="1" />

      {/* windscreen */}
      <path d="M184 33 L190 24 L197 31 L190 34 Z" fill="url(#bike-glass)" />

      {/* ram-air intake */}
      <path d="M183 70 L196 61 L192 55 L180 63 Z" fill="#1b1610" stroke="#6b5a44" strokeWidth="0.9" />

      {/* headlight */}
      <circle cx="208" cy="54" r="13" fill="url(#bike-lamp)" />
      <path d="M205 51 L212 54 L205 58 Z" fill="#ffe9c4" opacity="0.9" />
      <path d="M208 52 L254 42 L254 66 L208 58 Z" fill="url(#bike-beam)" />

      {/* exhaust under the seat */}
      <rect x="86" y="57" width="26" height="7" rx="3.5" fill="#241d16" stroke="#6b5a44" strokeWidth="0.8" />

      {/* mirror */}
      <path d="M178 36 L170 29" stroke="#6b5a44" strokeWidth="2" strokeLinecap="round" />

      {/* tail light */}
      <path d="M78 44 L85 43 L85 49 L79 49 Z" fill="#b5522f" opacity="0.9" />
    </svg>
  );
}
