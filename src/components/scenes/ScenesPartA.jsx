import React from 'react';

/** Act 1: Element 16 Title — 3D Rhombic Crystal + 2-8-6 Bohr Orbit + 1% Protein Mass Flask + 4 Radiating Pillars */
export function Element16Scene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sAura" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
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
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Beat 0: Giant 3D Crystal + Spinning 2-8-6 Bohr Atom + H2S Vapor Plume */}
      <circle cx="640" cy="340" r="295" fill="url(#sAura)" />

      <g transform="translate(640, 340)" className="svg-pop">
        {/* Three Bohr Shells (2 - 8 - 6) */}
        <circle r="222" fill="none" stroke="rgba(2, 132, 199, 0.35)" strokeWidth="2.5" strokeDasharray="10 8" className="svg-spin-slow" />
        <circle r="168" fill="none" stroke="rgba(217, 119, 6, 0.42)" strokeWidth="2.5" className="svg-spin-rev" />
        <circle r="114" fill="none" stroke="rgba(5, 150, 105, 0.45)" strokeWidth="2" />

        {/* 6 Outer Valence Electrons */}
        <g className="svg-spin-slow">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="222" cy="0" r="10.5" fill="#0284c7" filter="url(#zackDrop1)" />
              <circle cx="219" cy="-3" r="3.5" fill="#e0f2fe" />
            </g>
          ))}
        </g>

        {/* 8 Middle Shell Electrons */}
        <g className="svg-spin-rev">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="168" cy="0" r="7.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          ))}
        </g>

        {/* 2 Inner Shell Electrons */}
        <g className="svg-spin-med">
          {[0, 180].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="114" cy="0" r="6" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          ))}
        </g>

        {/* Volatile H2S Micro-Bubbles Rising */}
        {[-32, 0, 32].map((bx, i) => (
          <circle
            key={bx}
            cx={bx}
            cy="-80"
            r="5"
            fill="#facc15"
            opacity="0.7"
            style={{ animation: `bubbleRise ${1.8 + i * 0.4}s ease-in infinite` }}
          />
        ))}

        {/* 3D Rhombic Sulfur Crystal Core */}
        <g className="svg-float" filter="url(#zackDrop1)">
          <polygon points="0,-96 68,-26 46,84 -46,84 -68,-26" fill="url(#crysTop)" stroke="#78350f" strokeWidth="2.5" />
          <polygon points="0,-96 68,-26 0,14 -68,-26" fill="rgba(255,255,255,0.52)" />
          <polygon points="0,14 68,-26 46,84 0,84" fill="url(#crysSide)" opacity="0.72" />
          <text x="0" y="22" textAnchor="middle" fill="#0f172a" fontSize="54" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            S
          </text>
          <text x="0" y="-42" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            16
          </text>
        </g>

        {/* Floating Shell Stamp */}
        <g transform="translate(0, 134)">
          <rect x="-78" y="-16" width="156" height="30" rx="15" fill="#ffffff" stroke="#d97706" strokeWidth="1.8" />
          <text x="0" y="4" textAnchor="middle" fill="#92400e" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SHELL: 2 - 8 - 6
          </text>
        </g>
      </g>

      {/* Clickable Crystal Intro MP4 Pill */}
      <g
        transform="translate(80, 122)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('crystal-intro');
        }}
      >
        <rect width="248" height="40" rx="20" fill="#fef3c7" stroke="#d97706" strokeWidth="2" filter="url(#zackDrop1)" />
        <circle cx="22" cy="20" r="12" fill="#d97706" />
        <polygon points="19,14 28,20 19,26" fill="#ffffff" />
        <text x="44" y="25" fill="#92400e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PLAY CRYSTAL INTRO MP4
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Human Body Protein Silhouette & ~1% Mass Flask */}
      <g
        transform="translate(96, 195)"
        className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}
        filter="url(#zackDrop1)"
      >
        {/* Stylized Human Torso + Protein Balance Silhouette */}
        <path
          d="M 110 24 C 126 24, 138 36, 138 52 C 138 68, 126 80, 110 80 C 94 80, 82 68, 82 52 C 82 36, 94 24, 110 24 Z
             M 66 102 C 66 88, 154 88, 154 102 L 166 218 L 138 220 L 134 328 L 86 328 L 82 220 L 54 218 Z"
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth="3"
        />
        {/* Golden 1% Sulfur Pool at Protein Core */}
        <path
          d="M 76 238 L 144 238 L 134 326 L 86 326 Z"
          fill="url(#goldMolten)"
        />
        {/* Animated Sulfur Streams into Body */}
        <path d="M 225 148 Q 175 148, 146 196" fill="none" stroke="#d97706" strokeWidth="4" className="svg-flow" />
        <circle cx="110" cy="148" r="40" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
        <text x="110" y="152" textAnchor="middle" fill="#b45309" fontSize="27" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          ~1%
        </text>
        <text x="110" y="172" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PROTEIN WT
        </text>
        <rect x="20" y="340" width="180" height="32" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <text x="110" y="361" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          BOUND IN AMINO ACIDS
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Four Radiating Biochemical Vector Orbs */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 862 310 C 915 280, 935 215, 978 215" fill="none" stroke="#0284c7" strokeWidth="4" className="svg-flow" />
        <path d="M 862 330 C 915 315, 935 295, 978 295" fill="none" stroke="#d97706" strokeWidth="4" className="svg-flow" />
        <path d="M 862 355 C 915 365, 935 375, 978 375" fill="none" stroke="#7c3aed" strokeWidth="4" className="svg-flow" />
        <path d="M 862 378 C 915 415, 935 455, 978 455" fill="none" stroke="#059669" strokeWidth="4" className="svg-flow" />

        {[
          { tag: '-S-S-', label: 'Disulfide Protein Locks', color: '#0284c7', bg: '#e0f2fe', y: 185 },
          { tag: 'MATRIX', label: 'Keratin & Chondroitin', color: '#d97706', bg: '#fef3c7', y: 265 },
          { tag: 'PAPS', label: '-SH Enzymes & Detox', color: '#7c3aed', bg: '#f3e8ff', y: 345 },
          { tag: '1g/d', label: 'Urinary SO4 (80/10/10)', color: '#059669', bg: '#d1fae5', y: 425 },
        ].map((item) => (
          <g key={item.tag} transform={`translate(978, ${item.y})`} filter="url(#zackDrop1)">
            <rect width="234" height="60" rx="30" fill="#ffffff" stroke={item.color} strokeWidth="2.5" />
            <circle cx="32" cy="30" r="22" fill={item.bg} stroke={item.color} strokeWidth="1.8" />
            <text x="32" y="34" textAnchor="middle" fill={item.color} fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {item.tag}
            </text>
            <text x="64" y="35" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              {item.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Act 2: Anatomical Gut-to-Portal-Vein Absorption vs Inorganic Sulfate Ricochet */
export function DietarySourcesScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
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

      {/* Beat 0: Anatomical Protein Helix Unwinding into Cysteine & Methionine */}
      <g className="svg-pop">
        {/* Stylized Gastrointestinal Lumen & Villi Brush Border */}
        <path
          d="M 76 165 Q 240 138, 410 165 T 730 165"
          fill="none"
          stroke="#10b981"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 76 180 Q 130 198, 180 180 T 280 180 T 380 180 T 480 180 T 580 180 T 680 180"
          fill="none"
          stroke="#6ee7b7"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Dietary Protein Coil */}
        <g transform="translate(86, 198)" filter="url(#zackDrop2)">
          <ellipse cx="105" cy="64" rx="95" ry="54" fill="#ecfdf5" stroke="#059669" strokeWidth="3" />
          <path d="M 35 60 Q 70 25, 105 60 T 175 60" fill="none" stroke="#059669" strokeWidth="7" strokeLinecap="round" />
          <path d="M 35 72 Q 70 106, 105 72 T 175 72" fill="none" stroke="#0284c7" strokeWidth="5.5" strokeLinecap="round" />
          <text x="105" y="138" textAnchor="middle" fill="#047857" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            DIETARY PROTEIN (~1% S)
          </text>
        </g>

        {/* Hydrolysis Arrow */}
        <path d="M 294 262 L 368 262" stroke="#059669" strokeWidth="5" className="svg-flow" />

        {/* Cysteine Sphere Molecule */}
        <g transform="translate(450, 224)" className="svg-float" filter="url(#zackDrop2)">
          <circle cx="0" cy="0" r="56" fill="#fffbeb" stroke="#d97706" strokeWidth="3.5" />
          <circle cx="38" cy="-34" r="20" fill="#facc15" stroke="#92400e" strokeWidth="2" />
          <text x="38" y="-29" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="0" y="-2" textAnchor="middle" fill="#b45309" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Cysteine
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            -CH2-SH
          </text>
        </g>

        {/* Methionine Sphere Molecule */}
        <g transform="translate(612, 224)" className="svg-float" filter="url(#zackDrop2)">
          <circle cx="0" cy="0" r="58" fill="#f0f9ff" stroke="#0284c7" strokeWidth="3.5" />
          <circle cx="40" cy="-36" r="21" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
          <text x="40" y="-31" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S-CH3
          </text>
          <text x="0" y="-2" textAnchor="middle" fill="#0369a1" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Methionine
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            -(CH2)2-S-CH3
          </text>
        </g>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Portal Bloodstream Flowing Into Systemic Sulfur Pool */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        {/* Curved Portal Blood Vessel Tube */}
        <path
          d="M 678 224 C 780 224, 810 224, 916 224"
          fill="none"
          stroke="url(#veinGrad)"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M 678 224 C 780 224, 810 224, 916 224"
          fill="none"
          stroke="#059669"
          strokeWidth="4"
          className="svg-flow"
        />
        <circle r="10" fill="#facc15" stroke="#92400e" strokeWidth="2">
          <animateMotion dur="1.4s" repeatCount="indefinite" path="M 678 224 L 920 224" />
        </circle>
        <circle r="9" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5">
          <animateMotion dur="1.4s" begin="0.7s" repeatCount="indefinite" path="M 678 224 L 920 224" />
        </circle>

        {/* Systemic Cellular Target Vessel */}
        <g transform="translate(932, 134)" filter="url(#zackDrop2)">
          <circle cx="130" cy="100" r="96" fill="#ecfdf5" stroke="#059669" strokeWidth="3.5" className="svg-pulse" />
          <circle cx="130" cy="100" r="70" fill="#ffffff" stroke="#10b981" strokeWidth="2" strokeDasharray="6 5" />
          <text x="130" y="90" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            SYSTEMIC
          </text>
          <text x="130" y="114" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            TISSUE POOL
          </text>
          <text x="130" y="138" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ABSORBED &amp; UTILIZED
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Inorganic Na+, K+, Mg++ Sulfates Ricochet off Barrier */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        {/* Coral Rejection Membrane Wall */}
        <rect x="820" y="370" width="22" height="190" rx="11" fill="#e11d48" filter="url(#zackDrop2)" />
        <text x="831" y="356" textAnchor="middle" fill="#be123c" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CELLULAR BARRIER
        </text>

        {/* Bouncing Inorganic Salt Crystals */}
        {[
          { label: 'Na+ SO4', x: 140, y: 405, delay: '0s' },
          { label: 'K+ SO4', x: 360, y: 405, delay: '0.25s' },
          { label: 'Mg++ SO4', x: 580, y: 405, delay: '0.5s' },
        ].map((salt) => (
          <g key={salt.label} transform={`translate(${salt.x}, ${salt.y})`} className="svg-deflect" filter="url(#zackDrop2)">
            <polygon points="80,0 150,36 124,116 36,116 10,36" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3" />
            <text x="80" y="64" textAnchor="middle" fill="#be123c" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              {salt.label}
            </text>
            <text x="80" y="88" textAnchor="middle" fill="#881337" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              INORGANIC
            </text>
          </g>
        ))}

        {/* Ricochet Arrows */}
        <path d="M 786 435 L 814 462 L 786 490" fill="none" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 812 462 Q 770 520, 725 510" fill="none" stroke="#fb7185" strokeWidth="4" strokeDasharray="8 6" />

        {/* Blocked Badge */}
        <g transform="translate(888, 405)" filter="url(#zackDrop2)">
          <rect width="294" height="114" rx="20" fill="#fff1f2" stroke="#e11d48" strokeWidth="3" />
          <line x1="26" y1="26" x2="62" y2="62" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" />
          <line x1="62" y1="26" x2="26" y2="62" stroke="#e11d48" strokeWidth="6" strokeLinecap="round" />
          <text x="84" y="48" fill="#be123c" fontSize="21" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            NOT UTILIZED
          </text>
          <text x="26" y="90" fill="#881337" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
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
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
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

      {/* Beat 0: Two Drifting Polypeptide Chains with Exposed Cysteine -SH Tips */}
      <g transform={`translate(0, ${locked ? 16 : -14})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 140 198 Q 310 140, 480 198 T 820 198 T 1140 198"
          fill="none"
          stroke="url(#polyA)"
          strokeWidth="20"
          strokeLinecap="round"
          filter="url(#zackDrop3)"
        />
        <text x="152" y="156" fill="#0369a1" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain A
        </text>
        {[420, 660, 920].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="198" r="24" fill="#facc15" stroke="#78350f" strokeWidth="3" />
            <text x={cx} y="204" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <g transform={`translate(0, ${locked ? -16 : 16})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 140 342 Q 310 400, 480 342 T 820 342 T 1140 342"
          fill="none"
          stroke="url(#polyB)"
          strokeWidth="20"
          strokeLinecap="round"
          filter="url(#zackDrop3)"
        />
        <text x="152" y="388" fill="#047857" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain B
        </text>
        {[420, 660, 920].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="342" r="24" fill="#facc15" stroke="#78350f" strokeWidth="3" />
            <text x={cx} y="348" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Disulfide Bridges Snap Shut + Insulin Molecule */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        {[420, 660, 920].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="226" x2={cx} y2="314" stroke="#d97706" strokeWidth="8" className="svg-flow" />
            <rect x={cx - 46} y="253" width="92" height="34" rx="17" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" filter="url(#zackDrop3)" />
            <text x={cx} y="275" textAnchor="middle" fill="#92400e" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -S-S-
            </text>
          </g>
        ))}

        {/* Folded Insulin Hormone 3D Visual */}
        <g transform="translate(110, 412)" filter="url(#zackDrop3)">
          <rect width="488" height="162" rx="24" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.6" />
          <g transform="translate(24, 18)">
            <path d="M 18 42 C 48 16, 118 16, 148 42" fill="none" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" />
            <path d="M 12 88 C 48 114, 118 114, 154 88" fill="none" stroke="#059669" strokeWidth="10" strokeLinecap="round" />
            <line x1="48" y1="32" x2="48" y2="96" stroke="#d97706" strokeWidth="5" className="svg-flow" />
            <line x1="118" y1="32" x2="118" y2="96" stroke="#d97706" strokeWidth="5" className="svg-flow" />
            <circle cx="48" cy="64" r="9" fill="#facc15" stroke="#92400e" strokeWidth="2" />
            <circle cx="118" cy="64" r="9" fill="#facc15" stroke="#92400e" strokeWidth="2" />
          </g>
          <text x="208" y="54" fill="#0369a1" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Insulin Hormone
          </text>
          <text x="208" y="84" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
            21-aa A-chain &amp; 30-aa B-chain
          </text>
          <text x="208" y="106" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
            locked by inter-chain -S-S- bonds
          </text>
          <text x="208" y="136" fill="#b45309" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ACTIVE HORMONE CONFORMATION
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Y-Shaped Immunoglobulin Antibody */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(682, 412)" filter="url(#zackDrop3)">
          <rect width="488" height="162" rx="24" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.6" />
          <g transform="translate(30, 14)" className="svg-float">
            <path d="M 74 124 L 74 68 L 32 22 M 74 68 L 116 22" stroke="#7c3aed" strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="M 48 46 L 18 14 M 100 46 L 130 14" stroke="#0284c7" strokeWidth="8" strokeLinecap="round" fill="none" />
            <line x1="60" y1="78" x2="88" y2="78" stroke="#f59e0b" strokeWidth="5.5" />
            <line x1="60" y1="92" x2="88" y2="92" stroke="#f59e0b" strokeWidth="5.5" />
            <circle cx="44" cy="40" r="6.5" fill="#facc15" stroke="#92400e" strokeWidth="1.5" />
            <circle cx="104" cy="40" r="6.5" fill="#facc15" stroke="#92400e" strokeWidth="1.5" />
          </g>
          <text x="192" y="54" fill="#6d28d9" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Immunoglobulins
          </text>
          <text x="192" y="84" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
            Heavy &amp; light antibody chains
          </text>
          <text x="192" y="106" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
            riveted by hinge -S-S- bridges
          </text>
          <text x="192" y="136" fill="#b45309" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ANTIGEN-BINDING Y-FRAME
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 4: Anatomical Knee Joint (Chondroitin Sulfates) + Hair/Nail Keratin Helices */
export function StructuralTissuesScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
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

      {/* Beat 0: Anatomical Knee Joint Cutaway + Hydrated Chondroitin Sulfate Gel */}
      <g transform="translate(88, 124)" className="svg-pop">
        <text x="240" y="34" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CARTILAGE &amp; BONE: CHONDROITIN SULFATES
        </text>
        <g transform="translate(240, 240)" filter="url(#zackDrop4)">
          {/* Upper Bone Epiphysis */}
          <path
            d="M -112 -162 L -102 -84 C -144 -54, -144 -26, -110 -12 C -50 6, 50 6, 110 -12 C 144 -26, 144 -54, 102 -84 L 112 -162 Z"
            fill="url(#boneGrad)"
            stroke="#64748b"
            strokeWidth="3"
          />
          {/* Hydrated Blue Chondroitin Sulfate Cartilage Cushion */}
          <rect x="-126" y="-10" width="252" height="44" rx="22" fill="#7dd3fc" stroke="#0284c7" strokeWidth="3.5" className="svg-float" />
          {[-90, -45, 0, 45, 90].map((x) => (
            <g key={x}>
              <line x1={x} y1="-4" x2={x} y2="28" stroke="#d97706" strokeWidth="4.5" />
              <circle cx={x} cy="12" r="7" fill="#facc15" stroke="#92400e" strokeWidth="1.8" />
            </g>
          ))}
          {/* Lower Bone Epiphysis */}
          <path
            d="M -110 42 C -50 24, 50 24, 110 42 C 144 58, 144 88, 102 114 L 112 186 L -112 186 L -102 114 C -144 88, -144 58, -110 42 Z"
            fill="url(#boneGrad)"
            stroke="#64748b"
            strokeWidth="3"
          />
          {/* Shock-Absorption Force Arrows */}
          <path d="M 0 -130 L 0 -90" stroke="#0284c7" strokeWidth="5" className="svg-flow" />
          <path d="M 0 155 L 0 115" stroke="#0284c7" strokeWidth="5" className="svg-flow" />
        </g>
        <rect x="38" y="454" width="404" height="44" rx="22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <text x="240" y="481" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Hydrated SO4 Cushion Absorbs Joint Shock
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Hair Shaft & Nail Keratin Coiled-Coil Helices */}
      <g transform="translate(684, 124)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <text x="256" y="34" textAnchor="middle" fill="#b45309" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          HAIR &amp; NAIL MATRIX: SULFUR-RICH KERATIN
        </text>
        {/* Cutaway Magnified Keratin Fiber Cylinder */}
        <g transform="translate(26, 70)" filter="url(#zackDrop4)">
          <rect width="460" height="330" rx="165" fill="#fffbeb" stroke="#d97706" strokeWidth="3.5" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(34, ${row * 66 + 44})`}>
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
      <g transform="translate(684, 124)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(60, 114)">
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
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="enzymeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fffef9" stopOpacity="0" />
        </radialGradient>
        <filter id="zackDrop5" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      <circle cx="640" cy="310" r="240" fill="url(#enzymeGlow)" />

      {/* Beat 0: 3D Enzyme Catalytic Pocket with Glowing -SH Nucleophile Capturing Substrate */}
      <g transform="translate(640, 290)" className="svg-pop" filter="url(#zackDrop5)">
        {/* Upper & Lower Enzyme Lobes (animated catalytic bite) */}
        <path
          d="M -126 -18 A 132 132 0 1 1 116 -64 L 18 -14 Z"
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth="4"
        />
        <path
          d="M -126 18 A 132 132 0 1 0 116 64 L 18 14 Z"
          fill="#bae6fd"
          stroke="#0284c7"
          strokeWidth="4"
          className="svg-jaw"
        />
        {/* Active-Site -SH Key */}
        <circle cx="-18" cy="0" r="42" fill="#facc15" stroke="#92400e" strokeWidth="3.5" />
        <text x="-18" y="8" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          -SH
        </text>
        {/* Incoming Substrate Sphere */}
        <circle r="16" fill="#059669" stroke="#ffffff" strokeWidth="2.5">
          <animateMotion dur="2s" repeatCount="indefinite" path="M 160 -20 L 42 0 L 160 30" />
        </circle>
        <rect x="-120" y="-176" width="240" height="36" rx="18" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
        <text x="0" y="-153" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          ENZYME -SH ACTIVE SITE
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Glutathione (GSH) Emerald Force-Field Neutralizing H2O2 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 412 310 L 502 310" stroke="#059669" strokeWidth="5" className="svg-flow" />

        <g transform="translate(86, 178)" filter="url(#zackDrop5)">
          {/* Curved Antioxidant Shield */}
          <path d="M 326 24 C 362 96, 362 196, 326 268" fill="none" stroke="#10b981" strokeWidth="14" strokeLinecap="round" className="svg-pulse" />

          {/* Incoming Fiery H2O2 Peroxide Particle */}
          <g>
            <circle cx="52" cy="84" r="24" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3" />
            <text x="52" y="89" textAnchor="middle" fill="#be123c" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              H2O2
            </text>
            <path d="M 80 84 L 168 118" stroke="#e11d48" strokeWidth="4" className="svg-flow" />
          </g>

          {/* Glutathione Tripeptide */}
          <g transform="translate(154, 88)">
            <circle cx="56" cy="56" r="56" fill="#ecfdf5" stroke="#059669" strokeWidth="3.5" />
            <text x="56" y="46" textAnchor="middle" fill="#047857" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              GSH
            </text>
            <text x="56" y="70" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Glu-Cys(-SH)-Gly
            </text>
          </g>

          {/* Calm Water Droplet Output */}
          <g transform="translate(24, 212)">
            <path d="M 148 10 L 92 26" stroke="#0284c7" strokeWidth="4" className="svg-flow" />
            <circle cx="52" cy="34" r="24" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
            <text x="52" y="39" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              2 H2O
            </text>
          </g>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Reversible 2 R-SH <=> R-S-S-R Redox Gear */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 778 310 L 866 310" stroke="#7c3aed" strokeWidth="5" className="svg-flow" />

        <g transform="translate(874, 178)" filter="url(#zackDrop5)">
          <circle cx="158" cy="136" r="118" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="3.5" />
          <circle cx="158" cy="136" r="92" fill="none" stroke="#a78bfa" strokeWidth="8" strokeDasharray="24 14" className="svg-spin-slow" />
          <text x="158" y="114" textAnchor="middle" fill="#6d28d9" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            REDOX CYCLE
          </text>
          <text x="158" y="144" textAnchor="middle" fill="#b45309" fontSize="20" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2 R-SH &lt;=&gt; R-S-S-R
          </text>
          <text x="158" y="172" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Protects active pockets
          </text>
        </g>

        {/* Bottom Catalytic Integrity Alert */}
        <g transform="translate(340, 488)" filter="url(#zackDrop5)">
          <rect width="600" height="58" rx="29" fill="#fffbeb" stroke="#d97706" strokeWidth="2.2" />
          <text x="300" y="35" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Heavy metals or oxidation block -SH and halt enzyme velocity
          </text>
        </g>
      </g>
    </svg>
  );
}
