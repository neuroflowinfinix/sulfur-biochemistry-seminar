import React from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/** Slide 1: Element 16 Atomic Profile + 1% Body Protein Mass + 4 Domains */
export function Element16Scene({ beat, beats, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sAura1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.48" />
          <stop offset="60%" stopColor="#e0f2fe" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="orbBlue1" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </radialGradient>
        <radialGradient id="orbAmber1" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <linearGradient id="crys1A" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="crys1B" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <filter id="drop1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      <circle cx="300" cy="360" r="230" fill="url(#sAura1)" />
      <g transform="translate(300, 355)">
        <g className="svg-pop">
        <g className="svg-gyro-a">
          <ellipse rx="204" ry="80" fill="none" stroke="rgba(3, 105, 161, 0.35)" strokeWidth="2.5" strokeDasharray="8 6" />
          <circle cx="204" cy="0" r="9" fill="url(#orbBlue1)" />
          <circle cx="-204" cy="0" r="9" fill="url(#orbBlue1)" />
        </g>
        <g className="svg-gyro-b">
          <ellipse rx="204" ry="80" transform="rotate(58)" fill="none" stroke="rgba(180, 83, 9, 0.35)" strokeWidth="2.5" />
          <circle cx="106" cy="174" r="8" fill="url(#orbAmber1)" />
          <circle cx="-106" cy="-174" r="8" fill="url(#orbAmber1)" />
        </g>
        <g className="svg-spin-slow">
          <circle r="160" fill="none" stroke="rgba(3, 105, 161, 0.35)" strokeWidth="2" strokeDasharray="6 6" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle key={deg} cx={160 * Math.cos((deg * Math.PI) / 180)} cy={160 * Math.sin((deg * Math.PI) / 180)} r="8" fill="url(#orbBlue1)" />
          ))}
        </g>
        <g className="svg-spin-rev">
          <circle r="114" fill="none" stroke="rgba(180, 83, 9, 0.4)" strokeWidth="2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle key={deg} cx={114 * Math.cos((deg * Math.PI) / 180)} cy={114 * Math.sin((deg * Math.PI) / 180)} r="5.5" fill="url(#orbAmber1)" />
          ))}
        </g>

        {[-24, 0, 24].map((bx, i) => (
          <circle key={bx} cx={bx} cy="-74" r="4.5" fill="url(#orbAmber1)" style={{ animation: `bubbleRise ${1.8 + i * 0.4}s ease-in infinite` }} />
        ))}

        <g className="svg-float" filter="url(#drop1)">
          <polygon points="0,-84 60,-20 40,74 -40,74 -60,-20" fill="url(#crys1A)" stroke="#78350f" strokeWidth="2.5" />
          <polygon points="0,-84 60,-20 0,12 -60,-20" fill="rgba(255,255,255,0.55)" />
          <polygon points="0,12 60,-20 40,74 0,74" fill="url(#crys1B)" opacity="0.72" />
          <text x="0" y="22" textAnchor="middle" fill="#0f172a" fontSize="50" fontWeight="800" fontFamily="Outfit, sans-serif">
            S
          </text>
          <text x="0" y="-36" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            16
          </text>
        </g>

        <rect x="-140" y="204" width="280" height="34" rx="6" fill="#ffffff" stroke="rgba(15,23,42,0.16)" strokeWidth="1.5" />
        <text x="0" y="226" textAnchor="middle" fill="#78350f" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          [Ne] 3s2 3p4  |  32.06 g/mol
        </text>
        </g>
      </g>

      <polyline points="424,220 508,108 576,108" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="424" cy="220" r="5" fill="#b45309" />
      <DiagramCallout x={578} y={36} w={796} h={168} accent="#b45309" stepLabel="01 / PROFILE" title={beats[0].title} body={beats[0].body} active={beat === 0} />

      <g
        transform="translate(64, 34)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('crystal-intro');
        }}
      >
        <rect width="244" height="36" rx="6" fill="#fffbeb" stroke="#b45309" strokeWidth="1.5" />
        <polygon points="16,10 28,18 16,26" fill="#b45309" />
        <text x="38" y="23" fill="#78350f" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CRYSTAL SPECIMEN VIDEO
        </text>
      </g>

      {/* Beat 1 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 484 316 L 574 316" fill="none" stroke="#0369a1" strokeWidth="3.5" className="svg-flow" />
        {beat >= 1 && (
          <circle r="6" fill="#d97706">
            <animateMotion dur="1.3s" repeatCount="indefinite" path="M 484 316 L 574 316" />
          </circle>
        )}

        <g transform="translate(578, 214)" filter="url(#drop1)">
          <rect width="176" height="206" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2.2" />
          <path
            d="M 88 18 C 102 18, 112 28, 112 40 C 112 52, 102 62, 88 62 C 74 62, 64 52, 64 40 C 64 28, 74 18, 88 18 Z
               M 54 78 C 54 66, 122 66, 122 78 L 132 142 L 112 144 L 108 192 L 68 192 L 64 144 L 44 142 Z"
            fill="#e0f2fe"
            stroke="#0369a1"
            strokeWidth="2.4"
          />
          <path d="M 62 144 L 114 144 L 108 190 L 68 190 Z" fill="url(#crys1A)" />
          <circle cx="88" cy="114" r="27" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" className="svg-pulse" />
          <text x="88" y="121" textAnchor="middle" fill="#b45309" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            ~1%
          </text>
        </g>

        <polyline points="756,314 804,314" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="756" cy="314" r="5" fill="#047857" />
        <DiagramCallout x={806} y={230} w={568} h={176} accent="#047857" stepLabel="02 / ABUNDANCE" title={beats[1].title} body={beats[1].body} active={beat === 1} />
      </g>

      {/* Beat 2 */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(578, 466)" filter="url(#drop1)">
          {[
            { tag: '-S-S-', label: 'Insulin & IgG', c: '#0369a1', x: 0, y: 0 },
            { tag: 'MATRIX', label: 'Keratin & GAGs', c: '#b45309', x: 168, y: 0 },
            { tag: 'PAPS', label: '-SH & Detox', c: '#6d28d9', x: 0, y: 74 },
            { tag: '1 g/d', label: 'Urinary SO4', c: '#047857', x: 168, y: 74 },
          ].map((item) => (
            <g key={item.tag} transform={`translate(${item.x}, ${item.y})`}>
              <rect width="156" height="60" rx="8" fill="#ffffff" stroke={item.c} strokeWidth="2" />
              <text x="12" y="25" fill={item.c} fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                {item.tag}
              </text>
              <text x="12" y="46" fill="#0f172a" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {item.label}
              </text>
            </g>
          ))}
        </g>

        <polyline points="904,536 938,536" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="904" cy="536" r="5" fill="#6d28d9" />
        <DiagramCallout x={940} y={448} w={434} h={196} accent="#6d28d9" stepLabel="03 / DOMAINS" title={beats[2].title} body={beats[2].body} active={beat === 2} />
      </g>
    </svg>
  );
}

