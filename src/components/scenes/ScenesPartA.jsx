import React from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/** Act 1: Element 16 — 3D Atomic Orbital Gyroscope + Body Protein Mass (~1%) + 4 Domains */
export function Element16Scene({ beat, beats, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sAuraMed" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#e0f2fe" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="orbBlueMed" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </radialGradient>
        <radialGradient id="orbAmberMed" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <linearGradient id="crysMed1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="crysMed2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <filter id="medDrop1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      {/* Beat 0: Left Zone (x: 80..520) 3D Sulfur Atom & Orthorhombic Crystal */}
      <circle cx="300" cy="360" r="230" fill="url(#sAuraMed)" />
      <g transform="translate(300, 355)" className="svg-pop">
        <g className="svg-gyro-a">
          <ellipse rx="204" ry="80" fill="none" stroke="rgba(3, 105, 161, 0.35)" strokeWidth="2" strokeDasharray="8 6" />
          <circle cx="204" cy="0" r="8.5" fill="url(#orbBlueMed)" />
          <circle cx="-204" cy="0" r="8.5" fill="url(#orbBlueMed)" />
        </g>
        <g className="svg-gyro-b">
          <ellipse rx="204" ry="80" transform="rotate(58)" fill="none" stroke="rgba(180, 83, 9, 0.35)" strokeWidth="2" />
          <circle cx="106" cy="174" r="8" fill="url(#orbAmberMed)" />
          <circle cx="-106" cy="-174" r="8" fill="url(#orbAmberMed)" />
        </g>
        <g className="svg-spin-slow">
          <circle r="160" fill="none" stroke="rgba(3, 105, 161, 0.32)" strokeWidth="2" strokeDasharray="6 6" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle key={deg} cx={160 * Math.cos((deg * Math.PI) / 180)} cy={160 * Math.sin((deg * Math.PI) / 180)} r="8" fill="url(#orbBlueMed)" />
          ))}
        </g>
        <g className="svg-spin-rev">
          <circle r="114" fill="none" stroke="rgba(180, 83, 9, 0.4)" strokeWidth="2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle key={deg} cx={114 * Math.cos((deg * Math.PI) / 180)} cy={114 * Math.sin((deg * Math.PI) / 180)} r="5.5" fill="url(#orbAmberMed)" />
          ))}
        </g>

        {[-24, 0, 24].map((bx, i) => (
          <circle key={bx} cx={bx} cy="-74" r="4.5" fill="url(#orbAmberMed)" style={{ animation: `bubbleRise ${1.8 + i * 0.4}s ease-in infinite` }} />
        ))}

        <g className="svg-float" filter="url(#medDrop1)">
          <polygon points="0,-84 60,-20 40,74 -40,74 -60,-20" fill="url(#crysMed1)" stroke="#78350f" strokeWidth="2.5" />
          <polygon points="0,-84 60,-20 0,12 -60,-20" fill="rgba(255,255,255,0.55)" />
          <polygon points="0,12 60,-20 40,74 0,74" fill="url(#crysMed2)" opacity="0.72" />
          <text x="0" y="22" textAnchor="middle" fill="#0f172a" fontSize="50" fontWeight="800" fontFamily="Outfit, sans-serif">
            S
          </text>
          <text x="0" y="-36" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            16
          </text>
        </g>

        <rect x="-132" y="204" width="264" height="32" rx="6" fill="#ffffff" stroke="rgba(15,23,42,0.16)" strokeWidth="1.5" />
        <text x="0" y="225" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          [Ne] 3s2 3p4  |  32.06 g/mol
        </text>
      </g>

      {/* Leader Line & Callout 0 (Right Row 1: x: 580..1386, y: 40..186) */}
      <polyline points="424,220 510,112 578,112" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="424" cy="220" r="5" fill="#b45309" />
      <DiagramCallout
        x={580}
        y={40}
        w={806}
        h={146}
        accent="#b45309"
        stepLabel="01 / PROFILE"
        title={beats[0].title}
        body={beats[0].body}
        active={beat === 0}
      />

      {/* Video Archive Trigger (Top Left, clear of atom) */}
      <g
        transform="translate(64, 34)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('crystal-intro');
        }}
      >
        <rect width="234" height="34" rx="6" fill="#fffbeb" stroke="#b45309" strokeWidth="1.5" />
        <polygon points="16,10 28,17 16,24" fill="#b45309" />
        <text x="38" y="22" fill="#78350f" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CRYSTAL SPECIMEN VIDEO
        </text>
      </g>

      {/* Beat 1 (Right Row 2: x: 580..1386, y: 214..424) */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 484 320 L 576 320" fill="none" stroke="#0369a1" strokeWidth="3.5" className="svg-flow" />
        {beat >= 1 && (
          <circle r="6" fill="#d97706">
            <animateMotion dur="1.3s" repeatCount="indefinite" path="M 484 320 L 576 320" />
          </circle>
        )}

        <g transform="translate(580, 214)" filter="url(#medDrop1)">
          <rect width="176" height="206" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
          <path
            d="M 88 18 C 102 18, 112 28, 112 40 C 112 52, 102 62, 88 62 C 74 62, 64 52, 64 40 C 64 28, 74 18, 88 18 Z
               M 54 78 C 54 66, 122 66, 122 78 L 132 142 L 112 144 L 108 192 L 68 192 L 64 144 L 44 142 Z"
            fill="#e0f2fe"
            stroke="#0369a1"
            strokeWidth="2.4"
          />
          <path d="M 62 144 L 114 144 L 108 190 L 68 190 Z" fill="url(#crysMed1)" />
          <circle cx="88" cy="114" r="27" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" className="svg-pulse" />
          <text x="88" y="121" textAnchor="middle" fill="#b45309" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            ~1%
          </text>
        </g>

        <polyline points="758,314 810,314" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="758" cy="314" r="5" fill="#047857" />
        <DiagramCallout
          x={812}
          y={236}
          w={574}
          h={156}
          accent="#047857"
          stepLabel="02 / ABUNDANCE"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Right Row 3: x: 580..1386, y: 454..630) */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(580, 466)" filter="url(#medDrop1)">
          {[
            { tag: '-S-S-', label: 'Insulin & IgG', c: '#0369a1', x: 0, y: 0 },
            { tag: 'MATRIX', label: 'Keratin & GAGs', c: '#b45309', x: 168, y: 0 },
            { tag: 'PAPS', label: '-SH & Detox', c: '#6d28d9', x: 0, y: 74 },
            { tag: '1 g/d', label: 'Urinary SO4', c: '#047857', x: 168, y: 74 },
          ].map((item) => (
            <g key={item.tag} transform={`translate(${item.x}, ${item.y})`}>
              <rect width="156" height="60" rx="8" fill="#ffffff" stroke={item.c} strokeWidth="2" />
              <text x="12" y="25" fill={item.c} fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                {item.tag}
              </text>
              <text x="12" y="46" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {item.label}
              </text>
            </g>
          ))}
        </g>

        <polyline points="906,536 942,536" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="906" cy="536" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={944}
          y={458}
          w={442}
          h={174}
          accent="#6d28d9"
          stepLabel="03 / DOMAINS"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/** Act 2: Anatomical Enterocyte Brush Border -> Portal Vein vs Membrane Exclusion of Inorganic Salts */
export function DietarySourcesScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="portalTube" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
        <radialGradient id="amber3d" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <radialGradient id="blue3d" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </radialGradient>
        <filter id="medDrop2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Top Anatomical Region Label & Brush Border (Strictly Left: x: 58..720) */}
      <text x="58" y="42" fill="#047857" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        INTESTINAL LUMEN &amp; BRUSH BORDER (ORGANIC ABSORPTION)
      </text>
      <path d="M 58 64 Q 240 44, 420 64 T 720 64" fill="none" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M 58 80 Q 98 100, 138 80 T 218 80 T 298 80 T 378 80 T 458 80 T 538 80 T 618 80 T 698 80"
        fill="none"
        stroke="#34d399"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Beat 0: Protein -> Cysteine & Methionine + Callout 0 Beside Them (Clear of Villi!) */}
      <g className="svg-pop">
        <g transform="translate(58, 128)" filter="url(#medDrop2)">
          <rect width="184" height="150" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
          <path d="M 24 54 Q 58 22, 92 54 T 160 54" fill="none" stroke="#059669" strokeWidth="7" strokeLinecap="round" />
          <path d="M 24 72 Q 58 104, 92 72 T 160 72" fill="none" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
          <text x="92" y="116" textAnchor="middle" fill="#047857" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            Dietary Protein
          </text>
          <text x="92" y="136" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            ~1% Sulfur Content
          </text>
        </g>

        <path d="M 246 202 L 304 202" stroke="#059669" strokeWidth="4.5" className="svg-flow" />

        <g transform="translate(308, 122)" className="svg-float" filter="url(#medDrop2)">
          <rect width="192" height="162" rx="14" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" />
          <circle cx="158" cy="34" r="19" fill="url(#amber3d)" />
          <text x="158" y="39" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="18" y="42" fill="#b45309" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            L-Cysteine
          </text>
          <text x="18" y="76" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            HS-CH2-CH(NH2)
          </text>
          <text x="18" y="96" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -COOH
          </text>
          <text x="18" y="140" fill="#64748b" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Reactive Thiol AA
          </text>
        </g>

        <g transform="translate(516, 122)" className="svg-float" filter="url(#medDrop2)">
          <rect width="204" height="162" rx="14" fill="#ffffff" stroke="#0369a1" strokeWidth="2.5" />
          <circle cx="170" cy="34" r="19" fill="url(#blue3d)" />
          <text x="170" y="39" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S-Me
          </text>
          <text x="18" y="42" fill="#0369a1" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            L-Methionine
          </text>
          <text x="18" y="76" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CH3-S-(CH2)2-
          </text>
          <text x="18" y="96" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CH(NH2)-COOH
          </text>
          <text x="18" y="140" fill="#64748b" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Essential Sulfur AA
          </text>
        </g>

        <polyline points="724,142 764,96 798,96" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="724" cy="142" r="5" fill="#b45309" />
        <DiagramCallout
          x={800}
          y={28}
          w={584}
          h={138}
          accent="#b45309"
          stepLabel="01 / ORGANIC INPUT"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Beat 1 (Click 1): Portal Vein Transport -> Systemic Pool + Callout 1 (Clearly Below Callout 0!) */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 724 236 L 832 236" fill="none" stroke="url(#portalTube)" strokeWidth="36" strokeLinecap="round" filter="url(#medDrop2)" />
        <path d="M 724 236 L 832 236" fill="none" stroke="#047857" strokeWidth="4" className="svg-flow" />
        {beat >= 1 && (
          <>
            <circle r="8.5" fill="url(#amber3d)">
              <animateMotion dur="1.2s" repeatCount="indefinite" path="M 724 236 L 832 236" />
            </circle>
            <circle r="8" fill="url(#blue3d)">
              <animateMotion dur="1.2s" begin="0.6s" repeatCount="indefinite" path="M 724 236 L 832 236" />
            </circle>
          </>
        )}

        <g transform="translate(838, 184)" filter="url(#medDrop2)">
          <rect width="176" height="122" rx="14" fill="#ecfdf5" stroke="#047857" strokeWidth="2.5" className="svg-pulse" />
          <text x="88" y="42" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            PORTAL VEIN
          </text>
          <text x="88" y="68" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            -&gt; Tissues &amp; Liver
          </text>
          <text x="88" y="100" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Na+ ASSIMILATED
          </text>
        </g>

        <polyline points="1016,244 1046,244" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="1016" cy="244" r="5" fill="#047857" />
        <DiagramCallout
          x={1048}
          y={184}
          w={346}
          h={154}
          accent="#047857"
          stepLabel="02 / PORTAL FLOW"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Inorganic Sulfates Rejected at Barrier + Callout 2 */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <text x="58" y="384" fill="#be123c" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          NON-ASSIMILABLE INORGANIC SALTS (REJECTED AT CELLULAR MEMBRANE)
        </text>

        <rect x="748" y="404" width="12" height="226" rx="6" fill="#be123c" />
        <rect x="766" y="404" width="12" height="226" rx="6" fill="#fb7185" />

        {[
          { label: 'Na2SO4', sub: 'Na+ Sulfate', x: 70 },
          { label: 'K2SO4', sub: 'K+ Sulfate', x: 282 },
          { label: 'MgSO4', sub: 'Mg++ Sulfate', x: 494 },
        ].map((salt) => (
          <g key={salt.label} transform={`translate(${salt.x}, 438)`} className="svg-deflect" filter="url(#medDrop2)">
            <rect width="184" height="128" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.5" />
            <text x="92" y="54" textAnchor="middle" fill="#be123c" fontSize="24" fontWeight="800" fontFamily="Outfit, sans-serif">
              {salt.label}
            </text>
            <text x="92" y="84" textAnchor="middle" fill="#881337" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              {salt.sub}
            </text>
            <text x="92" y="108" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              INORGANIC
            </text>
          </g>
        ))}

        <path d="M 704 474 L 736 504 L 704 534" fill="none" stroke="#be123c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 734 504 Q 690 584, 646 568" fill="none" stroke="#fb7185" strokeWidth="4" strokeDasharray="8 6" />

        <polyline points="780,506 830,506" fill="none" stroke="#be123c" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="780" cy="506" r="5" fill="#be123c" />
        <DiagramCallout
          x={832}
          y={428}
          w={552}
          h={160}
          accent="#be123c"
          stepLabel="03 / EXCLUSION"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/** Act 3: Covalent Disulfide Bridges (-S-S-) — Mechanism + Insulin (A6-A11, A7-B7, A20-B19) + IgG (Fab/Fc) */
export function DisulfideScene({ beat, beats }) {
  const locked = beat >= 1;
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="ribBlue" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id="ribTeal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <radialGradient id="sBond3d" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <filter id="medDrop3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Beat 0: Top Polypeptide Folding Zone + Callout 0 Beside It */}
      <g transform={`translate(0, ${locked ? 12 : -10})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path d="M 74 96 Q 220 48, 366 96 T 658 96 T 890 96" fill="none" stroke="url(#ribBlue)" strokeWidth="20" strokeLinecap="round" filter="url(#medDrop3)" />
        <text x="82" y="48" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
          Polypeptide Chain A (Cysteine -SH)
        </text>
        {[300, 550, 780].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="96" r="24" fill="url(#sBond3d)" stroke="#78350f" strokeWidth="2" />
            <text x={cx} y="103" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <g transform={`translate(0, ${locked ? -12 : 12})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path d="M 74 226 Q 220 274, 366 226 T 658 226 T 890 226" fill="none" stroke="url(#ribTeal)" strokeWidth="20" strokeLinecap="round" filter="url(#medDrop3)" />
        <text x="82" y="274" fill="#047857" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
          Polypeptide Chain B (Oxidized Cross-Link)
        </text>
        {[300, 550, 780].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="226" r="24" fill="url(#sBond3d)" stroke="#78350f" strokeWidth="2" />
            <text x={cx} y="233" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <polyline points="896,160 936,118 970,118" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="896" cy="160" r="5" fill="#b45309" />
      <DiagramCallout
        x={972}
        y={42}
        w={420}
        h={168}
        accent="#b45309"
        stepLabel="01 / MECHANISM"
        title={beats[0].title}
        body={beats[0].body}
        active={beat === 0}
      />

      {/* Beat 1 (Click 1): Covalent Bridges Snap + Accurate Human Insulin Diagram + Callout 1 Beside It */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        {[300, 550, 780].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="122" x2={cx} y2="200" stroke="#d97706" strokeWidth="7" className="svg-flow" />
            <rect x={cx - 44} y="145" width="88" height="30" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x={cx} y="165" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -S-S-
            </text>
          </g>
        ))}

        <g transform="translate(56, 338)" filter="url(#medDrop3)">
          <rect width="300" height="292" rx="14" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.2" />
          <text x="150" y="34" textAnchor="middle" fill="#0369a1" fontSize="17.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            HUMAN INSULIN (51 aa)
          </text>
          <path d="M 80 98 Q 126 54, 172 98" fill="none" stroke="#d97706" strokeWidth="4" className="svg-flow" />
          <text x="126" y="64" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A6-A11 (-S-S-)
          </text>
          <path d="M 40 112 L 254 112" stroke="url(#ribBlue)" strokeWidth="14" strokeLinecap="round" />
          <text x="147" y="138" textAnchor="middle" fill="#0369a1" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A-Chain (21 aa)
          </text>
          <line x1="88" y1="120" x2="88" y2="216" stroke="#d97706" strokeWidth="5.5" className="svg-flow" />
          <circle cx="88" cy="168" r="10" fill="url(#sBond3d)" />
          <text x="120" y="172" fill="#92400e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A7-B7
          </text>

          <line x1="212" y1="120" x2="212" y2="216" stroke="#d97706" strokeWidth="5.5" className="svg-flow" />
          <circle cx="212" cy="168" r="10" fill="url(#sBond3d)" />
          <text x="242" y="172" fill="#92400e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A20-B19
          </text>

          <path d="M 28 226 L 272 226" stroke="url(#ribTeal)" strokeWidth="14" strokeLinecap="round" />
          <text x="150" y="254" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            B-Chain (30 aa)
          </text>
        </g>

        <polyline points="358,484 388,484" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="358" cy="484" r="5" fill="#0369a1" />
        <DiagramCallout
          x={390}
          y={394}
          w={324}
          h={192}
          accent="#0369a1"
          stepLabel="02 / INSULIN"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Detailed IgG Antibody + Callout 2 Right Beside It */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(740, 338)" filter="url(#medDrop3)">
          <rect width="290" height="292" rx="14" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.2" />
          <text x="145" y="34" textAnchor="middle" fill="#6d28d9" fontSize="17.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            IMMUNOGLOBULIN (IgG)
          </text>
          <g transform="translate(46, 54)" className="svg-float">
            <path d="M 98 198 L 98 108 L 40 36 M 98 108 L 156 36" stroke="#6d28d9" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M 54 76 L 14 26 M 142 76 L 182 26" stroke="#0369a1" strokeWidth="10" strokeLinecap="round" fill="none" />
            <line x1="80" y1="120" x2="116" y2="120" stroke="#d97706" strokeWidth="6" />
            <line x1="80" y1="138" x2="116" y2="138" stroke="#d97706" strokeWidth="6" />
            <circle cx="50" cy="68" r="8" fill="url(#sBond3d)" />
            <circle cx="146" cy="68" r="8" fill="url(#sBond3d)" />
            <circle cx="22" cy="30" r="7" fill="#06b6d4" className="svg-spark" />
            <circle cx="174" cy="30" r="7" fill="#06b6d4" className="svg-spark" />
            <text x="98" y="220" textAnchor="middle" fill="#6d28d9" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Fc + Hinge -S-S- + Fab
            </text>
          </g>
        </g>

        <polyline points="1032,484 1060,484" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="1032" cy="484" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={1062}
          y={394}
          w={330}
          h={192}
          accent="#6d28d9"
          stepLabel="03 / ANTIBODY"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/** Act 4: Anatomical Synovial Joint (Chondroitin) + Hair/Nail Keratin Superhelix — Spacious Zero-Overlap Layout */
export function StructuralTissuesScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="boneMed" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="48%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="cartMed" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <radialGradient id="sRung" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <filter id="medDrop4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* LEFT ZONE (x: 56..670): Synovial Joint & Chondroitin Callout 0 */}
      <g className="svg-pop">
        <text x="186" y="44" textAnchor="middle" fill="#0369a1" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          ARTICULAR CARTILAGE &amp; BONE MATRIX
        </text>
        <g transform="translate(186, 278)" filter="url(#medDrop4)">
          <g className="svg-squish">
            <path
              d="M -98 -170 L -90 -88 C -128 -58, -128 -28, -98 -12 C -44 6, 44 6, 98 -12 C 128 -28, 128 -58, 90 -88 L 98 -170 Z"
              fill="url(#boneMed)"
              stroke="#64748b"
              strokeWidth="3"
            />
            <path d="M -62 -146 Q 0 -104, 62 -146 M -72 -108 Q 0 -66, 72 -108" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 4" />
            <path d="M 0 -140 L 0 -96" stroke="#0369a1" strokeWidth="5" className="svg-flow" />
          </g>

          <g className="svg-cushion">
            <rect x="-112" y="-12" width="224" height="46" rx="22" fill="url(#cartMed)" stroke="#0369a1" strokeWidth="3" />
            {[-80, -40, 0, 40, 80].map((x) => (
              <g key={x}>
                <line x1={x} y1="-5" x2={x} y2="28" stroke="#fef08a" strokeWidth="4.5" />
                <circle cx={x} cy="11" r="7.5" fill="url(#sRung)" />
              </g>
            ))}
          </g>

          <path
            d="M -98 42 C -44 24, 44 24, 98 42 C 128 58, 128 88, 98 114 L 98 190 L -98 190 L -90 114 C -128 88, -128 58, -98 42 Z"
            fill="url(#boneMed)"
            stroke="#64748b"
            strokeWidth="3"
          />
          <path d="M -54 74 Q 0 108, 54 74 M -72 114 Q 0 152, 72 114" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 4" />
          <path d="M 0 158 L 0 114" stroke="#0369a1" strokeWidth="5" className="svg-flow" />
        </g>

        <polyline points="300,288 334,288" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="300" cy="288" r="5" fill="#0369a1" />
        <DiagramCallout
          x={336}
          y={198}
          w={332}
          h={192}
          accent="#0369a1"
          stepLabel="01 / MATRIX"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Subtle Vertical Divider Between Joint & Keratin Zones */}
      <line x1="696" y1="64" x2="696" y2="620" stroke="rgba(15, 23, 42, 0.08)" strokeWidth="1.5" strokeDasharray="6 6" />

      {/* RIGHT ZONE (x: 724..1390): Epidermal Keratin Cylinder + Callouts 1 & 2 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <text x="900" y="44" textAnchor="middle" fill="#b45309" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          EPIDERMAL KERATIN SUPERHELIX (HAIR &amp; NAILS)
        </text>
        <g transform="translate(724, 78)" filter="url(#medDrop4)" className="svg-stretch">
          <rect width="346" height="256" rx="128" fill="#fffbeb" stroke="#b45309" strokeWidth="3.5" />
          <ellipse cx="36" cy="128" rx="18" ry="110" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(50, ${row * 50 + 32})`}>
              <path d="M 0 14 Q 68 -8, 136 14 T 272 14" fill="none" stroke="#d97706" strokeWidth="9" strokeLinecap="round" />
              <path d="M 0 14 Q 68 36, 136 14 T 272 14" fill="none" stroke="#92400e" strokeWidth="6.5" strokeLinecap="round" opacity="0.82" />
            </g>
          ))}
        </g>

        <polyline points="1074,166 1106,166" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="1074" cy="166" r="5" fill="#b45309" />
        <DiagramCallout
          x={1108}
          y={78}
          w={286}
          h={214}
          accent="#b45309"
          stepLabel="02 / KERATIN"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Disulfide -S-S- Cross-Rungs + Callout 2 Below Cylinder (Clear of Callout 1!) */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(778, 110)">
          {[48, 114, 180, 246].map((x) => (
            <g key={x}>
              <line x1={x} y1="12" x2={x} y2="178" stroke="#0369a1" strokeWidth="5" className="svg-flow" />
              {[38, 92, 146].map((cy) => (
                <g key={cy}>
                  <circle cx={x} cy={cy} r="10.5" fill="url(#sRung)" />
                  <text x={x} y={cy + 3.5} textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    S
                  </text>
                </g>
              ))}
            </g>
          ))}
        </g>

        <polyline points="896,336 896,406" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="896" cy="336" r="5" fill="#0369a1" />
        <DiagramCallout
          x={724}
          y={408}
          w={666}
          h={168}
          accent="#0369a1"
          stepLabel="03 / TENSILE LOCK"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/** Act 5: Enzyme -SH Active Cleft + Glutathione GPx Shield + NADPH Redox & Heavy-Metal Blockade */
export function ThiolCatalystScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="enz3dMed" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </radialGradient>
        <radialGradient id="shMed" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <filter id="medDrop5" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Beat 0: Top-Center Enzyme Active Cleft + Callout 0 Beside It */}
      <g className="svg-pop">
        <g transform="translate(540, 174)" filter="url(#medDrop5)">
          <path d="M -110 -14 A 114 114 0 1 1 100 -56 L 16 -12 Z" fill="url(#enz3dMed)" stroke="#0369a1" strokeWidth="3.5" />
          <path d="M -110 14 A 114 114 0 1 0 100 56 L 16 12 Z" fill="url(#enz3dMed)" stroke="#0369a1" strokeWidth="3.5" className="svg-jaw" />
          <circle cx="-18" cy="0" r="40" fill="url(#shMed)" />
          <text x="-18" y="9" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800" fontFamily="Outfit, sans-serif">
            -SH
          </text>
          <circle r="13.5" fill="#059669" stroke="#ffffff" strokeWidth="2.5">
            <animateMotion dur="1.8s" repeatCount="indefinite" path="M 134 -22 L 36 0 L 134 26" />
          </circle>
        </g>

        <polyline points="660,116 720,86 764,86" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="660" cy="116" r="5" fill="#0369a1" />
        <DiagramCallout
          x={766}
          y={36}
          w={610}
          h={148}
          accent="#0369a1"
          stepLabel="01 / CATALYSIS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Beat 1 (Click 1): Left Glutathione Peroxidase Shield + Callout 1 Beside It */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(64, 346)" filter="url(#medDrop5)">
          <rect width="336" height="278" rx="14" fill="#ecfdf5" stroke="#047857" strokeWidth="2.2" />
          <text x="168" y="34" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            GLUTATHIONE PEROXIDASE
          </text>
          <path d="M 280 64 C 310 120, 310 196, 280 252" fill="none" stroke="#059669" strokeWidth="12" strokeLinecap="round" className="svg-pulse" />

          <circle cx="56" cy="108" r="28" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.5" />
          <text x="56" y="114" textAnchor="middle" fill="#be123c" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            H2O2
          </text>
          <path d="M 88 108 L 152 142" stroke="#be123c" strokeWidth="4.5" className="svg-flow" />

          <circle cx="202" cy="158" r="56" fill="#ffffff" stroke="#047857" strokeWidth="3" />
          <text x="202" y="148" textAnchor="middle" fill="#047857" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
            GSH
          </text>
          <text x="202" y="172" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Glu-Cys(-SH)-Gly
          </text>

          <path d="M 152 188 L 90 222" stroke="#0369a1" strokeWidth="4.5" className="svg-flow" />
          <circle cx="56" cy="226" r="28" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.5" />
          <text x="56" y="232" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2 H2O
          </text>
        </g>

        <polyline points="402,484 434,484" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="402" cy="484" r="5" fill="#047857" />
        <DiagramCallout
          x={436}
          y={394}
          w={352}
          h={192}
          accent="#047857"
          stepLabel="02 / ANTIOXIDANT"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Right Redox Gear & Heavy-Metal Blockade + Callout 2 */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(838, 214)" filter="url(#medDrop5)">
          <circle cx="116" cy="112" r="96" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="3" />
          <circle cx="116" cy="112" r="76" fill="none" stroke="#8b5cf6" strokeWidth="8" strokeDasharray="20 12" className="svg-spin-slow" />
          <text x="116" y="96" textAnchor="middle" fill="#6d28d9" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            REDOX SWITCH
          </text>
          <text x="116" y="124" textAnchor="middle" fill="#b45309" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2 R-SH &lt;=&gt; R-S-S-R
          </text>
          <text x="116" y="150" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Hg++ / Pb++ blocks -SH
          </text>
        </g>

        <polyline points="954,432 954,468" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="954" cy="432" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={820}
          y={470}
          w={566}
          h={176}
          accent="#6d28d9"
          stepLabel="03 / REGULATION"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}
