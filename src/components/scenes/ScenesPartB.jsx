import React, { useState } from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/** Act 6: Sulfur Co-Enzymes (B1, B7, Lipoic, CoA-SH) & SAM Methylation — Zero-Overlap Grid */
export function CoenzymesSamScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sam3dMed" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <filter id="medDrop6" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      {/* Beat 0: Top Row — Thiamine (B1) & Biotin (B7) Heterocycles + Callout 0 */}
      <g className="svg-pop">
        <g transform="translate(64, 48)" filter="url(#medDrop6)">
          <rect width="380" height="142" rx="12" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.4" />
          <polygon points="64,34 98,54 84,96 44,96 30,54" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.5" className="svg-spin-slow" />
          <text x="64" y="72" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S
          </text>
          <text x="122" y="54" fill="#0369a1" fontSize="21" fontWeight="800" fontFamily="Outfit, sans-serif">
            Thiamine (Vit B1)
          </text>
          <text x="122" y="82" fill="#1e293b" fontSize="14" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Thiazole Sulfur Ring (TPP)
          </text>
          <text x="122" y="112" fill="#0369a1" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            PDH / DECARBOXYLATION
          </text>
        </g>

        <g transform="translate(476, 48)" filter="url(#medDrop6)">
          <rect width="380" height="142" rx="12" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <polygon points="64,34 98,54 84,96 44,96 30,54" fill="#a7f3d0" stroke="#047857" strokeWidth="2.5" className="svg-spin-rev" />
          <text x="64" y="72" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S
          </text>
          <text x="122" y="54" fill="#047857" fontSize="21" fontWeight="800" fontFamily="Outfit, sans-serif">
            Biotin (Vit B7)
          </text>
          <text x="122" y="82" fill="#1e293b" fontSize="14" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Thiophene Sulfur Ring
          </text>
          <text x="122" y="112" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CARBOXYLASE CO2 CARRIER
          </text>
        </g>

        <polyline points="858,118 908,118" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="858" cy="118" r="5" fill="#0369a1" />
        <DiagramCallout
          x={910}
          y={40}
          w={470}
          h={168}
          accent="#0369a1"
          stepLabel="01 / B-VITAMINS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Beat 1 (Click 1): Middle Row — Lipoic Acid & Pantothenic -> CoA-SH + Callout 1 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(64, 240)" filter="url(#medDrop6)">
          <rect width="380" height="142" rx="12" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.4" />
          <g transform="translate(64, 34)" className="svg-pendulum">
            <line x1="0" y1="0" x2="0" y2="50" stroke="#6d28d9" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="0" cy="56" r="17" fill="url(#sam3dMed)" />
            <text x="0" y="61" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S-S
            </text>
          </g>
          <text x="122" y="54" fill="#6d28d9" fontSize="21" fontWeight="800" fontFamily="Outfit, sans-serif">
            Lipoic Acid
          </text>
          <text x="122" y="82" fill="#1e293b" fontSize="14" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            1,2-Dithiolane -S-S- Arm
          </text>
          <text x="122" y="112" fill="#6d28d9" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ACYL &amp; REDOX SHUTTLE
          </text>
        </g>

        <g transform="translate(476, 240)" filter="url(#medDrop6)">
          <rect width="380" height="142" rx="12" fill="#fffbeb" stroke="#b45309" strokeWidth="2.4" />
          <circle cx="64" cy="70" r="32" fill="url(#sam3dMed)" className="svg-pulse" />
          <text x="64" y="76" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="116" y="54" fill="#b45309" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            Pantothenic -&gt; CoA-SH
          </text>
          <text x="116" y="82" fill="#1e293b" fontSize="14" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Acetyl~S-CoA Thioester
          </text>
          <text x="116" y="112" fill="#b45309" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            TCA &amp; LIPID METABOLISM
          </text>
        </g>

        <polyline points="858,310 908,310" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="858" cy="310" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={910}
          y={232}
          w={470}
          h={168}
          accent="#6d28d9"
          stepLabel="02 / THIOL COFACTORS"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Bottom Row — SAM Reactor + Callout 2 */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(64, 434)" filter="url(#medDrop6)">
          <rect width="792" height="196" rx="16" fill="#ffffff" stroke="#0369a1" strokeWidth="2.5" />
          <text x="28" y="34" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S-ADENOSYL METHIONINE (SAM) — TRANSMETHYLATION CYCLE
          </text>

          <rect x="28" y="58" width="196" height="106" rx="10" fill="#fffbeb" stroke="#b45309" strokeWidth="2" />
          <text x="126" y="100" textAnchor="middle" fill="#b45309" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
            Methionine + ATP
          </text>
          <text x="126" y="128" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            MAT Activation
          </text>

          <path d="M 228 112 L 282 112" stroke="#b45309" strokeWidth="4.5" className="svg-flow" />

          <rect x="286" y="54" width="224" height="114" rx="12" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.5" />
          <text x="398" y="102" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
            SAM (-S+-CH3)
          </text>
          <text x="398" y="132" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Sulfonium Methyl Donor
          </text>

          <path d="M 514 112 L 574 112" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          {beat >= 2 && (
            <circle r="8.5" fill="url(#sam3dMed)">
              <animateMotion dur="1.1s" repeatCount="indefinite" path="M 514 112 L 574 112" />
            </circle>
          )}

          <rect x="578" y="58" width="186" height="106" rx="10" fill="#ecfdf5" stroke="#047857" strokeWidth="2" />
          <text x="671" y="98" textAnchor="middle" fill="#047857" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
            -CH3 Transfer
          </text>
          <text x="671" y="124" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            DNA, Epinephrine,
          </text>
          <text x="671" y="142" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Creatine, Lipids
          </text>
        </g>

        <polyline points="858,532 908,532" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="858" cy="532" r="5" fill="#047857" />
        <DiagramCallout
          x={910}
          y={442}
          w={470}
          h={180}
          accent="#047857"
          stepLabel="03 / METHYLATION"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/** Act 7: Hepatic PAPS Biosynthesis & Sulfoconjugation — 3-Stage Anatomical Axis */
export function PapsDetoxScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="liverMed" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe4e6" />
          <stop offset="100%" stopColor="#fecdd3" />
        </linearGradient>
        <radialGradient id="paps3dMed" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <filter id="medDrop7" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      <path
        d="M 410 198 C 410 74, 620 46, 860 72 C 1030 92, 1086 184, 1034 294 C 986 384, 804 358, 690 390 C 550 434, 420 374, 410 198 Z"
        fill="url(#liverMed)"
        fillOpacity="0.45"
        stroke="#be123c"
        strokeWidth="2.5"
      />
      <text x="720" y="62" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        HEPATOCYTE PHASE-II SULFOCONJUGATION AXIS
      </text>

      {/* Beat 0: Stage 1 — Portal Vein Input + Callout 0 */}
      <g className="svg-pop">
        <g transform="translate(64, 108)" filter="url(#medDrop7)">
          <rect width="318" height="278" rx="14" fill="#fff1f2" stroke="#be123c" strokeWidth="2.4" />
          <text x="159" y="34" textAnchor="middle" fill="#be123c" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            1. GUT -&gt; PORTAL VEIN
          </text>
          <circle cx="94" cy="112" r="36" fill="#ffffff" stroke="#be123c" strokeWidth="2.2" className="svg-float" />
          <text x="94" y="117" textAnchor="middle" fill="#881337" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            Phenol
          </text>
          <circle cx="224" cy="112" r="36" fill="#ffffff" stroke="#be123c" strokeWidth="2.2" className="svg-float" />
          <text x="224" y="117" textAnchor="middle" fill="#881337" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            Indole
          </text>
          <rect x="44" y="182" width="230" height="62" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
          <text x="159" y="210" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            + GAG Precursors
          </text>
          <text x="159" y="230" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            (Tryptophan gut putrefaction)
          </text>
        </g>

        <polyline points="223,388 223,436" fill="none" stroke="#be123c" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="223" cy="388" r="5" fill="#be123c" />
        <DiagramCallout
          x={52}
          y={438}
          w={380}
          h={190}
          accent="#be123c"
          stepLabel="01 / SUBSTRATES"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Beat 1 (Click 1): Stage 2 — PAPS Sole Donor + Callout 1 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 386 244 L 546 244" stroke="#be123c" strokeWidth="6" className="svg-flow" />

        <g transform="translate(720, 244)" filter="url(#medDrop7)">
          <circle r="134" fill="#fffbeb" stroke="#b45309" strokeWidth="3.5" />
          <circle r="110" fill="none" stroke="#d97706" strokeWidth="4" strokeDasharray="16 8" className="svg-spin-slow" />
          <text x="0" y="-62" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SOLE ACTIVE DONOR
          </text>
          <text x="0" y="-12" textAnchor="middle" fill="#b45309" fontSize="40" fontWeight="800" fontFamily="Outfit, sans-serif">
            PAPS
          </text>
          <circle cx="0" cy="46" r="36" fill="url(#paps3dMed)" className="svg-float" />
          <text x="0" y="52" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SO4(2-)
          </text>
        </g>

        <polyline points="720,380 720,436" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="720" cy="380" r="5" fill="#b45309" />
        <DiagramCallout
          x={490}
          y={438}
          w={460}
          h={190}
          accent="#b45309"
          stepLabel="02 / PAPS MONOPOLY"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Stage 3 — Indoxyl Sulfate & Renal Clearance + Callout 2 */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 858 244 L 1054 244" stroke="#047857" strokeWidth="6" className="svg-flow" />
        {beat >= 2 && (
          <circle r="9" fill="url(#paps3dMed)">
            <animateMotion dur="1.4s" repeatCount="indefinite" path="M 386 244 L 1054 244" />
          </circle>
        )}

        <g transform="translate(1058, 108)" filter="url(#medDrop7)">
          <rect width="318" height="278" rx="14" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" className="svg-pulse" />
          <text x="159" y="34" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            3. RENAL EXCRETION
          </text>
          <text x="159" y="102" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800" fontFamily="Outfit, sans-serif">
            Indoxyl Sulfate
          </text>
          <text x="159" y="132" textAnchor="middle" fill="#047857" fontSize="14.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Water-Soluble Urine Conjugate
          </text>
          <rect x="44" y="182" width="230" height="62" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
          <text x="159" y="210" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            Sulfated GAGs
          </text>
          <text x="159" y="230" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            (Cartilage &amp; Connective Matrix)
          </text>
        </g>

        <polyline points="1217,388 1217,436" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="1217" cy="388" r="5" fill="#047857" />
        <DiagramCallout
          x={1008}
          y={438}
          w={380}
          h={190}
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

/** Act 8: Hepatic Oxidation -> Renal Nephron -> ~1.0 g/day Flask -> 80/10/10 Breakdown */
export function ExcretionFlowScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="flaskMed" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <filter id="medDrop8" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      {/* Beat 0: Top-Left Liver Oxidation + Callout 0 */}
      <g className="svg-pop">
        <g transform="translate(64, 42)" filter="url(#medDrop8)">
          <path
            d="M 16 86 C 16 24, 134 8, 248 26 C 322 40, 340 94, 290 132 C 236 170, 146 158, 96 170 C 38 184, 16 144, 16 86 Z"
            fill="#ffe4e6"
            stroke="#be123c"
            strokeWidth="3"
          />
          <text x="172" y="76" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            1. LIVER OXIDATION
          </text>
          <text x="172" y="106" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
            S -&gt; Sulfate (SO4)
          </text>
        </g>

        <polyline points="236,206 236,242" fill="none" stroke="#be123c" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="236" cy="206" r="5" fill="#be123c" />
        <DiagramCallout
          x={64}
          y={244}
          w={420}
          h={152}
          accent="#be123c"
          stepLabel="01 / OXIDATION"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Beat 1 (Click 1): Top-Right Kidney & 1.0 g/day Flask + Callout 1 */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 384 126 L 520 126" stroke="#b45309" strokeWidth="6" className="svg-flow" />
        {beat >= 1 && (
          <circle r="8" fill="#d97706">
            <animateMotion dur="1.1s" repeatCount="indefinite" path="M 384 126 L 520 126" />
          </circle>
        )}

        <g transform="translate(526, 42)" filter="url(#medDrop8)">
          <path
            d="M 88 12 C 154 12, 186 58, 174 114 C 164 164, 118 186, 76 168 C 46 154, 46 124, 62 104 C 72 90, 72 78, 60 66 C 44 48, 52 12, 88 12 Z"
            fill="#e0f2fe"
            stroke="#0369a1"
            strokeWidth="3"
          />
          <text x="112" y="88" textAnchor="middle" fill="#0369a1" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2. KIDNEY
          </text>
          <text x="112" y="112" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            Filtration
          </text>
        </g>

        <path d="M 708 126 L 788 126" stroke="#0369a1" strokeWidth="6" className="svg-flow" />

        <g transform="translate(794, 34)" filter="url(#medDrop8)">
          <circle cx="96" cy="22" r="5.5" fill="#d97706" className="svg-drip" />
          <path d="M 66 14 L 126 14 L 134 66 L 178 158 C 184 174, 172 188, 154 188 L 38 188 C 20 188, 8 174, 14 158 L 58 66 Z" fill="#ffffff" stroke="#64748b" strokeWidth="3.5" />
          <path d="M 42 114 L 150 114 L 172 158 C 176 170, 166 182, 152 182 L 40 182 C 26 182, 16 170, 20 158 Z" fill="url(#flaskMed)" />
          <text x="96" y="154" textAnchor="middle" fill="#78350f" fontSize="24" fontWeight="800" fontFamily="Outfit, sans-serif">
            ~1.0 g/d
          </text>
        </g>

        <polyline points="974,128 1014,128" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="974" cy="128" r="5" fill="#b45309" />
        <DiagramCallout
          x={1016}
          y={48}
          w={370}
          h={174}
          accent="#b45309"
          stepLabel="02 / DAILY OUTPUT"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Beat 2 (Click 2): Bottom 80% / 10% / 10% Partition Bars + Callout 2 */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(64, 428)" filter="url(#medDrop8)">
          <rect width="872" height="220" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="28" y="22" width="816" height="44" rx="10" fill="#f1f5f9" stroke="#cbd5e1" />
          <rect x="32" y="26" width={beat >= 2 ? 644 : 60} height="36" rx="8" fill="url(#flaskMed)" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
          <rect x="680" y="26" width={beat >= 2 ? 80 : 0} height="36" rx="6" fill="#0284c7" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
          <rect x="764" y="26" width={beat >= 2 ? 78 : 0} height="36" rx="6" fill="#7c3aed" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
          <text x="354" y="49" textAnchor="middle" fill="#0f172a" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            80% INORGANIC (~0.8 g/d)
          </text>

          <g transform="translate(28, 84)">
            <rect width="258" height="114" rx="10" fill="#fffbeb" stroke="#b45309" strokeWidth="2" />
            <text x="18" y="42" fill="#b45309" fontSize="30" fontWeight="800" fontFamily="Outfit, sans-serif">
              80%
            </text>
            <text x="98" y="38" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              Inorganic
            </text>
            <text x="18" y="78" fill="#475569" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Proportional to protein intake
            </text>
          </g>

          <g transform="translate(307, 84)">
            <rect width="258" height="114" rx="10" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2" />
            <text x="18" y="42" fill="#0369a1" fontSize="30" fontWeight="800" fontFamily="Outfit, sans-serif">
              10%
            </text>
            <text x="98" y="38" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              Ethereal
            </text>
            <text x="18" y="78" fill="#475569" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Conjugated phenol / indoxyl
            </text>
          </g>

          <g transform="translate(586, 84)">
            <rect width="258" height="114" rx="10" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2" />
            <text x="18" y="42" fill="#6d28d9" fontSize="30" fontWeight="800" fontFamily="Outfit, sans-serif">
              10%
            </text>
            <text x="98" y="38" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              Neutral S
            </text>
            <text x="18" y="78" fill="#475569" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Unoxidized; diet-independent
            </text>
          </g>
        </g>

        <polyline points="938,536 972,536" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="938" cy="536" r="5" fill="#0369a1" />
        <DiagramCallout
          x={974}
          y={446}
          w={412}
          h={186}
          accent="#0369a1"
          stepLabel="03 / FRACTIONS"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/** Act 9: 3-Station Clinical Laboratory Assay — Beat 0 Callout Below Bench so Tube 3 is 100% Unobstructed! */
export function DiagnosticLabScene({ beat, beats }) {
  const [tube1Manual, setTube1Manual] = useState(null);
  const [tube2Manual, setTube2Manual] = useState(null);
  const [tube3Manual, setTube3Manual] = useState(null);

  const showTube1Ppt = tube1Manual !== null ? tube1Manual : beat >= 1;
  const showTube2Ppt = tube2Manual !== null ? tube2Manual : beat >= 2;
  const showTube3Spike = tube3Manual !== null ? tube3Manual : beat >= 3;

  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="glassMed" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="32%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <filter id="medDrop9" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      <text x="64" y="42" fill="#0f172a" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        URINARY SULFUR FRACTIONATION ASSAY (~1.0 g/DAY SPECIMEN)
      </text>

      {/* Bench Base */}
      <rect x="64" y="420" width="1312" height="18" rx="9" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />

      {/* Beat 0 Intro Callout Placed Cleanly Below Bench (Never Overlaps Tubes!) */}
      {beat === 0 && (
        <g className="svg-pop">
          <DiagramCallout
            x={420}
            y={472}
            w={600}
            h={148}
            accent="#b45309"
            stepLabel="ASSAY SETUP"
            title={beats[0].title}
            body={beats[0].body}
            active={beat === 0}
          />
        </g>
      )}

      {/* STATION 1: INORGANIC (80%) */}
      <g
        transform="translate(116, 72)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube1Manual((prev) => (prev === null ? !showTube1Ppt : !prev));
        }}
      >
        <text x="140" y="24" textAnchor="middle" fill="#b45309" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. INORGANIC (80%)
        </text>
        {showTube1Ppt && (
          <g className="svg-pop">
            <rect x="128" y="34" width="24" height="32" rx="8" fill="#0369a1" />
            <polygon points="133,66 147,66 140,84" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" />
            <circle cx="140" cy="88" r="6" fill="#0369a1" className="svg-drip" />
          </g>
        )}
        <path d="M 96 96 L 96 300 A 44 44 0 0 0 184 300 L 184 96" fill="url(#glassMed)" stroke="#64748b" strokeWidth="4" filter="url(#medDrop9)" />
        <path d="M 101 168 L 101 300 A 39 39 0 0 0 179 300 L 179 168 Z" fill="#fef08a" />
        <line x1="112" y1="114" x2="112" y2="280" stroke="rgba(255,255,255,0.75)" strokeWidth="5" strokeLinecap="round" />
        {showTube1Ppt && (
          <g>
            <path d="M 101 268 L 101 300 A 39 39 0 0 0 179 300 L 179 268 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            {[112, 126, 140, 154, 168].map((cx, idx) => (
              <circle
                key={cx}
                cx={cx}
                cy={176}
                r="5"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="1"
                style={{ animation: `snowFall ${1.25 + idx * 0.2}s linear infinite` }}
              />
            ))}
          </g>
        )}
      </g>
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="256,438 256,472" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="256" cy="438" r="5" fill="#b45309" />
        <DiagramCallout
          x={64}
          y={474}
          w={412}
          h={186}
          accent="#b45309"
          stepLabel="TEST 01 / DIRECT BaCl2"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* STATION 2: ETHEREAL (10%) */}
      <g
        transform="translate(580, 72)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube2Manual((prev) => (prev === null ? !showTube2Ppt : !prev));
        }}
      >
        <text x="140" y="24" textAnchor="middle" fill="#0369a1" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. ETHEREAL (10%)
        </text>
        {showTube2Ppt && (
          <g className="svg-steam">
            <path d="M 124 80 Q 114 62, 124 44" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 156 80 Q 166 62, 156 44" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}
        <path d="M 96 96 L 96 274 A 44 44 0 0 0 184 274 L 184 96" fill="url(#glassMed)" stroke="#64748b" strokeWidth="4" filter="url(#medDrop9)" />
        <path d="M 101 168 L 101 274 A 39 39 0 0 0 179 274 L 179 168 Z" fill="#bae6fd" />
        <line x1="112" y1="114" x2="112" y2="256" stroke="rgba(255,255,255,0.75)" strokeWidth="5" strokeLinecap="round" />
        {showTube2Ppt && (
          <g className="svg-pop">
            <rect x="128" y="346" width="24" height="24" rx="4" fill="#475569" />
            <g transform="translate(140, 346)" className="svg-flame">
              <path d="M -20 0 Q 0 -54, 20 0 Q 0 12, -20 0 Z" fill="#f97316" />
              <path d="M -10 0 Q 0 -30, 10 0 Z" fill="#0369a1" />
            </g>
            {[118, 140, 162].map((cx, idx) => (
              <circle
                key={cx}
                cx={cx}
                cy={260}
                r="4.5"
                fill="#0369a1"
                style={{ animation: `bubbleRise ${0.95 + idx * 0.22}s ease-in infinite` }}
              />
            ))}
            <path d="M 101 252 L 101 274 A 39 39 0 0 0 179 274 L 179 252 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          </g>
        )}
      </g>
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <polyline points="720,438 720,472" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="720" cy="438" r="5" fill="#0369a1" />
        <DiagramCallout
          x={514}
          y={474}
          w={412}
          h={186}
          accent="#0369a1"
          stepLabel="TEST 02 / BOIL HCl + BaCl2"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>

      {/* STATION 3: NEUTRAL (10%) */}
      <g
        transform="translate(1044, 72)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube3Manual((prev) => (prev === null ? !showTube3Spike : !prev));
        }}
      >
        <text x="140" y="24" textAnchor="middle" fill="#6d28d9" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          3. NEUTRAL (10%)
        </text>
        <path d="M 96 96 L 96 300 A 44 44 0 0 0 184 300 L 184 96" fill="url(#glassMed)" stroke="#64748b" strokeWidth="4" filter="url(#medDrop9)" />
        <path
          d={
            showTube3Spike
              ? 'M 101 120 L 101 300 A 39 39 0 0 0 179 300 L 179 120 Z'
              : 'M 101 194 L 101 300 A 39 39 0 0 0 179 300 L 179 194 Z'
          }
          fill={showTube3Spike ? '#f59e0b' : '#ddd6fe'}
          style={{ transition: 'all 0.65s ease' }}
        />
        <line x1="112" y1="114" x2="112" y2="280" stroke="rgba(255,255,255,0.75)" strokeWidth="5" strokeLinecap="round" />
        {showTube3Spike && (
          <g className="svg-pop">
            <rect x="64" y="194" width="152" height="36" rx="8" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" />
            <text x="140" y="217" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              JAUNDICE SPIKE
            </text>
          </g>
        )}
      </g>
      <g className={`beat-stage ${beat >= 3 ? 'visible' : 'hidden'}`}>
        <polyline points="1184,438 1184,472" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="1184" cy="438" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={964}
          y={474}
          w={412}
          h={186}
          accent="#6d28d9"
          stepLabel="TEST 03 / CLINICAL SPIKE"
          title={beats[3].title}
          body={beats[3].body}
          active={beat === 3}
        />
      </g>
    </svg>
  );
}