/** Slide 2: Dedicated Full-Screen Organic Sources — Cysteine & Methionine + Portal Absorption */
export function OrganicSourcesScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="portal2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
        <radialGradient id="amber2" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <radialGradient id="blue2" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </radialGradient>
        <filter id="drop2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      <text x="72" y="54" fill="#047857" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        INTESTINAL LUMEN &amp; BRUSH BORDER — ORGANIC SULFUR ASSIMILATION
      </text>
      <path d="M 72 80 Q 340 54, 610 80 T 1140 80" fill="none" stroke="#059669" strokeWidth="8" strokeLinecap="round" />
      <path
        d="M 72 100 Q 116 126, 160 100 T 248 100 T 336 100 T 424 100 T 512 100 T 600 100 T 688 100 T 776 100 T 864 100 T 952 100 T 1040 100 T 1128 100"
        fill="none"
        stroke="#34d399"
        strokeWidth="5.5"
        strokeLinecap="round"
      />

      {/* Beat 0: Oversized Dietary Protein -> L-Cysteine & L-Methionine + Large Callout 0 */}
      <g className="svg-pop">
        <g transform="translate(72, 164)" filter="url(#drop2)">
          <rect width="230" height="218" rx="16" fill="#ecfdf5" stroke="#059669" strokeWidth="3" />
          <path d="M 28 76 Q 72 34, 115 76 T 202 76" fill="none" stroke="#059669" strokeWidth="9" strokeLinecap="round" />
          <path d="M 28 100 Q 72 142, 115 100 T 202 100" fill="none" stroke="#0369a1" strokeWidth="7" strokeLinecap="round" />
          <text x="115" y="166" textAnchor="middle" fill="#047857" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
            Dietary Protein
          </text>
          <text x="115" y="192" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            ~1% Sulfur Content
          </text>
        </g>

        <path d="M 308 272 L 382 272" stroke="#059669" strokeWidth="6" className="svg-flow" />

        <g transform="translate(388, 152)">
          <g className="svg-float" filter="url(#drop2)">
          <rect width="246" height="240" rx="18" fill="#ffffff" stroke="#b45309" strokeWidth="3" />
          <circle cx="204" cy="44" r="24" fill="url(#amber2)" />
          <text x="204" y="50" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="24" y="52" fill="#b45309" fontSize="25" fontWeight="800" fontFamily="Outfit, sans-serif">
            L-Cysteine
          </text>
          <text x="24" y="102" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            HS-CH2-CH(NH2)
          </text>
          <text x="24" y="128" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -COOH
          </text>
          <text x="24" y="198" fill="#64748b" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Reactive Sulfhydryl Donor
          </text>
          </g>
        </g>

        <g transform="translate(658, 152)">
          <g className="svg-float" filter="url(#drop2)">
          <rect width="260" height="240" rx="18" fill="#ffffff" stroke="#0369a1" strokeWidth="3" />
          <circle cx="216" cy="44" r="24" fill="url(#blue2)" />
          <text x="216" y="50" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S-Me
          </text>
          <text x="24" y="52" fill="#0369a1" fontSize="25" fontWeight="800" fontFamily="Outfit, sans-serif">
            L-Methionine
          </text>
          <text x="24" y="102" fill="#0f172a" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CH3-S-(CH2)2-
          </text>
          <text x="24" y="128" fill="#0f172a" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CH(NH2)-COOH
          </text>
          <text x="24" y="198" fill="#64748b" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Essential Sulfur Amino Acid
          </text>
          </g>
        </g>

        <polyline points="510,396 510,456" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="510" cy="396" r="5.5" fill="#b45309" />
        <DiagramCallout x={140} y={458} w={610} h={184} accent="#b45309" stepLabel="01 / ORGANIC INPUT" title={beats[0].title} body={beats[0].body} active={beat === 0} />
      </g>

      {/* Beat 1: Portal Vein -> Systemic Pool + Large Callout 1 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 926 272 L 1074 272" fill="none" stroke="url(#portal2)" strokeWidth="48" strokeLinecap="round" filter="url(#drop2)" />
        <path d="M 926 272 L 1074 272" fill="none" stroke="#047857" strokeWidth="5" className="svg-flow" />
        {beat >= 1 && (
          <>
            <circle r="10" fill="url(#amber2)">
              <animateMotion dur="1.2s" repeatCount="indefinite" path="M 926 272 L 1076 272" />
            </circle>
            <circle r="9.5" fill="url(#blue2)">
              <animateMotion dur="1.2s" begin="0.6s" repeatCount="indefinite" path="M 926 272 L 1076 272" />
            </circle>
          </>
        )}

        <g transform="translate(1082, 162)" filter="url(#drop2)">
          <rect width="276" height="220" rx="20" fill="#ecfdf5" stroke="#047857" strokeWidth="3" className="svg-pulse" />
          <text x="138" y="68" textAnchor="middle" fill="#047857" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
            PORTAL VEIN
          </text>
          <text x="138" y="108" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            -&gt; Tissues &amp; Liver
          </text>
          <text x="138" y="166" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Na+ COUPLED TRANSPORT
          </text>
        </g>

        <polyline points="1220,384 1220,456" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="1220" cy="384" r="5.5" fill="#047857" />
        <DiagramCallout x={786} y={458} w={586} h={184} accent="#047857" stepLabel="02 / PORTAL FLOW" title={beats[1].title} body={beats[1].body} active={beat === 1} />
      </g>
    </svg>
  );
}

/** Slide 3: Dedicated Full-Screen Non-Utilized Inorganic Sulfates (Na+, K+, Mg++) */
export function InorganicExclusionScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="drop3ex" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      <text x="72" y="54" fill="#be123c" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        DIETARY INORGANIC SALTS — CELLULAR MEMBRANE EXCLUSION
      </text>

      {/* Beat 0: Oversized Inorganic Sulfate Crystals + Callout 0 */}
      <g className="svg-pop">
        {[
          { label: 'Na2SO4', sub: 'Sodium Sulfate (Na+)', y: 110 },
          { label: 'K2SO4', sub: 'Potassium Sulfate (K+)', y: 274 },
          { label: 'MgSO4', sub: 'Magnesium Sulfate (Mg++)', y: 438 },
        ].map((salt) => (
          <g key={salt.label} transform={`translate(96, ${salt.y})`}>
            <g className={beat >= 1 ? 'svg-deflect' : ''} filter="url(#drop3ex)">
            <rect width="340" height="132" rx="16" fill="#fff1f2" stroke="#be123c" strokeWidth="3" />
            <text x="170" y="54" textAnchor="middle" fill="#be123c" fontSize="30" fontWeight="800" fontFamily="Outfit, sans-serif">
              {salt.label}
            </text>
            <text x="170" y="88" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              {salt.sub}
            </text>
            <text x="170" y="114" textAnchor="middle" fill="#be123c" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              INORGANIC DIETARY SALT
            </text>
            </g>
          </g>
        ))}

        <polyline points="438,176 760,126 812,126" fill="none" stroke="#be123c" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="438" cy="176" r="5.5" fill="#be123c" />
        <DiagramCallout x={814} y={64} w={556} h={184} accent="#be123c" stepLabel="01 / INORGANIC SALTS" title={beats[0].title} body={beats[0].body} active={beat === 0} />
      </g>

      {/* Beat 1: Thick Phospholipid Tight-Junction Barrier + Ricochet + Callout 1 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <rect x="640" y="96" width="18" height="490" rx="9" fill="#be123c" filter="url(#drop3ex)" />
        <rect x="668" y="96" width="18" height="490" rx="9" fill="#fb7185" />
        <text x="663" y="616" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          IMPERMEABLE HUMAN PATHWAY BARRIER
        </text>

        {[176, 340, 504].map((cy) => (
          <g key={cy}>
            <path d={`M 480 ${cy} L 620 ${cy}`} stroke="#be123c" strokeWidth="5.5" className="svg-flow" />
            <path d={`M 594 ${cy - 22} L 624 ${cy} L 594 ${cy + 22}`} fill="none" stroke="#be123c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M 622 ${cy} Q 560 ${cy + 58}, 500 ${cy + 46}`} fill="none" stroke="#fb7185" strokeWidth="4" strokeDasharray="8 6" />
          </g>
        ))}

        <g transform="translate(814, 286)" filter="url(#drop3ex)">
          <rect width="556" height="92" rx="14" fill="#ffe4e6" stroke="#be123c" strokeWidth="3" />
          <line x1="30" y1="26" x2="70" y2="66" stroke="#be123c" strokeWidth="7" strokeLinecap="round" />
          <line x1="70" y1="26" x2="30" y2="66" stroke="#be123c" strokeWidth="7" strokeLinecap="round" />
          <text x="98" y="54" fill="#be123c" fontSize="28" fontWeight="800" fontFamily="Outfit, sans-serif">
            NOT UTILIZED IN HUMANS
          </text>
        </g>

        <polyline points="688,480 812,480" fill="none" stroke="#be123c" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="688" cy="480" r="5.5" fill="#be123c" />
        <DiagramCallout x={814} y={416} w={556} h={196} accent="#be123c" stepLabel="02 / EXCLUSION" title={beats[1].title} body={beats[1].body} active={beat === 1} />
      </g>
    </svg>
  );
}

/** Slide 4: Dedicated Full-Screen Disulfide Mechanism & Human Insulin (51 aa) */
export function DisulfideInsulinScene({ beat, beats }) {
  const locked = beat >= 1;
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="ribBlue4" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id="ribTeal4" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <radialGradient id="sBond4" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <filter id="drop4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Beat 0: Top Polypeptide Chains Oxidation -> -S-S- + Callout 0 */}
      <g transform={`translate(0, ${locked ? 12 : -10})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path d="M 74 98 Q 210 48, 346 98 T 618 98 T 840 98" fill="none" stroke="url(#ribBlue4)" strokeWidth="22" strokeLinecap="round" filter="url(#drop4)" />
        <text x="82" y="48" fill="#0369a1" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
          Polypeptide Chain A (Cysteine -SH)
        </text>
        {[280, 520, 740].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="98" r="25" fill="url(#sBond4)" stroke="#78350f" strokeWidth="2" />
            <text x={cx} y="105" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <g transform={`translate(0, ${locked ? -12 : 12})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path d="M 74 232 Q 210 282, 346 232 T 618 232 T 840 232" fill="none" stroke="url(#ribTeal4)" strokeWidth="22" strokeLinecap="round" filter="url(#drop4)" />
        <text x="82" y="284" fill="#047857" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
          Polypeptide Chain B (Cysteine -SH)
        </text>
        {[280, 520, 740].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="232" r="25" fill="url(#sBond4)" stroke="#78350f" strokeWidth="2" />
            <text x={cx} y="239" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {locked ? 'S' : 'SH'}
            </text>
          </g>
        ))}
      </g>

      <polyline points="846,164 892,126 926,126" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
      <circle cx="846" cy="164" r="5.5" fill="#b45309" />
      <DiagramCallout x={928} y={42} w={446} h={192} accent="#b45309" stepLabel="01 / MECHANISM" title={beats[0].title} body={beats[0].body} active={beat === 0} />

      {/* Beat 1: Covalent Bridges Snap + Huge Human Insulin Diagram + Callout 1 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        {[280, 520, 740].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="126" x2={cx} y2="204" stroke="#d97706" strokeWidth="8" className="svg-flow" />
            <rect x={cx - 46} y="148" width="92" height="32" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x={cx} y="170" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -S-S-
            </text>
          </g>
        ))}

        <g transform="translate(74, 336)" filter="url(#drop4)">
          <rect width="746" height="304" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="3" />
          <text x="373" y="40" textAnchor="middle" fill="#0369a1" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
            HUMAN INSULIN HORMONE (51 AMINO ACIDS)
          </text>

          {/* Intra-chain A6-A11 */}
          <path d="M 180 108 Q 270 50, 360 108" fill="none" stroke="#d97706" strokeWidth="5.5" className="svg-flow" />
          <text x="270" y="66" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Intra-chain A6 - A11 (-S-S-)
          </text>

          {/* A-Chain 21aa (rendered as rect so objectBoundingBox gradient renders cleanly) */}
          <rect x="100" y="115" width="510" height="18" rx="9" fill="url(#ribBlue4)" />
          <text x="355" y="158" textAnchor="middle" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A-Chain (21 Amino Acids)
          </text>

          {/* Inter-chain A7-B7 & A20-B19 */}
          <line x1="196" y1="134" x2="196" y2="232" stroke="#d97706" strokeWidth="7" className="svg-flow" />
          <circle cx="196" cy="184" r="13" fill="url(#sBond4)" />
          <text x="260" y="190" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A7 - B7
          </text>

          <line x1="510" y1="134" x2="510" y2="232" stroke="#d97706" strokeWidth="7" className="svg-flow" />
          <circle cx="510" cy="184" r="13" fill="url(#sBond4)" />
          <text x="582" y="190" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            A20 - B19
          </text>

          {/* B-Chain 30aa */}
          <rect x="56" y="233" width="634" height="18" rx="9" fill="url(#ribTeal4)" />
          <text x="373" y="278" textAnchor="middle" fill="#047857" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            B-Chain (30 Amino Acids)
          </text>
        </g>

        <polyline points="822,488 926,488" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="822" cy="488" r="5.5" fill="#0369a1" />
        <DiagramCallout x={928} y={388} w={446} h={210} accent="#0369a1" stepLabel="02 / INSULIN" title={beats[1].title} body={beats[1].body} active={beat === 1} />
      </g>
    </svg>
  );
}

