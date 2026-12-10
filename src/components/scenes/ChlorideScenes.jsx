import React from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/**
 * Chloride Slide 1: Sources, Daily Balance & Zero-Excretion Conservation
 */
export function ChlorideBalanceScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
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
        <filter id="dropC1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Extracellular Cl- Pore & Parallel Na+ Homeostasis */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropC1)" />
          <text x="338" y="29" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            CHLORIDE (Cl-) &amp; SODIUM (Na+) PARALLEL EXTRACELLULAR HOMEOSTASIS
          </text>

          {/* Left: Transmembrane Cl- Channel Schematic */}
          <g transform="translate(22, 44)">
            <rect width="294" height="132" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            {/* Lipid bilayer strips */}
            <rect x="16" y="48" width="96" height="36" rx="6" fill="#dbeafe" stroke="#0369a1" strokeWidth="1.5" />
            <rect x="182" y="48" width="96" height="36" rx="6" fill="#dbeafe" stroke="#0369a1" strokeWidth="1.5" />
            {/* Protein pore */}
            <rect x="116" y="34" width="24" height="64" rx="10" fill="#0369a1" />
            <rect x="154" y="34" width="24" height="64" rx="10" fill="#0369a1" />
            <line x1="147" y1="18" x2="147" y2="114" stroke="#0284c7" strokeWidth="4" className="svg-flow" />
            <polygon points="140,108 147,122 154,108" fill="#0284c7" />
            <g transform="translate(147, 22)">
              <g className="svg-float">
                <circle r="14" fill="url(#clOrbC1)" />
                <text x="0" y="5" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Cl-
                </text>
              </g>
            </g>
            <g transform="translate(72, 24)">
              <g className="svg-pulse">
                <circle r="13" fill="url(#naOrbC1)" />
                <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Na+
                </text>
              </g>
            </g>
            <text x="58" y="114" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              PARALLEL PARTNER
            </text>
          </g>

          {/* Right: 3 Core Roles */}
          <g transform="translate(334, 44)">
            {[
              { y: 0, label: 'Fluid Homeostasis', sub: 'ECF Volume Regulation', bg: '#ffffff', stroke: '#0369a1', tc: '#0c4a6e' },
              { y: 46, label: 'Osmotic Pressure', sub: 'Major ECF Anion Balance', bg: '#fffbeb', stroke: '#b45309', tc: '#92400e' },
              { y: 92, label: 'Acid-Base Balance', sub: 'HCO3- / HCl Buffer Partner', bg: '#ecfdf5', stroke: '#047857', tc: '#065f46' },
            ].map((pill) => (
              <g key={pill.label} transform={`translate(0, ${pill.y})`}>
                <rect width="320" height="40" rx="10" fill={pill.bg} stroke={pill.stroke} strokeWidth="2" />
                <text x="16" y="25" fill={pill.tc} fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  {pill.label}
                </text>
                <text x="304" y="25" textAnchor="end" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {pill.sub}
                </text>
              </g>
            ))}
          </g>
        </g>
      </g>

      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#0369a1" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#0369a1"
          stepLabel="01 / OVERVIEW"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Dietary Sources (5-10 g/day) <-> Balance Scale <-> Kidney Loss (5-8 g/day) */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.8" filter="url(#dropC1)" />
          <text x="338" y="29" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            DIETARY NaCl INTAKE vs. RENAL THRESHOLD &amp; EXCRETION
          </text>

          {/* Intake Card */}
          <g transform="translate(20, 44)">
            <rect width="206" height="136" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="103" y="26" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              DIETARY INTAKE
            </text>
            <rect x="44" y="38" width="118" height="36" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="103" y="61" textAnchor="middle" fill="#78350f" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              NaCl: 5-10 g/d
            </text>
            <text x="103" y="96" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Table Salt &amp; Bread
            </text>
            <text x="103" y="116" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + Processed Foods
            </text>
          </g>

          {/* Center Balance Beam */}
          <g transform="translate(338, 114)">
            <line x1="0" y1="-44" x2="0" y2="48" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
            <rect x="-34" y="42" width="68" height="12" rx="6" fill="#0f172a" />
            <g className="svg-pendulum">
              <line x1="-76" y1="-34" x2="76" y2="-34" stroke="#0369a1" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="-72" cy="-10" r="14" fill="url(#naOrbC1)" />
              <text x="-72" y="-6" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Na+
              </text>
              <circle cx="72" cy="-10" r="14" fill="url(#clOrbC1)" />
              <text x="72" y="-6" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Cl-
              </text>
            </g>
            <text x="0" y="-54" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              BALANCE
            </text>
          </g>

          {/* Renal Output Card */}
          <g transform="translate(450, 44)">
            <rect width="206" height="136" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="103" y="26" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              RENAL EXCRETION
            </text>
            <rect x="38" y="38" width="130" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <text x="103" y="61" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Urine: 5-8 g/d
            </text>
            <text x="103" y="96" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Threshold: ~110 mEq/L
            </text>
            <text x="103" y="116" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Mirrors Na+ Output
            </text>
          </g>
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#b45309" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#b45309"
          stepLabel="02 / BALANCE"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Zero-Excretion Physiological Conservation */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropC1)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            STRICT PHYSIOLOGICAL CONSERVATION ON SODIUM-FREE DIET
          </text>

          <g transform="translate(24, 46)">
            <rect width="194" height="132" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2" />
            <text x="97" y="34" textAnchor="middle" fill="#065f46" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Na+-Free Diet
            </text>
            <text x="97" y="64" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Dietary NaCl -&gt; 0 g
            </text>
            <rect x="26" y="84" width="142" height="30" rx="8" fill="#d1fae5" stroke="#047857" strokeWidth="1.5" />
            <text x="97" y="104" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              MAXIMAL RETENTION
            </text>
          </g>

          <path d="M 226 112 L 296 112" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="290,102 308,112 290,122" fill="#047857" />

          <g transform="translate(314, 46)">
            <g className="svg-pulse">
              <rect width="338" height="132" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.5" />
              <text x="169" y="38" textAnchor="middle" fill="#be123c" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
                URINE Na+ = 0  |  URINE Cl- = 0
              </text>
              <text x="169" y="70" textAnchor="middle" fill="#881337" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Kidney shuts down Cl- loss completely
              </text>
              <text x="169" y="102" textAnchor="middle" fill="#be123c" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                OBLIGATORY Na+ / Cl- PARTNER LOCK
              </text>
            </g>
          </g>
        </g>

        <polyline points="734,567 804,567" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#047857" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#047857"
          stepLabel="03 / CONSERVATION"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Chloride Slide 2: Membrane Channels, CFTR Pathology & Coupled Reabsorption
 */
