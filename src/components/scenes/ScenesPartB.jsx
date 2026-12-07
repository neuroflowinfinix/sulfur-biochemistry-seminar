import React from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/** Slide 6: Chondroitin Sulfates — Articular Cartilage, Bone Matrix & SO4(2-) Hydration */
export function ChondroitinScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="bone6" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="50%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="cartilage6" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <radialGradient id="hydShell6" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#bae6fd" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.25" />
        </radialGradient>
        <filter id="drop6" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Left Zone: Oversized Articular Joint & GAG Matrix Panel */}
      <g transform="translate(64, 46)">
        <rect width="676" height="598" rx="22" fill="#f0f9ff" stroke="#0369a1" strokeWidth="3" filter="url(#drop6)" />
        <text x="338" y="46" textAnchor="middle" fill="#0c4a6e" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
          ARTICULAR CARTILAGE & CHONDROITIN-4/6-SULFATE
        </text>

        {/* Compressive Mechanical Load Arrow */}
        <g transform="translate(338, 84)">
          <g className="svg-squish">
            <rect x="-135" y="-22" width="270" height="30" rx="8" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="0" y="-2" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              AXIAL JOINT COMPRESSION LOAD
            </text>
            <path d="M -54 14 L -54 34 L -66 34 L -50 50 L -34 34 L -46 34 L -46 14 Z" fill="#0284c7" />
            <path d="M 46 14 L 46 34 L 34 34 L 50 50 L 66 34 L 54 34 L 54 14 Z" fill="#0284c7" />
          </g>
        </g>

        {/* Proximal Femoral Condyle + Articular Cartilage Cap */}
        <path
          d="M 122 146 Q 338 136 554 146 L 542 194 Q 338 214 134 194 Z"
          fill="url(#bone6)"
          stroke="#b45309"
          strokeWidth="2.5"
        />
        <text x="338" y="178" textAnchor="middle" fill="#78350f" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SUBCHONDRAL BONE EPIPHYSIS
        </text>
        <path
          d="M 134 194 Q 338 214 542 194 Q 546 232 522 240 Q 338 258 154 240 Q 130 232 134 194 Z"
          fill="url(#cartilage6)"
          stroke="#0369a1"
          strokeWidth="2.5"
        />

        {/* Hydrated Chondroitin Sulfate Cushion Layer (Central Synovial Shock Pad) */}
        <g transform="translate(76, 260)">
          <g className="svg-cushion">
          <rect width="524" height="184" rx="18" fill="#ffffff" stroke="#047857" strokeWidth="2.5" />
          <text x="262" y="28" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CHONDROITIN SULFATE GAG POLYMER CHAINS
          </text>

          {/* Polymer Backbone Curve */}
          <path
            d="M 44 96 C 110 62, 174 130, 262 96 C 350 62, 414 130, 480 96"
            fill="none"
            stroke="#047857"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* SO4(2-) Negatively Charged Groups + H2O Hydration Shells (Beat 1) */}
          {[96, 198, 326, 428].map((sx, idx) => (
            <g key={sx} transform={`translate(${sx}, ${idx % 2 === 0 ? 74 : 114})`}>
              {beat >= 1 && (
                <circle r="34" fill="url(#hydShell6)" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 3" className="svg-pulse" />
              )}
              <line x1="0" y1="0" x2="0" y2={idx % 2 === 0 ? 16 : -16} stroke="#b45309" strokeWidth="3.5" />
              <rect x="-32" y="-14" width="64" height="28" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
              <text x="0" y="5" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                SO4(2-)
              </text>
              {beat >= 1 && (
                <text x="0" y={idx % 2 === 0 ? -22 : 30} textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  H2O Shell
                </text>
              )}
            </g>
          ))}

          {beat >= 1 && (
            <g className="beat-stage visible">
              <rect x="122" y="150" width="280" height="24" rx="6" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
              <text x="262" y="166" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Sulfate donated exclusively by PAPS
              </text>
            </g>
          )}
          </g>
        </g>

        {/* Distal Articular Cartilage + Tibial Bone Matrix */}
        <path
          d="M 154 456 Q 338 436 522 456 Q 546 464 542 502 Q 338 480 134 502 Q 130 464 154 456 Z"
          fill="url(#cartilage6)"
          stroke="#0369a1"
          strokeWidth="2.5"
        />
        <path
          d="M 134 500 Q 338 476 542 500 L 554 558 Q 338 568 122 558 Z"
          fill="url(#bone6)"
          stroke="#b45309"
          strokeWidth="2.5"
        />
        <text x="338" y="538" textAnchor="middle" fill="#78350f" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          WEIGHT-BEARING BONE & CARTILAGE MATRIX
        </text>
      </g>

      {/* Right Zone: Spacious Callouts */}
      <g className="svg-pop">
        <polyline points="742,208 820,208" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="208" r="5.5" fill="#0369a1" />
        <DiagramCallout
          x={822}
          y={104}
          w={550}
          h={212}
          accent="#0369a1"
          stepLabel="01 / MATRIX"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="742,468 820,468" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="468" r="5.5" fill="#b45309" />
        <DiagramCallout
          x={822}
          y={364}
          w={550}
          h={216}
          accent="#b45309"
          stepLabel="02 / HYDRATION"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>
    </svg>
  );
}

