import React from 'react';

/** Act 1: 3D Gyroscope Bohr Atom + Volumetric Faceted Crystal + 1% Protein Mass Column */
export function Element16Scene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sAura3d" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#fffef9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sphereCyan" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </radialGradient>
        <radialGradient id="sphereGold" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <linearGradient id="crys3dFace1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="45%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="crys3dFace2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <linearGradient id="glassCol" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.9" />
        </linearGradient>
        <filter id="drop3d1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.18" />
        </filter>
      </defs>

      <circle cx="640" cy="272" r="250" fill="url(#sAura3d)" />

      {/* Beat 0: High-Tech 3D Multi-Axis Gyroscope Orbits + Specular Rhombic Sulfur Crystal */}
      <g transform="translate(640, 266)" className="svg-pop">
        {/* 3D Tilted Elliptical Gyroscope Rings */}
        <g className="svg-gyro-a">
          <ellipse rx="218" ry="86" fill="none" stroke="rgba(2, 132, 199, 0.35)" strokeWidth="2.5" strokeDasharray="10 6" />
          <circle cx="218" cy="0" r="11" fill="url(#sphereCyan)" />
          <circle cx="-218" cy="0" r="11" fill="url(#sphereCyan)" />
        </g>
        <g className="svg-gyro-b">
          <ellipse rx="218" ry="86" transform="rotate(60)" fill="none" stroke="rgba(217, 119, 6, 0.4)" strokeWidth="2.5" />
          <circle cx="109" cy="188" r="10" fill="url(#sphereGold)" />
          <circle cx="-109" cy="-188" r="10" fill="url(#sphereGold)" />
        </g>
        <g className="svg-spin-slow">
          <circle r="168" fill="none" stroke="rgba(2, 132, 199, 0.35)" strokeWidth="2.5" strokeDasharray="8 8" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle key={deg} cx={168 * Math.cos((deg * Math.PI) / 180)} cy={168 * Math.sin((deg * Math.PI) / 180)} r="10" fill="url(#sphereCyan)" filter="url(#drop3d1)" />
          ))}
        </g>
        <g className="svg-spin-rev">
          <circle r="120" fill="none" stroke="rgba(217, 119, 6, 0.45)" strokeWidth="2.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle key={deg} cx={120 * Math.cos((deg * Math.PI) / 180)} cy={120 * Math.sin((deg * Math.PI) / 180)} r="7" fill="url(#sphereGold)" />
          ))}
        </g>

        {/* Rising H2S Micro-Molecules */}
        {[-34, 0, 34].map((bx, i) => (
          <circle
            key={bx}
            cx={bx}
            cy="-78"
            r="6"
            fill="url(#sphereGold)"
            style={{ animation: `bubbleRise ${1.7 + i * 0.38}s ease-in infinite` }}
          />
        ))}

        {/* 3D Multi-Faceted Rhombic Sulfur Crystal */}
        <g className="svg-float" filter="url(#drop3d1)">
          <polygon points="0,-92 68,-24 44,84 -44,84 -68,-24" fill="url(#crys3dFace1)" stroke="#78350f" strokeWidth="3" />
          <polygon points="0,-92 68,-24 0,14 -68,-24" fill="rgba(255,255,255,0.58)" />
          <polygon points="0,14 68,-24 44,84 0,84" fill="url(#crys3dFace2)" opacity="0.72" />
          <polygon points="0,-92 0,14 -68,-24" fill="rgba(255,255,255,0.22)" />
          <text x="0" y="24" textAnchor="middle" fill="#0f172a" fontSize="56" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            S
          </text>
          <text x="0" y="-38" textAnchor="middle" fill="#78350f" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            16
          </text>
        </g>

        <g transform="translate(0, 240)">
          <rect x="-134" y="-20" width="268" height="38" rx="19" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" filter="url(#drop3d1)" />
          <text x="0" y="5" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ATOMIC 16 | 32.06 Da | 2-8-6
          </text>
        </g>
      </g>

      {/* Crystal Intro MP4 Pill */}
      <g
        transform="translate(86, 30)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('crystal-intro');
        }}
      >
        <rect width="272" height="44" rx="22" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" filter="url(#drop3d1)" />
        <circle cx="24" cy="22" r="13" fill="url(#sphereGold)" />
        <polygon points="20,15 31,22 20,29" fill="#ffffff" />
        <text x="48" y="28" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PLAY CRYSTAL INTRO MP4
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): 3D Human Protein Volume Cylinder (~1% S Mass) */}
      <g transform="translate(106, 102)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`} filter="url(#drop3d1)">
        <path
          d="M 118 18 C 138 18, 152 32, 152 50 C 152 68, 138 82, 118 82 C 98 82, 84 68, 84 50 C 84 32, 98 18, 118 18 Z
             M 62 104 C 62 88, 174 88, 174 104 L 188 228 L 154 230 L 148 346 L 88 346 L 82 230 L 48 228 Z"
          fill="url(#glassCol)"
          stroke="#0284c7"
          strokeWidth="3.5"
        />
        {/* 3D Gold Sulfur Mass Fill */}
        <path d="M 78 244 L 158 244 L 148 344 L 88 344 Z" fill="url(#crys3dFace1)" />
        <path d="M 326 156 Q 236 156, 162 170" fill="none" stroke="#d97706" strokeWidth="5.5" className="svg-flow" />
        {beat >= 1 && (
          <circle r="8" fill="url(#sphereGold)">
            <animateMotion dur="1.3s" repeatCount="indefinite" path="M 326 156 Q 236 156, 162 170" />
          </circle>
        )}
        <circle cx="118" cy="164" r="50" fill="#ffffff" stroke="#d97706" strokeWidth="3.5" className="svg-pulse" />
        <text x="118" y="168" textAnchor="middle" fill="#b45309" fontSize="32" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          ~1%
        </text>
        <text x="118" y="192" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PROTEIN MASS
        </text>
        <rect x="-2" y="362" width="240" height="40" rx="20" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
        <text x="118" y="388" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          ORGANIC AMINO-ACID S
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): 4 High-Tech Holo Metabolic Pillar Nodes */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        {[
          { tag: '-S-S-', label: 'Insulin & IgG Locks', color: '#0284c7', bg: '#e0f2fe', y: 84, path: 'M 848 238 C 906 200, 926 124, 960 124' },
          { tag: 'MATRIX', label: 'Keratin & Chondroitin', color: '#d97706', bg: '#fef3c7', y: 188, path: 'M 848 258 C 906 244, 926 228, 960 228' },
          { tag: 'PAPS', label: '-SH & Liver Detox', color: '#7c3aed', bg: '#f3e8ff', y: 292, path: 'M 848 280 C 906 300, 926 332, 960 332' },
          { tag: '1 g/d', label: 'Urinary SO4 (80/10/10)', color: '#059669', bg: '#d1fae5', y: 396, path: 'M 848 302 C 906 360, 926 436, 960 436' },
        ].map((item, idx) => (
          <g key={item.tag}>
            <path d={item.path} fill="none" stroke={item.color} strokeWidth="5" className="svg-flow" />
            {beat >= 2 && (
              <circle r="7.5" fill={item.color}>
                <animateMotion dur={`${1.25 + idx * 0.18}s`} repeatCount="indefinite" path={item.path} />
              </circle>
            )}
            <g transform={`translate(960, ${item.y})`} filter="url(#drop3d1)">
              <rect width="276" height="78" rx="39" fill="#ffffff" stroke={item.color} strokeWidth="3" />
              <circle cx="39" cy="39" r="27" fill={item.bg} stroke={item.color} strokeWidth="2.2" />
              <text x="39" y="44" textAnchor="middle" fill={item.color} fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                {item.tag}
              </text>
              <text x="78" y="45" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
                {item.label}
              </text>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Act 2: 3D Enterocyte Brush Border -> Portal Circulation vs Lipid-Bilayer Rejection of Inorganic Salts */
export function DietarySourcesScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="vein3d" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
        <radialGradient id="amberAtom" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <radialGradient id="blueAtom" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </radialGradient>
        <radialGradient id="greenAtom" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#065f46" />
        </radialGradient>
        <filter id="drop3d2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Beat 0: Intestinal Villi & 3D Ball-and-Stick Cysteine & Methionine */}
      <g className="svg-pop">
        {/* Stylized 3D Villi Brush Border */}
        <path d="M 76 52 Q 240 24, 410 52 T 730 52" fill="none" stroke="#059669" strokeWidth="11" strokeLinecap="round" />
        <path
          d="M 76 70 Q 126 92, 176 70 T 276 70 T 376 70 T 476 70 T 576 70 T 676 70"
          fill="none"
          stroke="#34d399"
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* Dietary Protein 3D Double Helix */}
        <g transform="translate(84, 102)" filter="url(#drop3d2)">
          <ellipse cx="108" cy="60" rx="102" ry="54" fill="#ecfdf5" stroke="#059669" strokeWidth="3.5" />
          <path d="M 28 54 Q 68 18, 108 54 T 186 54" fill="none" stroke="#059669" strokeWidth="9" strokeLinecap="round" />
          <path d="M 28 70 Q 68 106, 108 70 T 186 70" fill="none" stroke="#0284c7" strokeWidth="7" strokeLinecap="round" />
          <text x="108" y="138" textAnchor="middle" fill="#047857" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            PROTEASE HYDROLYSIS
          </text>
        </g>

        <path d="M 296 162 L 372 162" stroke="#059669" strokeWidth="6" className="svg-flow" />

        {/* 3D Cysteine Molecule Card */}
        <g transform="translate(456, 152)" className="svg-float" filter="url(#drop3d2)">
          <circle cx="0" cy="0" r="66" fill="#fffbeb" stroke="#d97706" strokeWidth="4" />
          <circle cx="48" cy="-42" r="24" fill="url(#amberAtom)" />
          <text x="48" y="-36" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="0" y="-4" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Cysteine
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            HS-CH2-AA
          </text>
          <text x="0" y="40" textAnchor="middle" fill="#64748b" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Thiol Donor
          </text>
        </g>

        {/* 3D Methionine Molecule Card */}
        <g transform="translate(628, 152)" className="svg-float" filter="url(#drop3d2)">
          <circle cx="0" cy="0" r="68" fill="#f0f9ff" stroke="#0284c7" strokeWidth="4" />
          <circle cx="48" cy="-42" r="25" fill="url(#blueAtom)" />
          <text x="48" y="-36" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S-Me
          </text>
          <text x="0" y="-4" textAnchor="middle" fill="#0369a1" fontSize="20.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Methionine
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CH3-S-(CH2)2-AA
          </text>
          <text x="0" y="40" textAnchor="middle" fill="#64748b" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Essential AA
          </text>
        </g>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): 3D Portal Vein Tube -> Systemic Tissue Pool */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 704 152 L 920 152" fill="none" stroke="url(#vein3d)" strokeWidth="50" strokeLinecap="round" filter="url(#drop3d2)" />
        <path d="M 704 152 L 920 152" fill="none" stroke="#059669" strokeWidth="5" className="svg-flow" />
        <circle r="11" fill="url(#amberAtom)">
          <animateMotion dur="1.2s" repeatCount="indefinite" path="M 704 152 L 922 152" />
        </circle>
        <circle r="10" fill="url(#blueAtom)">
          <animateMotion dur="1.2s" begin="0.6s" repeatCount="indefinite" path="M 704 152 L 922 152" />
        </circle>

        <g transform="translate(932, 50)" filter="url(#drop3d2)">
          <circle cx="130" cy="102" r="100" fill="#ecfdf5" stroke="#059669" strokeWidth="4" className="svg-pulse" />
          <circle cx="130" cy="102" r="76" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" strokeDasharray="8 6" className="svg-spin-slow" />
          <text x="130" y="88" textAnchor="middle" fill="#047857" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            PORTAL -&gt;
          </text>
          <text x="130" y="114" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            TISSUE POOL
          </text>
          <text x="130" y="140" textAnchor="middle" fill="#059669" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ACTIVE TRANSPORT
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): 3D Inorganic Salt Cubes Ricocheting Off Membrane Barrier */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        {/* Double-Layer Membrane Wall */}
        <rect x="808" y="316" width="12" height="212" rx="6" fill="#e11d48" />
        <rect x="826" y="316" width="12" height="212" rx="6" fill="#fb7185" />
        <text x="823" y="302" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          NON-ASSIMILABLE BARRIER
        </text>

        {[
          { label: 'Na2SO4', sub: 'Na+ Inorganic', x: 118, y: 358 },
          { label: 'K2SO4', sub: 'K+ Inorganic', x: 344, y: 358 },
          { label: 'MgSO4', sub: 'Mg++ Inorganic', x: 570, y: 358 },
        ].map((salt) => (
          <g key={salt.label} transform={`translate(${salt.x}, ${salt.y})`} className="svg-deflect" filter="url(#drop3d2)">
            <polygon points="88,0 166,40 136,124 40,124 10,40" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3.5" />
            <polygon points="88,0 166,40 88,58 10,40" fill="rgba(255,255,255,0.55)" />
            <text x="88" y="72" textAnchor="middle" fill="#be123c" fontSize="23" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              {salt.label}
            </text>
            <text x="88" y="98" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {salt.sub}
            </text>
          </g>
        ))}

        <path d="M 770 392 L 802 422 L 770 452" fill="none" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 800 422 Q 756 492, 706 478" fill="none" stroke="#fb7185" strokeWidth="5" strokeDasharray="10 6" />

        <g transform="translate(878, 360)" filter="url(#drop3d2)">
          <rect width="326" height="126" rx="24" fill="#fff1f2" stroke="#e11d48" strokeWidth="3.5" />
          <line x1="26" y1="26" x2="64" y2="64" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" />
          <line x1="64" y1="26" x2="26" y2="64" stroke="#e11d48" strokeWidth="7" strokeLinecap="round" />
          <text x="86" y="52" fill="#be123c" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            NOT UTILIZED
          </text>
          <text x="26" y="90" fill="#881337" fontSize="15" fontWeight="700" fontFamily="Inter, sans-serif">
            Inorganic sulfates in food cannot
          </text>
          <text x="26" y="110" fill="#881337" fontSize="15" fontWeight="700" fontFamily="Inter, sans-serif">
            synthesize body proteins.
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 3: 3D Ribbon Polypeptides -> Oxidative -S-S- Lock -> Detailed Insulin & IgG 3D Models */
export function DisulfideScene({ beat }) {
  const locked = beat >= 1;
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="ribbon3dA" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id="ribbon3dB" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
        <radialGradient id="sNode3d" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
        <filter id="drop3d3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Beat 0: 3D Shaded Polypeptide Ribbons */}
      <g transform={`translate(0, ${locked ? 16 : -14})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path d="M 130 98 Q 310 40, 490 98 T 850 98 T 1150 98" fill="none" stroke="url(#ribbon3dA)" strokeWidth="26" strokeLinecap="round" filter="url(#drop3d3)" />
        <path d="M 130 93 Q 310 35, 490 93 T 850 93 T 1150 93" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="6" strokeLinecap="round" />
        <text x="144" y="46" fill="#0369a1" fontSize="18.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain A (Cysteine Residues)
        </text>
        {[410, 660, 920].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="98" r="29" fill="url(#sNode3d)" stroke="#78350f" strokeWidth="2.5" />
            <text x={cx} y="106" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <g transform={`translate(0, ${locked ? -16 : 16})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path d="M 130 250 Q 310 308, 490 250 T 850 250 T 1150 250" fill="none" stroke="url(#ribbon3dB)" strokeWidth="26" strokeLinecap="round" filter="url(#drop3d3)" />
        <path d="M 130 245 Q 310 303, 490 245 T 850 245 T 1150 245" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="6" strokeLinecap="round" />
        <text x="144" y="302" fill="#047857" fontSize="18.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain B (Oxidized Cross-Link)
        </text>
        {[410, 660, 920].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="250" r="29" fill="url(#sNode3d)" stroke="#78350f" strokeWidth="2.5" />
            <text x={cx} y="258" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Oxidative -S-S- Reaction + Detailed Insulin 3D Model */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        {[410, 660, 920].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="128" x2={cx} y2="220" stroke="#d97706" strokeWidth="9" className="svg-flow" />
            <rect x={cx - 52} y="155" width="104" height="38" rx="19" fill="#fef3c7" stroke="#d97706" strokeWidth="2.8" filter="url(#drop3d3)" />
            <text x={cx} y="180" textAnchor="middle" fill="#92400e" fontSize="17.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -S-S-
            </text>
          </g>
        ))}
        <rect x="480" y="294" width="320" height="32" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="640" y="315" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2 R-SH + [O] -&gt; R-S-S-R + H2O
        </text>

        {/* Detailed Insulin A/B Chain Model with Intra-chain + Inter-chain Disulfide Bridges */}
        <g transform="translate(88, 338)" filter="url(#drop3d3)">
          <rect width="530" height="184" rx="26" fill="#f0f9ff" stroke="#0284c7" strokeWidth="3" />
          <g transform="translate(20, 24)">
            {/* Intra-chain loop on A-chain */}
            <path d="M 48 34 Q 88 4, 128 34" fill="none" stroke="#d97706" strokeWidth="4.5" className="svg-flow" />
            <path d="M 18 44 C 50 18, 126 18, 158 44" fill="none" stroke="url(#ribbon3dA)" strokeWidth="12" strokeLinecap="round" />
            <path d="M 12 96 C 50 124, 126 124, 164 96" fill="none" stroke="url(#ribbon3dB)" strokeWidth="12" strokeLinecap="round" />
            <line x1="50" y1="32" x2="50" y2="104" stroke="#d97706" strokeWidth="6" className="svg-flow" />
            <line x1="126" y1="32" x2="126" y2="104" stroke="#d97706" strokeWidth="6" className="svg-flow" />
            <circle cx="50" cy="68" r="10.5" fill="url(#sNode3d)" className="svg-pulse" />
            <circle cx="126" cy="68" r="10.5" fill="url(#sNode3d)" className="svg-pulse" />
          </g>
          <text x="208" y="54" fill="#0369a1" fontSize="26" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Insulin Hormone
          </text>
          <text x="208" y="88" fill="#334155" fontSize="16" fontWeight="700" fontFamily="Inter, sans-serif">
            A-chain (21aa) &amp; B-chain (30aa)
          </text>
          <text x="208" y="112" fill="#334155" fontSize="15.5" fontWeight="600" fontFamily="Inter, sans-serif">
            2 inter-chain + 1 intra-chain -S-S-
          </text>
          <text x="208" y="148" fill="#b45309" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ESSENTIAL HORMONE FOLDING
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Detailed Y-Shaped Immunoglobulin (IgG) Model */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(662, 338)" filter="url(#drop3d3)">
          <rect width="530" height="184" rx="26" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="3" />
          <g transform="translate(24, 22)" className="svg-float">
            <path d="M 80 132 L 80 72 L 34 22 M 80 72 L 126 22" stroke="#7c3aed" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M 52 50 L 18 14 M 108 50 L 142 14" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" fill="none" />
            <line x1="64" y1="82" x2="96" y2="82" stroke="#f59e0b" strokeWidth="6" />
            <line x1="64" y1="98" x2="96" y2="98" stroke="#f59e0b" strokeWidth="6" />
            <circle cx="48" cy="44" r="8" fill="url(#sNode3d)" />
            <circle cx="112" cy="44" r="8" fill="url(#sNode3d)" />
            <circle cx="24" cy="18" r="8" fill="url(#sNode3d)" className="svg-spark" />
            <circle cx="136" cy="18" r="8" fill="url(#sNode3d)" className="svg-spark" />
          </g>
          <text x="192" y="54" fill="#6d28d9" fontSize="26" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Immunoglobulins (IgG)
          </text>
          <text x="192" y="88" fill="#334155" fontSize="16" fontWeight="700" fontFamily="Inter, sans-serif">
            2 Heavy + 2 Light polypeptide chains
          </text>
          <text x="192" y="112" fill="#334155" fontSize="15.5" fontWeight="600" fontFamily="Inter, sans-serif">
            locked by hinge &amp; Fab -S-S- bridges
          </text>
          <text x="192" y="148" fill="#b45309" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ANTIGEN-BINDING Y-FRAME
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 4: 3D Trabecular Articular Joint (Chondroitin Proteoglycan Brush) + 3D Keratin Microfibril */
export function StructuralTissuesScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="bone3d" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="45%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="cart3d" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <radialGradient id="so4Orb" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
        <filter id="drop3d4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Beat 0: 3D Articular Joint Cutaway with Trabecular Bone + Chondroitin-SO4 Proteoglycan Cushion */}
      <g transform="translate(88, 22)" className="svg-pop">
        <text x="240" y="28" textAnchor="middle" fill="#0369a1" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CHONDROITIN SULFATES (CARTILAGE &amp; BONE)
        </text>
        <g transform="translate(240, 232)" filter="url(#drop3d4)">
          <g className="svg-squish">
            <path
              d="M -116 -160 L -106 -84 C -148 -54, -148 -26, -114 -12 C -50 6, 50 6, 114 -12 C 148 -26, 148 -54, 106 -84 L 116 -160 Z"
              fill="url(#bone3d)"
              stroke="#64748b"
              strokeWidth="3.5"
            />
            {/* Spongy Trabecular Matrix Lines */}
            <path d="M -70 -140 Q 0 -100, 70 -140 M -80 -105 Q 0 -65, 80 -105 M -60 -70 Q 0 -35, 60 -70" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6 4" />
            <path d="M 0 -132 L 0 -92" stroke="#0284c7" strokeWidth="6" className="svg-flow" />
          </g>
          {/* Sulfated Proteoglycan Bottle-Brush Cushion */}
          <g className="svg-cushion">
            <rect x="-136" y="-14" width="272" height="52" rx="26" fill="url(#cart3d)" stroke="#0369a1" strokeWidth="3.5" />
            {[-96, -48, 0, 48, 96].map((x) => (
              <g key={x}>
                <line x1={x} y1="-6" x2={x} y2="30" stroke="#fef08a" strokeWidth="5" />
                <circle cx={x} cy="12" r="9.5" fill="url(#so4Orb)" stroke="#78350f" strokeWidth="1.5" />
              </g>
            ))}
          </g>
          <path
            d="M -114 46 C -50 26, 50 26, 114 46 C 148 62, 148 92, 106 118 L 116 186 L -116 186 L -106 118 C -148 92, -148 62, -114 46 Z"
            fill="url(#bone3d)"
            stroke="#64748b"
            strokeWidth="3.5"
          />
          <path d="M -60 72 Q 0 105, 60 72 M -80 112 Q 0 148, 80 112" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="6 4" />
          <path d="M 0 156 L 0 116" stroke="#0284c7" strokeWidth="6" className="svg-flow" />
        </g>
        <rect x="20" y="454" width="440" height="50" rx="25" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
        <text x="240" y="485" textAnchor="middle" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SO4(2-) GAGs Bind H2O for Joint Cushioning
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): 3D Keratin Hair/Nail Microfibril Cylinder */}
      <g transform="translate(684, 22)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <text x="256" y="28" textAnchor="middle" fill="#b45309" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SULFUR-RICH KERATIN (HAIR &amp; NAILS)
        </text>
        <g transform="translate(26, 62)" filter="url(#drop3d4)" className="svg-stretch">
          <rect width="460" height="340" rx="170" fill="#fffbeb" stroke="#d97706" strokeWidth="4" />
          <ellipse cx="42" cy="170" rx="24" ry="150" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(56, ${row * 68 + 46})`}>
              <path d="M 0 18 Q 92 -10, 184 18 T 368 18" fill="none" stroke="#f59e0b" strokeWidth="12" strokeLinecap="round" />
              <path d="M 0 18 Q 92 46, 184 18 T 368 18" fill="none" stroke="#b45309" strokeWidth="8.5" strokeLinecap="round" opacity="0.84" />
            </g>
          ))}
        </g>
        <rect x="38" y="454" width="436" height="50" rx="25" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
        <text x="256" y="485" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Alpha-Keratin Coils Stitched by -S-S- Rungs
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): 3D Sulfur Rivets Locking Tensile Strength */}
      <g transform="translate(684, 22)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(80, 108)">
          {[68, 158, 248, 326].map((x) => (
            <g key={x}>
              <line x1={x} y1="18" x2={x} y2="222" stroke="#0284c7" strokeWidth="6.5" className="svg-flow" />
              {[52, 120, 188].map((cy) => (
                <g key={cy}>
                  <circle cx={x} cy={cy} r="13.5" fill="url(#so4Orb)" stroke="#78350f" strokeWidth="2" />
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

/** Act 5: 3D Enzyme -SH Catalytic Pocket + Glutathione GPx Shield + Redox Regeneration Gears */
export function ThiolCatalystScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="enzyme3d" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#0369a1" />
        </radialGradient>
        <radialGradient id="shCore3d" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
        <filter id="drop3d5" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Beat 0: 3D Sculpted Enzyme Catalytic Pocket with -SH Nucleophile */}
      <g transform="translate(640, 232)" className="svg-pop" filter="url(#drop3d5)">
        <path d="M -128 -18 A 134 134 0 1 1 120 -68 L 18 -14 Z" fill="url(#enzyme3d)" stroke="#0369a1" strokeWidth="4" />
        <path d="M -128 18 A 134 134 0 1 0 120 68 L 18 14 Z" fill="url(#enzyme3d)" stroke="#0369a1" strokeWidth="4" className="svg-jaw" />
        <circle cx="-22" cy="0" r="48" fill="url(#shCore3d)" stroke="#78350f" strokeWidth="3.5" />
        <text x="-22" y="10" textAnchor="middle" fill="#0f172a" fontSize="32" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          -SH
        </text>
        <circle r="17" fill="#10b981" stroke="#ffffff" strokeWidth="3">
          <animateMotion dur="1.8s" repeatCount="indefinite" path="M 156 -26 L 42 0 L 156 32" />
        </circle>
        <rect x="-140" y="-184" width="280" height="40" rx="20" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
        <text x="0" y="-158" textAnchor="middle" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CATALYTIC -SH POCKET
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): 3D Glutathione (GSH) Peroxidase Force-Field */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 418 232 L 506 232" stroke="#059669" strokeWidth="6" className="svg-flow" />

        <g transform="translate(72, 100)" filter="url(#drop3d5)">
          <path d="M 336 22 C 374 96, 374 192, 336 266" fill="none" stroke="#10b981" strokeWidth="16" strokeLinecap="round" className="svg-pulse" />

          <circle cx="56" cy="76" r="30" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3.5" />
          <text x="56" y="82" textAnchor="middle" fill="#be123c" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            H2O2
          </text>
          <path d="M 90 76 L 166 112" stroke="#e11d48" strokeWidth="5" className="svg-flow" />
          {beat >= 1 && (
            <circle r="7.5" fill="#e11d48">
              <animateMotion dur="1.1s" repeatCount="indefinite" path="M 90 76 L 166 112" />
            </circle>
          )}

          <g transform="translate(154, 76)">
            <circle cx="66" cy="66" r="66" fill="#ecfdf5" stroke="#059669" strokeWidth="4" />
            <text x="66" y="54" textAnchor="middle" fill="#047857" fontSize="27" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              GSH
            </text>
            <text x="66" y="82" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Glu-Cys(-SH)-Gly
            </text>
            <text x="66" y="102" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ANTIOXIDANT
            </text>
          </g>

          <g transform="translate(20, 200)">
            <path d="M 148 10 L 96 26" stroke="#0284c7" strokeWidth="5" className="svg-flow" />
            {beat >= 1 && (
              <circle r="6.5" fill="#0284c7">
                <animateMotion dur="1.1s" repeatCount="indefinite" path="M 148 10 L 96 26" />
              </circle>
            )}
            <circle cx="56" cy="36" r="30" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3.5" />
            <text x="56" y="42" textAnchor="middle" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              2 H2O
            </text>
          </g>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): 3D Dual Redox Gears + Heavy-Metal Inactivation Warning */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 772 232 L 864 232" stroke="#7c3aed" strokeWidth="6" className="svg-flow" />

        <g transform="translate(874, 100)" filter="url(#drop3d5)">
          <circle cx="164" cy="134" r="124" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="4" />
          <circle cx="164" cy="134" r="98" fill="none" stroke="#8b5cf6" strokeWidth="11" strokeDasharray="24 14" className="svg-spin-slow" />
          <text x="164" y="104" textAnchor="middle" fill="#6d28d9" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            REDOX CYCLE
          </text>
          <text x="164" y="140" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2 R-SH &lt;=&gt; R-S-S-R
          </text>
          <text x="164" y="174" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">
            2 GSH &lt;=&gt; GSSG (NADPH)
          </text>
        </g>

        <g transform="translate(270, 444)" filter="url(#drop3d5)">
          <rect width="740" height="58" rx="29" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <text x="370" y="36" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Heavy metals (Hg++, Pb++) or oxidation block -SH &amp; halt catalysis
          </text>
        </g>
      </g>
    </svg>
  );
}