export function ChlorideTransportScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="dropC2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Passive Selective Ion Channels */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropC2)" />
          <text x="338" y="29" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            PASSIVE SELECTIVE ION CHANNELS (PROTEIN-CARRIER PORES)
          </text>

          <g transform="translate(24, 44)">
            <rect width="628" height="132" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            <text x="72" y="28" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              EXTRACELLULAR
            </text>
            <text x="72" y="114" textAnchor="middle" fill="#0c4a6e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              INTRACELLULAR
            </text>

            {/* Phospholipid Bilayer */}
            <rect x="20" y="48" width="166" height="36" rx="8" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
            <rect x="276" y="48" width="118" height="36" rx="8" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />

            {/* Selective Protein Pore */}
            <rect x="192" y="28" width="26" height="76" rx="10" fill="#0c4a6e" />
            <rect x="244" y="28" width="26" height="76" rx="10" fill="#0c4a6e" />
            <line x1="231" y1="14" x2="231" y2="116" stroke="#0284c7" strokeWidth="4.5" className="svg-flow" />
            <polygon points="223,108 231,124 239,108" fill="#0284c7" />
            <g transform="translate(231, 66)">
              <g className="svg-pulse">
                <circle r="13" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Cl-
                </text>
              </g>
            </g>

            {/* Mechanism Summary Box */}
            <rect x="412" y="18" width="198" height="96" rx="10" fill="#eff6ff" stroke="#0369a1" strokeWidth="1.8" />
            <text x="511" y="44" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Down Gradient Flow
            </text>
            <text x="511" y="68" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Protein Carrier Dependent
            </text>
            <text x="511" y="92" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Not Lipid Solubility
            </text>
          </g>
        </g>
      </g>

      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#0369a1" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#0369a1"
          stepLabel="01 / ION CHANNELS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): CFTR Channel & Cystic Fibrosis Point Mutation */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.8" filter="url(#dropC2)" />
          <text x="338" y="29" textAnchor="middle" fill="#9f1239" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            CFTR CHANNEL &amp; CYSTIC FIBROSIS POINT MUTATION
          </text>

          {/* Left: CFTR Helices Blockade */}
          <g transform="translate(24, 44)">
            <rect width="276" height="136" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
            {[46, 74, 152, 180].map((hx) => (
              <rect key={hx} x={hx} y="24" width="20" height="82" rx="8" fill="#0c4a6e" />
            ))}
            <line x1="123" y1="16" x2="123" y2="56" stroke="#be123c" strokeWidth="4" className="svg-flow" />
            <line x1="106" y1="54" x2="140" y2="82" stroke="#be123c" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="140" y1="54" x2="106" y2="82" stroke="#be123c" strokeWidth="5.5" strokeLinecap="round" />
            <text x="138" y="124" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              MUTANT CFTR: Cl- BLOCKED
            </text>
          </g>

          <path d="M 308 112 L 352 112" stroke="#be123c" strokeWidth="4.5" className="svg-flow" />
          <polygon points="348,104 362,112 348,120" fill="#be123c" />

          {/* Right: Pathology Consequence */}
          <g transform="translate(366, 44)">
            <g className="svg-pulse">
              <rect width="286" height="136" rx="12" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.5" />
              <text x="143" y="34" textAnchor="middle" fill="#881337" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                DEFECTIVE Cl- TRANSPORT
              </text>
              <text x="143" y="64" textAnchor="middle" fill="#9f1239" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                H2O shifts out of lungs &amp; pancreas
              </text>
              <rect x="24" y="84" width="238" height="34" rx="8" fill="#be123c" />
              <text x="143" y="106" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                THICK, FATAL MUCUS
              </text>
            </g>
          </g>
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#be123c" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#be123c" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#be123c"
          stepLabel="02 / CFTR PATHOLOGY"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Renal Proximal Tubules & Intestinal ORS Coupled Reabsorption */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropC2)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            RENAL &amp; INTESTINAL COUPLED REABSORPTION (Na+ + Cl- + H2O)
          </text>

          {/* Renal Tubule Card */}
          <g transform="translate(24, 46)">
            <rect width="306" height="134" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <text x="153" y="28" textAnchor="middle" fill="#065f46" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Kidneys (Proximal Tubules)
            </text>
            <rect x="26" y="42" width="114" height="32" rx="8" fill="#dbeafe" stroke="#0369a1" strokeWidth="1.8" />
            <text x="83" y="63" textAnchor="middle" fill="#0c4a6e" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Na+ + Cl-
            </text>
            <path d="M 148 58 L 178 58" stroke="#047857" strokeWidth="3.5" className="svg-flow" />
            <rect x="184" y="42" width="96" height="32" rx="8" fill="#d1fae5" stroke="#047857" strokeWidth="1.8" />
            <text x="232" y="63" textAnchor="middle" fill="#065f46" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + H2O
            </text>
            <text x="153" y="106" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Obligatory Water Osmolality Lock
            </text>
          </g>

          {/* Intestines ORS Card */}
          <g transform="translate(346, 46)">
            <rect width="306" height="134" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2.2" />
            <text x="153" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Intestines (Coupled Uptake)
            </text>
            <rect x="44" y="42" width="218" height="34" rx="8" fill="#eff6ff" stroke="#0284c7" strokeWidth="2" />
            <text x="153" y="64" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ORAL REHYDRATION (ORS)
            </text>
            <text x="153" y="106" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Replenishes Body NaCl &amp; Fluid
            </text>
          </g>
        </g>

        <polyline points="734,567 804,567" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#047857" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#047857"
          stepLabel="03 / REABSORPTION"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Chloride Slide 3: Normal Fluid Values (Plasma vs CSF) & Gibbs-Donnan Equilibrium
 */