/** Slide 7: Cysteine-Rich Alpha-Keratin Fibers in Hair & Nails */
export function KeratinScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="helixA7" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <linearGradient id="helixB7" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0369a1" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </linearGradient>
        <radialGradient id="rung7" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </radialGradient>
        <filter id="drop7" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Top Left Card: Macro Tissue Specimens (Hair Shaft & Nail Plate) */}
      <g transform="translate(64, 46)" filter="url(#drop7)">
        <rect width="676" height="218" rx="22" fill="#fffbeb" stroke="#b45309" strokeWidth="3" />
        <text x="338" y="42" textAnchor="middle" fill="#92400e" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
          CYSTEINE-RICH EPIDERMAL KERATIN SPECIMENS
        </text>

        {/* Hair Shaft Schematic */}
        <g transform="translate(46, 68)">
          <rect width="276" height="124" rx="14" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
          <path d="M 32 76 C 72 42, 114 106, 160 66 C 198 34, 224 88, 250 56" fill="none" stroke="#78350f" strokeWidth="18" strokeLinecap="round" />
          <path d="M 32 76 C 72 42, 114 106, 160 66 C 198 34, 224 88, 250 56" fill="none" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" strokeDasharray="10 8" />
          <text x="138" y="108" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            HAIR CORTEX (~14% Cysteine)
          </text>
        </g>

        {/* Nail Plate Schematic */}
        <g transform="translate(354, 68)">
          <rect width="276" height="124" rx="14" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
          <rect x="34" y="28" width="208" height="52" rx="18" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
          <path d="M 52 38 L 52 70 M 224 38 L 224 70" stroke="#d97706" strokeWidth="2" />
          <rect x="52" y="34" width="172" height="40" rx="10" fill="#fde68a" opacity="0.8" />
          <text x="138" y="59" textAnchor="middle" fill="#78350f" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Hard Alpha-Keratin
          </text>
          <text x="138" y="108" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            NAIL PLATE KERATIN LAMINAE
          </text>
        </g>
      </g>

      {/* Bottom Left Card: Twin Alpha-Keratin Helices + Disulfide Cross-Links */}
      <g transform="translate(64, 294)">
        <rect width="676" height="348" rx="22" fill="#f8fafc" stroke="#0369a1" strokeWidth="3" filter="url(#drop7)" />
        <text x="338" y="42" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
          MOLECULAR FIBRIL: COVALENT -S-S- LADDER
        </text>

        <g transform="translate(58, 70)">
          <g className="svg-stretch">
          {/* Upper Alpha-Keratin Helix Ribbon */}
          <path
            d="M 10 56 Q 66 20, 122 56 T 234 56 T 346 56 T 458 56 T 560 56"
            fill="none"
            stroke="url(#helixA7)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <text x="280" y="14" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Alpha-Keratin Polypeptide Helix I (Cysteine-Rich)
          </text>

          {/* Lower Alpha-Keratin Helix Ribbon */}
          <path
            d="M 10 164 Q 66 200, 122 164 T 234 164 T 346 164 T 458 164 T 560 164"
            fill="none"
            stroke="url(#helixB7)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <text x="280" y="210" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Alpha-Keratin Polypeptide Helix II (Cysteine-Rich)
          </text>

          {/* Beat 1: Dense -S-S- Disulfide Rungs */}
          <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
            {[94, 198, 302, 406, 502].map((rx) => (
              <g key={rx}>
                <line x1={rx} y1="64" x2={rx} y2="156" stroke="#b45309" strokeWidth="5.5" className="svg-flow" />
                <circle cx={rx} cy="94" r="14" fill="url(#rung7)" />
                <text x={rx} y="99" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  S
                </text>
                <circle cx={rx} cy="128" r="14" fill="url(#rung7)" />
                <text x={rx} y="133" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  S
                </text>
              </g>
            ))}
          </g>
          </g>
        </g>

        <rect x="138" y="302" width="400" height="30" rx="8" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
        <text x="338" y="322" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          High Tensile Rigidity & Mechanical Insolubility
        </text>
      </g>

      {/* Right Zone: Spacious Callouts */}
      <g className="svg-pop">
        <polyline points="742,158 820,158" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="158" r="5.5" fill="#b45309" />
        <DiagramCallout
          x={822}
          y={58}
          w={550}
          h={204}
          accent="#b45309"
          stepLabel="01 / CYSTEINE"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="742,468 820,468" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="468" r="5.5" fill="#0369a1" />
        <DiagramCallout
          x={822}
          y={360}
          w={550}
          h={218}
          accent="#0369a1"
          stepLabel="02 / CROSS-LINKS"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>
    </svg>
  );
}

