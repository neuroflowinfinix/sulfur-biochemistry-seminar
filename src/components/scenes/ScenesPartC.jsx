import React, { useState } from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/** Slide 11: S-Adenosyl Methionine (SAM) Universal Methyl Donor & Transmethylation Cycle */
export function SamCycleScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="samCore11" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <filter id="drop11" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Left Zone: Oversized SAM Activation + Transmethylation Cascade */}
      <g transform="translate(64, 46)">
        <rect width="676" height="598" rx="22" fill="#f8fafc" stroke="#b45309" strokeWidth="3" filter="url(#drop11)" />
        <text x="338" y="46" textAnchor="middle" fill="#92400e" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
          S-ADENOSYL METHIONINE (SAM) CYCLE
        </text>

        {/* Top Input Reaction: L-Methionine + ATP -> SAM */}
        <g transform="translate(46, 76)">
          <rect width="178" height="72" rx="14" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.5" />
          <text x="89" y="34" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            L-Methionine
          </text>
          <text x="89" y="56" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -S - CH3 Thioether
          </text>

          <text x="206" y="44" textAnchor="middle" fill="#475569" fontSize="26" fontWeight="800">
            +
          </text>

          <rect x="234" width="124" height="72" rx="14" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <text x="296" y="34" textAnchor="middle" fill="#92400e" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
            ATP
          </text>
          <text x="296" y="56" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Adenosyl Donor
          </text>

          {/* MAT Enzyme Arrow */}
          <path d="M 366 36 L 444 36" stroke="#b45309" strokeWidth="4" className="svg-flow" />
          <polygon points="440,26 458,36 440,46" fill="#b45309" />
          <text x="408" y="20" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            MAT
          </text>

          <rect x="456" width="136" height="72" rx="14" fill="#d1fae5" stroke="#047857" strokeWidth="2.5" />
          <text x="524" y="34" textAnchor="middle" fill="#065f46" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
            PPi + Pi
          </text>
          <text x="524" y="56" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Energy Cleave
          </text>
        </g>

        {/* Central Energized SAM Sulfonium Hub */}
        <g transform="translate(338, 286)">
          <g className="svg-float">
            <circle r="92" fill="#fffbeb" stroke="#b45309" strokeWidth="3.5" strokeDasharray="8 5" />
            <circle r="68" fill="url(#samCore11)" stroke="#78350f" strokeWidth="2.5" />
            <text x="0" y="-10" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="800" fontFamily="Outfit, sans-serif">
              SAM
            </text>
            <text x="0" y="16" textAnchor="middle" fill="#fef3c7" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Ad - S+ - CH3
            </text>
            <text x="0" y="38" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Universal Donor
            </text>

            {/* Reactive -CH3 Methyl Spark Orb */}
            <g transform="translate(96, -56)">
              <g className="svg-spark">
                <circle r="28" fill="#d1fae5" stroke="#047857" strokeWidth="3" />
                <text x="0" y="6" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  -CH3
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* Beat 1: Four Transmethylation Output Targets */}
        <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
          {[
            { x: 46, y: 422, title: 'DNA & Epigenetic Methylation', sub: 'Gene Expression Control', stroke: '#0369a1', bg: '#eff6ff', tc: '#0c4a6e' },
            { x: 356, y: 422, title: 'Norepinephrine -> Epinephrine', sub: 'Adrenal Medulla Synthesis', stroke: '#b45309', bg: '#fffbeb', tc: '#92400e' },
            { x: 46, y: 504, title: 'Guanidoacetate -> Creatine', sub: 'Muscle Phosphagen Fuel', stroke: '#047857', bg: '#ecfdf5', tc: '#065f46' },
            { x: 356, y: 504, title: 'Phosphatidylcholine', sub: 'Membrane & Bile Lecithin', stroke: '#6d28d9', bg: '#f5f3ff', tc: '#5b21b6' },
          ].map((card) => (
            <g key={card.title} transform={`translate(${card.x}, ${card.y})`}>
              <rect width="274" height="68" rx="12" fill={card.bg} stroke={card.stroke} strokeWidth="2" />
              <text x="137" y="29" textAnchor="middle" fill={card.tc} fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                {card.title}
              </text>
              <text x="137" y="51" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {card.sub}
              </text>
            </g>
          ))}
          <path d="M 338 380 L 182 418 M 338 380 L 492 418" stroke="#047857" strokeWidth="3" strokeDasharray="6 4" className="svg-flow" />
        </g>
      </g>

      {/* Right Zone: Spacious Callouts */}
      <g className="svg-pop">
        <polyline points="742,198 820,198" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="198" r="5.5" fill="#b45309" />
        <DiagramCallout
          x={822}
          y={94}
          w={550}
          h={210}
          accent="#b45309"
          stepLabel="01 / ACTIVATION"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="742,468 820,468" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="468" r="5.5" fill="#047857" />
        <DiagramCallout
          x={822}
          y={364}
          w={550}
          h={216}
          accent="#047857"
          stepLabel="02 / TARGETS"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>
    </svg>
  );
}