export function ChlorideDonnanScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="dropC3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Blood Plasma vs CSF Specimen Tubes */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#f8fafc" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropC3)" />
          <text x="338" y="29" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            NORMAL CHLORIDE CONCENTRATION: PLASMA vs. CSF
          </text>

          {/* Plasma Tube Card */}
          <g transform="translate(24, 44)">
            <rect width="306" height="132" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.2" />
            <g transform="translate(36, 16)">
              <rect x="6" y="0" width="32" height="12" rx="3" fill="#881337" />
              <rect x="10" y="12" width="24" height="86" rx="12" fill="#ffffff" stroke="#881337" strokeWidth="2.5" />
              <rect x="12" y="46" width="20" height="50" rx="10" fill="#be123c" />
            </g>
            <text x="194" y="42" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Blood Plasma
            </text>
            <rect x="106" y="54" width="176" height="36" rx="8" fill="#be123c" />
            <text x="194" y="77" textAnchor="middle" fill="#ffffff" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              96 - 106 mEq/L
            </text>
            <text x="194" y="114" textAnchor="middle" fill="#9f1239" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Standard ECF Range
            </text>
          </g>

          {/* CSF Tube Card */}
          <g transform="translate(346, 44)">
            <rect width="306" height="132" rx="12" fill="#eff6ff" stroke="#0284c7" strokeWidth="2.2" />
            <g transform="translate(36, 16)">
              <rect x="6" y="0" width="32" height="12" rx="3" fill="#0c4a6e" />
              <rect x="10" y="12" width="24" height="86" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2.5" />
              <rect x="12" y="34" width="20" height="62" rx="10" fill="#0284c7" />
            </g>
            <text x="194" y="42" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Cerebrospinal Fluid
            </text>
            <rect x="106" y="54" width="176" height="36" rx="8" fill="#0284c7" />
            <text x="194" y="77" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ~125 mEq/L
            </text>
            <text x="194" y="114" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              HIGHEST IN BODY FLUIDS
            </text>
          </g>
        </g>
      </g>

      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#be123c" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#be123c" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#be123c"
          stepLabel="01 / NORMAL VALUES"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Non-Diffusible Protein Anion Asymmetry */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.8" filter="url(#dropC3)" />
          <text x="338" y="29" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            BLOOD-CSF MEMBRANE: NON-DIFFUSIBLE PROTEIN ANIONS
          </text>

          {/* Plasma Compartment (High Pr-) */}
          <g transform="translate(24, 46)">
            <rect width="290" height="132" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="145" y="26" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              PLASMA (High Protein Anions)
            </text>
            {[58, 120, 182, 238].map((px, i) => (
              <g key={px} transform={`translate(${px}, ${i % 2 === 0 ? 68 : 88})`}>
                <g className="svg-pulse">
                  <circle r="20" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
                  <text x="0" y="5" textAnchor="middle" fill="#78350f" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    Pr-
                  </text>
                </g>
              </g>
            ))}
            <text x="145" y="122" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CANNOT CROSS MEMBRANE
            </text>
          </g>

          {/* Membrane Divider */}
          <rect x="330" y="46" width="16" height="132" rx="8" fill="#0369a1" />

          {/* CSF Compartment (Minimal Pr-) */}
          <g transform="translate(362, 46)">
            <rect width="290" height="132" rx="12" fill="#eff6ff" stroke="#0369a1" strokeWidth="2" />
            <text x="145" y="26" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              CSF (Very Low Protein)
            </text>
            <text x="145" y="76" textAnchor="middle" fill="#475569" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Negligible Pr- Anions
            </text>
            <text x="145" y="114" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Requires Anion Replacement
            </text>
          </g>
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#b45309" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#b45309"
          stepLabel="02 / PROTEIN GAP"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Gibbs-Donnan Electrical Neutrality Compensation */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropC3)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            GIBBS-DONNAN EQUILIBRIUM: COMPENSATORY Cl- SHIFT INTO CSF
          </text>

          <g transform="translate(24, 46)">
            <rect width="268" height="132" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="134" y="28" textAnchor="middle" fill="#78350f" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Plasma Charge Balance
            </text>
            <text x="134" y="64" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              [Cations+] = [Cl-] + [Pr-]
            </text>
            <text x="134" y="102" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Net Charge = 0
            </text>
          </g>

          <path d="M 300 112 L 376 112" stroke="#0284c7" strokeWidth="5" className="svg-flow" />
          <polygon points="370,102 388,112 370,122" fill="#0284c7" />
          <text x="340" y="92" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            + Cl-
          </text>

          <g transform="translate(392, 46)">
            <g className="svg-pulse">
              <rect width="260" height="132" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.5" />
              <text x="130" y="28" textAnchor="middle" fill="#065f46" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                CSF Electrical Neutrality
              </text>
              <text x="130" y="64" textAnchor="middle" fill="#0284c7" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                [Cl-] -&gt; ~125 mEq/L
              </text>
              <text x="130" y="102" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Compensates Absent Pr-
              </text>
            </g>
          </g>
        </g>

        <polyline points="734,567 804,567" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#047857" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#047857"
          stepLabel="03 / DONNAN BALANCE"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Chloride Slide 4: Chloride Shift (Hamburger Effect) & Gastric HCl Secretion
 */
