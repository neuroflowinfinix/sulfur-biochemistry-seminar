import React, { useState } from 'react';

/** Act 6: Sulfur Co-Enzymes (Thiamine, Biotin, Lipoic Acid, CoA-SH) & SAM Methyl Cannon */
export function CoenzymesSamScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop6" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      {/* Beat 0: Central S-Cofactor Turbine + Thiamine (B1) & Biotin (B7) Rings */}
      <g className="svg-pop">
        {/* Central Metabolic Hub */}
        <g transform="translate(640, 250)" filter="url(#zackDrop6)">
          <circle r="86" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3.5" strokeDasharray="12 7" className="svg-spin-slow" />
          <circle r="60" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
          <text x="0" y="-4" textAnchor="middle" fill="#b45309" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            S-COFACTOR
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#0284c7" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            METABOLISM
          </text>
        </g>

        {/* Thiamine (B1) Thiazole Ring */}
        <path d="M 556 226 L 465 182" stroke="#0284c7" strokeWidth="4.5" className="svg-flow" />
        <g transform="translate(128, 124)" filter="url(#zackDrop6)">
          <rect width="340" height="114" rx="57" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.8" />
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

        {/* Biotin (B7) Thiophene Ring */}
        <path d="M 724 226 L 815 182" stroke="#059669" strokeWidth="4.5" className="svg-flow" />
        <g transform="translate(812, 124)" filter="url(#zackDrop6)">
          <rect width="340" height="114" rx="57" fill="#ecfdf5" stroke="#059669" strokeWidth="2.8" />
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
        <path d="M 556 274 L 465 318" stroke="#7c3aed" strokeWidth="4.5" className="svg-flow" />
        <g transform="translate(128, 268)" filter="url(#zackDrop6)">
          <rect width="340" height="114" rx="57" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.8" />
          {/* Swinging Dithiolane Arm */}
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

        <path d="M 724 274 L 815 318" stroke="#d97706" strokeWidth="4.5" className="svg-flow" />
        <g transform="translate(812, 268)" filter="url(#zackDrop6)">
          <rect width="340" height="114" rx="57" fill="#fffbeb" stroke="#d97706" strokeWidth="2.8" />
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
      <g transform="translate(128, 422)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`} filter="url(#zackDrop6)">
        <rect width="1024" height="138" rx="69" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
        <text x="512" y="34" textAnchor="middle" fill="#0284c7" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SAM (S-ADENOSYL METHIONINE) — TRANSMETHYLATION ENGINE
        </text>

        <rect x="42" y="48" width="236" height="68" rx="34" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
        <text x="160" y="80" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Methionine + ATP
        </text>
        <text x="160" y="100" textAnchor="middle" fill="#475569" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
          MAT SYNTHESIS
        </text>

        <path d="M 284 82 L 364 82" stroke="#d97706" strokeWidth="5" className="svg-flow" />

        <rect x="368" y="44" width="276" height="76" rx="38" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.8" />
        <text x="506" y="80" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SAM (-S+-CH3)
        </text>
        <text x="506" y="102" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
          Active Sulfonium Methyl Donor
        </text>

        <path d="M 650 82 L 750 82" stroke="#059669" strokeWidth="5" className="svg-flow" />
        <circle r="10" fill="#facc15" stroke="#92400e" strokeWidth="2">
          <animateMotion dur="1.2s" repeatCount="indefinite" path="M 650 82 L 750 82" />
        </circle>

        <rect x="754" y="48" width="230" height="68" rx="34" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
        <text x="869" y="80" textAnchor="middle" fill="#047857" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          -CH3 Transferred
        </text>
        <text x="869" y="100" textAnchor="middle" fill="#334155" fontSize="11.5" fontFamily="Inter, sans-serif">
          DNA, Neurotransmitters, Lipids
        </text>
      </g>
    </svg>
  );
}

