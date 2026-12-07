import React from 'react';

/** Act 1: Element 16 — 3D Crystal + 2-8-6 Bohr Atom + 1% Human Protein Mass + 4 Radiating Vectors */
export function Element16Scene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sAura" cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.68" />
          <stop offset="55%" stopColor="#fef08a" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#fffef9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="crysTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="crysSide" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <linearGradient id="goldMolten" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <filter id="zackDrop1" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      <circle cx="640" cy="280" r="245" fill="url(#sAura)" />

      {/* Beat 0: 3D Crystal + Rotating 2-8-6 Electron Shells + H2S Vapor Plume */}
      <g transform="translate(640, 274)" className="svg-pop">
        <circle r="206" fill="none" stroke="rgba(2, 132, 199, 0.35)" strokeWidth="2.5" strokeDasharray="10 8" className="svg-spin-slow" />
        <circle r="154" fill="none" stroke="rgba(217, 119, 6, 0.42)" strokeWidth="2.5" className="svg-spin-rev" />
        <circle r="104" fill="none" stroke="rgba(5, 150, 105, 0.45)" strokeWidth="2" />

        {/* 6 Outer Valence Electrons */}
        <g className="svg-spin-slow">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="206" cy="0" r="10" fill="#0284c7" filter="url(#zackDrop1)" />
              <circle cx="203" cy="-3" r="3.5" fill="#e0f2fe" />
            </g>
          ))}
        </g>

        {/* 8 Middle Shell Electrons */}
        <g className="svg-spin-rev">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="154" cy="0" r="7" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          ))}
        </g>

        {/* 2 Inner Shell Electrons */}
        <g className="svg-spin-med">
          {[0, 180].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="104" cy="0" r="5.5" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          ))}
        </g>

        {/* Rising H2S Shimmer Micro-Spheres */}
        {[-30, 0, 30].map((bx, i) => (
          <circle
            key={bx}
            cx={bx}
            cy="-74"
            r="4.5"
            fill="#facc15"
            style={{ animation: `bubbleRise ${1.8 + i * 0.4}s ease-in infinite` }}
          />
        ))}

        {/* 3D Rhombic Sulfur Crystal Core */}
        <g className="svg-float" filter="url(#zackDrop1)">
          <polygon points="0,-88 62,-22 42,78 -42,78 -62,-22" fill="url(#crysTop)" stroke="#78350f" strokeWidth="2.5" />
          <polygon points="0,-88 62,-22 0,14 -62,-22" fill="rgba(255,255,255,0.52)" />
          <polygon points="0,14 62,-22 42,78 0,78" fill="url(#crysSide)" opacity="0.72" />
          <text x="0" y="20" textAnchor="middle" fill="#0f172a" fontSize="50" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            S
          </text>
          <text x="0" y="-38" textAnchor="middle" fill="#78350f" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            16
          </text>
        </g>

        <g transform="translate(0, 236)">
          <rect x="-86" y="-15" width="172" height="28" rx="14" fill="#ffffff" stroke="#d97706" strokeWidth="1.8" />
          <text x="0" y="4" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            VALENCE: 2 - 8 - 6
          </text>
        </g>
      </g>

      {/* Crystal MP4 Cutaway Trigger */}
      <g
        transform="translate(76, 30)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('crystal-intro');
        }}
      >
        <rect width="248" height="38" rx="19" fill="#fef3c7" stroke="#d97706" strokeWidth="2" filter="url(#zackDrop1)" />
        <circle cx="21" cy="19" r="11" fill="#d97706" />
        <polygon points="18,13 27,19 18,25" fill="#ffffff" />
        <text x="42" y="24" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PLAY CRYSTAL INTRO MP4
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Human Protein Silhouette + Animated ~1% Sulfur Level */}
      <g
        transform="translate(104, 108)"
        className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}
        filter="url(#zackDrop1)"
      >
        <path
          d="M 110 22 C 126 22, 138 34, 138 50 C 138 66, 126 78, 110 78 C 94 78, 82 66, 82 50 C 82 34, 94 22, 110 22 Z
             M 66 100 C 66 86, 154 86, 154 100 L 166 210 L 138 212 L 134 322 L 86 322 L 82 212 L 54 210 Z"
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth="3"
        />
        <path d="M 76 230 L 144 230 L 134 320 L 86 320 Z" fill="url(#goldMolten)" />
        <path d="M 285 152 Q 208 152, 148 164" fill="none" stroke="#d97706" strokeWidth="4.5" className="svg-flow" />
        {beat >= 1 && (
          <circle r="6" fill="#facc15" stroke="#92400e" strokeWidth="1.5">
            <animateMotion dur="1.4s" repeatCount="indefinite" path="M 285 152 Q 208 152, 148 164" />
          </circle>
        )}
        <circle cx="110" cy="148" r="42" fill="#ffffff" stroke="#d97706" strokeWidth="3" className="svg-pulse" />
        <text x="110" y="152" textAnchor="middle" fill="#b45309" fontSize="27" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          ~1%
        </text>
        <text x="110" y="172" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PROTEIN WT
        </text>
        <rect x="16" y="344" width="188" height="32" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <text x="110" y="365" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          IN BODY PROTEINS
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): 4 Radiating Biochemical Pathways with Streaming Particles */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        {[
          { tag: '-S-S-', label: 'Disulfide Protein Locks', color: '#0284c7', bg: '#e0f2fe', y: 112, path: 'M 846 250 C 905 220, 928 144, 976 144' },
          { tag: 'MATRIX', label: 'Keratin & Chondroitin', color: '#d97706', bg: '#fef3c7', y: 204, path: 'M 846 266 C 905 250, 928 236, 976 236' },
          { tag: 'PAPS', label: '-SH Enzymes & Detox', color: '#7c3aed', bg: '#f3e8ff', y: 296, path: 'M 846 286 C 905 304, 928 328, 976 328' },
          { tag: '1g/d', label: 'Urinary SO4 (80/10/10)', color: '#059669', bg: '#d1fae5', y: 388, path: 'M 846 306 C 905 358, 928 420, 976 420' },
        ].map((item, idx) => (
          <g key={item.tag}>
            <path d={item.path} fill="none" stroke={item.color} strokeWidth="4" className="svg-flow" />
            {beat >= 2 && (
              <circle r="5.5" fill={item.color}>
                <animateMotion dur={`${1.4 + idx * 0.2}s`} repeatCount="indefinite" path={item.path} />
              </circle>
            )}
            <g transform={`translate(976, ${item.y})`} filter="url(#zackDrop1)">
              <rect width="236" height="64" rx="32" fill="#ffffff" stroke={item.color} strokeWidth="2.5" />
              <circle cx="33" cy="32" r="22" fill={item.bg} stroke={item.color} strokeWidth="1.8" />
              <text x="33" y="36" textAnchor="middle" fill={item.color} fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                {item.tag}
              </text>
              <text x="66" y="37" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
                {item.label}
              </text>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Act 2: Dietary Sources — Protease Cleavage -> Portal Vein Flow vs Inorganic Barrier Ricochet */
export function DietarySourcesScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="veinGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="50%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
        <filter id="zackDrop2" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Beat 0: Intestinal Villi + Protein Helix Unwinding into Cysteine & Methionine */}
      <g className="svg-pop">
        <path d="M 76 58 Q 240 34, 410 58 T 730 58" fill="none" stroke="#10b981" strokeWidth="9" strokeLinecap="round" />
        <path
          d="M 76 74 Q 130 92, 180 74 T 280 74 T 380 74 T 480 74 T 580 74 T 680 74"
          fill="none"
          stroke="#6ee7b7"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        <g transform="translate(84, 108)" filter="url(#zackDrop2)">
          <ellipse cx="105" cy="58" rx="96" ry="50" fill="#ecfdf5" stroke="#059669" strokeWidth="3" />
          <path d="M 32 54 Q 68 20, 104 54 T 176 54" fill="none" stroke="#059669" strokeWidth="7" strokeLinecap="round" />
          <path d="M 32 66 Q 68 100, 104 66 T 176 66" fill="none" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
          <text x="105" y="132" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            DIETARY PROTEIN (~1% S)
          </text>
        </g>

        <path d="M 294 166 L 368 166" stroke="#059669" strokeWidth="5" className="svg-flow" />

        {/* Cysteine Sphere */}
        <g transform="translate(450, 152)" className="svg-float" filter="url(#zackDrop2)">
          <circle cx="0" cy="0" r="56" fill="#fffbeb" stroke="#d97706" strokeWidth="3.5" />
          <circle cx="38" cy="-34" r="20" fill="#facc15" stroke="#92400e" strokeWidth="2" />
          <text x="38" y="-29" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="0" y="-2" textAnchor="middle" fill="#b45309" fontSize="18.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Cysteine
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            -CH2-SH
          </text>
        </g>

        {/* Methionine Sphere */}
        <g transform="translate(612, 152)" className="svg-float" filter="url(#zackDrop2)">
          <circle cx="0" cy="0" r="58" fill="#f0f9ff" stroke="#0284c7" strokeWidth="3.5" />
          <circle cx="40" cy="-36" r="21" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
          <text x="40" y="-31" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S-CH3
          </text>
          <text x="0" y="-2" textAnchor="middle" fill="#0369a1" fontSize="17.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Methionine
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            -(CH2)2-S-CH3
          </text>
        </g>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Portal Vein Stream into Systemic Tissue Pool */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 678 152 C 776 152, 816 152, 916 152" fill="none" stroke="url(#veinGrad)" strokeWidth="42" strokeLinecap="round" />
        <path d="M 678 152 C 776 152, 816 152, 916 152" fill="none" stroke="#059669" strokeWidth="4" className="svg-flow" />
        <circle r="9.5" fill="#facc15" stroke="#92400e" strokeWidth="2">
          <animateMotion dur="1.3s" repeatCount="indefinite" path="M 678 152 L 920 152" />
        </circle>
        <circle r="8.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5">
          <animateMotion dur="1.3s" begin="0.65s" repeatCount="indefinite" path="M 678 152 L 920 152" />
        </circle>

        <g transform="translate(932, 58)" filter="url(#zackDrop2)">
          <circle cx="130" cy="96" r="92" fill="#ecfdf5" stroke="#059669" strokeWidth="3.5" className="svg-pulse" />
          <circle cx="130" cy="96" r="68" fill="#ffffff" stroke="#10b981" strokeWidth="2" strokeDasharray="6 5" className="svg-spin-slow" />
          <text x="130" y="86" textAnchor="middle" fill="#047857" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            SYSTEMIC
          </text>
          <text x="130" y="108" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            TISSUE POOL
          </text>
          <text x="130" y="132" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ABSORBED &amp; UTILIZED
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Inorganic Na+, K+, Mg++ Ricochet Off Barrier */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <rect x="820" y="326" width="22" height="196" rx="11" fill="#e11d48" filter="url(#zackDrop2)" />
        <text x="831" y="310" textAnchor="middle" fill="#be123c" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CELLULAR BARRIER
        </text>

        {[
          { label: 'Na+ SO4', x: 138, y: 364 },
          { label: 'K+ SO4', x: 358, y: 364 },
          { label: 'Mg++ SO4', x: 578, y: 364 },
        ].map((salt) => (
          <g key={salt.label} transform={`translate(${salt.x}, ${salt.y})`} className="svg-deflect" filter="url(#zackDrop2)">
            <polygon points="80,0 150,36 124,112 36,112 10,36" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3" />
            <text x="80" y="62" textAnchor="middle" fill="#be123c" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              {salt.label}
            </text>
            <text x="80" y="86" textAnchor="middle" fill="#881337" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              INORGANIC
            </text>
          </g>
        ))}

        <path d="M 786 394 L 814 422 L 786 450" fill="none" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 812 422 Q 768 486, 720 474" fill="none" stroke="#fb7185" strokeWidth="4" strokeDasharray="8 6" />

        <g transform="translate(888, 366)" filter="url(#zackDrop2)">
          <rect width="294" height="114" rx="20" fill="#fff1f2" stroke="#e11d48" strokeWidth="3" />
          <line x1="26" y1="26" x2="62" y2="62" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" />
          <line x1="62" y1="26" x2="26" y2="62" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" />
          <text x="84" y="48" fill="#be123c" fontSize="21" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            NOT UTILIZED
          </text>
          <text x="26" y="88" fill="#881337" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Dietary inorganic sulfates pass unassimilated
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 3: Covalent -S-S- Disulfide Snap + Insulin Hormone + Y-Shaped IgG Antibody */
export function DisulfideScene({ beat }) {
  const locked = beat >= 1;
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="polyA" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id="polyB" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <filter id="zackDrop3" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Beat 0: Two Approaching Polypeptide Ribbons */}
      <g transform={`translate(0, ${locked ? 16 : -14})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 140 102 Q 310 48, 480 102 T 820 102 T 1140 102"
          fill="none"
          stroke="url(#polyA)"
          strokeWidth="20"
          strokeLinecap="round"
          filter="url(#zackDrop3)"
        />
        <text x="150" y="54" fill="#0369a1" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain A
        </text>
        {[420, 660, 920].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="102" r="24" fill="#facc15" stroke="#78350f" strokeWidth="3" />
            <text x={cx} y="108" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <g transform={`translate(0, ${locked ? -16 : 16})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 140 246 Q 310 302, 480 246 T 820 246 T 1140 246"
          fill="none"
          stroke="url(#polyB)"
          strokeWidth="20"
          strokeLinecap="round"
          filter="url(#zackDrop3)"
        />
        <text x="150" y="294" fill="#047857" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain B
        </text>
        {[420, 660, 920].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="246" r="24" fill="#facc15" stroke="#78350f" strokeWidth="3" />
            <text x={cx} y="252" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Disulfide Bridges Snap + Insulin Molecule */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        {[420, 660, 920].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="130" x2={cx} y2="218" stroke="#d97706" strokeWidth="8" className="svg-flow" />
            <rect x={cx - 46} y="157" width="92" height="34" rx="17" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" filter="url(#zackDrop3)" />
            <text x={cx} y="179" textAnchor="middle" fill="#92400e" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -S-S-
            </text>
          </g>
        ))}

        <g transform="translate(110, 344)" filter="url(#zackDrop3)">
          <rect width="488" height="168" rx="24" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.6" />
          <g transform="translate(24, 20)">
            <path d="M 18 42 C 48 16, 118 16, 148 42" fill="none" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" />
            <path d="M 12 88 C 48 114, 118 114, 154 88" fill="none" stroke="#059669" strokeWidth="10" strokeLinecap="round" />
            <line x1="48" y1="32" x2="48" y2="96" stroke="#d97706" strokeWidth="5" className="svg-flow" />
            <line x1="118" y1="32" x2="118" y2="96" stroke="#d97706" strokeWidth="5" className="svg-flow" />
            <circle cx="48" cy="64" r="9" fill="#facc15" stroke="#92400e" strokeWidth="2" className="svg-pulse" />
            <circle cx="118" cy="64" r="9" fill="#facc15" stroke="#92400e" strokeWidth="2" className="svg-pulse" />
          </g>
          <text x="208" y="54" fill="#0369a1" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Insulin Hormone
          </text>
          <text x="208" y="86" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
            21-aa A-chain &amp; 30-aa B-chain
          </text>
          <text x="208" y="108" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
            locked by inter-chain -S-S- bonds
          </text>
          <text x="208" y="138" fill="#b45309" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ACTIVE HORMONE CONFORMATION
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Y-Shaped Immunoglobulin Antibody */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(682, 344)" filter="url(#zackDrop3)">
          <rect width="488" height="168" rx="24" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.6" />
          <g transform="translate(30, 16)" className="svg-float">
            <path d="M 74 124 L 74 68 L 32 22 M 74 68 L 116 22" stroke="#7c3aed" strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="M 48 46 L 18 14 M 100 46 L 130 14" stroke="#0284c7" strokeWidth="8" strokeLinecap="round" fill="none" />
            <line x1="60" y1="78" x2="88" y2="78" stroke="#f59e0b" strokeWidth="5.5" />
            <line x1="60" y1="92" x2="88" y2="92" stroke="#f59e0b" strokeWidth="5.5" />
            <circle cx="44" cy="40" r="6.5" fill="#facc15" stroke="#92400e" strokeWidth="1.5" />
            <circle cx="104" cy="40" r="6.5" fill="#facc15" stroke="#92400e" strokeWidth="1.5" />
            <circle cx="24" cy="18" r="6" fill="#06b6d4" className="svg-pulse" />
            <circle cx="124" cy="18" r="6" fill="#06b6d4" className="svg-pulse" />
          </g>
          <text x="192" y="54" fill="#6d28d9" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Immunoglobulins
          </text>
          <text x="192" y="86" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
            Heavy &amp; light antibody chains
          </text>
          <text x="192" y="108" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
            riveted by hinge -S-S- bridges
          </text>
          <text x="192" y="138" fill="#b45309" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ANTIGEN-BINDING Y-FRAME
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 4: Animated Knee Joint Compression (Chondroitin) + Hair/Nail Keratin Cross-Rungs */
export function StructuralTissuesScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="boneGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <filter id="zackDrop4" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Beat 0: Anatomical Knee Joint with Rhythmic Cushion Compression */}
      <g transform="translate(88, 28)" className="svg-pop">
        <text x="240" y="30" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CARTILAGE &amp; BONE: CHONDROITIN SULFATES
        </text>
        <g transform="translate(240, 232)" filter="url(#zackDrop4)">
          <g className="svg-squish">
            <path
              d="M -112 -158 L -102 -82 C -144 -52, -144 -26, -110 -12 C -50 6, 50 6, 110 -12 C 144 -26, 144 -52, 102 -82 L 112 -158 Z"
              fill="url(#boneGrad)"
              stroke="#64748b"
              strokeWidth="3"
            />
            <path d="M 0 -130 L 0 -92" stroke="#0284c7" strokeWidth="5" className="svg-flow" />
          </g>
          {/* Hydrated Blue Chondroitin Sulfate Cartilage Cushion */}
          <g className="svg-cushion">
            <rect x="-126" y="-10" width="252" height="44" rx="22" fill="#7dd3fc" stroke="#0284c7" strokeWidth="3.5" />
            {[-90, -45, 0, 45, 90].map((x) => (
              <g key={x}>
                <line x1={x} y1="-4" x2={x} y2="28" stroke="#d97706" strokeWidth="4.5" />
                <circle cx={x} cy="12" r="7" fill="#facc15" stroke="#92400e" strokeWidth="1.8" />
              </g>
            ))}
          </g>
          {/* Lower Bone Epiphysis */}
          <path
            d="M -110 42 C -50 24, 50 24, 110 42 C 144 58, 144 88, 102 114 L 112 184 L -112 184 L -102 114 C -144 88, -144 58, -110 42 Z"
            fill="url(#boneGrad)"
            stroke="#64748b"
            strokeWidth="3"
          />
          <path d="M 0 154 L 0 116" stroke="#0284c7" strokeWidth="5" className="svg-flow" />
        </g>
        <rect x="38" y="454" width="404" height="44" rx="22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <text x="240" y="481" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Hydrated SO4 Cushion Absorbs Joint Shock
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Hair Shaft & Nail Keratin Coiled-Coil Helices */}
      <g transform="translate(684, 28)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <text x="256" y="30" textAnchor="middle" fill="#b45309" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          HAIR &amp; NAIL MATRIX: SULFUR-RICH KERATIN
        </text>
        <g transform="translate(26, 66)" filter="url(#zackDrop4)">
          <rect width="460" height="334" rx="167" fill="#fffbeb" stroke="#d97706" strokeWidth="3.5" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(34, ${row * 66 + 46})`}>
              <path d="M 0 18 Q 98 -8, 196 18 T 392 18" fill="none" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" />
              <path d="M 0 18 Q 98 44, 196 18 T 392 18" fill="none" stroke="#b45309" strokeWidth="7" strokeLinecap="round" opacity="0.82" />
            </g>
          ))}
        </g>
        <rect x="64" y="454" width="384" height="44" rx="22" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="256" y="481" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Dense Alpha-Keratin Polypeptide Cables
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Disulfide -S-S- Cross-Rungs Locking Keratin Tensile Strength */}
      <g transform="translate(684, 28)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(60, 112)">
          {[74, 168, 262, 338].map((x) => (
            <g key={x}>
              <line x1={x} y1="18" x2={x} y2="216" stroke="#0284c7" strokeWidth="5.5" className="svg-flow" />
              {[52, 118, 184].map((cy) => (
                <g key={cy}>
                  <circle cx={x} cy={cy} r="10.5" fill="#facc15" stroke="#78350f" strokeWidth="2" />
                  <text x={x} y={cy + 3.5} textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    S
                  </text>
                </g>
              ))}
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

/** Act 5: Animated Enzyme -SH Catalytic Jaw + Glutathione H2O2 Shield + Redox Switch Gear */
export function ThiolCatalystScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="enzymeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fffef9" stopOpacity="0" />
        </radialGradient>
        <filter id="zackDrop5" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      <circle cx="640" cy="260" r="220" fill="url(#enzymeGlow)" />

      {/* Beat 0: Animated Enzyme Catalytic Mouth with -SH Nucleophile */}
      <g transform="translate(640, 244)" className="svg-pop" filter="url(#zackDrop5)">
        <path d="M -120 -16 A 126 126 0 1 1 112 -62 L 16 -12 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="4" />
        <path d="M -120 16 A 126 126 0 1 0 112 62 L 16 12 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="4" className="svg-jaw" />
        <circle cx="-18" cy="0" r="40" fill="#facc15" stroke="#92400e" strokeWidth="3.5" />
        <text x="-18" y="8" textAnchor="middle" fill="#0f172a" fontSize="27" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          -SH
        </text>
        <circle r="15" fill="#059669" stroke="#ffffff" strokeWidth="2.5">
          <animateMotion dur="1.9s" repeatCount="indefinite" path="M 150 -24 L 38 0 L 150 28" />
        </circle>
        <rect x="-118" y="-170" width="236" height="34" rx="17" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
        <text x="0" y="-148" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          ENZYME -SH ACTIVE SITE
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Glutathione (GSH) Antioxidant Force-Field */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 418 244 L 510 244" stroke="#059669" strokeWidth="5" className="svg-flow" />

        <g transform="translate(86, 114)" filter="url(#zackDrop5)">
          <path d="M 326 24 C 362 92, 362 188, 326 258" fill="none" stroke="#10b981" strokeWidth="14" strokeLinecap="round" className="svg-pulse" />

          {/* Incoming Peroxide Sparks */}
          <circle cx="52" cy="76" r="24" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3" />
          <text x="52" y="81" textAnchor="middle" fill="#be123c" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            H2O2
          </text>
          <path d="M 80 76 L 166 110" stroke="#e11d48" strokeWidth="4" className="svg-flow" />
          {beat >= 1 && (
            <circle r="6" fill="#e11d48">
              <animateMotion dur="1.2s" repeatCount="indefinite" path="M 80 76 L 166 110" />
            </circle>
          )}

          <g transform="translate(154, 82)">
            <circle cx="56" cy="56" r="56" fill="#ecfdf5" stroke="#059669" strokeWidth="3.5" />
            <text x="56" y="46" textAnchor="middle" fill="#047857" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              GSH
            </text>
            <text x="56" y="70" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Glu-Cys(-SH)-Gly
            </text>
          </g>

          <g transform="translate(24, 198)">
            <path d="M 148 10 L 92 24" stroke="#0284c7" strokeWidth="4" className="svg-flow" />
            {beat >= 1 && (
              <circle r="5.5" fill="#0284c7">
                <animateMotion dur="1.2s" repeatCount="indefinite" path="M 148 10 L 92 24" />
              </circle>
            )}
            <circle cx="52" cy="34" r="24" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <text x="52" y="39" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              2 H2O
            </text>
          </g>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Reversible Redox Gear + Integrity Strip */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 772 244 L 866 244" stroke="#7c3aed" strokeWidth="5" className="svg-flow" />

        <g transform="translate(874, 114)" filter="url(#zackDrop5)">
          <circle cx="158" cy="130" r="114" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="3.5" />
          <circle cx="158" cy="130" r="88" fill="none" stroke="#a78bfa" strokeWidth="8" strokeDasharray="24 14" className="svg-spin-slow" />
          <text x="158" y="108" textAnchor="middle" fill="#6d28d9" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            REDOX CYCLE
          </text>
          <text x="158" y="138" textAnchor="middle" fill="#b45309" fontSize="19.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2 R-SH &lt;=&gt; R-S-S-R
          </text>
          <text x="158" y="166" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Protects active pockets
          </text>
        </g>

        <g transform="translate(340, 444)" filter="url(#zackDrop5)">
          <rect width="600" height="54" rx="27" fill="#fffbeb" stroke="#d97706" strokeWidth="2.2" />
          <text x="300" y="33" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Heavy metals or oxidation block -SH and halt enzyme velocity
          </text>
        </g>
      </g>
    </svg>
  );
}
