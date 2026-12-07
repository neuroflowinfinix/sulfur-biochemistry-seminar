import React, { useState } from 'react';

/** Act 6: Sulfur Co-Enzymes (Thiamine, Biotin, Lipoic Acid, CoA-SH) & SAM Methyl Cannon */
export function CoenzymesSamScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop6" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Beat 0: Central S-Cofactor Turbine + Thiamine (B1) & Biotin (B7) */}
      <g className="svg-pop">
        <g transform="translate(640, 174)" filter="url(#zackDrop6)">
          <circle r="86" fill="#fef3c7" stroke="#f59e0b" strokeWidth="4" strokeDasharray="14 8" className="svg-spin-slow" />
          <circle r="62" fill="#ffffff" stroke="#0284c7" strokeWidth="3.5" />
          <text x="0" y="-4" textAnchor="middle" fill="#b45309" fontSize="18.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            S-COFACTOR
          </text>
          <text x="0" y="20" textAnchor="middle" fill="#0284c7" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            METABOLISM
          </text>
        </g>

        <path d="M 556 150 L 474 100" stroke="#0284c7" strokeWidth="5.5" className="svg-flow" />
        <circle r="6.5" fill="#0284c7">
          <animateMotion dur="1.2s" repeatCount="indefinite" path="M 474 100 L 556 150" />
        </circle>
        <g transform="translate(106, 36)" filter="url(#zackDrop6)">
          <rect width="368" height="122" rx="61" fill="#f0f9ff" stroke="#0284c7" strokeWidth="3.2" />
          <polygon points="62,24 94,42 82,78 42,78 30,42" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" className="svg-spin-slow" />
          <text x="62" y="59" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S
          </text>
          <text x="118" y="52" fill="#0f172a" fontSize="23" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Thiamine (B1)
          </text>
          <text x="118" y="82" fill="#334155" fontSize="15.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Thiazole sulfur ring (TPP)
          </text>
        </g>

        <path d="M 724 150 L 806 100" stroke="#059669" strokeWidth="5.5" className="svg-flow" />
        <circle r="6.5" fill="#059669">
          <animateMotion dur="1.2s" repeatCount="indefinite" path="M 806 100 L 724 150" />
        </circle>
        <g transform="translate(806, 36)" filter="url(#zackDrop6)">
          <rect width="368" height="122" rx="61" fill="#ecfdf5" stroke="#059669" strokeWidth="3.2" />
          <polygon points="62,24 94,42 82,78 42,78 30,42" fill="#a7f3d0" stroke="#047857" strokeWidth="3" className="svg-spin-rev" />
          <text x="62" y="59" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S
          </text>
          <text x="118" y="52" fill="#0f172a" fontSize="23" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Biotin (B7)
          </text>
          <text x="118" y="82" fill="#334155" fontSize="15.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Thiophene carboxylation ring
          </text>
        </g>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Lipoic Acid Pendulum + Pantothenic -> CoA-SH */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 556 198 L 474 248" stroke="#7c3aed" strokeWidth="5.5" className="svg-flow" />
        <g transform="translate(106, 188)" filter="url(#zackDrop6)">
          <rect width="368" height="122" rx="61" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="3.2" />
          <g transform="translate(62, 28)" className="svg-pendulum">
            <line x1="0" y1="0" x2="0" y2="46" stroke="#7c3aed" strokeWidth="6" strokeLinecap="round" />
            <circle cx="0" cy="52" r="16" fill="#facc15" stroke="#78350f" strokeWidth="2.5" />
            <text x="0" y="57" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S-S
            </text>
          </g>
          <text x="118" y="52" fill="#0f172a" fontSize="23" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Lipoic Acid
          </text>
          <text x="118" y="82" fill="#334155" fontSize="15.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Dithiolane -S-S- redox arm
          </text>
        </g>

        <path d="M 724 198 L 806 248" stroke="#d97706" strokeWidth="5.5" className="svg-flow" />
        <g transform="translate(806, 188)" filter="url(#zackDrop6)">
          <rect width="368" height="122" rx="61" fill="#fffbeb" stroke="#d97706" strokeWidth="3.2" />
          <circle cx="62" cy="61" r="32" fill="#facc15" stroke="#92400e" strokeWidth="3" className="svg-pulse" />
          <text x="62" y="67" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="112" y="52" fill="#0f172a" fontSize="21" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Pantothenic -&gt; CoA
          </text>
          <text x="112" y="82" fill="#334155" fontSize="15.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Acyl-thioester energy hook
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Oversized SAM (S-Adenosyl Methionine) Methyl Cannon */}
      <g transform="translate(106, 350)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`} filter="url(#zackDrop6)">
        <rect width="1068" height="158" rx="79" fill="#ffffff" stroke="#0284c7" strokeWidth="3.5" />
        <text x="534" y="34" textAnchor="middle" fill="#0284c7" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SAM (S-ADENOSYL METHIONINE) — TRANSMETHYLATION ENGINE
        </text>

        <rect x="42" y="52" width="250" height="80" rx="40" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
        <text x="167" y="88" textAnchor="middle" fill="#92400e" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Methionine + ATP
        </text>
        <text x="167" y="114" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          MAT SYNTHESIS
        </text>

        <path d="M 298 92 L 382 92" stroke="#d97706" strokeWidth="6" className="svg-flow" />

        <rect x="386" y="48" width="296" height="88" rx="44" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
        <text x="534" y="88" textAnchor="middle" fill="#0f172a" fontSize="25" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SAM (-S+-CH3)
        </text>
        <text x="534" y="114" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">
          Active Sulfonium Methyl Donor
        </text>

        <path d="M 688 92 L 786 92" stroke="#059669" strokeWidth="6" className="svg-flow" />
        {beat >= 2 && (
          <>
            <circle r="11" fill="#facc15" stroke="#92400e" strokeWidth="2.2">
              <animateMotion dur="1.05s" repeatCount="indefinite" path="M 688 92 L 786 92" />
            </circle>
            <circle r="8" fill="#059669">
              <animateMotion dur="1.05s" begin="0.52s" repeatCount="indefinite" path="M 688 92 L 786 92" />
            </circle>
          </>
        )}

        <rect x="790" y="52" width="238" height="80" rx="40" fill="#ecfdf5" stroke="#059669" strokeWidth="2.5" />
        <text x="909" y="88" textAnchor="middle" fill="#047857" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          -CH3 Transferred
        </text>
        <text x="909" y="114" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
          DNA, Lipids, Neurotransmitters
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
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.15" />
        </filter>
      </defs>

      <path
        d="M 210 156 C 210 42, 480 20, 770 46 C 1020 68, 1116 148, 1060 264 C 1004 364, 794 332, 654 372 C 480 424, 226 366, 210 156 Z"
        fill="url(#liverGrad)"
        fillOpacity="0.4"
        stroke="#f43f5e"
        strokeWidth="3.5"
      />
      <text x="640" y="64" textAnchor="middle" fill="#be123c" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        HEPATIC SULFOCONJUGATION PIPELINE
      </text>

      {/* Beat 0: Large Portal Input */}
      <g transform="translate(82, 114)" className="svg-pop" filter="url(#zackDrop7)">
        <circle cx="142" cy="116" r="112" fill="#fff1f2" stroke="#e11d48" strokeWidth="4" />
        <text x="142" y="60" textAnchor="middle" fill="#be123c" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. PORTAL INPUT
        </text>
        <circle cx="96" cy="114" r="29" fill="#fda4af" stroke="#be123c" strokeWidth="2.5" className="svg-float" />
        <text x="96" y="120" textAnchor="middle" fill="#881337" fontSize="14" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Phenol
        </text>
        <circle cx="188" cy="114" r="29" fill="#fda4af" stroke="#be123c" strokeWidth="2.5" className="svg-float" />
        <text x="188" y="120" textAnchor="middle" fill="#881337" fontSize="14" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Indole
        </text>
        <rect x="54" y="160" width="176" height="36" rx="18" fill="#ffffff" stroke="#e11d48" strokeWidth="2" />
        <text x="142" y="183" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">
          + GAG Precursors
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Giant PAPS Sole Sulfate Shuttle */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 338 230 L 494 230" stroke="#e11d48" strokeWidth="8" className="svg-flow" />

        <g transform="translate(640, 230)" filter="url(#zackDrop7)">
          <circle r="128" fill="#fffbeb" stroke="#d97706" strokeWidth="4.5" />
          <circle r="106" fill="none" stroke="#f59e0b" strokeWidth="5" strokeDasharray="18 9" className="svg-spin-slow" />
          <text x="0" y="-58" textAnchor="middle" fill="#92400e" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SOLE DONOR
          </text>
          <text x="0" y="-12" textAnchor="middle" fill="#b45309" fontSize="42" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            PAPS
          </text>
          <circle cx="0" cy="44" r="36" fill="#facc15" stroke="#92400e" strokeWidth="3" className="svg-float" />
          <text x="0" y="51" textAnchor="middle" fill="#0f172a" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SO4(2-)
          </text>
        </g>

        <g transform="translate(240, 428)" filter="url(#zackDrop7)">
          <rect width="800" height="66" rx="33" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
          <text x="400" y="40" textAnchor="middle" fill="#92400e" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Sulfate for GAGs or Phenol Detoxification can ONLY come from PAPS
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Detoxified Indoxyl Sulfate + Renal Clearance */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 772 230 L 940 230" stroke="#059669" strokeWidth="8" className="svg-flow" />
        {beat >= 2 && (
          <>
            <circle r="11" fill="#facc15" stroke="#92400e" strokeWidth="2.2">
              <animateMotion dur="1.3s" repeatCount="indefinite" path="M 338 230 L 940 230" />
            </circle>
            <circle r="9" fill="#059669">
              <animateMotion dur="1.3s" begin="0.65s" repeatCount="indefinite" path="M 772 230 L 940 230" />
            </circle>
          </>
        )}

        <g transform="translate(946, 114)" filter="url(#zackDrop7)">
          <circle cx="126" cy="116" r="112" fill="#ecfdf5" stroke="#059669" strokeWidth="4" className="svg-pulse" />
          <text x="126" y="60" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            3. SAFE EXCRETION
          </text>
          <text x="126" y="106" textAnchor="middle" fill="#0f172a" fontSize="23" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Indoxyl Sulfate
          </text>
          <text x="126" y="136" textAnchor="middle" fill="#059669" fontSize="15" fontWeight="700" fontFamily="Inter, sans-serif">
            Water-Soluble Urine Output
          </text>
          <rect x="38" y="160" width="176" height="36" rx="18" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
          <text x="126" y="183" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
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
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Beat 0: Large Liver Oxidation */}
      <g transform="translate(94, 34)" className="svg-pop" filter="url(#zackDrop8)">
        <path
          d="M 20 88 C 20 26, 150 8, 276 28 C 362 44, 382 100, 328 142 C 268 182, 166 168, 110 180 C 46 196, 20 152, 20 88 Z"
          fill="#ffe4e6"
          stroke="#e11d48"
          strokeWidth="4"
        />
        <text x="192" y="80" textAnchor="middle" fill="#be123c" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. LIVER OXIDATION
        </text>
        <text x="192" y="114" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          All S -&gt; Sulfate (SO4)
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Kidney Filtration + Oversized ~1.0 g/day Flask */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 436 126 L 546 126" stroke="#d97706" strokeWidth="7" className="svg-flow" />
        {beat >= 1 && (
          <circle r="9.5" fill="#facc15" stroke="#92400e" strokeWidth="2.2">
            <animateMotion dur="1.1s" repeatCount="indefinite" path="M 436 126 L 546 126" />
          </circle>
        )}

        <g transform="translate(546, 42)" filter="url(#zackDrop8)">
          <path
            d="M 94 12 C 166 12, 200 62, 186 122 C 176 176, 126 198, 82 178 C 50 162, 50 130, 66 110 C 78 96, 78 82, 64 70 C 48 50, 56 12, 94 12 Z"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="4"
          />
          <text x="120" y="92" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2. KIDNEY
          </text>
          <text x="120" y="118" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Filtration
          </text>
        </g>

        <path d="M 740 126 L 856 126" stroke="#0284c7" strokeWidth="7" className="svg-flow" />

        <g transform="translate(860, 26)" filter="url(#zackDrop8)">
          <circle cx="114" cy="24" r="6.5" fill="#f59e0b" className="svg-drip" />
          <path d="M 80 16 L 148 16 L 156 72 L 206 170 C 212 188, 200 202, 180 202 L 48 202 C 28 202, 16 188, 22 170 L 72 72 Z" fill="#ffffff" stroke="#64748b" strokeWidth="4" />
          <path d="M 50 122 L 178 122 L 200 170 C 204 184, 194 196, 178 196 L 50 196 C 34 196, 24 184, 28 170 Z" fill="#fde047" />
          <text x="114" y="166" textAnchor="middle" fill="#78350f" fontSize="28" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            ~1.0 g/day
          </text>
          <text x="114" y="226" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            TOTAL URINARY SULFUR
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Projector-Scale 80% / 10% / 10% Breakdown */}
      <g transform="translate(88, 286)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`} filter="url(#zackDrop8)">
        <rect width="1104" height="232" rx="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.8" />

        <rect x="36" y="24" width="1032" height="50" rx="16" fill="#f1f5f9" stroke="#cbd5e1" />
        <rect x="40" y="28" width={beat >= 2 ? 818 : 70} height="42" rx="12" fill="#facc15" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="862" y="28" width={beat >= 2 ? 102 : 0} height="42" rx="8" fill="#06b6d4" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="968" y="28" width={beat >= 2 ? 98 : 0} height="42" rx="10" fill="#8b5cf6" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <text x="448" y="55" textAnchor="middle" fill="#0f172a" fontSize="17.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          80% INORGANIC SULFATES
        </text>

        <g transform="translate(36, 94)">
          <rect width="330" height="114" rx="20" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <text x="24" y="46" fill="#d97706" fontSize="34" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            80%
          </text>
          <text x="114" y="42" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Inorganic
          </text>
          <text x="24" y="84" fill="#475569" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">
            Proportional to protein intake
          </text>
        </g>

        <g transform="translate(387, 94)">
          <rect width="330" height="114" rx="20" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.5" />
          <text x="24" y="46" fill="#0284c7" fontSize="34" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="114" y="42" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Ethereal
          </text>
          <text x="24" y="84" fill="#475569" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">
            Conjugated phenol &amp; indoxyl
          </text>
        </g>

        <g transform="translate(738, 94)">
          <rect width="330" height="114" rx="20" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.5" />
          <text x="24" y="46" fill="#7c3aed" fontSize="34" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="114" y="42" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Neutral S
          </text>
          <text x="24" y="84" fill="#475569" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">
            Unoxidized; diet-independent
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 9: Wet-Lab Diagnostic Bench — Oversized Tubes for Projector Readability */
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
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.15" />
        </filter>
      </defs>

      <rect x="86" y="422" width="1108" height="26" rx="13" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.5" />

      {/* TUBE 1: INORGANIC (80%) */}
      <g
        transform="translate(134, 34)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube1Manual((prev) => (prev === null ? !showTube1Ppt : !prev));
        }}
      >
        <text x="140" y="26" textAnchor="middle" fill="#b45309" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. INORGANIC (80%)
        </text>
        {showTube1Ppt && (
          <g className="svg-pop">
            <rect x="128" y="36" width="24" height="34" rx="10" fill="#0284c7" />
            <polygon points="133,70 147,70 140,88" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.8" />
            <circle cx="140" cy="92" r="6" fill="#0284c7" className="svg-drip" />
          </g>
        )}
        <path d="M 96 100 L 96 302 A 44 44 0 0 0 184 302 L 184 100" fill="#ffffff" stroke="#64748b" strokeWidth="4.5" filter="url(#zackDrop9)" />
        <path d="M 101 170 L 101 302 A 39 39 0 0 0 179 302 L 179 170 Z" fill="#fef08a" />
        {showTube1Ppt && (
          <g>
            <path d="M 101 272 L 101 302 A 39 39 0 0 0 179 302 L 179 272 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            {[112, 126, 140, 154, 168].map((cx, idx) => (
              <circle
                key={cx}
                cx={cx}
                cy={178}
                r="5.5"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="1"
                style={{ animation: `snowFall ${1.25 + idx * 0.2}s linear infinite` }}
              />
            ))}
          </g>
        )}
        <rect x="16" y="426" width="248" height="50" rx="25" fill={showTube1Ppt ? '#fef3c7' : '#f1f5f9'} stroke="#d97706" strokeWidth="2.5" />
        <text x="140" y="457" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube1Ppt ? 'BaCl2 -> White BaSO4' : 'Add Direct BaCl2'}
        </text>
      </g>

      {/* TUBE 2: ETHEREAL (10%) */}
      <g
        transform="translate(500, 34)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube2Manual((prev) => (prev === null ? !showTube2Ppt : !prev));
        }}
      >
        <text x="140" y="26" textAnchor="middle" fill="#0369a1" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. ETHEREAL (10%)
        </text>
        {showTube2Ppt && (
          <g className="svg-steam">
            <path d="M 124 82 Q 114 64, 124 46" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 156 82 Q 166 64, 156 46" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}
        <path d="M 96 100 L 96 276 A 44 44 0 0 0 184 276 L 184 100" fill="#ffffff" stroke="#64748b" strokeWidth="4.5" filter="url(#zackDrop9)" />
        <path d="M 101 170 L 101 276 A 39 39 0 0 0 179 276 L 179 170 Z" fill="#bae6fd" />
        {showTube2Ppt && (
          <g className="svg-pop">
            <rect x="128" y="352" width="24" height="28" rx="5" fill="#475569" />
            <g transform="translate(140, 352)" className="svg-flame">
              <path d="M -20 0 Q 0 -54, 20 0 Q 0 12, -20 0 Z" fill="#f97316" />
              <path d="M -10 0 Q 0 -30, 10 0 Z" fill="#0284c7" />
            </g>
            {[118, 140, 162].map((cx, idx) => (
              <circle
                key={cx}
                cx={cx}
                cy={262}
                r="5"
                fill="#0284c7"
                style={{ animation: `bubbleRise ${0.95 + idx * 0.22}s ease-in infinite` }}
              />
            ))}
            <path d="M 101 254 L 101 276 A 39 39 0 0 0 179 276 L 179 254 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          </g>
        )}
        <rect x="16" y="426" width="248" height="50" rx="25" fill={showTube2Ppt ? '#e0f2fe' : '#f1f5f9'} stroke="#0284c7" strokeWidth="2.5" />
        <text x="140" y="457" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube2Ppt ? 'Boil HCl + BaCl2 -> ppt' : 'Boil HCl + BaCl2'}
        </text>
      </g>

      {/* TUBE 3: NEUTRAL (10%) */}
      <g
        transform="translate(866, 34)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube3Manual((prev) => (prev === null ? !showTube3Spike : !prev));
        }}
      >
        <text x="140" y="26" textAnchor="middle" fill="#6d28d9" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          3. NEUTRAL (10%)
        </text>
        <path d="M 96 100 L 96 302 A 44 44 0 0 0 184 302 L 184 100" fill="#ffffff" stroke="#64748b" strokeWidth="4.5" filter="url(#zackDrop9)" />
        <path
          d={
            showTube3Spike
              ? 'M 101 122 L 101 302 A 39 39 0 0 0 179 302 L 179 122 Z'
              : 'M 101 196 L 101 302 A 39 39 0 0 0 179 302 L 179 196 Z'
          }
          fill={showTube3Spike ? '#f59e0b' : '#ddd6fe'}
          style={{ transition: 'all 0.65s ease' }}
        />
        {showTube3Spike && (
          <g className="svg-pop">
            <rect x="64" y="196" width="152" height="38" rx="19" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" />
            <text x="140" y="220" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              JAUNDICE SPIKE
            </text>
          </g>
        )}
        <rect x="10" y="426" width="260" height="50" rx="25" fill={showTube3Spike ? '#f5f3ff' : '#f1f5f9'} stroke="#7c3aed" strokeWidth="2.5" />
        <text x="140" y="457" textAnchor="middle" fill="#6d28d9" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube3Spike ? 'Taurocholic Acid Elevated' : 'Check Jaundice Marker'}
        </text>
      </g>
    </svg>
  );
}