/** Act 7: Anatomical Liver Lobule & PAPS Sole Sulfate Shuttle Pipeline */
export function PapsDetoxScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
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
        d="M 220 228 C 220 112, 480 86, 770 114 C 1020 136, 1110 218, 1054 334 C 998 438, 794 404, 654 446 C 480 502, 236 440, 220 228 Z"
        fill="url(#liverGrad)"
        fillOpacity="0.38"
        stroke="#f43f5e"
        strokeWidth="3"
      />
      <text x="640" y="136" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        HEPATIC SULFOCONJUGATION PIPELINE
      </text>

      {/* Beat 0: Gut Toxins (Phenols & Indoles) + GAG Precursors Entering Liver */}
      <g transform="translate(88, 198)" className="svg-pop" filter="url(#zackDrop7)">
        <circle cx="136" cy="108" r="102" fill="#fff1f2" stroke="#e11d48" strokeWidth="3.5" />
        <text x="136" y="64" textAnchor="middle" fill="#be123c" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. PORTAL INPUT
        </text>
        <circle cx="96" cy="108" r="24" fill="#fda4af" stroke="#be123c" strokeWidth="2" />
        <text x="96" y="113" textAnchor="middle" fill="#881337" fontSize="11.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Phenol
        </text>
        <circle cx="176" cy="108" r="24" fill="#fda4af" stroke="#be123c" strokeWidth="2" />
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
        <path d="M 332 306 L 474 306" stroke="#e11d48" strokeWidth="7" className="svg-flow" />

        <g transform="translate(640, 306)" filter="url(#zackDrop7)">
          <circle r="124" fill="#fffbeb" stroke="#d97706" strokeWidth="4" />
          <circle r="102" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="16 8" className="svg-spin-slow" />
          <text x="0" y="-56" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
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

        <g transform="translate(270, 480)" filter="url(#zackDrop7)">
          <rect width="740" height="62" rx="31" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" />
          <text x="370" y="37" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Sulfate for GAGs or Phenol Detoxification can ONLY come from PAPS
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Detoxified Indoxyl Sulfate + Renal Clearance */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 768 306 L 948 306" stroke="#059669" strokeWidth="7" className="svg-flow" />
        <circle r="10" fill="#facc15" stroke="#92400e" strokeWidth="2">
          <animateMotion dur="1.5s" repeatCount="indefinite" path="M 332 306 L 948 306" />
        </circle>

        <g transform="translate(952, 198)" filter="url(#zackDrop7)">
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
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop8" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Beat 0: Liver Oxidation into Sulfate (SO4) */}
      <g transform="translate(110, 126)" className="svg-pop" filter="url(#zackDrop8)">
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
        <path d="M 434 210 L 548 210" stroke="#d97706" strokeWidth="6" className="svg-flow" />
        <circle r="8" fill="#facc15" stroke="#92400e" strokeWidth="2">
          <animateMotion dur="1.2s" repeatCount="indefinite" path="M 434 210 L 548 210" />
        </circle>

        {/* Stylized Bean-Shaped Kidney */}
        <g transform="translate(556, 132)" filter="url(#zackDrop8)">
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

        <path d="M 736 210 L 856 210" stroke="#0284c7" strokeWidth="6" className="svg-flow" />

        {/* 3D Graduated Daily Output Flask */}
        <g transform="translate(866, 118)" filter="url(#zackDrop8)">
          <path d="M 74 12 L 134 12 L 142 64 L 188 158 C 194 174, 184 188, 166 188 L 42 188 C 24 188, 14 174, 20 158 L 66 64 Z" fill="#ffffff" stroke="#64748b" strokeWidth="3.5" />
          <path d="M 46 116 L 162 116 L 182 158 C 186 170, 178 182, 164 182 L 44 182 C 30 182, 22 170, 26 158 Z" fill="#fde047" />
          <text x="104" y="156" textAnchor="middle" fill="#78350f" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            ~1.0 g/day
          </text>
          <text x="104" y="210" textAnchor="middle" fill="#92400e" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            TOTAL URINARY SULFUR
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Animated 80% / 10% / 10% Liquid Breakdown */}
      <g transform="translate(110, 358)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`} filter="url(#zackDrop8)">
        <rect width="1060" height="206" rx="26" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.4" />

        {/* Horizontal Animated Ratio Bar */}
        <rect x="34" y="26" width="992" height="44" rx="14" fill="#f1f5f9" stroke="#cbd5e1" />
        <rect x="38" y="30" width={beat >= 2 ? 786 : 60} height="36" rx="10" fill="#facc15" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="828" y="30" width={beat >= 2 ? 98 : 0} height="36" rx="6" fill="#06b6d4" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="930" y="30" width={beat >= 2 ? 94 : 0} height="36" rx="8" fill="#8b5cf6" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <text x="430" y="53" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          80% INORGANIC SULFATES
        </text>

        {/* Three Fraction Pill Gauges */}
        <g transform="translate(34, 88)">
          <rect width="318" height="96" rx="18" fill="#fffbeb" stroke="#d97706" strokeWidth="2.2" />
          <text x="24" y="42" fill="#d97706" fontSize="30" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            80%
          </text>
          <text x="104" y="38" fill="#0f172a" fontSize="16.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Inorganic Sulfates
          </text>
          <text x="24" y="72" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
            Proportional to dietary protein intake
          </text>
        </g>

        <g transform="translate(371, 88)">
          <rect width="318" height="96" rx="18" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.2" />
          <text x="24" y="42" fill="#0284c7" fontSize="30" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="104" y="38" fill="#0f172a" fontSize="16.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Ethereal / Organic
          </text>
          <text x="24" y="72" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
            Conjugated phenol &amp; indoxyl sulfates
          </text>
        </g>

        <g transform="translate(708, 88)">
          <rect width="318" height="96" rx="18" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.2" />
          <text x="24" y="42" fill="#7c3aed" fontSize="30" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="104" y="38" fill="#0f172a" fontSize="16.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Neutral Sulfur
          </text>
          <text x="24" y="72" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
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
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop9" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Bright Lab Bench Surface */}
      <rect x="86" y="486" width="1108" height="26" rx="13" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />

      {/* TUBE 1: INORGANIC (80%) — Appears Beat 0, Precipitates on Beat 1 */}
      <g
        transform="translate(154, 134)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube1Manual((prev) => (prev === null ? !showTube1Ppt : !prev));
        }}
      >
        <text x="120" y="24" textAnchor="middle" fill="#b45309" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. INORGANIC (80%)
        </text>
        {/* Dropper Squeezing BaCl2 on Beat 1 */}
        {showTube1Ppt && (
          <g className="svg-pop">
            <rect x="110" y="34" width="20" height="32" rx="8" fill="#0284c7" />
            <polygon points="114,66 126,66 120,84" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
            <circle cx="120" cy="88" r="5" fill="#0284c7" className="svg-drip" />
          </g>
        )}
        {/* 3D Glass Tube */}
        <path d="M 84 96 L 84 294 A 36 36 0 0 0 156 294 L 156 96" fill="#ffffff" stroke="#64748b" strokeWidth="4" filter="url(#zackDrop9)" />
        <path d="M 88 168 L 88 294 A 32 32 0 0 0 152 294 L 152 168 Z" fill="#fef08a" />
        {/* White BaSO4 Precipitate */}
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
        <rect x="20" y="380" width="200" height="44" rx="22" fill={showTube1Ppt ? '#fef3c7' : '#f1f5f9'} stroke="#d97706" strokeWidth="2" />
        <text x="120" y="407" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube1Ppt ? 'BaCl2 -> White BaSO4' : 'Click: Add BaCl2'}
        </text>
      </g>

      {/* TUBE 2: ETHEREAL (10%) — Appears Beat 0, Boils with HCl + Precipitates on Beat 2 */}
      <g
        transform="translate(520, 134)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube2Manual((prev) => (prev === null ? !showTube2Ppt : !prev));
        }}
      >
        <text x="120" y="24" textAnchor="middle" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. ETHEREAL (10%)
        </text>
        <path d="M 84 96 L 84 268 A 36 36 0 0 0 156 268 L 156 96" fill="#ffffff" stroke="#64748b" strokeWidth="4" filter="url(#zackDrop9)" />
        <path d="M 88 168 L 88 268 A 32 32 0 0 0 152 268 L 152 168 Z" fill="#bae6fd" />
        {showTube2Ppt && (
          <g className="svg-pop">
            {/* Bunsen Burner Nozzle & Flickering Flame */}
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
        <rect x="16" y="380" width="208" height="44" rx="22" fill={showTube2Ppt ? '#e0f2fe' : '#f1f5f9'} stroke="#0284c7" strokeWidth="2" />
        <text x="120" y="407" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube2Ppt ? 'Boil HCl + BaCl2 -> ppt' : 'Click: Boil HCl + BaCl2'}
        </text>
      </g>

      {/* TUBE 3: NEUTRAL (10%) — Appears Beat 0, Jaundice Spike on Beat 3 */}
      <g
        transform="translate(886, 134)"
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
        <rect x="12" y="380" width="216" height="44" rx="22" fill={showTube3Spike ? '#f5f3ff' : '#f1f5f9'} stroke="#7c3aed" strokeWidth="2" />
        <text x="120" y="407" textAnchor="middle" fill="#6d28d9" fontSize="12.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube3Spike ? 'Taurocholic Acid Elevated' : 'Click: Jaundice Marker'}
        </text>
      </g>
    </svg>
  );
}