/** Slide 8: Sulfhydryl (-SH) Active Sites & Heavy Metal Enzyme Inhibition */
export function ThiolActiveSiteScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="enzBody8" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="65%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#0c4a6e" />
        </radialGradient>
        <radialGradient id="heavy8" cx="30%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fecaca" />
          <stop offset="55%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </radialGradient>
        <filter id="drop8" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Left Zone: Interactive-Style Enzyme Pocket Diagram */}
      <g transform="translate(64, 46)">
        <rect width="676" height="598" rx="22" fill="#f8fafc" stroke="#0369a1" strokeWidth="3" filter="url(#drop8)" />
        <text x="338" y="48" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
          ENZYME CATALYTIC POCKET (-SH THIOL SITE)
        </text>

        {/* Enzyme Macromolecule with Cleft */}
        <g transform="translate(94, 150)">
          <path
            d="M 100 180 C 20 80, 120 0, 240 14 L 240 96 L 194 136 L 244 196 L 244 276 C 120 296, 20 240, 100 180 Z"
            fill="url(#enzBody8)"
            stroke="#0c4a6e"
            strokeWidth="3"
          />
          <text x="140" y="148" textAnchor="middle" fill="#ffffff" fontSize="21" fontWeight="800" fontFamily="Outfit, sans-serif">
            ENZYME
          </text>
          <text x="140" y="172" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            Catalytic Fold
          </text>

          {/* Nucleophilic -SH Groups Protruding into Cleft */}
          <g className={beat === 0 ? 'svg-pulse' : ''}>
            <line x1="210" y1="112" x2="256" y2="112" stroke="#b45309" strokeWidth="6" />
            <circle cx="272" cy="112" r="24" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
            <text x="272" y="118" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -SH
            </text>

            <line x1="210" y1="184" x2="256" y2="184" stroke="#b45309" strokeWidth="6" />
            <circle cx="272" cy="184" r="24" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
            <text x="272" y="190" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -SH
            </text>
          </g>

          {/* Normal Substrate Binding State (Beat 0 active, deflected in Beat 1) */}
          <g
            transform={beat === 0 ? 'translate(324, 96)' : 'translate(416, 44) rotate(18)'}
            opacity={beat === 0 ? 1 : 0.45}
            style={{ transition: 'all 0.55s ease' }}
          >
            <polygon points="0,52 44,10 132,10 132,94 44,94" fill="#d1fae5" stroke="#047857" strokeWidth="3" />
            <text x="78" y="48" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Substrate
            </text>
            <text x="78" y="68" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {beat === 0 ? 'ACTIVE TURNOVER' : 'BLOCKED OUT'}
            </text>
          </g>

          {/* Heavy Metal Blocker Infiltrating (Beat 1) */}
          <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
            <g transform="translate(332, 148)">
              <g className="svg-pop">
                <line x1="-42" y1="-26" x2="-22" y2="-13" stroke="#dc2626" strokeWidth="5.5" />
                <line x1="-42" y1="26" x2="-22" y2="13" stroke="#dc2626" strokeWidth="5.5" />
                <circle cx="0" cy="0" r="38" fill="url(#heavy8)" stroke="#7f1d1d" strokeWidth="3" />
                <text x="0" y="6" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Hg++
                </text>
              </g>
            </g>
            <g transform="translate(422, 232)">
              <g className="svg-pop">
                <circle cx="0" cy="0" r="30" fill="url(#heavy8)" stroke="#7f1d1d" strokeWidth="2.5" />
                <text x="0" y="6" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Pb++
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* Bottom Kinetic Activity Bar */}
        <g transform="translate(68, 496)">
          <rect width="540" height="68" rx="14" fill={beat === 0 ? '#ecfdf5' : '#fef2f2'} stroke={beat === 0 ? '#047857' : '#dc2626'} strokeWidth="2.5" />
          <text x="270" y="28" textAnchor="middle" fill={beat === 0 ? '#065f46' : '#991b1b'} fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            {beat === 0 ? 'FREE -SH NUCLEOPHILE: 100% CATALYTIC VELOCITY' : 'HEAVY METAL MERCAPTIDE (-S-Hg-S-): ENZYME HALTED'}
          </text>
          <rect x="44" y="40" width="452" height="14" rx="7" fill="rgba(15,23,42,0.1)" />
          <rect
            x="44"
            y="40"
            width={beat === 0 ? '430' : '38'}
            height="14"
            rx="7"
            fill={beat === 0 ? '#10b981' : '#ef4444'}
            style={{ transition: 'width 0.6s ease, fill 0.4s ease' }}
          />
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
          stepLabel="01 / CATALYSIS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="742,468 820,468" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="468" r="5.5" fill="#dc2626" />
        <DiagramCallout
          x={822}
          y={360}
          w={550}
          h={214}
          accent="#dc2626"
          stepLabel="02 / INHIBITION"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>
    </svg>
  );
}

