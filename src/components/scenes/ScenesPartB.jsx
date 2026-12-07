import React, { useState } from 'react';

/** Act 6: Sulfur Co-Enzymes (Thiamine, Biotin, Lipoic Acid, CoA-SH) & SAM Methyl Cannon */
export function CoenzymesSamScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop6" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      {/* Beat 0: Central S-Cofactor Turbine + Thiamine (B1) & Biotin (B7) Rings */}
      <g className="svg-pop">
        <g transform="translate(640, 178)" filter="url(#zackDrop6)">
          <circle r="84" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3.5" strokeDasharray="12 7" className="svg-spin-slow" />
          <circle r="58" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <text x="0" y="-4" textAnchor="middle" fill="#b45309" fontSize="17.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            S-COFACTOR
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#0284c7" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            METABOLISM
          </text>
        </g>

        <path d="M 558 156 L 470 106" stroke="#0284c7" strokeWidth="4.5" className="svg-flow" />
        <circle r="5.5" fill="#0284c7">
          <animateMotion dur="1.3s" repeatCount="indefinite" path="M 470 106 L 558 156" />
        </circle>
        <g transform="translate(128, 44)" filter="url(#zackDrop6)">
          <rect width="344" height="114" rx="57" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.8" />
          <polygon points="58,24 88,40 76,74 40,74 28,40" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.5" className="svg-spin-slow" />
          <text x="58" y="56" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S
          </text>
          <text x="112" y="48" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Thiamine (B1)
          </text>
          <text x="112" y="74" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            Thiazole sulfur ring (TPP)
          </text>
        </g>

        <path d="M 722 156 L 810 106" stroke="#059669" strokeWidth="4.5" className="svg-flow" />
        <circle r="5.5" fill="#059669">
          <animateMotion dur="1.3s" repeatCount="indefinite" path="M 810 106 L 722 156" />
        </circle>
        <g transform="translate(808, 44)" filter="url(#zackDrop6)">
          <rect width="344" height="114" rx="57" fill="#ecfdf5" stroke="#059669" strokeWidth="2.8" />
          <polygon points="58,24 88,40 76,74 40,74 28,40" fill="#a7f3d0" stroke="#047857" strokeWidth="2.5" className="svg-spin-rev" />
          <text x="58" y="56" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S
          </text>
          <text x="112" y="48" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Biotin (B7)
          </text>
          <text x="112" y="74" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            Thiophene carboxylation carrier
          </text>
        </g>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Lipoic Acid Pendulum + Pantothenic Acid -> CoA-SH */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 558 202 L 470 252" stroke="#7c3aed" strokeWidth="4.5" className="svg-flow" />
        <g transform="translate(128, 194)" filter="url(#zackDrop6)">
          <rect width="344" height="114" rx="57" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.8" />
          <g transform="translate(58, 28)" className="svg-pendulum">
            <line x1="0" y1="0" x2="0" y2="42" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
            <circle cx="0" cy="48" r="14" fill="#facc15" stroke="#78350f" strokeWidth="2" />
            <text x="0" y="52" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S-S
            </text>
          </g>
          <text x="112" y="48" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Lipoic Acid
          </text>
          <text x="112" y="74" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            Swinging dithiolane -S-S- arm
          </text>
        </g>

        <path d="M 722 202 L 810 252" stroke="#d97706" strokeWidth="4.5" className="svg-flow" />
        <g transform="translate(808, 194)" filter="url(#zackDrop6)">
          <rect width="344" height="114" rx="57" fill="#fffbeb" stroke="#d97706" strokeWidth="2.8" />
          <circle cx="58" cy="57" r="28" fill="#facc15" stroke="#92400e" strokeWidth="2.5" className="svg-pulse" />
          <text x="58" y="62" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="106" y="48" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Pantothenic -&gt; CoA
          </text>
          <text x="106" y="74" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            High-energy acyl-thioester hook
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): SAM (S-Adenosyl Methionine) Methyl Cannon */}
      <g transform="translate(128, 356)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`} filter="url(#zackDrop6)">
        <rect width="1024" height="148" rx="74" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
        <text x="512" y="34" textAnchor="middle" fill="#0284c7" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SAM (S-ADENOSYL METHIONINE) — TRANSMETHYLATION ENGINE
        </text>

        <rect x="42" y="52" width="236" height="72" rx="36" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
        <text x="160" y="84" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Methionine + ATP
        </text>
        <text x="160" y="106" textAnchor="middle" fill="#475569" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
          MAT SYNTHESIS
        </text>

        <path d="M 284 88 L 364 88" stroke="#d97706" strokeWidth="5" className="svg-flow" />

        <rect x="368" y="48" width="276" height="80" rx="40" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.8" />
        <text x="506" y="84" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SAM (-S+-CH3)
        </text>
        <text x="506" y="108" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
          Active Sulfonium Methyl Donor
        </text>

        <path d="M 650 88 L 750 88" stroke="#059669" strokeWidth="5" className="svg-flow" />
        {beat >= 2 && (
          <>
            <circle r="10" fill="#facc15" stroke="#92400e" strokeWidth="2">
              <animateMotion dur="1.1s" repeatCount="indefinite" path="M 650 88 L 750 88" />
            </circle>
            <circle r="7" fill="#059669">
              <animateMotion dur="1.1s" begin="0.55s" repeatCount="indefinite" path="M 650 88 L 750 88" />
            </circle>
          </>
        )}

        <rect x="754" y="52" width="230" height="72" rx="36" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
        <text x="869" y="84" textAnchor="middle" fill="#047857" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          -CH3 Transferred
        </text>
        <text x="869" y="106" textAnchor="middle" fill="#334155" fontSize="11.5" fontFamily="Inter, sans-serif">
          DNA, Neurotransmitters, Lipids
        </text>
      </g>
    </svg>
  );
}