/** Slide 12: Phosphoadenosine Phosphosulfate (PAPS) — Sole Active Sulfate Donor & Hepatic Detoxification */
export function PapsDetoxScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="drop12" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      {/* Left Zone: Three Vertically Stacked Pathway Stages Matching the 3 Right Callouts */}
      <g>
        {/* Stage 1 (Beat 0): Gut Phenols, Indoles & GAG Precursors */}
        <g transform="translate(64, 52)">
          <g className="svg-pop">
          <rect width="676" height="178" rx="20" fill="#fef2f2" stroke="#dc2626" strokeWidth="3" filter="url(#drop12)" />
          <text x="338" y="38" textAnchor="middle" fill="#991b1b" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
            STAGE 1: TOXIC XENOBIOTICS & MATRIX ACCEPTORS
          </text>

          <g transform="translate(36, 56)">
            <rect width="286" height="98" rx="14" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            <text x="143" y="32" textAnchor="middle" fill="#dc2626" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Gut Phenols & Indoles
            </text>
            <text x="143" y="56" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Bacterial Tryptophan Putrefaction
            </text>
            <text x="143" y="78" textAnchor="middle" fill="#991b1b" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Portal Vein -&gt; Hepatocytes
            </text>
          </g>

          <g transform="translate(354, 56)">
            <rect width="286" height="98" rx="14" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="143" y="32" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              GAG Matrix Precursors
            </text>
            <text x="143" y="56" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Chondroitin & Heparan Chains
            </text>
            <text x="143" y="78" textAnchor="middle" fill="#0c4a6e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Require Sulfated Esterification
            </text>
          </g>
          </g>
        </g>

        {/* Stage 2 (Beat 1): PAPS Sole Sulfate Donor Engine */}
        <g transform="translate(64, 248)">
          <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
          <rect width="676" height="178" rx="20" fill="#fffbeb" stroke="#b45309" strokeWidth="3.5" filter="url(#drop12)" />
          <text x="338" y="38" textAnchor="middle" fill="#92400e" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
            STAGE 2: HEPATIC PAPS — THE SOLE SULFATE DONOR
          </text>

          <g transform="translate(30, 56)">
            <rect width="176" height="96" rx="14" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="88" y="36" textAnchor="middle" fill="#92400e" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ATP + SO4(2-)
            </text>
            <text x="88" y="62" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              ATP Sulfurylase
            </text>
            <text x="88" y="82" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Inorganic Input
            </text>

            <path d="M 184 48 L 224 48" stroke="#b45309" strokeWidth="4" className="svg-flow" />
            <polygon points="220,40 236,48 220,56" fill="#b45309" />

            <rect x="240" width="128" height="96" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
            <text x="304" y="42" textAnchor="middle" fill="#92400e" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
              APS
            </text>
            <text x="304" y="68" textAnchor="middle" fill="#78350f" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + ATP Kinase
            </text>

            <path d="M 374 48 L 414 48" stroke="#b45309" strokeWidth="4" className="svg-flow" />
            <polygon points="410,40 426,48 410,56" fill="#b45309" />

            <rect x="430" width="186" height="96" rx="14" fill="#b45309" stroke="#78350f" strokeWidth="2.5" className="svg-pulse" />
            <text x="523" y="40" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800" fontFamily="Outfit, sans-serif">
              PAPS
            </text>
            <text x="523" y="64" textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Active SO4(2-) Donor
            </text>
            <text x="523" y="84" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              100% Exclusive Source
            </text>
          </g>
          </g>
        </g>

        {/* Stage 3 (Beat 2): Indoxyl Sulfate & GAG Safe Renal Output */}
        <g transform="translate(64, 446)">
          <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
          <rect width="676" height="178" rx="20" fill="#ecfdf5" stroke="#047857" strokeWidth="3" filter="url(#drop12)" />
          <text x="338" y="38" textAnchor="middle" fill="#065f46" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
            STAGE 3: WATER-SOLUBLE CONJUGATE CLEARANCE
          </text>

          <g transform="translate(36, 56)">
            <rect width="290" height="98" rx="14" fill="#ffffff" stroke="#047857" strokeWidth="2.5" />
            <text x="145" y="34" textAnchor="middle" fill="#065f46" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              Indoxyl Sulfate
            </text>
            <text x="145" y="58" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Detoxified Ethereal Sulfate
            </text>
            <text x="145" y="80" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Hydrophilic -&gt; Safe Urine Clearance
            </text>
          </g>

          <g transform="translate(350, 56)">
            <rect width="290" height="98" rx="14" fill="#ffffff" stroke="#0369a1" strokeWidth="2.5" />
            <text x="145" y="34" textAnchor="middle" fill="#0c4a6e" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              Sulfated GAGs & Steroids
            </text>
            <text x="145" y="58" textAnchor="middle" fill="#0369a1" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Sulfotransferase Transfer
            </text>
            <text x="145" y="80" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Cartilage Matrix & Steroid Export
            </text>
          </g>
          </g>
        </g>
      </g>

      {/* Right Zone: Three Non-Overlapping Callouts */}
      <g className="svg-pop">
        <polyline points="742,140 818,140" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="140" r="5.5" fill="#dc2626" />
        <DiagramCallout
          x={820}
          y={52}
          w={552}
          h={178}
          accent="#dc2626"
          stepLabel="01 / ACCEPTORS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="742,338 818,338" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="338" r="5.5" fill="#b45309" />
        <DiagramCallout
          x={820}
          y={248}
          w={552}
          h={178}
          accent="#b45309"
          stepLabel="02 / PAPS MONOPOLY"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <polyline points="742,534 818,534" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="534" r="5.5" fill="#047857" />
        <DiagramCallout
          x={820}
          y={446}
          w={552}
          h={178}
          accent="#047857"
          stepLabel="03 / CLEARANCE"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/** Slide 13: Hepatic Oxidation to Urinary Sulfate (SO4) & 80% / 10% / 10% Daily Excretion */