/** Slide 9: Glutathione (Glu-Cys(-SH)-Gly) Peroxide Detox & Reversible 2 GSH <=> GSSG Cycle */
export function GlutathioneRedoxScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="drop9" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Top Wide Tripeptide + Peroxide Reaction Panel */}
      <g transform="translate(64, 42)">
        <rect width="676" height="598" rx="22" fill="#ecfdf5" stroke="#047857" strokeWidth="3" filter="url(#drop9)" />
        <text x="338" y="46" textAnchor="middle" fill="#065f46" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
          GLUTATHIONE (GSH) THIOL-DISULFIDE CYCLE
        </text>

        {/* Tripeptide Structure Card */}
        <g transform="translate(46, 72)">
          <rect width="584" height="122" rx="16" fill="#ffffff" stroke="#047857" strokeWidth="2" />
          <text x="292" y="28" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ACTIVE TRIPEPTIDE ARCHITECTURE
          </text>
          {[
            { x: 52, w: 120, label: 'Glu', sub: 'Gamma-Carboxyl', bg: '#eff6ff', stroke: '#0369a1', tc: '#0c4a6e' },
            { x: 222, w: 140, label: 'Cys (-SH)', sub: 'Reactive Thiol', bg: '#fef3c7', stroke: '#b45309', tc: '#92400e' },
            { x: 412, w: 120, label: 'Gly', sub: 'C-Terminal', bg: '#f5f3ff', stroke: '#6d28d9', tc: '#5b21b6' },
          ].map((aa) => (
            <g key={aa.label} transform={`translate(${aa.x}, 42)`}>
              <rect width={aa.w} height="64" rx="12" fill={aa.bg} stroke={aa.stroke} strokeWidth="2.5" />
              <text x={aa.w / 2} y="30" textAnchor="middle" fill={aa.tc} fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
                {aa.label}
              </text>
              <text x={aa.w / 2} y="50" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {aa.sub}
              </text>
            </g>
          ))}
          <line x1="172" y1="74" x2="222" y2="74" stroke="#475569" strokeWidth="3.5" />
          <line x1="362" y1="74" x2="412" y2="74" stroke="#475569" strokeWidth="3.5" />
        </g>

        {/* Central Redox Loop Diagram */}
        <g transform="translate(46, 224)">
          <rect width="584" height="344" rx="18" fill="#ffffff" stroke="#0369a1" strokeWidth="2.5" />

          {/* Left Node: Reduced 2 GSH */}
          <g transform="translate(22, 98)">
            <g className="svg-pulse">
              <rect width="198" height="136" rx="18" fill="#d1fae5" stroke="#047857" strokeWidth="3" />
              <text x="99" y="48" textAnchor="middle" fill="#065f46" fontSize="26" fontWeight="800" fontFamily="Outfit, sans-serif">
                2 GSH
              </text>
              <text x="99" y="76" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Reduced Active Thiols
              </text>
              <rect x="49" y="92" width="100" height="28" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
              <text x="99" y="111" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                2 x (-SH)
              </text>
            </g>
          </g>

          {/* Right Node: Oxidized GSSG */}
          <g transform="translate(364, 98)">
            <rect width="198" height="136" rx="18" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
            <text x="99" y="48" textAnchor="middle" fill="#92400e" fontSize="26" fontWeight="800" fontFamily="Outfit, sans-serif">
              GSSG
            </text>
            <text x="99" y="76" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Oxidized Disulfide Dimer
            </text>
            <rect x="44" y="92" width="110" height="28" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
            <text x="99" y="111" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              GS - S - SG
            </text>
          </g>

          {/* Upper Reaction Arc: H2O2 Neutralization (Beat 0) */}
          <path d="M 121 94 Q 292 18 463 94" fill="none" stroke="#0369a1" strokeWidth="4" className="svg-flow" />
          <polygon points="459,84 475,98 453,102" fill="#0369a1" />
          <rect x="194" y="22" width="196" height="44" rx="10" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
          <text x="292" y="41" textAnchor="middle" fill="#0c4a6e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            H2O2 -&gt; 2 H2O
          </text>
          <text x="292" y="58" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            GSH Peroxidase
          </text>

          {/* Lower Regeneration Arc: NADPH + Glutathione Reductase (Beat 1) */}
          <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
            <path d="M 463 238 Q 292 316 121 238" fill="none" stroke="#6d28d9" strokeWidth="4" className="svg-flow" />
            <polygon points="125,248 109,234 131,230" fill="#6d28d9" />
            <rect x="174" y="274" width="236" height="48" rx="10" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2" />
            <text x="292" y="295" textAnchor="middle" fill="#5b21b6" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              NADPH + H+ -&gt; NADP+
            </text>
            <text x="292" y="313" textAnchor="middle" fill="#6d28d9" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Glutathione Reductase
            </text>
          </g>
        </g>
      </g>

      {/* Right Zone: Spacious Callouts */}
      <g className="svg-pop">
        <polyline points="742,196 820,196" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="196" r="5.5" fill="#047857" />
        <DiagramCallout
          x={822}
          y={94}
          w={550}
          h={210}
          accent="#047857"
          stepLabel="01 / PEROXIDE SHIELD"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="742,468 820,468" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="468" r="5.5" fill="#6d28d9" />
        <DiagramCallout
          x={822}
          y={360}
          w={550}
          h={214}
          accent="#6d28d9"
          stepLabel="02 / REGENERATION"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>
    </svg>
  );
}