/** Act 10: Complete Sulfur Homeostatic Circuit — Sequential Beat Reveal + MP4 Video Reel */
export function SynthesisTheaterScene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop10" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Orbit Ring */}
      <g transform="translate(640, 324)">
        <circle r="198" fill="none" stroke="rgba(217, 119, 6, 0.22)" strokeWidth="5" />
        <circle r="198" fill="none" stroke="#0284c7" strokeWidth="5.5" className="svg-flow-slow" />

        {/* Central Element 16 Anchor */}
        <circle r="92" fill="#fffbeb" stroke="#d97706" strokeWidth="4" className="svg-pulse" filter="url(#zackDrop10)" />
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
      <g transform="translate(465, 98)" className="svg-pop" filter="url(#zackDrop10)">
        <rect width="350" height="86" rx="43" fill="#ecfdf5" stroke="#059669" strokeWidth="2.8" />
        <text x="175" y="36" textAnchor="middle" fill="#047857" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. ORGANIC INTAKE
        </text>
        <text x="175" y="60" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
          Cysteine &amp; Methionine (~1% wt)
        </text>
      </g>

      <g transform="translate(846, 280)" className="svg-pop" filter="url(#zackDrop10)">
        <rect width="350" height="86" rx="43" fill="#fffbeb" stroke="#d97706" strokeWidth="2.8" />
        <text x="175" y="36" textAnchor="middle" fill="#b45309" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. STRUCTURAL LOCKS
        </text>
        <text x="175" y="60" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
          -S-S- (Insulin, IgG), Keratin, GAGs
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Station 3 Catalysis & PAPS */}
      <g transform="translate(465, 468)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`} filter="url(#zackDrop10)">
        <rect width="350" height="86" rx="43" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.8" />
        <text x="175" y="36" textAnchor="middle" fill="#0369a1" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          3. CATALYSIS &amp; PAPS
        </text>
        <text x="175" y="60" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
          -SH, GSH, Co-enzymes, SAM, Detox
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Station 4 Renal Output + Video Reel Pill */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(84, 280)" filter="url(#zackDrop10)">
          <rect width="350" height="86" rx="43" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.8" />
          <text x="175" y="36" textAnchor="middle" fill="#6d28d9" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            4. RENAL OUTPUT
          </text>
          <text x="175" y="60" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
            ~1 g/day SO4 (80% / 10% / 10%)
          </text>
        </g>

        <g
          transform="translate(918, 498)"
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
