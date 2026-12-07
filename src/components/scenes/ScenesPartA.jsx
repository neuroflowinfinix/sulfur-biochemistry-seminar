import React from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/** Act 1: Element 16 — 3D Atomic Orbital Gyroscope + Body Protein Mass (~1%) + 4 Domains (Beside-Diagram Callouts) */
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

      {/* Beat 0: Left-Center 3D Sulfur Atom & Orthorhombic Crystal + Callout 0 Beside It */}
      <circle cx="420" cy="350" r="270" fill="url(#sAuraMed)" />
      <g transform="translate(420, 340)" className="svg-pop">
        <g className="svg-gyro-a">
          <ellipse rx="236" ry="92" fill="none" stroke="rgba(3, 105, 161, 0.35)" strokeWidth="2" strokeDasharray="8 6" />
          <circle cx="236" cy="0" r="9.5" fill="url(#orbBlueMed)" />
          <circle cx="-236" cy="0" r="9.5" fill="url(#orbBlueMed)" />
        </g>
        <g className="svg-gyro-b">
          <ellipse rx="236" ry="92" transform="rotate(58)" fill="none" stroke="rgba(180, 83, 9, 0.35)" strokeWidth="2" />
          <circle cx="122" cy="200" r="8.5" fill="url(#orbAmberMed)" />
          <circle cx="-122" cy="-200" r="8.5" fill="url(#orbAmberMed)" />
        </g>
        <g className="svg-spin-slow">
          <circle r="184" fill="none" stroke="rgba(3, 105, 161, 0.32)" strokeWidth="2" strokeDasharray="6 6" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle key={deg} cx={184 * Math.cos((deg * Math.PI) / 180)} cy={184 * Math.sin((deg * Math.PI) / 180)} r="8.5" fill="url(#orbBlueMed)" />
          ))}
        </g>
        <g className="svg-spin-rev">
          <circle r="132" fill="none" stroke="rgba(180, 83, 9, 0.4)" strokeWidth="2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle key={deg} cx={132 * Math.cos((deg * Math.PI) / 180)} cy={132 * Math.sin((deg * Math.PI) / 180)} r="6" fill="url(#orbAmberMed)" />
          ))}
        </g>

        {/* Rising H2S Molecules */}
        {[-28, 0, 28].map((bx, i) => (
          <circle key={bx} cx={bx} cy="-86" r="4.5" fill="url(#orbAmberMed)" style={{ animation: `bubbleRise ${1.8 + i * 0.4}s ease-in infinite` }} />
        ))}

        {/* 3D Orthorhombic Sulfur Crystal */}
        <g className="svg-float" filter="url(#medDrop1)">
          <polygon points="0,-96 68,-24 44,86 -44,86 -68,-24" fill="url(#crysMed1)" stroke="#78350f" strokeWidth="2.5" />
          <polygon points="0,-96 68,-24 0,14 -68,-24" fill="rgba(255,255,255,0.55)" />
          <polygon points="0,14 68,-24 44,86 0,86" fill="url(#crysMed2)" opacity="0.72" />
          <text x="0" y="24" textAnchor="middle" fill="#0f172a" fontSize="56" fontWeight="800" fontFamily="Outfit, sans-serif">
            S
          </text>
          <text x="0" y="-42" textAnchor="middle" fill="#78350f" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            16
          </text>
        </g>

        <rect x="-136" y="218" width="272" height="32" rx="6" fill="#ffffff" stroke="rgba(15,23,42,0.16)" strokeWidth="1.5" />
        <text x="0" y="239" textAnchor="middle" fill="#78350f" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          [Ne] 3s2 3p4  |  32.06 g/mol
        </text>
      </g>

      {/* Leader Line & Callout 0 Beside Sulfur Atom */}
      <polyline points="494,162 560,104 610,104" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="494" cy="162" r="5" fill="#b45309" />
      <DiagramCallout
        x={612}
        y={42}
        w={390}
        h={132}
        accent="#b45309"
        stepLabel="01 / PROFILE"
        title={beats[0].title}
        body={beats[0].body}
        active={beat === 0}
      />

      {/* Subtle Clinical Video Archive Trigger (in-canvas, unobtrusive) */}
      <g
        transform="translate(72, 34)"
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

      {/* Beat 1 (Click 1): Human Protein Mass Diagram + Callout 1 Right Beside It */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(766, 206)" filter="url(#medDrop1)">
          <rect width="176" height="230" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
          <path
            d="M 88 20 C 102 20, 112 30, 112 44 C 112 58, 102 68, 88 68 C 74 68, 64 58, 64 44 C 64 30, 74 20, 88 20 Z
               M 52 84 C 52 72, 124 72, 124 84 L 134 156 L 112 158 L 108 212 L 68 212 L 64 158 L 42 156 Z"
            fill="#e0f2fe"
            stroke="#0369a1"
            strokeWidth="2.5"
          />
          <path d="M 60 158 L 116 158 L 108 210 L 68 210 Z" fill="url(#crysMed1)" />
          <circle cx="88" cy="124" r="29" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" className="svg-pulse" />
          <text x="88" y="131" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
            ~1%
          </text>
        </g>

        <path d="M 624 316 L 762 316" fill="none" stroke="#0369a1" strokeWidth="3.5" className="svg-flow" />
        {beat >= 1 && (
          <circle r="6" fill="#d97706">
            <animateMotion dur="1.3s" repeatCount="indefinite" path="M 624 316 L 762 316" />
          </circle>
        )}

        <polyline points="944,290 980,290 1004,290" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="944" cy="290" r="5" fill="#047857" />
        <DiagramCallout
          x={1006}
          y={224}
          w={386}
          h={142}
          accent="#047857"
          stepLabel="02 / ABUNDANCE"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): 4 Biochemical Domains Matrix + Callout 2 Beside It */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(700, 474)" filter="url(#medDrop1)">
          {[
            { tag: '-S-S-', label: 'Insulin & IgG', c: '#0369a1', x: 0, y: 0 },
            { tag: 'MATRIX', label: 'Keratin & GAGs', c: '#b45309', x: 162, y: 0 },
            { tag: 'PAPS', label: '-SH & Detox', c: '#6d28d9', x: 0, y: 66 },
            { tag: '1 g/d', label: 'Urinary SO4', c: '#047857', x: 162, y: 66 },
          ].map((item) => (
            <g key={item.tag} transform={`translate(${item.x}, ${item.y})`}>
              <rect width="152" height="54" rx="8" fill="#ffffff" stroke={item.c} strokeWidth="2" />
              <text x="12" y="23" fill={item.c} fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                {item.tag}
              </text>
              <text x="12" y="42" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {item.label}
              </text>
            </g>
          ))}
        </g>

        <polyline points="1016,536 1044,536" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="1016" cy="536" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={1046}
          y={462}
          w={366}
          h={152}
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

      {/* Top Anatomical Region Label */}
      <text x="58" y="42" fill="#047857" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        INTESTINAL LUMEN &amp; ENTEROCYTE BRUSH BORDER (ORGANIC ABSORPTION)
      </text>
      <path d="M 58 64 Q 320 44, 580 64 T 960 64" fill="none" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M 58 80 Q 98 100, 138 80 T 218 80 T 298 80 T 378 80 T 458 80 T 538 80 T 618 80 T 698 80 T 778 80 T 858 80 T 938 80"
        fill="none"
        stroke="#34d399"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Beat 0: Protein Hydrolysis -> L-Cysteine & L-Methionine + Callout 0 Beside Them */}
      <g className="svg-pop">
        <g transform="translate(58, 128)" filter="url(#medDrop2)">
          <rect width="186" height="142" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
          <path d="M 24 54 Q 58 22, 92 54 T 162 54" fill="none" stroke="#059669" strokeWidth="7" strokeLinecap="round" />
          <path d="M 24 72 Q 58 104, 92 72 T 162 72" fill="none" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
          <text x="93" y="114" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
            Dietary Protein
          </text>
          <text x="93" y="132" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            ~1% Sulfur Content
          </text>
        </g>

        <path d="M 248 198 L 310 198" stroke="#059669" strokeWidth="4.5" className="svg-flow" />

        {/* L-Cysteine */}
        <g transform="translate(314, 118)" className="svg-float" filter="url(#medDrop2)">
          <rect width="194" height="160" rx="14" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" />
          <circle cx="158" cy="34" r="20" fill="url(#amber3d)" />
          <text x="158" y="39" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="20" y="42" fill="#b45309" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            L-Cysteine
          </text>
          <text x="20" y="76" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            HS-CH2-CH(NH2)
          </text>
          <text x="20" y="96" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -COOH
          </text>
          <text x="20" y="138" fill="#64748b" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Reactive Thiol AA
          </text>
        </g>

        {/* L-Methionine */}
        <g transform="translate(526, 118)" className="svg-float" filter="url(#medDrop2)">
          <rect width="204" height="160" rx="14" fill="#ffffff" stroke="#0369a1" strokeWidth="2.5" />
          <circle cx="168" cy="34" r="20" fill="url(#blue3d)" />
          <text x="168" y="39" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S-Me
          </text>
          <text x="20" y="42" fill="#0369a1" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            L-Methionine
          </text>
          <text x="20" y="76" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CH3-S-(CH2)2-
          </text>
          <text x="20" y="96" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CH(NH2)-COOH
          </text>
          <text x="20" y="138" fill="#64748b" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Essential Sulfur AA
          </text>
        </g>

        <polyline points="734,148 776,106 812,106" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="734" cy="148" r="5" fill="#b45309" />
        <DiagramCallout
          x={814}
          y={42}
          w={570}
          h={126}
          accent="#b45309"
          stepLabel="01 / ORGANIC INPUT"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Beat 1 (Click 1): Portal Vein Transport -> Systemic Tissue Pool + Callout 1 Beside Pool */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 736 226 L 866 226" fill="none" stroke="url(#portalTube)" strokeWidth="38" strokeLinecap="round" filter="url(#medDrop2)" />
        <path d="M 736 226 L 866 226" fill="none" stroke="#047857" strokeWidth="4" className="svg-flow" />
        {beat >= 1 && (
          <>
            <circle r="8.5" fill="url(#amber3d)">
              <animateMotion dur="1.2s" repeatCount="indefinite" path="M 736 226 L 866 226" />
            </circle>
            <circle r="8" fill="url(#blue3d)">
              <animateMotion dur="1.2s" begin="0.6s" repeatCount="indefinite" path="M 736 226 L 866 226" />
            </circle>
          </>
        )}

        <g transform="translate(872, 168)" filter="url(#medDrop2)">
          <rect width="166" height="122" rx="14" fill="#ecfdf5" stroke="#047857" strokeWidth="2.5" className="svg-pulse" />
          <text x="83" y="44" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            PORTAL VEIN
          </text>
          <text x="83" y="70" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            -&gt; Tissues &amp; Liver
          </text>
          <text x="83" y="102" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Na+ ASSIMILATED
          </text>
        </g>

        <polyline points="1040,228 1072,228" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="1040" cy="228" r="5" fill="#047857" />
        <DiagramCallout
          x={1074}
          y={170}
          w={320}
          h={154}
          accent="#047857"
          stepLabel="02 / PORTAL FLOW"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Inorganic Sulfates Rejected at Barrier + Callout 2 Right Beside Barrier */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <text x="58" y="380" fill="#be123c" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          NON-ASSIMILABLE INORGANIC SALTS (REJECTED AT CELLULAR MEMBRANE)
        </text>

        {/* Phospholipid Bilayer Barrier */}
        <rect x="752" y="400" width="12" height="230" rx="6" fill="#be123c" />
        <rect x="770" y="400" width="12" height="230" rx="6" fill="#fb7185" />

        {[
          { label: 'Na2SO4', sub: 'Na+ Sulfate', x: 74 },
          { label: 'K2SO4', sub: 'K+ Sulfate', x: 288 },
          { label: 'MgSO4', sub: 'Mg++ Sulfate', x: 502 },
        ].map((salt) => (
          <g key={salt.label} transform={`translate(${salt.x}, 436)`} className="svg-deflect" filter="url(#medDrop2)">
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

        <path d="M 710 472 L 742 502 L 710 532" fill="none" stroke="#be123c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 740 502 Q 696 584, 650 568" fill="none" stroke="#fb7185" strokeWidth="4" strokeDasharray="8 6" />

        <polyline points="784,506 838,506" fill="none" stroke="#be123c" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="784" cy="506" r="5" fill="#be123c" />
        <DiagramCallout
          x={840}
          y={432}
          w={540}
          h={150}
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
        <path d="M 84 96 Q 230 48, 376 96 T 668 96 T 900 96" fill="none" stroke="url(#ribBlue)" strokeWidth="20" strokeLinecap="round" filter="url(#medDrop3)" />
        <text x="92" y="48" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
          Polypeptide Chain A (Cysteine -SH)
        </text>
        {[310, 560, 790].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="96" r="24" fill="url(#sBond3d)" stroke="#78350f" strokeWidth="2" />
            <text x={cx} y="103" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <g transform={`translate(0, ${locked ? -12 : 12})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path d="M 84 226 Q 230 274, 376 226 T 668 226 T 900 226" fill="none" stroke="url(#ribTeal)" strokeWidth="20" strokeLinecap="round" filter="url(#medDrop3)" />
        <text x="92" y="274" fill="#047857" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
          Polypeptide Chain B (Cysteine -SH)
        </text>
        {[310, 560, 790].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="226" r="24" fill="url(#sBond3d)" stroke="#78350f" strokeWidth="2" />
            <text x={cx} y="233" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <polyline points="906,160 950,118 986,118" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="906" cy="160" r="5" fill="#b45309" />
      <DiagramCallout
        x={988}
        y={42}
        w={406}
        h={154}
        accent="#b45309"
        stepLabel="01 / MECHANISM"
        title={beats[0].title}
        body={beats[0].body}
        active={beat === 0}
      />

      {/* Beat 1 (Click 1): Covalent Bridges Snap + Accurate Human Insulin Diagram + Callout 1 Beside It */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        {[310, 560, 790].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="122" x2={cx} y2="200" stroke="#d97706" strokeWidth="7" className="svg-flow" />
            <rect x={cx - 44} y="145" width="88" height="30" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x={cx} y="165" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -S-S-
            </text>
          </g>
        ))}

        {/* Insulin Structure Model */}
        <g transform="translate(64, 338)" filter="url(#medDrop3)">
          <rect width="318" height="292" rx="14" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.2" />
          <text x="159" y="34" textAnchor="middle" fill="#0369a1" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
            HUMAN INSULIN (51 aa)
          </text>
          {/* Intra-chain A6-A11 */}
          <path d="M 88 98 Q 134 54, 180 98" fill="none" stroke="#d97706" strokeWidth="4" className="svg-flow" />
          <text x="134" y="64" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A6-A11 (-S-S-)
          </text>
          {/* A-Chain 21aa */}
          <path d="M 46 112 L 266 112" stroke="url(#ribBlue)" strokeWidth="14" strokeLinecap="round" />
          <text x="156" y="138" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A-Chain (21 Amino Acids)
          </text>
          {/* Inter-chain A7-B7 & A20-B19 */}
          <line x1="94" y1="120" x2="94" y2="216" stroke="#d97706" strokeWidth="5.5" className="svg-flow" />
          <circle cx="94" cy="168" r="10" fill="url(#sBond3d)" />
          <text x="128" y="172" fill="#92400e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A7-B7
          </text>

          <line x1="224" y1="120" x2="224" y2="216" stroke="#d97706" strokeWidth="5.5" className="svg-flow" />
          <circle cx="224" cy="168" r="10" fill="url(#sBond3d)" />
          <text x="256" y="172" fill="#92400e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A20-B19
          </text>

          {/* B-Chain 30aa */}
          <path d="M 32 226 L 286 226" stroke="url(#ribTeal)" strokeWidth="14" strokeLinecap="round" />
          <text x="159" y="254" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            B-Chain (30 Amino Acids)
          </text>
        </g>

        <polyline points="384,484 416,484" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="384" cy="484" r="5" fill="#0369a1" />
        <DiagramCallout
          x={418}
          y={404}
          w={290}
          h={174}
          accent="#0369a1"
          stepLabel="02 / INSULIN"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Detailed IgG Antibody + Callout 2 Right Beside It */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(744, 338)" filter="url(#medDrop3)">
          <rect width="306" height="292" rx="14" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.2" />
          <text x="153" y="34" textAnchor="middle" fill="#6d28d9" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
            IMMUNOGLOBULIN (IgG)
          </text>
          <g transform="translate(52, 54)" className="svg-float">
            {/* Heavy Chains */}
            <path d="M 100 198 L 100 108 L 42 36 M 100 108 L 158 36" stroke="#6d28d9" strokeWidth="14" strokeLinecap="round" fill="none" />
            {/* Light Chains */}
            <path d="M 56 76 L 16 26 M 144 76 L 184 26" stroke="#0369a1" strokeWidth="10" strokeLinecap="round" fill="none" />
            {/* Hinge & H-L Disulfides */}
            <line x1="82" y1="120" x2="118" y2="120" stroke="#d97706" strokeWidth="6" />
            <line x1="82" y1="138" x2="118" y2="138" stroke="#d97706" strokeWidth="6" />
            <circle cx="52" cy="68" r="8" fill="url(#sBond3d)" />
            <circle cx="148" cy="68" r="8" fill="url(#sBond3d)" />
            <circle cx="24" cy="30" r="7" fill="#06b6d4" className="svg-spark" />
            <circle cx="176" cy="30" r="7" fill="#06b6d4" className="svg-spark" />
            <text x="100" y="220" textAnchor="middle" fill="#6d28d9" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Fc + Hinge -S-S- + Fab
            </text>
          </g>
        </g>

        <polyline points="1052,484 1084,484" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="1052" cy="484" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={1086}
          y={404}
          w={310}
          h={174}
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

/** Act 4: Anatomical Synovial Joint (Chondroitin Proteoglycan) + Hair/Nail Alpha-Keratin Cutaway */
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

      {/* Beat 0: Left Synovial Joint Cutaway + Callout 0 Beside It */}
      <g className="svg-pop">
        <text x="200" y="42" textAnchor="middle" fill="#0369a1" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          ARTICULAR CARTILAGE &amp; BONE MATRIX
        </text>
        <g transform="translate(200, 260)" filter="url(#medDrop4)">
          <g className="svg-squish">
            <path
              d="M -104 -176 L -96 -90 C -136 -58, -136 -28, -104 -12 C -46 6, 46 6, 104 -12 C 136 -28, 136 -58, 96 -90 L 104 -176 Z"
              fill="url(#boneMed)"
              stroke="#64748b"
              strokeWidth="3"
            />
            <path d="M -66 -150 Q 0 -106, 66 -150 M -76 -110 Q 0 -66, 76 -110" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 4" />
            <path d="M 0 -144 L 0 -98" stroke="#0369a1" strokeWidth="5" className="svg-flow" />
          </g>

          <g className="svg-cushion">
            <rect x="-120" y="-12" width="240" height="48" rx="22" fill="url(#cartMed)" stroke="#0369a1" strokeWidth="3" />
            {[-86, -43, 0, 43, 86].map((x) => (
              <g key={x}>
                <line x1={x} y1="-5" x2={x} y2="29" stroke="#fef08a" strokeWidth="4.5" />
                <circle cx={x} cy="12" r="8" fill="url(#sRung)" />
              </g>
            ))}
          </g>

          <path
            d="M -104 44 C -46 24, 46 24, 104 44 C 136 60, 136 90, 104 118 L 104 196 L -104 196 L -96 118 C -136 90, -136 60, -104 44 Z"
            fill="url(#boneMed)"
            stroke="#64748b"
            strokeWidth="3"
          />
          <path d="M -56 76 Q 0 110, 56 76 M -76 118 Q 0 156, 76 118" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 4" />
          <path d="M 0 162 L 0 118" stroke="#0369a1" strokeWidth="5" className="svg-flow" />
        </g>

        <polyline points="322,268 358,268" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="322" cy="268" r="5" fill="#0369a1" />
        <DiagramCallout
          x={360}
          y={192}
          w={330}
          h={174}
          accent="#0369a1"
          stepLabel="01 / MATRIX"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Beat 1 (Click 1): Hair Shaft & Keratin Fiber Cutaway + Callout 1 Beside It */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <text x="900" y="42" textAnchor="middle" fill="#b45309" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          EPIDERMAL KERATIN SUPERHELIX (HAIR &amp; NAILS)
        </text>
        <g transform="translate(706, 72)" filter="url(#medDrop4)" className="svg-stretch">
          <rect width="388" height="296" rx="148" fill="#fffbeb" stroke="#b45309" strokeWidth="3.5" />
          <ellipse cx="40" cy="148" rx="22" ry="130" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(54, ${row * 58 + 38})`}>
              <path d="M 0 16 Q 76 -10, 152 16 T 304 16" fill="none" stroke="#d97706" strokeWidth="10" strokeLinecap="round" />
              <path d="M 0 16 Q 76 42, 152 16 T 304 16" fill="none" stroke="#92400e" strokeWidth="7" strokeLinecap="round" opacity="0.82" />
            </g>
          ))}
        </g>

        <polyline points="1096,172 1126,144" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="1096" cy="172" r="5" fill="#b45309" />
        <DiagramCallout
          x={1126}
          y={72}
          w={276}
          h={192}
          accent="#b45309"
          stepLabel="02 / KERATIN"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Disulfide -S-S- Cross-Rungs + Callout 2 Directly Below/Beside */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(768, 114)">
          {[56, 134, 212, 282].map((x) => (
            <g key={x}>
              <line x1={x} y1="14" x2={x} y2="196" stroke="#0369a1" strokeWidth="5.5" className="svg-flow" />
              {[42, 104, 166].map((cy) => (
                <g key={cy}>
                  <circle cx={x} cy={cy} r="11.5" fill="url(#sRung)" />
                  <text x={x} y={cy + 4} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    S
                  </text>
                </g>
              ))}
            </g>
          ))}
        </g>

        <polyline points="932,370 932,424" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="932" cy="370" r="5" fill="#0369a1" />
        <DiagramCallout
          x={748}
          y={426}
          w={620}
          h={150}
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
        <g transform="translate(560, 178)" filter="url(#medDrop5)">
          <path d="M -112 -14 A 118 118 0 1 1 104 -58 L 16 -12 Z" fill="url(#enz3dMed)" stroke="#0369a1" strokeWidth="3.5" />
          <path d="M -112 14 A 118 118 0 1 0 104 58 L 16 12 Z" fill="url(#enz3dMed)" stroke="#0369a1" strokeWidth="3.5" className="svg-jaw" />
          <circle cx="-18" cy="0" r="42" fill="url(#shMed)" />
          <text x="-18" y="9" textAnchor="middle" fill="#ffffff" fontSize="27" fontWeight="800" fontFamily="Outfit, sans-serif">
            -SH
          </text>
          <circle r="14" fill="#059669" stroke="#ffffff" strokeWidth="2.5">
            <animateMotion dur="1.8s" repeatCount="indefinite" path="M 138 -22 L 36 0 L 138 26" />
          </circle>
        </g>

        <polyline points="682,118 740,86 780,86" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="682" cy="118" r="5" fill="#0369a1" />
        <DiagramCallout
          x={782}
          y={40}
          w={596}
          h={136}
          accent="#0369a1"
          stepLabel="01 / CATALYSIS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Beat 1 (Click 1): Left Glutathione Peroxidase Shield + Callout 1 Beside It */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(68, 356)" filter="url(#medDrop5)">
          <rect width="340" height="278" rx="14" fill="#ecfdf5" stroke="#047857" strokeWidth="2.2" />
          <text x="170" y="34" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            GLUTATHIONE PEROXIDASE
          </text>
          <path d="M 284 64 C 314 120, 314 196, 284 252" fill="none" stroke="#059669" strokeWidth="12" strokeLinecap="round" className="svg-pulse" />

          <circle cx="58" cy="108" r="28" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.5" />
          <text x="58" y="114" textAnchor="middle" fill="#be123c" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            H2O2
          </text>
          <path d="M 90 108 L 154 142" stroke="#be123c" strokeWidth="4.5" className="svg-flow" />

          <circle cx="204" cy="158" r="56" fill="#ffffff" stroke="#047857" strokeWidth="3" />
          <text x="204" y="148" textAnchor="middle" fill="#047857" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
            GSH
          </text>
          <text x="204" y="172" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Glu-Cys(-SH)-Gly
          </text>

          <path d="M 154 188 L 92 222" stroke="#0369a1" strokeWidth="4.5" className="svg-flow" />
          <circle cx="58" cy="226" r="28" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.5" />
          <text x="58" y="232" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2 H2O
          </text>
        </g>

        <polyline points="410,492 444,492" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="410" cy="492" r="5" fill="#047857" />
        <DiagramCallout
          x={446}
          y={404}
          w={340}
          h={176}
          accent="#047857"
          stepLabel="02 / ANTIOXIDANT"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Right Redox Gear & Heavy-Metal Blockade + Callout 2 Beside It */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(828, 224)" filter="url(#medDrop5)">
          <circle cx="122" cy="112" r="100" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="3" />
          <circle cx="122" cy="112" r="78" fill="none" stroke="#8b5cf6" strokeWidth="8" strokeDasharray="20 12" className="svg-spin-slow" />
          <text x="122" y="96" textAnchor="middle" fill="#6d28d9" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            REDOX SWITCH
          </text>
          <text x="122" y="126" textAnchor="middle" fill="#b45309" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2 R-SH &lt;=&gt; R-S-S-R
          </text>
          <text x="122" y="152" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Hg++ / Pb++ blocks -SH
          </text>
        </g>

        <polyline points="950,446 950,486" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="950" cy="446" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={822}
          y={488}
          w={566}
          h={154}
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