/** Act 7: Anatomical Liver Lobule & PAPS Sole Sulfate Shuttle Pipeline */
export function PapsDetoxScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="liverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fecdd3" />
          <stop offset="100%" stopColor="#fda4af" />
        </linearGradient>
        <filter id="zackDrop7" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Anatomical Liver Silhouette Backdrop */}
      <path
        d="M 220 156 C 220 46, 480 24, 770 50 C 1020 72, 1110 150, 1054 260 C 998 358, 794 326, 654 366 C 480 418, 236 360, 220 156 Z"
        fill="url(#liverGrad)"
        fillOpacity="0.38"
        stroke="#f43f5e"
        strokeWidth="3"
      />
      <text x="640" y="68" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        HEPATIC SULFOCONJUGATION PIPELINE
      </text>

      {/* Beat 0: Gut Toxins (Phenols & Indoles) + GAG Precursors Entering Liver */}
      <g transform="translate(88, 124)" className="svg-pop" filter="url(#zackDrop7)">
        <circle cx="136" cy="108" r="102" fill="#fff1f2" stroke="#e11d48" strokeWidth="3.5" />
        <text x="136" y="64" textAnchor="middle" fill="#be123c" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. PORTAL INPUT
        </text>
        <circle cx="96" cy="108" r="24" fill="#fda4af" stroke="#be123c" strokeWidth="2" className="svg-float" />
        <text x="96" y="113" textAnchor="middle" fill="#881337" fontSize="11.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Phenol
        </text>
        <circle cx="176" cy="108" r="24" fill="#fda4af" stroke="#be123c" strokeWidth="2" className="svg-float" />
        <text x="176" y="113" textAnchor="middle" fill="#881337" fontSize="11.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Indole
        </text>
        <rect x="64" y="148" width="144" height="32" rx="16" fill="#ffffff" stroke="#e11d48" strokeWidth="1.8" />
        <text x="136" y="169" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
          + GAG Precursors
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): PAPS Monopoly Sulfate Donor */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 332 232 L 494 232" stroke="#e11d48" strokeWidth="7" className="svg-flow" />

        <g transform="translate(640, 232)" filter="url(#zackDrop7)">
          <circle r="120" fill="#fffbeb" stroke="#d97706" strokeWidth="4" />
          <circle r="98" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="16 8" className="svg-spin-slow" />
          <text x="0" y="-54" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SOLE DONOR
          </text>
          <text x="0" y="-12" textAnchor="middle" fill="#b45309" fontSize="36" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            PAPS
          </text>
          <circle cx="0" cy="40" r="32" fill="#facc15" stroke="#92400e" strokeWidth="2.5" className="svg-float" />
          <text x="0" y="46" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SO4(2-)
          </text>
        </g>

        <g transform="translate(270, 428)" filter="url(#zackDrop7)">
          <rect width="740" height="62" rx="31" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" />
          <text x="370" y="37" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Sulfate for GAGs or Phenol Detoxification can ONLY come from PAPS
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Detoxified Indoxyl Sulfate + Renal Clearance */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 766 232 L 948 232" stroke="#059669" strokeWidth="7" className="svg-flow" />
        {beat >= 2 && (
          <>
            <circle r="10" fill="#facc15" stroke="#92400e" strokeWidth="2">
              <animateMotion dur="1.4s" repeatCount="indefinite" path="M 332 232 L 948 232" />
            </circle>
            <circle r="8" fill="#059669">
              <animateMotion dur="1.4s" begin="0.7s" repeatCount="indefinite" path="M 766 232 L 948 232" />
            </circle>
          </>
        )}

        <g transform="translate(952, 124)" filter="url(#zackDrop7)">
          <circle cx="120" cy="108" r="102" fill="#ecfdf5" stroke="#059669" strokeWidth="3.5" className="svg-pulse" />
          <text x="120" y="64" textAnchor="middle" fill="#047857" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            3. SAFE EXCRETION
          </text>
          <text x="120" y="102" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Indoxyl Sulfate
          </text>
          <text x="120" y="128" textAnchor="middle" fill="#059669" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">
            Water-Soluble Urine Output
          </text>
          <rect x="44" y="148" width="152" height="32" rx="16" fill="#ffffff" stroke="#0284c7" strokeWidth="1.8" />
          <text x="120" y="169" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            + SULFATED GAGs
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 8: Liver Oxidation -> Kidney Drip -> ~1 g/day Beaker -> Live 80 / 10 / 10 Columns */
export function ExcretionFlowScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop8" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Beat 0: Liver Oxidation into Sulfate (SO4) */}
      <g transform="translate(110, 46)" className="svg-pop" filter="url(#zackDrop8)">
        <path
          d="M 20 84 C 20 26, 140 10, 260 28 C 340 42, 360 94, 310 132 C 254 170, 160 156, 108 168 C 46 184, 20 144, 20 84 Z"
          fill="#ffe4e6"
          stroke="#e11d48"
          strokeWidth="3.5"
        />
        <text x="180" y="76" textAnchor="middle" fill="#be123c" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. LIVER OXIDATION
        </text>
        <text x="180" y="106" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          All S -&gt; Sulfate (SO4)
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Kidney Filtration Dripping into 1.0 g/day Flask */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 434 130 L 548 130" stroke="#d97706" strokeWidth="6" className="svg-flow" />
        {beat >= 1 && (
          <circle r="8" fill="#facc15" stroke="#92400e" strokeWidth="2">
            <animateMotion dur="1.2s" repeatCount="indefinite" path="M 434 130 L 548 130" />
          </circle>
        )}

        <g transform="translate(556, 52)" filter="url(#zackDrop8)">
          <path
            d="M 88 12 C 154 12, 186 58, 174 114 C 164 164, 118 186, 76 168 C 46 154, 46 124, 62 104 C 72 90, 72 78, 60 66 C 44 48, 52 12, 88 12 Z"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="3.5"
          />
          <text x="112" y="88" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2. KIDNEY
          </text>
          <text x="112" y="110" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            Filtration
          </text>
        </g>

        <path d="M 736 130 L 856 130" stroke="#0284c7" strokeWidth="6" className="svg-flow" />

        {/* 3D Graduated Daily Output Flask with Falling Droplet */}
        <g transform="translate(866, 36)" filter="url(#zackDrop8)">
          <circle cx="104" cy="24" r="5.5" fill="#f59e0b" className="svg-drip" />
          <path d="M 74 16 L 134 16 L 142 68 L 188 162 C 194 178, 184 192, 166 192 L 42 192 C 24 192, 14 178, 20 162 L 66 68 Z" fill="#ffffff" stroke="#64748b" strokeWidth="3.5" />
          <path d="M 46 118 L 162 118 L 182 162 C 186 174, 178 186, 164 186 L 44 186 C 30 186, 22 174, 26 162 Z" fill="#fde047" />
          <text x="104" y="158" textAnchor="middle" fill="#78350f" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            ~1.0 g/day
          </text>
          <text x="104" y="214" textAnchor="middle" fill="#92400e" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            TOTAL URINARY SULFUR
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Animated 80% / 10% / 10% Liquid Breakdown */}
      <g transform="translate(110, 294)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`} filter="url(#zackDrop8)">
        <rect width="1060" height="218" rx="26" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />

        <rect x="34" y="26" width="992" height="44" rx="14" fill="#f1f5f9" stroke="#cbd5e1" />
        <rect x="38" y="30" width={beat >= 2 ? 786 : 60} height="36" rx="10" fill="#facc15" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="828" y="30" width={beat >= 2 ? 98 : 0} height="36" rx="6" fill="#06b6d4" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="930" y="30" width={beat >= 2 ? 94 : 0} height="36" rx="8" fill="#8b5cf6" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <text x="430" y="53" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          80% INORGANIC SULFATES
        </text>

        <g transform="translate(34, 92)">
          <rect width="318" height="100" rx="18" fill="#fffbeb" stroke="#d97706" strokeWidth="2.2" />
          <text x="24" y="42" fill="#d97706" fontSize="30" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            80%
          </text>
          <text x="104" y="38" fill="#0f172a" fontSize="16.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Inorganic Sulfates
          </text>
          <text x="24" y="74" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
            Proportional to dietary protein intake
          </text>
        </g>

        <g transform="translate(371, 92)">
          <rect width="318" height="100" rx="18" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.2" />
          <text x="24" y="42" fill="#0284c7" fontSize="30" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="104" y="38" fill="#0f172a" fontSize="16.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Ethereal / Organic
          </text>
          <text x="24" y="74" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
            Conjugated phenol &amp; indoxyl sulfates
          </text>
        </g>

        <g transform="translate(708, 92)">
          <rect width="318" height="100" rx="18" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.2" />
          <text x="24" y="42" fill="#7c3aed" fontSize="30" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="104" y="38" fill="#0f172a" fontSize="16.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Neutral Sulfur
          </text>
          <text x="24" y="74" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
            Unoxidized; does NOT vary with diet
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 9: Wet-Lab Diagnostic Bench — Tubes React Sequentially on Click (Beats 0 -> 1 -> 2 -> 3) */
export function DiagnosticLabScene({ beat }) {
  const [tube1Manual, setTube1Manual] = useState(null);
  const [tube2Manual, setTube2Manual] = useState(null);
  const [tube3Manual, setTube3Manual] = useState(null);

  const showTube1Ppt = tube1Manual !== null ? tube1Manual : beat >= 1;
  const showTube2Ppt = tube2Manual !== null ? tube2Manual : beat >= 2;
  const showTube3Spike = tube3Manual !== null ? tube3Manual : beat >= 3;

  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop9" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Lab Bench Surface */}
      <rect x="86" y="424" width="1108" height="24" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />

      {/* TUBE 1: INORGANIC (80%) */}
      <g
        transform="translate(154, 46)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube1Manual((prev) => (prev === null ? !showTube1Ppt : !prev));
        }}
      >
        <text x="120" y="24" textAnchor="middle" fill="#b45309" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. INORGANIC (80%)
        </text>
        {showTube1Ppt && (
          <g className="svg-pop">
            <rect x="110" y="34" width="20" height="32" rx="8" fill="#0284c7" />
            <polygon points="114,66 126,66 120,84" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
            <circle cx="120" cy="88" r="5" fill="#0284c7" className="svg-drip" />
          </g>
        )}
        <path d="M 84 96 L 84 294 A 36 36 0 0 0 156 294 L 156 96" fill="#ffffff" stroke="#64748b" strokeWidth="4" filter="url(#zackDrop9)" />
        <path d="M 88 168 L 88 294 A 32 32 0 0 0 152 294 L 152 168 Z" fill="#fef08a" />
        {showTube1Ppt && (
          <g>
            <path d="M 88 268 L 88 294 A 32 32 0 0 0 152 294 L 152 268 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            {[98, 110, 122, 134, 144].map((cx, idx) => (
              <circle
                key={cx}
                cx={cx}
                cy={176}
                r="4.5"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="0.9"
                style={{ animation: `snowFall ${1.3 + idx * 0.2}s linear infinite` }}
              />
            ))}
          </g>
        )}
        <rect x="20" y="424" width="200" height="44" rx="22" fill={showTube1Ppt ? '#fef3c7' : '#f1f5f9'} stroke="#d97706" strokeWidth="2" />
        <text x="120" y="451" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube1Ppt ? 'BaCl2 -> White BaSO4' : 'Click: Add BaCl2'}
        </text>
      </g>

      {/* TUBE 2: ETHEREAL (10%) */}
      <g
        transform="translate(520, 46)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube2Manual((prev) => (prev === null ? !showTube2Ppt : !prev));
        }}
      >
        <text x="120" y="24" textAnchor="middle" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. ETHEREAL (10%)
        </text>
        {showTube2Ppt && (
          <g className="svg-steam">
            <path d="M 108 76 Q 100 62, 108 48" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
            <path d="M 132 76 Q 140 62, 132 48" fill="none" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        <path d="M 84 96 L 84 268 A 36 36 0 0 0 156 268 L 156 96" fill="#ffffff" stroke="#64748b" strokeWidth="4" filter="url(#zackDrop9)" />
        <path d="M 88 168 L 88 268 A 32 32 0 0 0 152 268 L 152 168 Z" fill="#bae6fd" />
        {showTube2Ppt && (
          <g className="svg-pop">
            <rect x="110" y="342" width="20" height="24" rx="4" fill="#475569" />
            <g transform="translate(120, 342)" className="svg-flame">
              <path d="M -16 0 Q 0 -46, 16 0 Q 0 10, -16 0 Z" fill="#f97316" />
              <path d="M -8 0 Q 0 -26, 8 0 Z" fill="#0284c7" />
            </g>
            {[102, 120, 138].map((cx, idx) => (
              <circle
                key={cx}
                cx={cx}
                cy={256}
                r="4"
                fill="#0284c7"
                style={{ animation: `bubbleRise ${1.0 + idx * 0.22}s ease-in infinite` }}
              />
            ))}
            <path d="M 88 250 L 88 268 A 32 32 0 0 0 152 268 L 152 250 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          </g>
        )}
        <rect x="16" y="424" width="208" height="44" rx="22" fill={showTube2Ppt ? '#e0f2fe' : '#f1f5f9'} stroke="#0284c7" strokeWidth="2" />
        <text x="120" y="451" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube2Ppt ? 'Boil HCl + BaCl2 -> ppt' : 'Click: Boil HCl + BaCl2'}
        </text>
      </g>

      {/* TUBE 3: NEUTRAL (10%) */}
      <g
        transform="translate(886, 46)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube3Manual((prev) => (prev === null ? !showTube3Spike : !prev));
        }}
      >
        <text x="120" y="24" textAnchor="middle" fill="#6d28d9" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          3. NEUTRAL (10%)
        </text>
        <path d="M 84 96 L 84 294 A 36 36 0 0 0 156 294 L 156 96" fill="#ffffff" stroke="#64748b" strokeWidth="4" filter="url(#zackDrop9)" />
        <path
          d={
            showTube3Spike
              ? 'M 88 122 L 88 294 A 32 32 0 0 0 152 294 L 152 122 Z'
              : 'M 88 188 L 88 294 A 32 32 0 0 0 152 294 L 152 188 Z'
          }
          fill={showTube3Spike ? '#f59e0b' : '#ddd6fe'}
          style={{ transition: 'all 0.65s ease' }}
        />
        {showTube3Spike && (
          <g className="svg-pop">
            <rect x="64" y="190" width="112" height="32" rx="16" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="120" y="211" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              JAUNDICE SPIKE
            </text>
          </g>
        )}
        <rect x="12" y="424" width="216" height="44" rx="22" fill={showTube3Spike ? '#f5f3ff' : '#f1f5f9'} stroke="#7c3aed" strokeWidth="2" />
        <text x="120" y="451" textAnchor="middle" fill="#6d28d9" fontSize="12.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube3Spike ? 'Taurocholic Acid Elevated' : 'Click: Jaundice Marker'}
        </text>
      </g>
    </svg>
  );
}