/** Slide 5: Dedicated Full-Screen Immunoglobulin G (IgG) Architecture */
export function ImmunoglobulinScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sBond5" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <filter id="drop5" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Left Zone: Oversized Y-Shaped IgG Antibody Diagram */}
      <g transform="translate(110, 48)" filter="url(#drop5)">
        <rect width="600" height="594" rx="22" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="3" />
        <text x="300" y="48" textAnchor="middle" fill="#6d28d9" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
          IMMUNOGLOBULIN G (IgG) ARCHITECTURE
        </text>

        <g transform="translate(100, 108)">
          <g className="svg-float">
          {/* Two Heavy Chains */}
          <path d="M 200 410 L 200 220 L 82 72 M 200 220 L 318 72" stroke="#6d28d9" strokeWidth="24" strokeLinecap="round" fill="none" />
          {/* Two Light Chains */}
          <path d="M 110 156 L 32 58 M 290 156 L 368 58" stroke="#0369a1" strokeWidth="18" strokeLinecap="round" fill="none" />

          {/* Fab Antigen Binding Cleft Sparks */}
          <circle cx="52" cy="64" r="14" fill="#06b6d4" className="svg-spark" />
          <circle cx="348" cy="64" r="14" fill="#06b6d4" className="svg-spark" />

          <text x="200" y="452" textAnchor="middle" fill="#6d28d9" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Fc Constant Stem  |  Twin Fab Pockets
          </text>

          {/* Beat 1 Disulfide Rivets */}
          <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
            <line x1="164" y1="248" x2="236" y2="248" stroke="#d97706" strokeWidth="10" className="svg-flow" />
            <line x1="164" y1="280" x2="236" y2="280" stroke="#d97706" strokeWidth="10" className="svg-flow" />
            <circle cx="102" cy="144" r="14" fill="url(#sBond5)" />
            <text x="102" y="149" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S
            </text>
            <circle cx="298" cy="144" r="14" fill="url(#sBond5)" />
            <text x="298" y="149" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S
            </text>
            <rect x="148" y="298" width="104" height="32" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="200" y="319" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Hinge -S-S-
            </text>
          </g>
          </g>
        </g>
      </g>

      {/* Right Zone: Spacious Callouts 0 & 1 */}
      <g className="svg-pop">
        <polyline points="712,200 786,200" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="712" cy="200" r="5.5" fill="#6d28d9" />
        <DiagramCallout x={788} y={102} w={576} h={206} accent="#6d28d9" stepLabel="01 / CHAINS" title={beats[0].title} body={beats[0].body} active={beat === 0} />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="712,460 786,460" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="712" cy="460" r="5.5" fill="#b45309" />
        <DiagramCallout x={788} y={366} w={576} h={210} accent="#b45309" stepLabel="02 / DISULFIDES" title={beats[1].title} body={beats[1].body} active={beat === 1} />
      </g>
    </svg>
  );
}