/** Act 10: Complete Sulfur Homeostatic Circuit — Projector-Grade Loop + Orbiting Orbs + Video Reel */
export function SynthesisTheaterScene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="zackDrop10" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.15" />
        </filter>
      </defs>

      <g transform="translate(640, 276)">
        <circle r="196" fill="none" stroke="rgba(217, 119, 6, 0.24)" strokeWidth="6" />
        <circle r="196" fill="none" stroke="#0284c7" strokeWidth="6.5" className="svg-flow-slow" />
        <circle r="10" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5">
          <animateMotion dur="4.8s" repeatCount="indefinite" path="M 0,-196 A 196,196 0 1,1 0,196 A 196,196 0 1,1 0,-196" />
        </circle>
        <circle r="10" fill="#059669" stroke="#ffffff" strokeWidth="2.5">
          <animateMotion dur="4.8s" begin="2.4s" repeatCount="indefinite" path="M 0,-196 A 196,196 0 1,1 0,196 A 196,196 0 1,1 0,-196" />
        </circle>

        <circle r="96" fill="#fffbeb" stroke="#d97706" strokeWidth="4.5" className="svg-pulse" filter="url(#zackDrop10)" />
        <text x="0" y="-8" textAnchor="middle" fill="#b45309" fontSize="38" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SULFUR
        </text>
        <text x="0" y="20" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          UJJWAL V.V. | 26025
        </text>
        <text x="0" y="42" textAnchor="middle" fill="#0284c7" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          FIRST YEAR MBBS
        </text>
      </g>

      {/* Beat 0: Stations 1 & 2 */}
      <g transform="translate(450, 28)" className="svg-pop" filter="url(#zackDrop10)">
        <rect width="380" height="92" rx="46" fill="#ecfdf5" stroke="#059669" strokeWidth="3.2" />
        <text x="190" y="38" textAnchor="middle" fill="#047857" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. ORGANIC INTAKE
        </text>
        <text x="190" y="66" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700" fontFamily="Inter, sans-serif">
          Cysteine &amp; Methionine (~1% wt)
        </text>
      </g>

      <g transform="translate(848, 230)" className="svg-pop" filter="url(#zackDrop10)">
        <rect width="380" height="92" rx="46" fill="#fffbeb" stroke="#d97706" strokeWidth="3.2" />
        <text x="190" y="38" textAnchor="middle" fill="#b45309" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. STRUCTURAL LOCKS
        </text>
        <text x="190" y="66" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700" fontFamily="Inter, sans-serif">
          -S-S- (Insulin, IgG), Keratin, GAGs
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Station 3 Catalysis & PAPS */}
      <g transform="translate(450, 434)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`} filter="url(#zackDrop10)">
        <rect width="380" height="92" rx="46" fill="#f0f9ff" stroke="#0284c7" strokeWidth="3.2" />
        <text x="190" y="38" textAnchor="middle" fill="#0369a1" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          3. CATALYSIS &amp; PAPS
        </text>
        <text x="190" y="66" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700" fontFamily="Inter, sans-serif">
          -SH, GSH, Co-enzymes, SAM, Detox
        </text>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Station 4 Renal Output + Video Reel Pill */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(52, 230)" filter="url(#zackDrop10)">
          <rect width="380" height="92" rx="46" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="3.2" />
          <text x="190" y="38" textAnchor="middle" fill="#6d28d9" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            4. RENAL OUTPUT
          </text>
          <text x="190" y="66" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700" fontFamily="Inter, sans-serif">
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
          <rect width="300" height="52" rx="26" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
          <circle cx="28" cy="26" r="15" fill="#d97706" />
          <polygon points="24,18 36,26 24,34" fill="#ffffff" />
          <text x="54" y="31" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            WATCH BIOCHEM VIDEO REEL
          </text>
        </g>
      </g>
    </svg>
  );
}
