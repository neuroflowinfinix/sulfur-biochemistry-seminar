import React from 'react';
import { SlideGridRow } from '../../utils/richText.jsx';

/**
 * Chloride Slide 1: Sources, Daily Balance & Zero-Excretion Conservation
 */
export function ChlorideBalanceScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#0369a1"
        stepLabel="01 / OVERVIEW"
        title={beats[0].title}
        body={beats[0].body}
      >
        {/* Fixed S2S1B1: Centered Cl- ion and spacious 2-line pills preventing text collision */}
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <radialGradient id="clOrbC1" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="55%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </radialGradient>
            <radialGradient id="naOrbC1" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="55%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </radialGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            CHLORIDE (Cl⁻) &amp; SODIUM (Na⁺) PARALLEL EXTRACELLULAR HOMEOSTASIS
          </text>

          <g transform="translate(20, 42)">
            <rect width="286" height="140" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            <rect x="14" y="52" width="94" height="36" rx="6" fill="#dbeafe" stroke="#0369a1" strokeWidth="1.5" />
            <rect x="178" y="52" width="94" height="36" rx="6" fill="#dbeafe" stroke="#0369a1" strokeWidth="1.5" />
            <rect x="112" y="38" width="22" height="64" rx="9" fill="#0369a1" />
            <rect x="152" y="38" width="22" height="64" rx="9" fill="#0369a1" />
            <line x1="143" y1="18" x2="143" y2="118" stroke="#0284c7" strokeWidth="4" className="svg-flow" />
            <polygon points="136,112 143,126 150,112" fill="#0284c7" />
            <g transform="translate(143, 24)">
              <g className="svg-float">
                <circle r="15" fill="url(#clOrbC1)" />
                <text x="0" y="0" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Cl⁻
                </text>
              </g>
            </g>
            <g transform="translate(62, 26)">
              <g className="svg-pulse">
                <circle r="14" fill="url(#naOrbC1)" />
                <text x="0" y="0" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Na⁺
                </text>
              </g>
            </g>
            <text x="61" y="122" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              PARALLEL PARTNER
            </text>
          </g>

          <g transform="translate(322, 42)">
            {[
              { y: 0, label: 'Fluid Homeostasis', sub: 'ECF Volume Regulation', bg: '#ffffff', stroke: '#0369a1', tc: '#0c4a6e' },
              { y: 48, label: 'Osmotic Pressure', sub: 'Major ECF Anion Balance', bg: '#fffbeb', stroke: '#b45309', tc: '#92400e' },
              { y: 96, label: 'Acid-Base Balance', sub: 'HCO₃⁻ / HCl Buffer Partner', bg: '#ecfdf5', stroke: '#047857', tc: '#065f46' },
            ].map((pill) => (
              <g key={pill.label} transform={`translate(0, ${pill.y})`}>
                <rect width="358" height="44" rx="10" fill={pill.bg} stroke={pill.stroke} strokeWidth="2" />
                <text x="14" y="27" fill={pill.tc} fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  {pill.label}
                </text>
                <text x="344" y="27" textAnchor="end" fill="#475569" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {pill.sub}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#b45309"
        stepLabel="02 / BALANCE"
        title={beats[1].title}
        body={beats[1].body}
      >
        {/* Fixed S2S1B2: Precision analytical balance beam with hanging pans, fulcrum, and pointer */}
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <radialGradient id="clOrbC1b" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="55%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </radialGradient>
            <radialGradient id="naOrbC1b" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="55%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </radialGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            DIETARY NaCl INTAKE vs. RENAL THRESHOLD &amp; EXCRETION
          </text>

          <g transform="translate(20, 42)">
            <rect width="204" height="140" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="102" y="25" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              DIETARY INTAKE
            </text>
            <rect x="26" y="38" width="152" height="36" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="102" y="61" textAnchor="middle" fill="#78350f" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              NaCl: 5–10 g/d
            </text>
            <text x="102" y="98" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Table Salt &amp; Bread
            </text>
            <text x="102" y="120" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + Processed Foods
            </text>
          </g>

          {/* Precision Analytical Balance Scale */}
          <g transform="translate(350, 122)">
            {/* Pedestal Base & Central Column */}
            <rect x="-46" y="44" width="92" height="12" rx="6" fill="#0f172a" />
            <rect x="-28" y="34" width="56" height="10" rx="4" fill="#334155" />
            <line x1="0" y1="-52" x2="0" y2="36" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
            {/* Central Knife-Edge Fulcrum Triangle */}
            <polygon points="0,-58 -10,-42 10,-42" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
            {/* Graduated Equilibrium Arc */}
            <path d="M -22 14 Q 0 24, 22 14" fill="none" stroke="#94a3b8" strokeWidth="2" />
            <line x1="0" y1="12" x2="0" y2="23" stroke="#b45309" strokeWidth="2" />

            {/* Pivoting Analytical Beam + Hanging Pans */}
            <g transform="translate(0, -52)">
              <g className="svg-balance">
                {/* Beam Arm & Pointer Needle */}
                <path d="M -82 2 L 0 -6 L 82 2 L 0 6 Z" fill="#0369a1" stroke="#0c4a6e" strokeWidth="1.5" />
                <line x1="0" y1="6" x2="0" y2="64" stroke="#b45309" strokeWidth="2" />
                <circle cx="0" cy="0" r="5" fill="#fef3c7" stroke="#78350f" strokeWidth="2" />

                {/* Left Pan (Na+) */}
                <line x1="-76" y1="2" x2="-92" y2="48" stroke="#64748b" strokeWidth="1.6" />
                <line x1="-76" y1="2" x2="-60" y2="48" stroke="#64748b" strokeWidth="1.6" />
                <path d="M -96 48 Q -76 62, -56 48 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
                <circle cx="-76" cy="36" r="14" fill="url(#naOrbC1b)" />
                <text x="-76" y="36" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Na⁺
                </text>

                {/* Right Pan (Cl-) */}
                <line x1="76" y1="2" x2="60" y2="48" stroke="#64748b" strokeWidth="1.6" />
                <line x1="76" y1="2" x2="92" y2="48" stroke="#64748b" strokeWidth="1.6" />
                <path d="M 56 48 Q 76 62, 96 48 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
                <circle cx="76" cy="36" r="14" fill="url(#clOrbC1b)" />
                <text x="76" y="36" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Cl⁻
                </text>
              </g>
            </g>
            <text x="0" y="-68" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              1:1 EQUILIBRIUM
            </text>
          </g>

          <g transform="translate(476, 42)">
            <rect width="204" height="140" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="102" y="25" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              RENAL EXCRETION
            </text>
            <rect x="26" y="38" width="152" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <text x="102" y="61" textAnchor="middle" fill="#0369a1" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Urine: 5–8 g/d
            </text>
            <text x="102" y="98" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Threshold: ~110 mEq/L
            </text>
            <text x="102" y="120" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Mirrors Na⁺ Output
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / CONSERVATION"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            STRICT PHYSIOLOGICAL CONSERVATION ON SODIUM-FREE DIET
          </text>

          <g transform="translate(24, 46)">
            <rect width="204" height="134" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2" />
            <text x="102" y="34" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Na⁺-Free Diet
            </text>
            <text x="102" y="64" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Dietary NaCl → 0 g
            </text>
            <rect x="26" y="86" width="152" height="30" rx="8" fill="#d1fae5" stroke="#047857" strokeWidth="1.5" />
            <text x="102" y="105" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              MAXIMAL RETENTION
            </text>
          </g>

          <path d="M 238 113 L 310 113" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="304,103 322,113 304,123" fill="#047857" />

          <g transform="translate(328, 46)">
            <g className="svg-pulse">
              <rect width="348" height="134" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.4" />
              <text x="174" y="40" textAnchor="middle" fill="#be123c" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
                URINE Na⁺ = 0  |  URINE Cl⁻ = 0
              </text>
              <text x="174" y="72" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Kidney shuts down Cl⁻ loss completely
              </text>
              <text x="174" y="106" textAnchor="middle" fill="#be123c" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                OBLIGATORY Na⁺ / Cl⁻ PARTNER LOCK
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Chloride Slide 2: Membrane Channels, CFTR Pathology & Coupled Reabsorption
 */
export function ChlorideTransportScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#0369a1"
        stepLabel="01 / ION CHANNELS"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            PASSIVE SELECTIVE ION CHANNELS (PROTEIN-CARRIER PORES)
          </text>

          <g transform="translate(22, 42)">
            <rect width="656" height="138" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            <text x="78" y="28" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              EXTRACELLULAR
            </text>
            <text x="78" y="118" textAnchor="middle" fill="#0c4a6e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              INTRACELLULAR
            </text>

            <rect x="20" y="50" width="176" height="36" rx="8" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
            <rect x="290" y="50" width="118" height="36" rx="8" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />

            <rect x="202" y="30" width="26" height="76" rx="10" fill="#0c4a6e" />
            <rect x="258" y="30" width="26" height="76" rx="10" fill="#0c4a6e" />
            <line x1="243" y1="14" x2="243" y2="120" stroke="#0284c7" strokeWidth="4.5" className="svg-flow" />
            <polygon points="235,112 243,128 251,112" fill="#0284c7" />
            <g transform="translate(243, 68)">
              <g className="svg-pulse">
                <circle r="14" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
                <text x="0" y="0" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Cl⁻
                </text>
              </g>
            </g>

            <rect x="426" y="20" width="210" height="98" rx="10" fill="#eff6ff" stroke="#0369a1" strokeWidth="1.8" />
            <text x="531" y="48" textAnchor="middle" fill="#0c4a6e" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Down Gradient Flow
            </text>
            <text x="531" y="72" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Protein Carrier Dependent
            </text>
            <text x="531" y="96" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Not Lipid Solubility
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#be123c"
        stepLabel="02 / CFTR PATHOLOGY"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#9f1239" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            CFTR CHANNEL &amp; CYSTIC FIBROSIS POINT MUTATION
          </text>

          <g transform="translate(22, 42)">
            <rect width="286" height="140" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
            {[48, 78, 160, 190].map((hx) => (
              <rect key={hx} x={hx} y="24" width="20" height="84" rx="8" fill="#0c4a6e" />
            ))}
            <line x1="129" y1="16" x2="129" y2="56" stroke="#be123c" strokeWidth="4" className="svg-flow" />
            <line x1="112" y1="54" x2="146" y2="82" stroke="#be123c" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="146" y1="54" x2="112" y2="82" stroke="#be123c" strokeWidth="5.5" strokeLinecap="round" />
            <text x="143" y="126" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              MUTANT CFTR: Cl⁻ BLOCKED
            </text>
          </g>

          <path d="M 318 112 L 366 112" stroke="#be123c" strokeWidth="4.5" className="svg-flow" />
          <polygon points="360,104 374,112 360,120" fill="#be123c" />

          <g transform="translate(380, 42)">
            <g className="svg-pulse">
              <rect width="298" height="140" rx="12" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.4" />
              <text x="149" y="36" textAnchor="middle" fill="#881337" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                DEFECTIVE Cl⁻ TRANSPORT
              </text>
              <text x="149" y="66" textAnchor="middle" fill="#9f1239" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                H₂O shifts out of lungs &amp; pancreas
              </text>
              <rect x="28" y="88" width="242" height="34" rx="8" fill="#be123c" />
              <text x="149" y="110" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                THICK, FATAL MUCUS
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / REABSORPTION"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            RENAL &amp; INTESTINAL COUPLED REABSORPTION (Na⁺ + Cl⁻ + H₂O)
          </text>

          <g transform="translate(22, 42)">
            <rect width="318" height="140" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <text x="159" y="28" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Kidneys (Proximal Tubules)
            </text>
            <rect x="26" y="44" width="118" height="34" rx="8" fill="#dbeafe" stroke="#0369a1" strokeWidth="1.8" />
            <text x="85" y="66" textAnchor="middle" fill="#0c4a6e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Na⁺ + Cl⁻
            </text>
            <path d="M 152 61 L 184 61" stroke="#047857" strokeWidth="3.5" className="svg-flow" />
            <rect x="190" y="44" width="102" height="34" rx="8" fill="#d1fae5" stroke="#047857" strokeWidth="1.8" />
            <text x="241" y="66" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + H₂O
            </text>
            <text x="159" y="112" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Obligatory Water Osmolality Lock
            </text>
          </g>

          <g transform="translate(360, 42)">
            <rect width="318" height="140" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2.2" />
            <text x="159" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Intestines (Coupled Uptake)
            </text>
            <rect x="44" y="44" width="230" height="36" rx="8" fill="#eff6ff" stroke="#0284c7" strokeWidth="2" />
            <text x="159" y="67" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ORAL REHYDRATION (ORS)
            </text>
            <text x="159" y="112" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Replenishes Body NaCl &amp; Fluid
            </text>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Chloride Slide 3: Normal Fluid Values (Plasma vs CSF) & Gibbs-Donnan Equilibrium
 */
export function ChlorideDonnanScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#be123c"
        stepLabel="01 / NORMAL VALUES"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f8fafc" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0f172a" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            NORMAL CHLORIDE CONCENTRATION: PLASMA vs. CSF
          </text>

          <g transform="translate(22, 42)">
            <rect width="318" height="140" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.2" />
            <g transform="translate(36, 18)">
              <rect x="6" y="0" width="32" height="12" rx="3" fill="#881337" />
              <rect x="10" y="12" width="24" height="88" rx="12" fill="#ffffff" stroke="#881337" strokeWidth="2.5" />
              <rect x="12" y="48" width="20" height="50" rx="10" fill="#be123c" />
            </g>
            <text x="200" y="42" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Blood Plasma
            </text>
            <rect x="108" y="54" width="184" height="36" rx="8" fill="#be123c" />
            <text x="200" y="77" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              96 – 106 mEq/L
            </text>
            <text x="200" y="116" textAnchor="middle" fill="#9f1239" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Standard ECF Range
            </text>
          </g>

          <g transform="translate(360, 42)">
            <rect width="318" height="140" rx="12" fill="#eff6ff" stroke="#0284c7" strokeWidth="2.2" />
            <g transform="translate(36, 18)">
              <rect x="6" y="0" width="32" height="12" rx="3" fill="#0c4a6e" />
              <rect x="10" y="12" width="24" height="88" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2.5" />
              <rect x="12" y="34" width="20" height="64" rx="10" fill="#0284c7" />
            </g>
            <text x="200" y="42" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Cerebrospinal Fluid
            </text>
            <rect x="108" y="54" width="184" height="36" rx="8" fill="#0284c7" />
            <text x="200" y="77" textAnchor="middle" fill="#ffffff" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ~125 mEq/L
            </text>
            <text x="200" y="116" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              HIGHEST IN BODY FLUIDS
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#b45309"
        stepLabel="02 / PROTEIN GAP"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            BLOOD–CSF MEMBRANE: NON-DIFFUSIBLE PROTEIN ANIONS
          </text>

          <g transform="translate(22, 42)">
            <rect width="302" height="140" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="151" y="25" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              PLASMA (High Protein Anions)
            </text>
            {[58, 120, 182, 244].map((px, i) => (
              <g key={px} transform={`translate(${px}, ${i % 2 === 0 ? 68 : 88})`}>
                <g className="svg-pulse">
                  <circle r="20" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
                  <text x="0" y="0" textAnchor="middle" dominantBaseline="central" fill="#78350f" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    Pr⁻
                  </text>
                </g>
              </g>
            ))}
            <text x="151" y="126" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CANNOT CROSS MEMBRANE
            </text>
          </g>

          <rect x="342" y="42" width="16" height="140" rx="8" fill="#0369a1" />

          <g transform="translate(376, 42)">
            <rect width="302" height="140" rx="12" fill="#eff6ff" stroke="#0369a1" strokeWidth="2" />
            <text x="151" y="25" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              CSF (Very Low Protein)
            </text>
            <text x="151" y="76" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Negligible Pr⁻ Anions
            </text>
            <text x="151" y="118" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Requires Anion Replacement
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / DONNAN BALANCE"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            GIBBS–DONNAN EQUILIBRIUM: COMPENSATORY Cl⁻ SHIFT INTO CSF
          </text>

          <g transform="translate(22, 42)">
            <rect width="278" height="140" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="139" y="28" textAnchor="middle" fill="#78350f" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Plasma Charge Balance
            </text>
            <text x="139" y="68" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              [Cations⁺] = [Cl⁻] + [Pr⁻]
            </text>
            <text x="139" y="108" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Net Charge = 0
            </text>
          </g>

          <path d="M 310 112 L 386 112" stroke="#0284c7" strokeWidth="5" className="svg-flow" />
          <polygon points="380,102 398,112 380,122" fill="#0284c7" />
          <text x="350" y="92" textAnchor="middle" fill="#0369a1" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            + Cl⁻
          </text>

          <g transform="translate(404, 42)">
            <g className="svg-pulse">
              <rect width="274" height="140" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.4" />
              <text x="137" y="28" textAnchor="middle" fill="#065f46" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                CSF Electrical Neutrality
              </text>
              <text x="137" y="68" textAnchor="middle" fill="#0284c7" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                [Cl⁻] → ~125 mEq/L
              </text>
              <text x="137" y="108" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Compensates Absent Pr⁻
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Chloride Slide 4: Chloride Shift (Hamburger Effect) & Gastric HCl Secretion
 */
export function ChlorideFunctionsScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#be123c"
        stepLabel="01 / CHLORIDE SHIFT"
        title={beats[0].title}
        body={beats[0].body}
      >
        {/* Fixed S2S4B1: Properly sized anatomical biconcave RBC membrane with zero text overflow */}
        <svg viewBox="0 0 700 202" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="202" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.4" />
          <text x="350" y="27" textAnchor="middle" fill="#881337" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            PANEL A: THE CHLORIDE SHIFT (HAMBURGER EFFECT IN TISSUES)
          </text>

          <g transform="translate(18, 40)">
            <rect width="664" height="146" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2" />

            {/* Spacious Anatomical Erythrocyte Membrane */}
            <path
              d="M 168 14 C 245 4, 425 4, 496 14 C 538 22, 548 124, 496 132 C 425 142, 245 142, 168 132 C 122 124, 122 22, 168 14 Z"
              fill="#ffe4e6"
              stroke="#be123c"
              strokeWidth="2.8"
            />
            {/* Inner Biconcave Pallor Hint */}
            <ellipse cx="332" cy="73" rx="158" ry="44" fill="#fff1f2" opacity="0.55" />

            <text x="332" y="42" textAnchor="middle" fill="#881337" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CO₂ + H₂O → H₂CO₃ (Carbonic Anhydrase)
            </text>
            <text x="332" y="74" textAnchor="middle" fill="#0f172a" fontSize="12.8" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              H⁺ + HbO₂ → HHb + O₂ (to tissues)
            </text>
            <rect x="184" y="92" width="296" height="26" rx="7" fill="#ffffff" stroke="#0369a1" strokeWidth="1.5" />
            <text x="332" y="109" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Band 3 AE1: HCO₃⁻ OUT ⇌ Cl⁻ IN
            </text>

            {/* Band 3 Exchanger Protein Badge */}
            <rect x="116" y="46" width="22" height="54" rx="7" fill="#0369a1" stroke="#ffffff" strokeWidth="1.5" />

            {/* HCO3- Out */}
            <path d="M 122 52 L 34 52" stroke="#be123c" strokeWidth="3.8" className="svg-flow" />
            <polygon points="40,45 26,52 40,59" fill="#be123c" />
            <text x="72" y="38" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              HCO₃⁻ OUT
            </text>

            {/* Cl- In */}
            <path d="M 26 94 L 114 94" stroke="#0284c7" strokeWidth="3.8" className="svg-flow" />
            <polygon points="108,87 122,94 108,101" fill="#0284c7" />
            <text x="72" y="118" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cl⁻ IN
            </text>

            {/* Tissue CO2 In */}
            <path d="M 642 73 L 542 73" stroke="#475569" strokeWidth="3.5" className="svg-flow" />
            <polygon points="548,66 534,73 548,80" fill="#475569" />
            <text x="596" y="56" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Tissue CO₂
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#047857"
        stepLabel="02 / LUNG REVERSAL"
        title={beats[1].title}
        body={beats[1].body}
      >
        {/* Fixed S2S4B2: Expanded Venous Blood RBCs container + clear osmotic swelling cue */}
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            VENOUS RBC SWELLING &amp; REVERSAL IN LUNGS
          </text>

          <g transform="translate(20, 42)">
            <rect width="312" height="140" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
            <text x="156" y="26" textAnchor="middle" fill="#881337" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Venous Blood RBCs
            </text>
            <g transform="translate(156, 74)">
              {/* Dashed normal arterial baseline */}
              <ellipse rx="82" ry="22" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3" />
              <g className="svg-pulse">
                {/* Plump swollen osmotic RBC */}
                <ellipse rx="98" ry="30" fill="#fecdd3" stroke="#be123c" strokeWidth="2.5" />
                <text x="0" y="0" textAnchor="middle" dominantBaseline="central" fill="#881337" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  High Cl⁻ + H₂O Bulge
                </text>
              </g>
            </g>
            <text x="156" y="126" textAnchor="middle" fill="#be123c" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Osmotic Hematocrit Expansion
            </text>
          </g>

          <path d="M 342 112 L 392 112" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="386,102 404,112 386,122" fill="#047857" />

          <g transform="translate(408, 42)">
            <rect width="272" height="140" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <text x="136" y="28" textAnchor="middle" fill="#065f46" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Lungs (Reverse Shift)
            </text>
            <rect x="20" y="48" width="232" height="36" rx="8" fill="#d1fae5" stroke="#047857" strokeWidth="1.8" />
            <text x="136" y="71" textAnchor="middle" fill="#065f46" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cl⁻ OUT ⇌ HCO₃⁻ IN
            </text>
            <text x="136" y="116" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CO₂ Expelled by Alveoli
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#6d28d9"
        stepLabel="03 / GASTRIC HCl"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#5b21b6" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            PANEL B: GASTRIC PARIETAL CELL HCl SECRETION (pH 0.8)
          </text>

          <g transform="translate(22, 42)">
            <rect width="656" height="140" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />

            <rect x="16" y="16" width="114" height="108" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
            <text x="73" y="40" textAnchor="middle" fill="#991b1b" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              BLOOD
            </text>
            <text x="73" y="68" textAnchor="middle" fill="#5b21b6" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ← HCO₃⁻
            </text>
            <text x="73" y="96" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cl⁻ →
            </text>

            <rect x="148" y="16" width="300" height="108" rx="12" fill="#eff6ff" stroke="#0369a1" strokeWidth="2" />
            <text x="298" y="44" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              H₂O + CO₂ → H⁺ + HCO₃⁻
            </text>
            <text x="298" y="72" textAnchor="middle" fill="#6d28d9" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Apical H⁺/K⁺ ATPase → H⁺
            </text>
            <text x="298" y="100" textAnchor="middle" fill="#0284c7" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Apical Cl⁻ Channel → Cl⁻
            </text>

            <path d="M 454 70 L 496 70" stroke="#b45309" strokeWidth="4.5" className="svg-flow" />
            <polygon points="492,62 506,70 492,78" fill="#b45309" />

            <g transform="translate(510, 16)">
              <g className="svg-pulse">
                <rect width="130" height="108" rx="12" fill="#fef3c7" stroke="#b45309" strokeWidth="2.4" />
                <text x="65" y="38" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  GASTRIC LUMEN
                </text>
                <text x="65" y="70" textAnchor="middle" fill="#b45309" fontSize="24" fontWeight="800" fontFamily="Outfit, sans-serif">
                  HCl
                </text>
                <text x="65" y="94" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  pH = 0.8
                </text>
              </g>
            </g>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Chloride Slide 5: Clinical Pathology (Hyperchloremia, Hypochloremia & Urine Cl-)
 */
export function ChloridePathologyScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#be123c"
        stepLabel="01 / HYPERCHLOREMIA"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#881337" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            HYPERCHLOREMIA (ELEVATED PLASMA Cl⁻ &gt; 106 mEq/L)
          </text>

          <g transform="translate(22, 44)">
            <g className="svg-pulse">
              <rect width="166" height="134" rx="12" fill="#be123c" />
              <text x="83" y="42" textAnchor="middle" fill="#ffe4e6" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                PLASMA Cl⁻
              </text>
              <text x="83" y="78" textAnchor="middle" fill="#ffffff" fontSize="23" fontWeight="800" fontFamily="Outfit, sans-serif">
                &gt; 106
              </text>
              <text x="83" y="106" textAnchor="middle" fill="#ffe4e6" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                mEq / L
              </text>
            </g>
          </g>

          {[
            { x: 204, y: 44, title: 'Dehydration', sub: 'Hemoconcentration' },
            { x: 446, y: 44, title: 'Cushing Syndrome', sub: 'Mineralocorticoid Action' },
            { x: 204, y: 116, title: 'Severe Diarrhea', sub: 'HCO₃⁻ Loss → Cl⁻ Retained' },
            { x: 446, y: 116, title: 'Renal Tubular Acidosis', sub: 'Hyperchloremic Acidosis' },
          ].map((c) => (
            <g key={c.title} transform={`translate(${c.x}, ${c.y})`}>
              <rect width="230" height="60" rx="10" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
              <text x="115" y="26" textAnchor="middle" fill="#881337" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                {c.title}
              </text>
              <text x="115" y="47" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {c.sub}
              </text>
            </g>
          ))}
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#6d28d9"
        stepLabel="02 / HYPOCHLOREMIA"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#5b21b6" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            HYPOCHLOREMIA (DEPLETED PLASMA Cl⁻ &lt; 96 mEq/L)
          </text>

          <g transform="translate(22, 44)">
            <rect width="166" height="134" rx="12" fill="#6d28d9" />
            <text x="83" y="42" textAnchor="middle" fill="#ede9fe" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              PLASMA Cl⁻
            </text>
            <text x="83" y="78" textAnchor="middle" fill="#ffffff" fontSize="23" fontWeight="800" fontFamily="Outfit, sans-serif">
              &lt; 96
            </text>
            <text x="83" y="106" textAnchor="middle" fill="#ede9fe" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              mEq / L
            </text>
          </g>

          <g transform="translate(204, 44)">
            <rect width="472" height="46" rx="10" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />
            <text x="16" y="28" fill="#5b21b6" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Excessive Vomiting
            </text>
            <text x="456" y="28" textAnchor="end" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              HCl Loss → Hypochloremic Alkalosis
            </text>
          </g>

          <g transform="translate(204, 102)">
            <rect width="230" height="76" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="115" y="30" textAnchor="middle" fill="#0c4a6e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Excessive Sweating
            </text>
            <text x="115" y="54" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Dermal NaCl Depletion
            </text>
          </g>

          <g transform="translate(446, 102)">
            <rect width="230" height="76" rx="10" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="115" y="30" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Addison Disease
            </text>
            <text x="115" y="54" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Diminished Aldosterone
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / URINE Cl⁻ ASSAY"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            DIAGNOSTIC URINE CHLORIDE IN METABOLIC ALKALOSIS
          </text>

          <g transform="translate(22, 44)">
            <g className="svg-pulse">
              <rect width="318" height="136" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.4" />
              <rect x="24" y="16" width="270" height="36" rx="8" fill="#047857" />
              <text x="159" y="39" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Urine Cl⁻ &lt; 10 mmol/L
              </text>
              <text x="159" y="80" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                CHLORIDE RESPONSIVE
              </text>
              <text x="159" y="108" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                e.g., Prolonged Vomiting
              </text>
            </g>
          </g>

          <g transform="translate(360, 44)">
            <rect width="318" height="136" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2.4" />
            <rect x="24" y="16" width="270" height="36" rx="8" fill="#be123c" />
            <text x="159" y="39" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Urine Cl⁻ &gt; 10 mmol/L
            </text>
            <text x="159" y="80" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              CHLORIDE RESISTANT
            </text>
            <text x="159" y="108" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Aldosterone / Cushing Excess
            </text>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}