/** Act 10: Complete Sulfur Homeostatic Circuit — Sequential Beat Reveal + Orbiting Particles + Video Reel */
export function SynthesisTheaterScene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop10" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Orbit Ring with Continuous Streaming Energy Orbs */}
      <g transform="translate(640, 278)">
        <circle r="192" fill="none" stroke="rgba(217, 119, 6, 0.22)" strokeWidth="5" />
        <circle r="192" fill="none" stroke="#0284c7" strokeWidth="5.5" className="svg-flow-slow" />
        <circle r="8" fill="#f59e0b" stroke="#92400e" strokeWidth="2">
          <animateMotion dur="5s" repeatCount="indefinite" path="M 0,-192 A 192,192 0 1,1 0,192 A 192,192 0 1,1 0,-192" />
        </circle>
        <circle r="8" fill="#059669" stroke="#ffffff" strokeWidth="2">
          <animateMotion dur="5s" begin="2.5s" repeatCount="indefinite" path="M 0,-192 A 192,192 0 1,1 0,192 A 192,192 0 1,1 0,-192" />
        </circle>

        <circle r="90" fill="#fffbeb" stroke="#d97706" strokeWidth="4" className="svg-pulse" filter="url(#zackDrop10)" />
        <text x="0" y="-8" textAnchor="middle" fill="#b45309" fontSize="34" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SULFUR
        </text>
        <text x="0" y="18" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          UJJWAL V.V. | 26025
        </text>
        <text x="0" y="38" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          FIRST YEAR MBBS
        </text>
      </g>

      {/* Beat 0: Stations 1 & 2 */}
      <g transform="translate(465, 36)" className="svg-pop" filter="url(#zackDrop10)">
        <rect width="350" height="84" rx="42" fill="#ecfdf5" stroke="#059669" strokeWidth="2.8" />
        <text x="175" y="35" textAnchor="middle" fill="#047857" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. ORGANIC INTAKE
        </text>
        <text x="175" y="59" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
          Cysteine &amp; Methionine (~1% wt)
        </text>
      </g>

      <g transform="translate(846, 236)" className="svg-pop" filter="url(#zackDrop10)">
        <rect width="350" height="84" rx="42" fill="#fffbeb" stroke="#d97706" strokeWidth="2.8" />
        <text x="175" y="35" textAnchor="middle" fill="#b45309" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. STRUCTURAL LOCKS
        </text>
        <text x="175" y="59" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
          -S-S- (Insulin, IgG), Keratin, GAGs
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Station 3 Catalysis & PAPS */}
      <g transform="translate(465, 434)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`} filter="url(#zackDrop10)">
        <rect width="350" height="84" rx="42" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.8" />
        <text x="175" y="35" textAnchor="middle" fill="#0369a1" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          3. CATALYSIS &amp; PAPS
        </text>
        <text x="175" y="59" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
          -SH, GSH, Co-enzymes, SAM, Detox
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Station 4 Renal Output + Video Reel Pill */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(84, 236)" filter="url(#zackDrop10)">
          <rect width="350" height="84" rx="42" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.8" />
          <text x="175" y="35" textAnchor="middle" fill="#6d28d9" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            4. RENAL OUTPUT
          </text>
          <text x="175" y="59" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
            ~1 g/day SO4 (80% / 10% / 10%)
          </text>
        </g>

        <g
          transform="translate(918, 456)"
          style={{ cursor: 'pointer' }}
          onClick={(e) => {
            e.stopPropagation();
            onOpenVideo('bio-overview');
          }}
          filter="url(#zackDrop10)"
        >
          <rect width="278" height="48" rx="24" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
          <circle cx="25" cy="24" r="14" fill="#d97706" />
          <polygon points="21,17 32,24 21,31" fill="#ffffff" />
          <text x="50" y="29" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            WATCH BIOCHEM VIDEO REEL
          </text>
        </g>
      </g>
    </svg>
  );
}