/** Slide 10: Four Essential Sulfur Co-Enzymes (Thiamine, Biotin, Lipoic Acid, Pantothenic Acid -> CoA-SH) */
export function BCoenzymesScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="drop10" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      {/* Top Row (Beat 0): Thiamine (B1) & Biotin (B7) */}
      <g className="svg-pop">
        {/* Card 1: Thiamine (B1 / TPP) */}
        <g transform="translate(64, 48)">
          <rect width="326" height="270" rx="20" fill="#eff6ff" stroke="#0369a1" strokeWidth="3" filter="url(#drop10)" />
          <text x="163" y="40" textAnchor="middle" fill="#0369a1" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            THIAMINE (VITAMIN B1)
          </text>
          {/* Thiazole Pentagon S-Ring */}
          <g transform="translate(163, 128)">
            <g className="svg-float">
              <polygon points="0,-54 52,-18 32,44 -32,44 -52,-18" fill="#ffffff" stroke="#0369a1" strokeWidth="3.5" />
              <circle cx="0" cy="-54" r="19" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
              <text x="0" y="-48" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                S
              </text>
              <text x="0" y="10" textAnchor="middle" fill="#0c4a6e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Thiazole
              </text>
            </g>
          </g>
          <text x="163" y="218" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            TPP Pyruvate Decarboxylase
          </text>
          <text x="163" y="242" textAnchor="middle" fill="#0369a1" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Pyruvate -&gt; Acetyl-CoA
          </text>
        </g>

        {/* Card 2: Biotin (B7) */}
        <g transform="translate(414, 48)">
          <rect width="326" height="270" rx="20" fill="#ecfdf5" stroke="#047857" strokeWidth="3" filter="url(#drop10)" />
          <text x="163" y="40" textAnchor="middle" fill="#047857" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            BIOTIN (VITAMIN B7)
          </text>
          {/* Fused Ureido + Thiophene S-Ring */}
          <g transform="translate(163, 120)">
            <g className="svg-float">
              <polygon points="-50,-38 4,-38 18,8 -44,24" fill="#d1fae5" stroke="#047857" strokeWidth="3" />
              <polygon points="4,-38 54,-10 42,40 -14,34 18,8" fill="#ffffff" stroke="#047857" strokeWidth="3.5" />
              <circle cx="42" cy="40" r="19" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
              <text x="42" y="46" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                S
              </text>
              <text x="-4" y="76" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Thiophene Ring
              </text>
            </g>
          </g>
          <text x="163" y="218" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            CO2 Carboxylase Carrier
          </text>
          <text x="163" y="242" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Pyruvate / Acetyl-CoA Carboxylase
          </text>
        </g>

        <polyline points="742,182 818,182" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="182" r="5.5" fill="#0369a1" />
        <DiagramCallout
          x={820}
          y={74}
          w={552}
          h={216}
          accent="#0369a1"
          stepLabel="01 / RING VITAMINS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Bottom Row (Beat 1): Lipoic Acid & Pantothenic Acid -> CoA-SH */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        {/* Card 3: Lipoic Acid */}
        <g transform="translate(64, 356)">
          <rect width="326" height="282" rx="20" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="3" filter="url(#drop10)" />
          <text x="163" y="40" textAnchor="middle" fill="#6d28d9" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            LIPOIC ACID (LIPOAMIDE)
          </text>
          {/* Swinging Dithiolane Arm */}
          <g transform="translate(163, 102)">
            <g className="svg-pendulum">
              <line x1="0" y1="-20" x2="0" y2="56" stroke="#6d28d9" strokeWidth="5" />
              <polygon points="-26,56 26,56 18,96 -18,96" fill="#ffffff" stroke="#6d28d9" strokeWidth="3.5" />
              <circle cx="-18" cy="96" r="15" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
              <text x="-18" y="102" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                S
              </text>
              <circle cx="18" cy="96" r="15" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
              <text x="18" y="102" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                S
              </text>
            </g>
          </g>
          <text x="163" y="236" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            Redox-Active Dithiolane Arm
          </text>
          <text x="163" y="260" textAnchor="middle" fill="#6d28d9" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            PDH & Alpha-KGDH Complexes
          </text>
        </g>

        {/* Card 4: Pantothenic Acid -> Coenzyme A (CoA-SH) */}
        <g transform="translate(414, 356)">
          <rect width="326" height="282" rx="20" fill="#fffbeb" stroke="#b45309" strokeWidth="3" filter="url(#drop10)" />
          <text x="163" y="40" textAnchor="middle" fill="#92400e" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            PANTOTHENIC ACID -&gt; CoA-SH
          </text>
          <g transform="translate(29, 98)">
            <rect width="128" height="62" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" />
            <text x="64" y="28" textAnchor="middle" fill="#78350f" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Acyl Group
            </text>
            <text x="64" y="48" textAnchor="middle" fill="#b45309" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CH3-C(=O)
            </text>

            {/* High-Energy Squiggle (~) Thioester Bond */}
            <path d="M 132 31 Q 144 16, 154 31 T 174 31" fill="none" stroke="#dc2626" strokeWidth="4.5" className="svg-spark" />

            <rect x="178" y="4" width="90" height="54" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
            <text x="223" y="29" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S-CoA
            </text>
            <text x="223" y="48" textAnchor="middle" fill="#dc2626" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ~ Thioester
            </text>
          </g>
          <text x="163" y="236" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            High-Energy Acyl Group Transfer
          </text>
          <text x="163" y="260" textAnchor="middle" fill="#b45309" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            TCA Entry & Fatty Acid Oxidation
          </text>
        </g>

        <polyline points="742,494 818,494" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="742" cy="494" r="5.5" fill="#6d28d9" />
        <DiagramCallout
          x={820}
          y={384}
          w={552}
          h={220}
          accent="#6d28d9"
          stepLabel="02 / THIOL COFACTORS"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>
    </svg>
  );
}
