import React from 'react';

/** Act 1: Element 16 — Oversized 3D Crystal + 2-8-6 Bohr Orbits + 1% Mass + 4 Radiating Pillars */
export function Element16Scene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sAura" cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#fef08a" stopOpacity="0.25" />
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
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      <circle cx="640" cy="276" r="248" fill="url(#sAura)" />

      {/* Beat 0: Oversized 3D Crystal + Rotating 2-8-6 Electron Shells + Rising H2S Spheres */}
      <g transform="translate(640, 270)" className="svg-pop">
        <circle r="204" fill="none" stroke="rgba(2, 132, 199, 0.42)" strokeWidth="3" strokeDasharray="12 8" className="svg-spin-slow" />
        <circle r="154" fill="none" stroke="rgba(217, 119, 6, 0.48)" strokeWidth="3" className="svg-spin-rev" />
        <circle r="104" fill="none" stroke="rgba(5, 150, 105, 0.5)" strokeWidth="2.5" />

        {/* 6 Outer Valence Electrons with Bright Sparks */}
        <g className="svg-spin-slow">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="204" cy="0" r="12" fill="#0284c7" filter="url(#zackDrop1)" />
              <circle cx="200" cy="-4" r="4" fill="#e0f2fe" />
            </g>
          ))}
        </g>

        {/* 8 Middle Shell Electrons */}
        <g className="svg-spin-rev">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="154" cy="0" r="8.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
            </g>
          ))}
        </g>

        {/* 2 Inner Shell Electrons */}
        <g className="svg-spin-med">
          {[0, 180].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="104" cy="0" r="7" fill="#059669" stroke="#ffffff" strokeWidth="2" />
            </g>
          ))}
        </g>

        {/* Rising Volatile H2S Micro-Bubbles */}
        {[-34, 0, 34].map((bx, i) => (
          <circle
            key={bx}
            cx={bx}
            cy="-76"
            r="5.5"
            fill="#facc15"
            stroke="#92400e"
            strokeWidth="1"
            style={{ animation: `bubbleRise ${1.7 + i * 0.38}s ease-in infinite` }}
          />
        ))}

        {/* 3D Rhombic Sulfur Crystal Core */}
        <g className="svg-float" filter="url(#zackDrop1)">
          <polygon points="0,-90 66,-22 44,82 -44,82 -66,-22" fill="url(#crysTop)" stroke="#78350f" strokeWidth="3" />
          <polygon points="0,-90 66,-22 0,14 -66,-22" fill="rgba(255,255,255,0.55)" />
          <polygon points="0,14 66,-22 44,82 0,82" fill="url(#crysSide)" opacity="0.74" />
          <text x="0" y="24" textAnchor="middle" fill="#0f172a" fontSize="56" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            S
          </text>
          <text x="0" y="-38" textAnchor="middle" fill="#78350f" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            16
          </text>
        </g>

        <g transform="translate(0, 240)">
          <rect x="-106" y="-18" width="212" height="36" rx="18" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" filter="url(#zackDrop1)" />
          <text x="0" y="6" textAnchor="middle" fill="#92400e" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SHELLS: 2 - 8 - 6
          </text>
        </g>
      </g>

      {/* Crystal MP4 Cutaway Trigger */}
      <g
        transform="translate(96, 36)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('crystal-intro');
        }}
      >
        <rect width="270" height="44" rx="22" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" filter="url(#zackDrop1)" />
        <circle cx="24" cy="22" r="13" fill="#d97706" />
        <polygon points="20,15 31,22 20,29" fill="#ffffff" />
        <text x="48" y="28" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PLAY CRYSTAL INTRO MP4
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Large Human Protein Silhouette + ~1% Mass */}
      <g
        transform="translate(116, 108)"
        className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}
        filter="url(#zackDrop1)"
      >
        <path
          d="M 118 20 C 138 20, 152 34, 152 52 C 152 70, 138 84, 118 84 C 98 84, 84 70, 84 52 C 84 34, 98 20, 118 20 Z
             M 64 106 C 64 90, 172 90, 172 106 L 186 226 L 154 228 L 148 342 L 88 342 L 82 228 L 50 226 Z"
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth="3.5"
        />
        <path d="M 78 244 L 158 244 L 148 340 L 88 340 Z" fill="url(#goldMolten)" />
        <path d="M 318 158 Q 230 158, 162 172" fill="none" stroke="#d97706" strokeWidth="5.5" className="svg-flow" />
        {beat >= 1 && (
          <circle r="7.5" fill="#facc15" stroke="#92400e" strokeWidth="2">
            <animateMotion dur="1.3s" repeatCount="indefinite" path="M 318 158 Q 230 158, 162 172" />
          </circle>
        )}
        <circle cx="118" cy="162" r="48" fill="#ffffff" stroke="#d97706" strokeWidth="3.5" className="svg-pulse" />
        <text x="118" y="168" textAnchor="middle" fill="#b45309" fontSize="32" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          ~1%
        </text>
        <text x="118" y="190" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PROTEIN WT
        </text>
        <rect x="4" y="358" width="228" height="38" rx="19" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
        <text x="118" y="383" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          IN BODY PROTEINS
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): 4 Oversized Biochemical Pathway Badges */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        {[
          { tag: '-S-S-', label: 'Disulfide Locks', color: '#0284c7', bg: '#e0f2fe', y: 90, path: 'M 844 240 C 902 204, 926 128, 964 128' },
          { tag: 'MATRIX', label: 'Keratin & Cartilage', color: '#d97706', bg: '#fef3c7', y: 192, path: 'M 844 260 C 902 246, 926 230, 964 230' },
          { tag: 'PAPS', label: '-SH & Liver Detox', color: '#7c3aed', bg: '#f3e8ff', y: 294, path: 'M 844 282 C 902 302, 926 332, 964 332' },
          { tag: '1g/d', label: '80 / 10 / 10 SO4', color: '#059669', bg: '#d1fae5', y: 396, path: 'M 844 304 C 902 362, 926 434, 964 434' },
        ].map((item, idx) => (
          <g key={item.tag}>
            <path d={item.path} fill="none" stroke={item.color} strokeWidth="5" className="svg-flow" />
            {beat >= 2 && (
              <circle r="7" fill={item.color}>
                <animateMotion dur={`${1.3 + idx * 0.18}s`} repeatCount="indefinite" path={item.path} />
              </circle>
            )}
            <g transform={`translate(964, ${item.y})`} filter="url(#zackDrop1)">
              <rect width="268" height="76" rx="38" fill="#ffffff" stroke={item.color} strokeWidth="3" />
              <circle cx="38" cy="38" r="26" fill={item.bg} stroke={item.color} strokeWidth="2" />
              <text x="38" y="43" textAnchor="middle" fill={item.color} fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                {item.tag}
              </text>
              <text x="76" y="44" fill="#0f172a" fontSize="16.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
                {item.label}
              </text>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Act 2: Dietary Sources — Large Protease Helix -> Portal Stream vs Inorganic Barrier Ricochet */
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
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Beat 0: Intestinal Brush Border + Protein Unwinding into Oversized Cysteine & Methionine */}
      <g className="svg-pop">
        <path d="M 80 54 Q 240 28, 410 54 T 730 54" fill="none" stroke="#10b981" strokeWidth="10" strokeLinecap="round" />
        <path
          d="M 80 72 Q 130 92, 180 72 T 280 72 T 380 72 T 480 72 T 580 72 T 680 72"
          fill="none"
          stroke="#6ee7b7"
          strokeWidth="6"
          strokeLinecap="round"
        />

        <g transform="translate(86, 102)" filter="url(#zackDrop2)">
          <ellipse cx="108" cy="60" rx="100" ry="54" fill="#ecfdf5" stroke="#059669" strokeWidth="3.5" />
          <path d="M 32 56 Q 68 20, 106 56 T 182 56" fill="none" stroke="#059669" strokeWidth="8" strokeLinecap="round" />
          <path d="M 32 70 Q 68 106, 106 70 T 182 70" fill="none" stroke="#0284c7" strokeWidth="6.5" strokeLinecap="round" />
          <text x="108" y="138" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            PROTEIN (~1% S)
          </text>
        </g>

        <path d="M 298 162 L 372 162" stroke="#059669" strokeWidth="6" className="svg-flow" />

        <g transform="translate(456, 152)" className="svg-float" filter="url(#zackDrop2)">
          <circle cx="0" cy="0" r="64" fill="#fffbeb" stroke="#d97706" strokeWidth="4" />
          <circle cx="44" cy="-40" r="24" fill="#facc15" stroke="#92400e" strokeWidth="2.5" />
          <text x="44" y="-34" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="0" y="-2" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Cysteine
          </text>
          <text x="0" y="24" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            -CH2-SH
          </text>
        </g>

        <g transform="translate(626, 152)" className="svg-float" filter="url(#zackDrop2)">
          <circle cx="0" cy="0" r="66" fill="#f0f9ff" stroke="#0284c7" strokeWidth="4" />
          <circle cx="46" cy="-42" r="25" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" />
          <text x="46" y="-36" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S-Me
          </text>
          <text x="0" y="-2" textAnchor="middle" fill="#0369a1" fontSize="20.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Methionine
          </text>
          <text x="0" y="24" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            -(CH2)2-S-CH3
          </text>
        </g>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Portal Vein Stream into Systemic Tissue Pool */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 700 152 C 790 152, 825 152, 918 152" fill="none" stroke="url(#veinGrad)" strokeWidth="48" strokeLinecap="round" />
        <path d="M 700 152 C 790 152, 825 152, 918 152" fill="none" stroke="#059669" strokeWidth="5" className="svg-flow" />
        <circle r="11" fill="#facc15" stroke="#92400e" strokeWidth="2.2">
          <animateMotion dur="1.2s" repeatCount="indefinite" path="M 700 152 L 922 152" />
        </circle>
        <circle r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="2">
          <animateMotion dur="1.2s" begin="0.6s" repeatCount="indefinite" path="M 700 152 L 922 152" />
        </circle>

        <g transform="translate(932, 52)" filter="url(#zackDrop2)">
          <circle cx="130" cy="100" r="98" fill="#ecfdf5" stroke="#059669" strokeWidth="4" className="svg-pulse" />
          <circle cx="130" cy="100" r="74" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" strokeDasharray="8 6" className="svg-spin-slow" />
          <text x="130" y="88" textAnchor="middle" fill="#047857" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            SYSTEMIC
          </text>
          <text x="130" y="114" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            TISSUE POOL
          </text>
          <text x="130" y="140" textAnchor="middle" fill="#059669" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            UTILIZED
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Oversized Inorganic Salts Ricocheting Off Cellular Wall */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <rect x="814" y="320" width="24" height="206" rx="12" fill="#e11d48" filter="url(#zackDrop2)" />
        <text x="826" y="304" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CELLULAR BARRIER
        </text>

        {[
          { label: 'Na+ SO4', x: 118, y: 360 },
          { label: 'K+ SO4', x: 344, y: 360 },
          { label: 'Mg++ SO4', x: 570, y: 360 },
        ].map((salt) => (
          <g key={salt.label} transform={`translate(${salt.x}, ${salt.y})`} className="svg-deflect" filter="url(#zackDrop2)">
            <polygon points="88,0 166,40 136,122 40,122 10,40" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3.5" />
            <text x="88" y="68" textAnchor="middle" fill="#be123c" fontSize="23" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              {salt.label}
            </text>
            <text x="88" y="94" textAnchor="middle" fill="#881337" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              INORGANIC
            </text>
          </g>
        ))}

        <path d="M 774 394 L 806 424 L 774 454" fill="none" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 804 424 Q 758 494, 708 480" fill="none" stroke="#fb7185" strokeWidth="5" strokeDasharray="10 6" />

        <g transform="translate(882, 362)" filter="url(#zackDrop2)">
          <rect width="318" height="122" rx="22" fill="#fff1f2" stroke="#e11d48" strokeWidth="3.5" />
          <line x1="26" y1="26" x2="64" y2="64" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" />
          <line x1="64" y1="26" x2="26" y2="64" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" />
          <text x="86" y="52" fill="#be123c" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            NOT UTILIZED
          </text>
          <text x="26" y="94" fill="#881337" fontSize="15.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Cannot enter protein pathways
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
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Beat 0: Thick Approaching Polypeptide Chains */}
      <g transform={`translate(0, ${locked ? 16 : -14})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 130 98 Q 310 40, 490 98 T 850 98 T 1150 98"
          fill="none"
          stroke="url(#polyA)"
          strokeWidth="24"
          strokeLinecap="round"
          filter="url(#zackDrop3)"
        />
        <text x="144" y="48" fill="#0369a1" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain A
        </text>
        {[410, 660, 920].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="98" r="28" fill="#facc15" stroke="#78350f" strokeWidth="3.5" />
            <text x={cx} y="106" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <g transform={`translate(0, ${locked ? -16 : 16})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 130 250 Q 310 308, 490 250 T 850 250 T 1150 250"
          fill="none"
          stroke="url(#polyB)"
          strokeWidth="24"
          strokeLinecap="round"
          filter="url(#zackDrop3)"
        />
        <text x="144" y="302" fill="#047857" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain B
        </text>
        {[410, 660, 920].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="250" r="28" fill="#facc15" stroke="#78350f" strokeWidth="3.5" />
            <text x={cx} y="258" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Disulfide Bridges Snap + Oversized Insulin Card */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        {[410, 660, 920].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="128" x2={cx} y2="220" stroke="#d97706" strokeWidth="9" className="svg-flow" />
            <rect x={cx - 52} y="155" width="104" height="38" rx="19" fill="#fef3c7" stroke="#d97706" strokeWidth="2.8" filter="url(#zackDrop3)" />
            <text x={cx} y="180" textAnchor="middle" fill="#92400e" fontSize="17.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -S-S-
            </text>
          </g>
        ))}

        <g transform="translate(100, 336)" filter="url(#zackDrop3)">
          <rect width="510" height="178" rx="26" fill="#f0f9ff" stroke="#0284c7" strokeWidth="3" />
          <g transform="translate(24, 24)">
            <path d="M 18 42 C 50 14, 122 14, 154 42" fill="none" stroke="#0284c7" strokeWidth="11" strokeLinecap="round" />
            <path d="M 12 92 C 50 120, 122 120, 160 92" fill="none" stroke="#059669" strokeWidth="11" strokeLinecap="round" />
            <line x1="50" y1="30" x2="50" y2="100" stroke="#d97706" strokeWidth="6" className="svg-flow" />
            <line x1="122" y1="30" x2="122" y2="100" stroke="#d97706" strokeWidth="6" className="svg-flow" />
            <circle cx="50" cy="65" r="10.5" fill="#facc15" stroke="#92400e" strokeWidth="2.2" className="svg-pulse" />
            <circle cx="122" cy="65" r="10.5" fill="#facc15" stroke="#92400e" strokeWidth="2.2" className="svg-pulse" />
          </g>
          <text x="208" y="56" fill="#0369a1" fontSize="27" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Insulin Hormone
          </text>
          <text x="208" y="92" fill="#334155" fontSize="16.5" fontWeight="600" fontFamily="Inter, sans-serif">
            A-chain (21aa) &amp; B-chain (30aa)
          </text>
          <text x="208" y="116" fill="#334155" fontSize="16.5" fontWeight="600" fontFamily="Inter, sans-serif">
            locked by -S-S- bridges
          </text>
          <text x="208" y="148" fill="#b45309" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ACTIVE HORMONE FOLD
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Oversized Y-Shaped IgG Antibody */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(670, 336)" filter="url(#zackDrop3)">
          <rect width="510" height="178" rx="26" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="3" />
          <g transform="translate(26, 20)" className="svg-float">
            <path d="M 78 130 L 78 70 L 34 22 M 78 70 L 122 22" stroke="#7c3aed" strokeWidth="12" strokeLinecap="round" fill="none" />
            <path d="M 50 48 L 18 14 M 106 48 L 138 14" stroke="#0284c7" strokeWidth="9" strokeLinecap="round" fill="none" />
            <line x1="62" y1="80" x2="94" y2="80" stroke="#f59e0b" strokeWidth="6" />
            <line x1="62" y1="96" x2="94" y2="96" stroke="#f59e0b" strokeWidth="6" />
            <circle cx="46" cy="42" r="7.5" fill="#facc15" stroke="#92400e" strokeWidth="1.8" />
            <circle cx="110" cy="42" r="7.5" fill="#facc15" stroke="#92400e" strokeWidth="1.8" />
            <circle cx="24" cy="18" r="8" fill="#06b6d4" className="svg-spark" />
            <circle cx="132" cy="18" r="8" fill="#06b6d4" className="svg-spark" />
          </g>
          <text x="192" y="56" fill="#6d28d9" fontSize="27" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Immunoglobulins
          </text>
          <text x="192" y="92" fill="#334155" fontSize="16.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Heavy &amp; light chains riveted
          </text>
          <text x="192" y="116" fill="#334155" fontSize="16.5" fontWeight="600" fontFamily="Inter, sans-serif">
            by disulfide hinge bridges
          </text>
          <text x="192" y="148" fill="#b45309" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ANTIBODY Y-ARCHITECTURE
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 4: Anatomical Knee Joint Compression + Keratin Coiled-Coil Helices */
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
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Beat 0: Anatomical Knee Joint + Chondroitin Sulfate Cushion */}
      <g transform="translate(88, 22)" className="svg-pop">
        <text x="240" y="28" textAnchor="middle" fill="#0369a1" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CHONDROITIN SULFATES (CARTILAGE &amp; BONE)
        </text>
        <g transform="translate(240, 232)" filter="url(#zackDrop4)">
          <g className="svg-squish">
            <path
              d="M -116 -160 L -106 -84 C -148 -54, -148 -26, -114 -12 C -50 6, 50 6, 114 -12 C 148 -26, 148 -54, 106 -84 L 116 -160 Z"
              fill="url(#boneGrad)"
              stroke="#64748b"
              strokeWidth="3.5"
            />
            <path d="M 0 -132 L 0 -92" stroke="#0284c7" strokeWidth="6" className="svg-flow" />
          </g>
          <g className="svg-cushion">
            <rect x="-132" y="-12" width="264" height="48" rx="24" fill="#7dd3fc" stroke="#0284c7" strokeWidth="4" />
            {[-94, -47, 0, 47, 94].map((x) => (
              <g key={x}>
                <line x1={x} y1="-4" x2={x} y2="30" stroke="#d97706" strokeWidth="5.5" />
                <circle cx={x} cy="13" r="8.5" fill="#facc15" stroke="#92400e" strokeWidth="2" />
              </g>
            ))}
          </g>
          <path
            d="M -114 44 C -50 24, 50 24, 114 44 C 148 60, 148 90, 106 116 L 116 186 L -116 186 L -106 116 C -148 90, -148 60, -114 44 Z"
            fill="url(#boneGrad)"
            stroke="#64748b"
            strokeWidth="3.5"
          />
          <path d="M 0 156 L 0 116" stroke="#0284c7" strokeWidth="6" className="svg-flow" />
        </g>
        <rect x="26" y="454" width="428" height="50" rx="25" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
        <text x="240" y="485" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Hydrated SO4 Cushion Absorbs Joint Shock
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Keratin Coils in Hair & Nails */}
      <g transform="translate(684, 22)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <text x="256" y="28" textAnchor="middle" fill="#b45309" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SULFUR-RICH KERATIN (HAIR &amp; NAILS)
        </text>
        <g transform="translate(26, 62)" filter="url(#zackDrop4)" className="svg-stretch">
          <rect width="460" height="340" rx="170" fill="#fffbeb" stroke="#d97706" strokeWidth="4" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(34, ${row * 68 + 46})`}>
              <path d="M 0 18 Q 98 -10, 196 18 T 392 18" fill="none" stroke="#f59e0b" strokeWidth="12" strokeLinecap="round" />
              <path d="M 0 18 Q 98 46, 196 18 T 392 18" fill="none" stroke="#b45309" strokeWidth="8.5" strokeLinecap="round" opacity="0.84" />
            </g>
          ))}
        </g>
        <rect x="42" y="454" width="428" height="50" rx="25" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
        <text x="256" y="485" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Dense Cysteine Disulfide Cross-Links
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): -S-S- Rungs Riveting Keratin Fibers */}
      <g transform="translate(684, 22)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(60, 108)">
          {[74, 168, 262, 338].map((x) => (
            <g key={x}>
              <line x1={x} y1="18" x2={x} y2="222" stroke="#0284c7" strokeWidth="6.5" className="svg-flow" />
              {[52, 120, 188].map((cy) => (
                <g key={cy}>
                  <circle cx={x} cy={cy} r="13" fill="#facc15" stroke="#78350f" strokeWidth="2.5" />
                  <text x={x} y={cy + 4.5} textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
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

/** Act 5: Enzyme -SH Jaw + Glutathione H2O2 Shield + Rotating Redox Gear */
export function ThiolCatalystScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="enzymeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#fffef9" stopOpacity="0" />
        </radialGradient>
        <filter id="zackDrop5" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.15" />
        </filter>
      </defs>

      <circle cx="640" cy="248" r="224" fill="url(#enzymeGlow)" />

      {/* Beat 0: Large Enzyme Catalytic Jaw with -SH Key */}
      <g transform="translate(640, 236)" className="svg-pop" filter="url(#zackDrop5)">
        <path d="M -126 -18 A 132 132 0 1 1 118 -66 L 18 -14 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="4.5" />
        <path d="M -126 18 A 132 132 0 1 0 118 66 L 18 14 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="4.5" className="svg-jaw" />
        <circle cx="-20" cy="0" r="46" fill="#facc15" stroke="#92400e" strokeWidth="4" />
        <text x="-20" y="10" textAnchor="middle" fill="#0f172a" fontSize="32" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          -SH
        </text>
        <circle r="17" fill="#059669" stroke="#ffffff" strokeWidth="3">
          <animateMotion dur="1.8s" repeatCount="indefinite" path="M 156 -26 L 42 0 L 156 32" />
        </circle>
        <rect x="-134" y="-182" width="268" height="40" rx="20" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
        <text x="0" y="-156" textAnchor="middle" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          ENZYME -SH ACTIVE SITE
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Glutathione (GSH) Force-Field */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 418 236 L 508 236" stroke="#059669" strokeWidth="6" className="svg-flow" />

        <g transform="translate(76, 102)" filter="url(#zackDrop5)">
          <path d="M 334 24 C 370 96, 370 192, 334 264" fill="none" stroke="#10b981" strokeWidth="16" strokeLinecap="round" className="svg-pulse" />

          <circle cx="54" cy="76" r="28" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3.5" />
          <text x="54" y="82" textAnchor="middle" fill="#be123c" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            H2O2
          </text>
          <path d="M 86 76 L 166 112" stroke="#e11d48" strokeWidth="5" className="svg-flow" />
          {beat >= 1 && (
            <circle r="7" fill="#e11d48">
              <animateMotion dur="1.1s" repeatCount="indefinite" path="M 86 76 L 166 112" />
            </circle>
          )}

          <g transform="translate(154, 78)">
            <circle cx="64" cy="64" r="64" fill="#ecfdf5" stroke="#059669" strokeWidth="4" />
            <text x="64" y="54" textAnchor="middle" fill="#047857" fontSize="26" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              GSH
            </text>
            <text x="64" y="82" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Glu-Cys(-SH)-Gly
            </text>
          </g>

          <g transform="translate(22, 200)">
            <path d="M 148 10 L 94 26" stroke="#0284c7" strokeWidth="5" className="svg-flow" />
            {beat >= 1 && (
              <circle r="6.5" fill="#0284c7">
                <animateMotion dur="1.1s" repeatCount="indefinite" path="M 148 10 L 94 26" />
              </circle>
            )}
            <circle cx="54" cy="36" r="28" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3.5" />
            <text x="54" y="42" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              2 H2O
            </text>
          </g>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Reversible Redox Gear + Integrity Banner */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 772 236 L 866 236" stroke="#7c3aed" strokeWidth="6" className="svg-flow" />

        <g transform="translate(874, 102)" filter="url(#zackDrop5)">
          <circle cx="164" cy="134" r="122" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="4" />
          <circle cx="164" cy="134" r="96" fill="none" stroke="#a78bfa" strokeWidth="10" strokeDasharray="24 14" className="svg-spin-slow" />
          <text x="164" y="108" textAnchor="middle" fill="#6d28d9" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            REDOX CYCLE
          </text>
          <text x="164" y="142" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2 R-SH &lt;=&gt; R-S-S-R
          </text>
          <text x="164" y="174" textAnchor="middle" fill="#475569" fontSize="14.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Protects active pockets
          </text>
        </g>

        <g transform="translate(300, 444)" filter="url(#zackDrop5)">
          <rect width="680" height="58" rx="29" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <text x="340" y="36" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Heavy metals or oxidation block -SH and halt enzyme velocity
          </text>
        </g>
      </g>
    </svg>
  );
}