/** Act 10: Integrated Medical Synthesis Circuit — Orthogonal Non-Crossing Leader Lines */
export function SynthesisTheaterScene({ beat, beats, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="coreMed10" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="60%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
        <filter id="medDrop10" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Left Half: 3D Integrated Homeostatic Sulfur Loop centered at (372, 340) */}
      <g transform="translate(372, 340)">
        <ellipse rx="238" ry="96" fill="none" stroke="rgba(3, 105, 161, 0.24)" strokeWidth="2.5" className="svg-gyro-a" />
        <ellipse rx="238" ry="96" transform="rotate(60)" fill="none" stroke="rgba(180, 83, 9, 0.24)" strokeWidth="2.5" className="svg-gyro-b" />
        <circle r="198" fill="none" stroke="rgba(180, 83, 9, 0.22)" strokeWidth="5" />
        <circle r="198" fill="none" stroke="#0369a1" strokeWidth="5.5" className="svg-flow-slow" />
        <circle r="10" fill="#d97706" stroke="#78350f" strokeWidth="2">
          <animateMotion dur="4.8s" repeatCount="indefinite" path="M 0,-198 A 198,198 0 1,1 0,198 A 198,198 0 1,1 0,-198" />
        </circle>
        <circle r="10" fill="#047857" stroke="#ffffff" strokeWidth="2">
          <animateMotion dur="4.8s" begin="2.4s" repeatCount="indefinite" path="M 0,-198 A 198,198 0 1,1 0,198 A 198,198 0 1,1 0,-198" />
        </circle>

        <circle r="96" fill="url(#coreMed10)" stroke="#78350f" strokeWidth="3.5" className="svg-pulse" filter="url(#medDrop10)" />
        <text x="0" y="-10" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="800" fontFamily="Outfit, sans-serif">
          SULFUR
        </text>
        <text x="0" y="18" textAnchor="middle" fill="#78350f" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          UJJWAL V.V. | 26025
        </text>
        <text x="0" y="40" textAnchor="middle" fill="#0369a1" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          FIRST YEAR MBBS
        </text>

        {/* 1. Top Node (y: -234..-166, right edge: +140 -> 512) */}
        <g transform="translate(-140, -234)" filter="url(#medDrop10)">
          <rect width="280" height="68" rx="10" fill="#ecfdf5" stroke="#047857" strokeWidth="2.5" />
          <text x="140" y="28" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            1. ORGANIC INTAKE
          </text>
          <text x="140" y="50" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Cysteine &amp; Methionine (~1% wt)
          </text>
        </g>

        {/* 2. Right Node (x: +84..+324 -> 456..696, y: -34..+34 -> 306..374) */}
        <g transform="translate(84, -34)" filter="url(#medDrop10)">
          <rect width="240" height="68" rx="10" fill="#fffbeb" stroke="#b45309" strokeWidth="2.5" />
          <text x="120" y="28" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            2. STRUCTURE
          </text>
          <text x="120" y="50" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            -S-S-, Keratin, GAGs
          </text>
        </g>

        {/* 3. Bottom Node (y: +166..+234 -> 506..574, right edge: 512) */}
        <g transform="translate(-140, 166)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`} filter="url(#medDrop10)">
          <rect width="280" height="68" rx="10" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.5" />
          <text x="140" y="28" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            3. CATALYSIS &amp; PAPS
          </text>
          <text x="140" y="50" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            -SH, GSH, Co-enzymes, SAM
          </text>
        </g>

        {/* 4. Left Node (x: -324..-84 -> 48..288) */}
        <g transform="translate(-324, -34)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`} filter="url(#medDrop10)">
          <rect width="240" height="68" rx="10" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.5" />
          <text x="120" y="28" textAnchor="middle" fill="#6d28d9" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            4. RENAL OUTPUT
          </text>
          <text x="120" y="50" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            ~1 g/d (80/10/10 SO4)
          </text>
        </g>
      </g>

      {/* Right Half: Sequential Clinical Callouts with Non-Crossing Orthogonal Circuit Traces */}
      <g className="svg-pop">
        <polyline points="514,140 790,140" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="514" cy="140" r="5" fill="#047857" />
        <DiagramCallout
          x={792}
          y={46}
          w={590}
          h={168}
          accent="#047857"
          stepLabel="SUMMARY 01 / STRUCTURE"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="514,540 732,540 732,330 790,330" fill="none" stroke="#0369a1" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="514" cy="540" r="5" fill="#0369a1" />
        <DiagramCallout
          x={792}
          y={246}
          w={590}
          h={168}
          accent="#0369a1"
          stepLabel="SUMMARY 02 / METABOLISM"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <polyline points="168,376 168,622 760,622 760,522 790,522" fill="none" stroke="#6d28d9" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="168" cy="376" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={792}
          y={442}
          w={590}
          h={168}
          accent="#6d28d9"
          stepLabel="SUMMARY 03 / EXCRETION"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />

        <g
          transform="translate(1098, 624)"
          style={{ cursor: 'pointer' }}
          onClick={(e) => {
            e.stopPropagation();
            onOpenVideo('bio-overview');
          }}
        >
          <rect width="284" height="38" rx="8" fill="#fffbeb" stroke="#b45309" strokeWidth="1.5" />
          <polygon points="18,11 30,19 18,27" fill="#b45309" />
          <text x="42" y="24" fill="#78350f" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            BIOCHEM ARCHIVE VIDEO (MP4)
          </text>
        </g>
      </g>
    </svg>
  );
}