export function ExcretionFlowScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="drop13" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Top Left Card (Beat 0): Liver Oxidation -> Renal Filtration Flow */}
      <g transform="translate(64, 48)">
        <g className="svg-pop">
        <rect width="676" height="270" rx="22" fill="#f8fafc" stroke="#dc2626" strokeWidth="3" filter="url(#drop13)" />
        <text x="338" y="42" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
          HEPATIC OXIDATION -&gt; RENAL SULFATE FILTRATION
        </text>

        {/* Liver Node */}
        <g transform="translate(42, 74)">
          <path
            d="M 16 42 C 26 8, 128 0, 174 28 C 194 40, 176 92, 114 106 C 58 118, 10 92, 16 42 Z"
            fill="#fee2e2"
            stroke="#dc2626"
            strokeWidth="3"
          />
          <text x="96" y="54" textAnchor="middle" fill="#991b1b" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            LIVER
          </text>
          <text x="96" y="76" textAnchor="middle" fill="#b91c1c" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S -&gt; SO4(2-)
          </text>
          <text x="96" y="138" textAnchor="middle" fill="#991b1b" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Hepatocyte Oxidation
          </text>
        </g>

        {/* Vascular Conduit Flow */}
        <path d="M 244 128 L 414 128" stroke="#b45309" strokeWidth="6" strokeDasharray="10 6" className="svg-flow" />
        <polygon points="408,118 426,128 408,138" fill="#b45309" />
        <rect x="272" y="90" width="124" height="28" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
        <text x="334" y="109" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          Plasma SO4(2-)
        </text>

        {/* Kidney + Daily Output Gauge */}
        <g transform="translate(444, 68)">
          <path
            d="M 52 16 C 14 16, 4 64, 24 94 C 42 120, 86 122, 100 94 C 110 74, 88 68, 86 52 C 84 36, 94 16, 52 16 Z"
            fill="#e0f2fe"
            stroke="#0369a1"
            strokeWidth="3"
          />
          <text x="58" y="66" textAnchor="middle" fill="#0c4a6e" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            KIDNEY
          </text>
          <rect x="-10" y="128" width="194" height="36" rx="8" fill="#0369a1" />
          <text x="87" y="151" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ~1.0 g S / day
          </text>
        </g>
        </g>
      </g>

      {/* Bottom Left Card (Beat 1): 80% / 10% / 10% Fractional Output Bar Chart */}
      <g transform="translate(64, 344)">
        <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <rect width="676" height="296" rx="22" fill="#f8fafc" stroke="#0369a1" strokeWidth="3" filter="url(#drop13)" />
        <text x="338" y="42" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
          URINARY SULFUR DISTRIBUTION (~1.0 g/day TOTAL)
        </text>

        {/* Proportional 100% Bar */}
        <g transform="translate(46, 68)">
          <rect width="467" height="58" rx="8" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5" />
          <text x="233" y="36" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
            80% INORGANIC (~0.8 g/d)
          </text>

          <rect x="467" width="58" height="58" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2.5" />
          <text x="496" y="35" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            10%
          </text>

          <rect x="525" width="59" height="58" rx="8" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2.5" />
          <text x="554" y="35" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            10%
          </text>
        </g>

        {/* Detailed Legend Cards */}
        {[
          { x: 40, w: 192, title: '80% INORGANIC', sub: '~0.8 g/d SO4(2-)', note: 'Tracks protein diet', bg: '#fffbeb', stroke: '#b45309', tc: '#92400e' },
          { x: 242, w: 192, title: '10% ETHEREAL', sub: '~0.1 g/d R-O-SO3H', note: 'PAPS phenol/indoxyl', bg: '#eff6ff', stroke: '#0369a1', tc: '#0c4a6e' },
          { x: 444, w: 192, title: '10% NEUTRAL', sub: '~0.1 g/d Unoxidized', note: 'Cys, SCN-, Urochrome', bg: '#f5f3ff', stroke: '#6d28d9', tc: '#5b21b6' },
        ].map((item) => (
          <g key={item.title} transform={`translate(${item.x}, 152)`}>
            <rect width={item.w} height="114" rx="14" fill={item.bg} stroke={item.stroke} strokeWidth="2" />
            <text x={item.w / 2} y="30" textAnchor="middle" fill={item.tc} fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              {item.title}
            </text>
            <text x={item.w / 2} y="58" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {item.sub}
            </text>
            <text x={item.w / 2} y="86" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {item.note}
            </text>
          </g>
        ))}
        </g>
      </g>

      {/* Right Zone: Spacious Callouts */}
      <g className="svg-pop">
        <polyline points="742,182 820,182" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="182" r="5.5" fill="#dc2626" />
        <DiagramCallout
          x={822}
          y={76}
          w={550}
          h={214}
          accent="#dc2626"
          stepLabel="01 / EXCRETION"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="742,486 820,486" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="486" r="5.5" fill="#0369a1" />
        <DiagramCallout
          x={822}
          y={380}
          w={550}
          h={216}
          accent="#0369a1"
          stepLabel="02 / FRACTIONS"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>
    </svg>
  );
}