export function ChlorideFunctionsScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="dropC4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Tissue Chloride Shift (Hamburger Effect) */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.8" filter="url(#dropC4)" />
          <text x="338" y="29" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            PANEL A: THE CHLORIDE SHIFT (HAMBURGER EFFECT IN TISSUES)
          </text>

          <g transform="translate(24, 44)">
            <rect width="628" height="132" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
            {/* RBC Cell */}
            <rect x="130" y="14" width="356" height="104" rx="52" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.5" />
            <text x="308" y="42" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CO2 + H2O -&gt; H2CO3 (Carbonic Anhydrase)
            </text>
            <text x="308" y="70" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              H+ + HbO2 -&gt; HHb + O2 (to tissues)
            </text>
            <text x="308" y="96" textAnchor="middle" fill="#0369a1" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Band 3 AE1: HCO3- OUT  &lt;=&gt;  Cl- IN
            </text>

            {/* HCO3- Out */}
            <path d="M 136 46 L 46 46" stroke="#be123c" strokeWidth="4" className="svg-flow" />
            <polygon points="52,39 38,46 52,53" fill="#be123c" />
            <text x="78" y="34" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              HCO3- OUT
            </text>

            {/* Cl- In */}
            <path d="M 38 88 L 128 88" stroke="#0284c7" strokeWidth="4" className="svg-flow" />
            <polygon points="122,81 136,88 122,95" fill="#0284c7" />
            <text x="78" y="110" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cl- IN
            </text>

            {/* Tissue CO2 In */}
            <path d="M 592 66 L 494 66" stroke="#475569" strokeWidth="3.5" className="svg-flow" />
            <polygon points="500,59 486,66 500,73" fill="#475569" />
            <text x="556" y="50" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Tissue CO2
            </text>
          </g>
        </g>
      </g>

      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#be123c" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#be123c" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#be123c"
          stepLabel="01 / CHLORIDE SHIFT"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Venous RBC Bulge & Pulmonary Reversal */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropC4)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            VENOUS RBC SWELLING &amp; REVERSAL IN LUNGS
          </text>

          <g transform="translate(24, 46)">
            <rect width="276" height="132" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
            <text x="138" y="28" textAnchor="middle" fill="#881337" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Venous Blood RBCs
            </text>
            <g transform="translate(138, 72)">
              <g className="svg-pulse">
                <ellipse rx="74" ry="26" fill="#fecdd3" stroke="#be123c" strokeWidth="2.5" />
                <text x="0" y="5" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  High Cl- + H2O Bulge
                </text>
              </g>
            </g>
            <text x="138" y="120" textAnchor="middle" fill="#be123c" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Slightly Bulged Hematocrit
            </text>
          </g>

          <path d="M 308 112 L 368 112" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="362,102 380,112 362,122" fill="#047857" />

          <g transform="translate(384, 46)">
            <rect width="268" height="132" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <text x="134" y="28" textAnchor="middle" fill="#065f46" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Lungs (Reverse Shift)
            </text>
            <rect x="24" y="44" width="220" height="36" rx="8" fill="#d1fae5" stroke="#047857" strokeWidth="1.8" />
            <text x="134" y="67" textAnchor="middle" fill="#065f46" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cl- OUT  &lt;=&gt;  HCO3- IN
            </text>
            <text x="134" y="108" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CO2 Expelled by Alveoli
            </text>
          </g>
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#047857" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#047857"
          stepLabel="02 / LUNG REVERSAL"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Gastric Parietal Cell HCl Secretion (pH 0.8) */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.8" filter="url(#dropC4)" />
          <text x="338" y="29" textAnchor="middle" fill="#5b21b6" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            PANEL B: GASTRIC PARIETAL CELL HCl SECRETION (pH 0.8)
          </text>

          <g transform="translate(24, 46)">
            <rect width="628" height="134" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />

            {/* Blood Side */}
            <rect x="14" y="16" width="110" height="102" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
            <text x="69" y="38" textAnchor="middle" fill="#991b1b" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              BLOOD
            </text>
            <text x="69" y="64" textAnchor="middle" fill="#5b21b6" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              &lt;- HCO3-
            </text>
            <text x="69" y="92" textAnchor="middle" fill="#0284c7" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cl- -&gt;
            </text>

            {/* Parietal Cell Body */}
            <rect x="140" y="16" width="290" height="102" rx="12" fill="#eff6ff" stroke="#0369a1" strokeWidth="2" />
            <text x="285" y="42" textAnchor="middle" fill="#0c4a6e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              H2O + CO2 -&gt; H+ + HCO3-
            </text>
            <text x="285" y="68" textAnchor="middle" fill="#6d28d9" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Apical H+/K+ ATPase -&gt; H+
            </text>
            <text x="285" y="94" textAnchor="middle" fill="#0284c7" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Apical Cl- Channel -&gt; Cl-
            </text>

            {/* Lumen HCl Output */}
            <path d="M 434 66 L 478 66" stroke="#b45309" strokeWidth="4.5" className="svg-flow" />
            <polygon points="474,58 488,66 474,74" fill="#b45309" />

            <g transform="translate(492, 16)">
              <g className="svg-pulse">
                <rect width="122" height="102" rx="12" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
                <text x="61" y="38" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  GASTRIC LUMEN
                </text>
                <text x="61" y="68" textAnchor="middle" fill="#b45309" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
                  HCl
                </text>
                <text x="61" y="90" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  pH = 0.8
                </text>
              </g>
            </g>
          </g>
        </g>

        <polyline points="734,567 804,567" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#6d28d9"
          stepLabel="03 / GASTRIC HCl"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Chloride Slide 5: Clinical Pathology (Hyperchloremia, Hypochloremia & Urine Cl-)
 */
export function ChloridePathologyScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="dropC5" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Hyperchloremia (> 106 mEq/L) */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.8" filter="url(#dropC5)" />
          <text x="338" y="29" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            HYPERCHLOREMIA (ELEVATED PLASMA Cl- &gt; 106 mEq/L)
          </text>

          <g transform="translate(24, 46)">
            <g className="svg-pulse">
              <rect width="164" height="128" rx="12" fill="#be123c" />
              <text x="82" y="42" textAnchor="middle" fill="#ffe4e6" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                PLASMA Cl-
              </text>
              <text x="82" y="76" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
                &gt; 106
              </text>
              <text x="82" y="102" textAnchor="middle" fill="#ffe4e6" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                mEq / L
              </text>
            </g>
          </g>

          {[
            { x: 204, y: 46, title: 'Dehydration', sub: 'Hemoconcentration' },
            { x: 434, y: 46, title: 'Cushing Syndrome', sub: 'Mineralocorticoid Action' },
            { x: 204, y: 114, title: 'Severe Diarrhea', sub: 'HCO3- Loss -> Cl- Retained' },
            { x: 434, y: 114, title: 'Renal Tubular Acidosis', sub: 'Hyperchloremic Acidosis' },
          ].map((c) => (
            <g key={c.title} transform={`translate(${c.x}, ${c.y})`}>
              <rect width="218" height="58" rx="10" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
              <text x="109" y="25" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                {c.title}
              </text>
              <text x="109" y="45" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {c.sub}
              </text>
            </g>
          ))}
        </g>
      </g>

      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#be123c" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#be123c" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#be123c"
          stepLabel="01 / HYPERCHLOREMIA"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Hypochloremia (< 96 mEq/L) */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.8" filter="url(#dropC5)" />
          <text x="338" y="29" textAnchor="middle" fill="#5b21b6" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            HYPOCHLOREMIA (DEPLETED PLASMA Cl- &lt; 96 mEq/L)
          </text>

          <g transform="translate(24, 46)">
            <rect width="164" height="132" rx="12" fill="#6d28d9" />
            <text x="82" y="42" textAnchor="middle" fill="#ede9fe" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              PLASMA Cl-
            </text>
            <text x="82" y="78" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
              &lt; 96
            </text>
            <text x="82" y="104" textAnchor="middle" fill="#ede9fe" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              mEq / L
            </text>
          </g>

          <g transform="translate(204, 46)">
            <rect width="448" height="44" rx="10" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />
            <text x="16" y="27" fill="#5b21b6" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Excessive Vomiting
            </text>
            <text x="432" y="27" textAnchor="end" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              HCl Loss -&gt; Hypochloremic Alkalosis
            </text>
          </g>

          <g transform="translate(204, 102)">
            <rect width="218" height="76" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="109" y="30" textAnchor="middle" fill="#0c4a6e" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Excessive Sweating
            </text>
            <text x="109" y="54" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Dermal NaCl Depletion
            </text>
          </g>

          <g transform="translate(434, 102)">
            <rect width="218" height="76" rx="10" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="109" y="30" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Addison Disease
            </text>
            <text x="109" y="54" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Diminished Aldosterone
            </text>
          </g>
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#6d28d9"
          stepLabel="02 / HYPOCHLOREMIA"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Urine Chloride Marker in Metabolic Alkalosis */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropC5)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            DIAGNOSTIC URINE CHLORIDE IN METABOLIC ALKALOSIS
          </text>

          <g transform="translate(24, 46)">
            <g className="svg-pulse">
              <rect width="306" height="134" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.5" />
              <rect x="24" y="16" width="258" height="36" rx="8" fill="#047857" />
              <text x="153" y="39" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Urine Cl- &lt; 10 mmol/L
              </text>
              <text x="153" y="78" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                CHLORIDE RESPONSIVE
              </text>
              <text x="153" y="106" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                e.g., Prolonged Vomiting
              </text>
            </g>
          </g>

          <g transform="translate(346, 46)">
            <rect width="306" height="134" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2.5" />
            <rect x="24" y="16" width="258" height="36" rx="8" fill="#be123c" />
            <text x="153" y="39" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Urine Cl- &gt; 10 mmol/L
            </text>
            <text x="153" y="78" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              CHLORIDE RESISTANT
            </text>
            <text x="153" y="106" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Aldosterone / Cushing Excess
            </text>
          </g>
        </g>

        <polyline points="734,567 804,567" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#047857" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#047857"
          stepLabel="03 / URINE Cl- ASSAY"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}