/** Slide 14: Clinical Diagnostic Urinary Sulfur Fractionation Lab (BaCl2, HCl Boil, Jaundice/Amino Acidurias) */
export function DiagnosticLabScene({ beat, beats }) {
  const [tubeInspect, setTubeInspect] = useState([false, false, false]);
  const toggleTube = (idx, e) => {
    e.stopPropagation();
    setTubeInspect((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const t1Active = beat >= 1 || tubeInspect[0];
  const t2Active = beat >= 2 || tubeInspect[1];
  const t3Active = beat >= 3 || tubeInspect[2];

  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="glass14" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
          <stop offset="50%" stopColor="rgba(224,242,254,0.3)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.8)" />
        </linearGradient>
        <filter id="drop14" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Top Left Zone (x: 66..776, y: 40..428): Clinical Bench & Three Interactive Test Tubes */}
      <g transform="translate(66, 40)">
        <rect width="710" height="388" rx="22" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" filter="url(#drop14)" />
        <text x="360" y="36" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
          CLINICAL BENCH: THREE URINARY FRACTIONS (CLICK TUBES TO TEST)
        </text>

        {/* Brushed Stainless Rack Support Rail Positioned Behind Tube Collars */}
        <rect x="44" y="172" width="632" height="16" rx="5" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />

        {/* Tube 1: Inorganic Sulfate (80%) + Direct BaCl2 White BaSO4 Ppt */}
        <g transform="translate(94, 72)" style={{ cursor: 'pointer' }} onClick={(e) => toggleTube(0, e)}>
          <text x="58" y="-4" textAnchor="middle" fill="#b45309" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            1. INORGANIC (80%)
          </text>
          <rect x="24" y="42" width="68" height="166" rx="34" fill="url(#glass14)" stroke="#475569" strokeWidth="3" />
          <path d="M 26 112 L 90 112 L 90 174 Q 58 206 26 174 Z" fill="#fef3c7" opacity="0.92" />

          {t1Active && (
            <g className="beat-stage visible">
              <rect x="6" y="10" width="104" height="24" rx="6" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
              <text x="58" y="26" textAnchor="middle" fill="#0c4a6e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                + Direct BaCl2
              </text>
              <circle cx="58" cy="64" r="4.5" fill="#0284c7" className="svg-drip" />
              {/* Snow-White BaSO4 Precipitate Sediment */}
              <path d="M 28 166 Q 58 156 88 166 L 88 176 Q 58 204 28 176 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
              {[42, 58, 72, 50, 66].map((cx, i) => (
                <circle key={cx} cx={cx} cy={130 + i * 7} r="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
              ))}
              <rect x="-8" y="260" width="132" height="26" rx="6" fill="#fffbeb" stroke="#b45309" strokeWidth="1.5" />
              <text x="58" y="277" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                White BaSO4 Ppt
              </text>
            </g>
          )}
        </g>

        {/* Tube 2: Ethereal Sulfate (10%) + Boil HCl + BaCl2 */}
        <g transform="translate(302, 72)" style={{ cursor: 'pointer' }} onClick={(e) => toggleTube(1, e)}>
          <text x="58" y="-4" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            2. ETHEREAL (10%)
          </text>
          <rect x="24" y="42" width="68" height="166" rx="34" fill="url(#glass14)" stroke="#475569" strokeWidth="3" />
          <path d="M 26 112 L 90 112 L 90 174 Q 58 206 26 174 Z" fill="#dbeafe" opacity="0.92" />

          {t2Active && (
            <g className="beat-stage visible">
              <rect x="-4" y="10" width="124" height="24" rx="6" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
              <text x="58" y="26" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Boil HCl + BaCl2
              </text>
              {/* Flame Safely Below Tube Tip & Above Result Pill */}
              <path d="M 46 244 Q 58 214 70 244 Q 58 254 46 244 Z" fill="#ef4444" className="svg-flame" />
              <path d="M 28 168 Q 58 160 88 168 L 88 176 Q 58 204 28 176 Z" fill="#ffffff" stroke="#0369a1" strokeWidth="1.5" />
              <rect x="-14" y="260" width="144" height="26" rx="6" fill="#eff6ff" stroke="#0369a1" strokeWidth="1.5" />
              <text x="58" y="277" textAnchor="middle" fill="#0c4a6e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Stasis Indoxyl Spike
              </text>
            </g>
          )}
        </g>

        {/* Tube 3: Neutral Sulfur (10%) — Obstructive Jaundice & Amino Acidurias */}
        <g transform="translate(510, 72)" style={{ cursor: 'pointer' }} onClick={(e) => toggleTube(2, e)}>
          <text x="58" y="-4" textAnchor="middle" fill="#6d28d9" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            3. NEUTRAL (10%)
          </text>
          <rect x="24" y="42" width="68" height="166" rx="34" fill="url(#glass14)" stroke="#475569" strokeWidth="3" />
          <path d="M 26 112 L 90 112 L 90 174 Q 58 206 26 174 Z" fill={t3Active ? '#ddd6fe' : '#f3e8ff'} opacity="0.92" />

          {t3Active && (
            <g className="beat-stage visible">
              <rect x="0" y="10" width="116" height="24" rx="6" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="1.5" />
              <text x="58" y="26" textAnchor="middle" fill="#5b21b6" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Un-oxidized S
              </text>
              {/* Amber Jaundice / Crystal Markers */}
              <polygon points="58,130 70,148 58,166 46,148" fill="#f59e0b" stroke="#78350f" strokeWidth="2" className="svg-spark" />
              <rect x="-18" y="260" width="152" height="26" rx="6" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
              <text x="58" y="277" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Jaundice / Cys-uria
              </text>
            </g>
          )}
        </g>
      </g>

      {/* Bottom Left Callout (x: 66..776, y: 454..640): Beat 0 Bench Overview */}
      <g className="svg-pop">
        <polyline points="421,428 421,452" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="421" cy="428" r="5" fill="#0f172a" />
        <DiagramCallout
          x={66}
          y={454}
          w={710}
          h={186}
          accent="#0f172a"
          stepLabel="01 / ASSAY SETUP"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Right Column Stacked Callouts for Beats 1, 2, 3 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="776,133 806,133" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="776" cy="133" r="5" fill="#b45309" />
        <DiagramCallout
          x={808}
          y={40}
          w={564}
          h={186}
          accent="#b45309"
          stepLabel="02 / INORGANIC"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <polyline points="776,342 806,342" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="776" cy="342" r="5" fill="#0369a1" />
        <DiagramCallout
          x={808}
          y={246}
          w={564}
          h={192}
          accent="#0369a1"
          stepLabel="03 / ETHEREAL"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>

      <g className={`beat-stage ${beat >= 3 ? 'visible' : 'hidden'}`}>
        <polyline points="776,548 806,548" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="776" cy="548" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={808}
          y={454}
          w={564}
          h={188}
          accent="#6d28d9"
          stepLabel="04 / NEUTRAL"
          title={beats[3].title}
          body={beats[3].body}
          active={beat === 3}
        />
      </g>
    </svg>
  );
}

/** Slide 15: Integrated Sulfur Homeostatic Loop & Seminar Archive Synthesis */
export function SynthesisTheaterScene({ beat, beats, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="synthCore15" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <filter id="drop15" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Left Zone: Full Integrated Sulfur Loop Diagram */}
      <g transform="translate(64, 44)">
        <rect width="676" height="524" rx="22" fill="#f8fafc" stroke="#0369a1" strokeWidth="3" filter="url(#drop15)" />
        <text x="338" y="44" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
          ELEMENT 16 BIOCHEMICAL HOMEOSTATIC CIRCUIT
        </text>

        <g transform="translate(338, 286)">
          {/* Outer Rotating Metabolism Ring */}
          <circle r="196" fill="none" stroke="rgba(3, 105, 161, 0.28)" strokeWidth="4" strokeDasharray="10 8" className="svg-spin-slow" />
          <circle r="134" fill="none" stroke="rgba(180, 83, 9, 0.3)" strokeWidth="3" strokeDasharray="6 6" className="svg-spin-rev" />

          {/* Center Sulfur Element Hub */}
          <g className="svg-float">
            <circle r="66" fill="url(#synthCore15)" stroke="#78350f" strokeWidth="3" />
            <text x="0" y="-8" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="800" fontFamily="Outfit, sans-serif">
              16 S
            </text>
            <text x="0" y="18" textAnchor="middle" fill="#fef3c7" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ~1% Protein Wt
            </text>
          </g>

          {/* Node Top (Beat 0): Dietary Organic Amino Acids */}
          <g transform="translate(0, -190)">
            <g className="svg-pop">
              <rect x="-126" y="-32" width="252" height="64" rx="14" fill="#ecfdf5" stroke="#047857" strokeWidth="2.5" />
              <text x="0" y="-2" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                Cysteine & Methionine
              </text>
              <text x="0" y="20" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Exclusive Organic Intake
              </text>
            </g>
          </g>

          {/* Node Right (Beat 0): Covalent Architecture */}
          <g transform="translate(194, 0)">
            <g className="svg-pop">
              <rect x="-106" y="-36" width="212" height="72" rx="14" fill="#fffbeb" stroke="#b45309" strokeWidth="2.5" />
              <text x="0" y="-4" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Insulin, IgG & Keratin
              </text>
              <text x="0" y="18" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                -S-S- & Chondroitin SO4
              </text>
            </g>
          </g>

          {/* Node Bottom (Beat 1): Catalysis, Redox & Detox */}
          <g transform="translate(0, 188)">
            <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
              <rect x="-148" y="-34" width="296" height="68" rx="14" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.5" />
              <text x="0" y="-2" textAnchor="middle" fill="#0c4a6e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                -SH Sites, GSH, B1/B7, SAM & PAPS
              </text>
              <text x="0" y="20" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Redox Shield & Hepatic Conjugation
              </text>
            </g>
          </g>

          {/* Node Left (Beat 2): 1 g/day Renal Output */}
          <g transform="translate(-194, 0)">
            <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
              <rect x="-106" y="-36" width="212" height="72" rx="14" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.5" />
              <text x="0" y="-4" textAnchor="middle" fill="#5b21b6" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                ~1.0 g/day Renal SO4
              </text>
              <text x="0" y="18" textAnchor="middle" fill="#6d28d9" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                80% / 10% / 10% Fractions
              </text>
            </g>
          </g>
        </g>
      </g>

      {/* Bottom Left Video Archive Trigger */}
      <g
        transform="translate(184, 586)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('bio-overview');
        }}
        filter="url(#drop15)"
      >
        <rect width="436" height="52" rx="12" fill="#0369a1" stroke="#0c4a6e" strokeWidth="2" />
        <polygon points="24,14 42,26 24,38" fill="#ffffff" />
        <text x="58" y="32" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PLAY SEMINAR BIOCHEMISTRY VIDEO REEL
        </text>
      </g>

      {/* Right Column: Three Non-Overlapping Summary Callouts */}
      <g className="svg-pop">
        <polyline points="742,136 806,136" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="136" r="5.5" fill="#047857" />
        <DiagramCallout
          x={808}
          y={44}
          w={564}
          h={184}
          accent="#047857"
          stepLabel="01 / INTAKE & STRUCTURE"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="742,340 806,340" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="340" r="5.5" fill="#0369a1" />
        <DiagramCallout
          x={808}
          y={248}
          w={564}
          h={184}
          accent="#0369a1"
          stepLabel="02 / METABOLISM & DETOX"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <polyline points="742,546 806,546" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="546" r="5.5" fill="#6d28d9" />
        <DiagramCallout
          x={808}
          y={452}
          w={564}
          h={188}
          accent="#6d28d9"
          stepLabel="03 / CLEARANCE & CONCLUSION"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}
