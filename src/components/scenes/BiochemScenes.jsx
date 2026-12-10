import React from 'react';
import { CalloutCard, SlideGridRow } from '../../utils/richText.jsx';

/**
 * Sulfur Slide 1: Structural Cross-Linking & Connective Matrices
 */
export function StructuralArchitectureScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#0369a1"
        stepLabel="01 / -S-S- BRIDGES"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <linearGradient id="ribBlueS1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            <linearGradient id="ribTealS1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <radialGradient id="sBondS1" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#78350f" />
            </radialGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            COVALENT DISULFIDE BRIDGES (-S-S-): INSULIN (51 AA) &amp; IgG
          </text>

          {/* Insulin Sub-panel */}
          <g transform="translate(18, 40)">
            <rect width="398" height="142" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            <text x="199" y="21" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              HUMAN INSULIN (A: 21 aa | B: 30 aa)
            </text>
            <path d="M 90 54 Q 140 24, 190 54" fill="none" stroke="#d97706" strokeWidth="3.5" className="svg-flow" />
            <text x="140" y="36" textAnchor="middle" fill="#92400e" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              A6–A11
            </text>
            <rect x="44" y="55" width="262" height="12" rx="6" fill="url(#ribBlueS1)" />
            <text x="348" y="65" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              A-Chain
            </text>
            <line x1="102" y1="67" x2="102" y2="108" stroke="#d97706" strokeWidth="4.5" className="svg-flow" />
            <circle cx="102" cy="87" r="8.5" fill="url(#sBondS1)" />
            <text x="140" y="91" fill="#92400e" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              A7–B7
            </text>
            <line x1="262" y1="67" x2="262" y2="108" stroke="#d97706" strokeWidth="4.5" className="svg-flow" />
            <circle cx="262" cy="87" r="8.5" fill="url(#sBondS1)" />
            <text x="304" y="91" fill="#92400e" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              A20–B19
            </text>
            <rect x="24" y="108" width="350" height="12" rx="6" fill="url(#ribTealS1)" />
            <text x="199" y="135" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              B-Chain (30 Amino Acids)
            </text>
          </g>

          {/* IgG Antibody Sub-panel */}
          <g transform="translate(432, 40)">
            <rect width="250" height="142" rx="12" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2" />
            <text x="125" y="21" textAnchor="middle" fill="#6d28d9" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              IMMUNOGLOBULIN (IgG)
            </text>
            <g transform="translate(125, 86)">
              <g className="svg-float">
                <path d="M 0 42 L 0 0 L -38 -34 M 0 0 L 38 -34" stroke="#6d28d9" strokeWidth="8.5" strokeLinecap="round" fill="none" />
                <path d="M -27 -10 L -54 -36 M 27 -10 L 54 -36" stroke="#0369a1" strokeWidth="6" strokeLinecap="round" fill="none" />
                <circle cx="-46" cy="-34" r="5.5" fill="#06b6d4" className="svg-spark" />
                <circle cx="46" cy="-34" r="5.5" fill="#06b6d4" className="svg-spark" />
                <line x1="-12" y1="12" x2="12" y2="12" stroke="#d97706" strokeWidth="4" className="svg-flow" />
                <line x1="-12" y1="24" x2="12" y2="24" stroke="#d97706" strokeWidth="4" className="svg-flow" />
                <circle cx="-25" cy="-10" r="5" fill="url(#sBondS1)" />
                <circle cx="25" cy="-10" r="5" fill="url(#sBondS1)" />
              </g>
            </g>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#b45309"
        stepLabel="02 / KERATIN"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <linearGradient id="helixGoldS1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
            <linearGradient id="helixBlueS1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            <radialGradient id="sBondK1" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#78350f" />
            </radialGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            CYSTEINE-RICH ALPHA-KERATIN (HAIR &amp; NAILS)
          </text>

          <g transform="translate(18, 42)">
            <rect width="194" height="64" rx="10" fill="#ffffff" stroke="#d97706" strokeWidth="1.8" />
            <path d="M 20 28 C 48 10, 78 44, 112 24 C 138 10, 158 36, 174 18" fill="none" stroke="#78350f" strokeWidth="9" strokeLinecap="round" />
            <path d="M 20 28 C 48 10, 78 44, 112 24 C 138 10, 158 36, 174 18" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="6 5" />
            <text x="97" y="55" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              HAIR (~14% CYSTEINE)
            </text>
          </g>

          <g transform="translate(18, 116)">
            <rect width="194" height="64" rx="10" fill="#ffffff" stroke="#d97706" strokeWidth="1.8" />
            <rect x="26" y="10" width="142" height="26" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="97" y="27" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Hard Alpha-Keratin
            </text>
            <text x="97" y="55" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              NAIL PLATE LAMINAE
            </text>
          </g>

          <g transform="translate(228, 42)">
            <rect width="454" height="138" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <g transform="translate(24, 16)">
              <g className="svg-stretch">
                <path
                  d="M 8 28 Q 50 6, 92 28 T 176 28 T 260 28 T 344 28 T 404 28"
                  fill="none"
                  stroke="url(#helixGoldS1)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <path
                  d="M 8 86 Q 50 108, 92 86 T 176 86 T 260 86 T 344 86 T 404 86"
                  fill="none"
                  stroke="url(#helixBlueS1)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                {[68, 152, 236, 320, 380].map((rx) => (
                  <g key={rx}>
                    <line x1={rx} y1="33" x2={rx} y2="81" stroke="#b45309" strokeWidth="4" className="svg-flow" />
                    <circle cx={rx} cy="48" r="8.5" fill="url(#sBondK1)" />
                    <text x={rx} y="52" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      S
                    </text>
                    <circle cx={rx} cy="68" r="8.5" fill="url(#sBondK1)" />
                    <text x={rx} y="72" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      S
                    </text>
                  </g>
                ))}
              </g>
            </g>
            <text x="227" y="128" textAnchor="middle" fill="#0c4a6e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              DENSE -S-S- RUNGS → TENSILE STRENGTH &amp; INSOLUBILITY
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / GAG MATRIX"
        title={beats[2].title}
        body={beats[2].body}
      >
        {/* Fixed S1S1B3: generous spacing around H2O Shell labels, dashed hydration rings, and SO4^2- pills */}
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <radialGradient id="hydShellS1" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#bae6fd" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.22" />
            </radialGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            CHONDROITIN-4/6-SULFATES: CARTILAGE &amp; BONE HYDRATION
          </text>

          <g transform="translate(18, 42)">
            <rect width="174" height="140" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <g transform="translate(87, 22)">
              <g className="svg-squish">
                <rect x="-54" y="-8" width="108" height="20" rx="5" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
                <text x="0" y="6" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  AXIAL LOAD
                </text>
                <path d="M -18 16 L -18 28 L -25 28 L -14 38 L -3 28 L -10 28 L -10 16 Z" fill="#0284c7" />
                <path d="M 10 16 L 10 28 L 3 28 L 14 38 L 25 28 L 18 28 L 18 16 Z" fill="#0284c7" />
              </g>
            </g>
            <rect x="20" y="78" width="134" height="24" rx="10" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" className="svg-cushion" />
            <text x="87" y="94" textAnchor="middle" fill="#0c4a6e" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Articular Cushion
            </text>
            <rect x="25" y="110" width="124" height="20" rx="5" fill="#fde68a" stroke="#b45309" strokeWidth="1.5" />
            <text x="87" y="124" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              BONE MATRIX
            </text>
          </g>

          {/* Expanded GAG polymer container with wide separation between H2O shells */}
          <g transform="translate(208, 42)">
            <g className="svg-cushion">
              <rect width="474" height="140" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2" />
              <path
                d="M 24 72 C 92 46, 152 98, 237 72 C 322 46, 382 98, 450 72"
                fill="none"
                stroke="#047857"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              {[68, 178, 294, 406].map((sx, idx) => {
                const isTop = idx % 2 === 0;
                const cy = isTop ? 44 : 96;
                return (
                  <g key={sx} transform={`translate(${sx}, ${cy})`}>
                    <circle r="31" fill="url(#hydShellS1)" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 3" className="svg-pulse" />
                    <line x1="0" y1={isTop ? 13 : -13} x2="0" y2={isTop ? 26 : -26} stroke="#b45309" strokeWidth="2.8" />
                    <rect x="-26" y="-12" width="52" height="24" rx="7" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
                    <text x="0" y="4" textAnchor="middle" fill="#78350f" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      SO₄²⁻
                    </text>
                    <rect x="-28" y={isTop ? -36 : 20} width="56" height="15" rx="4" fill="#ffffff" fillOpacity="0.92" />
                    <text x="0" y={isTop ? -25 : 31} textAnchor="middle" fill="#0369a1" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      H₂O Shell
                    </text>
                  </g>
                );
              })}
            </g>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Sulfur Slide 2: Sulfhydryl Catalysis & Cellular Redox Shield
 * Persistent catalytic pocket across Beats 0-1, plus Glutathione redox row on Beat 2.
 */
export function CatalysisRedoxScene({ beat, beats }) {
  const inhibited = beat >= 1;
  return (
    <div className={`slide-persistent-stage ${beat >= 2 ? 'has-bottom-row' : 'only-top-section'}`}>
      {/* Top Grid Section: Left = Enzyme Catalytic Pocket; Right = Beat 0 + Beat 1 Callouts */}
      <div className="slide-grid-row is-active-row">
        <div className="slide-diagram-cell">
          <svg viewBox="0 0 700 356" preserveAspectRatio="xMidYMid meet" className="panel-svg">
            <defs>
              <radialGradient id="enzBodyS2" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="65%" stopColor="#0369a1" />
                <stop offset="100%" stopColor="#0c4a6e" />
              </radialGradient>
              <radialGradient id="heavyS2" cx="30%" cy="28%" r="68%">
                <stop offset="0%" stopColor="#fecaca" />
                <stop offset="55%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </radialGradient>
            </defs>
            <rect width="700" height="356" rx="18" fill="#f8fafc" stroke={inhibited ? '#dc2626' : '#0369a1'} strokeWidth="2.6" />
            <text x="350" y="30" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              ENZYME CATALYTIC POCKET (-SH THIOL SITE &amp; HEAVY-METAL BLOCKADE)
            </text>

            <g transform="translate(76, 52)">
              <path
                d="M 88 122 C 18 52, 98 0, 198 10 L 198 66 L 158 96 L 200 136 L 200 194 C 98 208, 18 168, 88 122 Z"
                fill="url(#enzBodyS2)"
                stroke="#0c4a6e"
                strokeWidth="2.5"
              />
              <text x="114" y="96" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
                ENZYME
              </text>
              {/* Fixed S1S2B1: High-contrast pill badge on dark blue enzyme */}
              <rect x="64" y="108" width="100" height="22" rx="6" fill="#fef9c3" stroke="#0c4a6e" strokeWidth="1.5" />
              <text x="114" y="123" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Catalytic Fold
              </text>

              <g className={!inhibited ? 'svg-pulse' : ''}>
                <line x1="176" y1="78" x2="216" y2="78" stroke="#b45309" strokeWidth="5" />
                <circle cx="230" cy="78" r="20" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
                <text x="230" y="83" textAnchor="middle" fill="#78350f" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  -SH
                </text>

                <line x1="176" y1="130" x2="216" y2="130" stroke="#b45309" strokeWidth="5" />
                <circle cx="230" cy="130" r="20" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
                <text x="230" y="135" textAnchor="middle" fill="#78350f" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  -SH
                </text>
              </g>

              <g
                transform={!inhibited ? 'translate(282, 60)' : 'translate(392, 16) rotate(14)'}
                opacity={!inhibited ? 1 : 0.45}
                style={{ transition: 'all 0.55s ease' }}
              >
                <polygon points="0,44 38,8 142,8 142,80 38,80" fill="#d1fae5" stroke="#047857" strokeWidth="2.5" />
                <text x="82" y="41" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Substrate
                </text>
                <text x="82" y="60" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {!inhibited ? 'ACTIVE TURNOVER' : 'BLOCKED OUT'}
                </text>
              </g>

              <g className={`beat-stage ${inhibited ? 'visible' : 'hidden'}`}>
                <g transform="translate(286, 104)">
                  <g className="svg-pop">
                    <line x1="-36" y1="-18" x2="-18" y2="-8" stroke="#dc2626" strokeWidth="4.5" />
                    <line x1="-36" y1="18" x2="-18" y2="8" stroke="#dc2626" strokeWidth="4.5" />
                    <circle cx="0" cy="0" r="30" fill="url(#heavyS2)" stroke="#7f1d1d" strokeWidth="2.5" />
                    <text x="0" y="6" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      Hg²⁺
                    </text>
                  </g>
                </g>
                <g transform="translate(366, 164)">
                  <g className="svg-pop">
                    <circle cx="0" cy="0" r="24" fill="url(#heavyS2)" stroke="#7f1d1d" strokeWidth="2" />
                    <text x="0" y="5" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      Pb²⁺
                    </text>
                  </g>
                </g>
              </g>
            </g>

            {/* Kinetic Velocity Bar */}
            <g transform="translate(50, 276)">
              <rect width="600" height="58" rx="12" fill={!inhibited ? '#ecfdf5' : '#fef2f2'} stroke={!inhibited ? '#047857' : '#dc2626'} strokeWidth="2" />
              <text x="300" y="23" textAnchor="middle" fill={!inhibited ? '#065f46' : '#991b1b'} fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                {!inhibited ? 'FREE -SH NUCLEOPHILE: 100% CATALYTIC VELOCITY' : 'HEAVY METAL MERCAPTIDE (-S-Hg-S-): ENZYME HALTED'}
              </text>
              <rect x="44" y="34" width="512" height="12" rx="6" fill="rgba(15,23,42,0.1)" />
              <rect
                x="44"
                y="34"
                width={!inhibited ? '492' : '46'}
                height="12"
                rx="6"
                fill={!inhibited ? '#10b981' : '#ef4444'}
                style={{ transition: 'width 0.6s ease, fill 0.4s ease' }}
              />
            </g>
          </svg>
        </div>

        <div className="row-connector-bridge" aria-hidden="true" style={{ '--bridge-color': inhibited ? '#dc2626' : '#b45309' }}>
          <span className="bridge-dot" />
          <span className="bridge-line" />
          <span className="bridge-arrow" />
        </div>

        <div className="slide-callout-cell stacked-callouts">
          <CalloutCard
            accent="#b45309"
            stepLabel="01 / CATALYSIS"
            title={beats[0].title}
            body={beats[0].body}
            active={beat === 0}
          />
          {beat >= 1 && (
            <CalloutCard
              accent="#dc2626"
              stepLabel="02 / INHIBITION"
              title={beats[1].title}
              body={beats[1].body}
              active={beat === 1}
            />
          )}
        </div>
      </div>

      {/* Bottom Row (Beat 2): Glutathione (GSH ⇌ GSSG) */}
      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / REDOX SHIELD"
        title={beats[2].title}
        body={beats[2].body}
      >
        {/* Fixed S1S2B3: expanded viewBox height + inner padding so NADPH pill never touches container border */}
        <svg viewBox="0 0 700 226" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="226" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="27" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            GLUTATHIONE (Glu-Cys(-SH)-Gly) ANTIOXIDANT REDOX CYCLE
          </text>

          <g transform="translate(20, 40)">
            <rect width="166" height="172" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2" />
            <text x="83" y="21" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              TRIPEPTIDE
            </text>
            {[
              { y: 31, label: 'Glu', bg: '#eff6ff', stroke: '#0369a1', tc: '#0c4a6e' },
              { y: 78, label: 'Cys (-SH)', bg: '#fef3c7', stroke: '#b45309', tc: '#78350f' },
              { y: 125, label: 'Gly', bg: '#f5f3ff', stroke: '#6d28d9', tc: '#5b21b6' },
            ].map((aa) => (
              <g key={aa.label} transform={`translate(21, ${aa.y})`}>
                <rect width="124" height="35" rx="8" fill={aa.bg} stroke={aa.stroke} strokeWidth="2" />
                <text x="62" y="22" textAnchor="middle" fill={aa.tc} fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  {aa.label}
                </text>
              </g>
            ))}
          </g>

          <g transform="translate(204, 40)">
            <rect width="476" height="172" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />

            <g transform="translate(18, 44)">
              <g className="svg-pulse">
                <rect width="128" height="84" rx="12" fill="#d1fae5" stroke="#047857" strokeWidth="2.4" />
                <text x="64" y="32" textAnchor="middle" fill="#065f46" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
                  2 GSH
                </text>
                <text x="64" y="52" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Active -SH
                </text>
                <text x="64" y="70" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  2 × (-SH)
                </text>
              </g>
            </g>

            <g transform="translate(330, 44)">
              <rect width="128" height="84" rx="12" fill="#fef3c7" stroke="#b45309" strokeWidth="2.4" />
              <text x="64" y="32" textAnchor="middle" fill="#92400e" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
                GSSG
              </text>
              <text x="64" y="52" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Disulfide Dimer
              </text>
              <text x="64" y="70" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                GS – S – SG
              </text>
            </g>

            <path d="M 148 52 Q 238 14, 328 52" fill="none" stroke="#0369a1" strokeWidth="3.2" className="svg-flow" />
            <polygon points="322,44 335,55 316,57" fill="#0369a1" />
            <rect x="170" y="9" width="136" height="32" rx="7" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
            <text x="238" y="23" textAnchor="middle" fill="#0c4a6e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              H₂O₂ → 2 H₂O
            </text>
            <text x="238" y="36" textAnchor="middle" fill="#0369a1" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              GSH Peroxidase
            </text>

            <path d="M 328 120 Q 238 156, 148 120" fill="none" stroke="#6d28d9" strokeWidth="3.2" className="svg-flow" />
            <polygon points="154,128 141,117 160,115" fill="#6d28d9" />
            <rect x="160" y="128" width="156" height="34" rx="7" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="1.5" />
            <text x="238" y="143" textAnchor="middle" fill="#5b21b6" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              NADPH → NADP⁺
            </text>
            <text x="238" y="156" textAnchor="middle" fill="#6d28d9" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              GSH Reductase
            </text>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Sulfur Slide 3: Sulfur Co-Enzymes & Universal Transmethylation
 */
export function CoenzymesSamScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#0369a1"
        stepLabel="01 / S-RINGS"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f8fafc" stroke="#0369a1" strokeWidth="2.4" />

          {/* Card 1: Thiamine (B1) */}
          <g transform="translate(18, 16)">
            <rect width="322" height="166" rx="14" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.2" />
            <text x="161" y="25" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              THIAMINE (VITAMIN B1 / TPP)
            </text>
            <g transform="translate(161, 80)">
              <g className="svg-float">
                <polygon points="0,-32 32,-10 20,26 -20,26 -32,-10" fill="#ffffff" stroke="#0369a1" strokeWidth="2.8" />
                <circle cx="0" cy="-32" r="13" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
                <text x="0" y="-27" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  S
                </text>
                <text x="0" y="8" textAnchor="middle" fill="#0c4a6e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Thiazole
                </text>
              </g>
            </g>
            <text x="161" y="134" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Pyruvate Decarboxylase Co-Factor
            </text>
            <text x="161" y="153" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Pyruvate → Acetyl-CoA
            </text>
          </g>

          {/* Card 2: Biotin (B7) */}
          <g transform="translate(360, 16)">
            <rect width="322" height="166" rx="14" fill="#ecfdf5" stroke="#047857" strokeWidth="2.2" />
            <text x="161" y="25" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              BIOTIN (VITAMIN B7)
            </text>
            <g transform="translate(161, 78)">
              <g className="svg-float">
                <polygon points="-36,-24 2,-24 14,6 -30,16" fill="#d1fae5" stroke="#047857" strokeWidth="2.4" />
                <polygon points="2,-24 38,-6 30,26 -8,22 14,6" fill="#ffffff" stroke="#047857" strokeWidth="2.8" />
                <circle cx="30" cy="26" r="13" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
                <text x="30" y="31" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  S
                </text>
              </g>
            </g>
            <text x="161" y="134" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Thiophene CO₂ Carboxylase Carrier
            </text>
            <text x="161" y="153" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Pyruvate / Acetyl-CoA Carboxylase
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#6d28d9"
        stepLabel="02 / THIOL COFACTORS"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f8fafc" stroke="#6d28d9" strokeWidth="2.4" />

          <g transform="translate(18, 16)">
            <rect width="322" height="166" rx="14" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.2" />
            <text x="161" y="25" textAnchor="middle" fill="#6d28d9" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              LIPOIC ACID (LIPOAMIDE)
            </text>
            <g transform="translate(161, 44)">
              <g className="svg-pendulum">
                <line x1="0" y1="0" x2="0" y2="34" stroke="#6d28d9" strokeWidth="3.8" />
                <polygon points="-20,34 20,34 14,62 -14,62" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.5" />
                <circle cx="-14" cy="62" r="11.5" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
                <text x="-14" y="66" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  S
                </text>
                <circle cx="14" cy="62" r="11.5" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
                <text x="14" y="66" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  S
                </text>
              </g>
            </g>
            <text x="161" y="134" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Redox-Active Dithiolane Arm
            </text>
            <text x="161" y="153" textAnchor="middle" fill="#6d28d9" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              PDH &amp; Alpha-KGDH Complexes
            </text>
          </g>

          <g transform="translate(360, 16)">
            <rect width="322" height="166" rx="14" fill="#fffbeb" stroke="#b45309" strokeWidth="2.2" />
            <text x="161" y="25" textAnchor="middle" fill="#92400e" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              PANTOTHENIC ACID → CoA-SH
            </text>
            <g transform="translate(26, 52)">
              <rect width="116" height="54" rx="10" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
              <text x="58" y="23" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">
                Acyl Group
              </text>
              <text x="58" y="42" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                CH₃-C(=O)
              </text>
              <path d="M 120 27 Q 132 14, 142 27 T 162 27" fill="none" stroke="#dc2626" strokeWidth="4" className="svg-spark" />
              <rect x="166" y="2" width="104" height="50" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
              <text x="218" y="24" textAnchor="middle" fill="#78350f" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                S-CoA
              </text>
              <text x="218" y="42" textAnchor="middle" fill="#b91c1c" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                ~ Thioester
              </text>
            </g>
            <text x="161" y="134" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              High-Energy Acyl Group Transfer
            </text>
            <text x="161" y="153" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              TCA Cycle &amp; Beta-Oxidation
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#b45309"
        stepLabel="03 / SAM DONOR"
        title={beats[2].title}
        body={beats[2].body}
      >
        {/* Fixed S1S3B3: high-contrast dark bronze-amber core in SAM circle */}
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <radialGradient id="samCoreS3" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="65%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </radialGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#f8fafc" stroke="#b45309" strokeWidth="2.4" />
          <text x="350" y="27" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            S-ADENOSYL METHIONINE (SAM): UNIVERSAL TRANSMETHYLATION
          </text>

          <g transform="translate(22, 42)">
            <rect width="132" height="44" rx="8" fill="#eff6ff" stroke="#0369a1" strokeWidth="1.8" />
            <text x="66" y="19" textAnchor="middle" fill="#0c4a6e" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              L-Methionine
            </text>
            <text x="66" y="36" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + ATP (MAT)
            </text>

            <path d="M 66 46 L 66 66" stroke="#b45309" strokeWidth="3.5" className="svg-flow" />

            <g transform="translate(66, 108)">
              <g className="svg-float">
                <circle r="41" fill="url(#samCoreS3)" stroke="#b45309" strokeWidth="2.5" />
                <text x="0" y="-4" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
                  SAM
                </text>
                <text x="0" y="15" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Ad-S⁺-CH₃
                </text>
              </g>
              <g transform="translate(48, -24)">
                <g className="svg-spark">
                  <circle r="17" fill="#d1fae5" stroke="#047857" strokeWidth="2" />
                  <text x="0" y="4" textAnchor="middle" fill="#065f46" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    -CH₃
                  </text>
                </g>
              </g>
            </g>
          </g>

          <path d="M 168 122 L 222 122" stroke="#047857" strokeWidth="4" className="svg-flow" />
          <polygon points="218,114 232,122 218,130" fill="#047857" />

          {[
            { x: 238, y: 44, title: 'DNA Methylation', sub: 'Epigenetic Control', bg: '#eff6ff', stroke: '#0369a1', tc: '#0c4a6e' },
            { x: 462, y: 44, title: 'Epinephrine', sub: 'From Norepinephrine', bg: '#fffbeb', stroke: '#b45309', tc: '#92400e' },
            { x: 238, y: 118, title: 'Creatine Fuel', sub: 'From Guanidoacetate', bg: '#ecfdf5', stroke: '#047857', tc: '#065f46' },
            { x: 462, y: 118, title: 'Phosphatidylcholine', sub: 'Membrane Lecithin', bg: '#f5f3ff', stroke: '#6d28d9', tc: '#5b21b6' },
          ].map((card) => (
            <g key={card.title} transform={`translate(${card.x}, ${card.y})`}>
              <rect width="214" height="62" rx="10" fill={card.bg} stroke={card.stroke} strokeWidth="2" />
              <text x="107" y="27" textAnchor="middle" fill={card.tc} fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                {card.title}
              </text>
              <text x="107" y="47" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {card.sub}
              </text>
            </g>
          ))}
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Sulfur Slide 4: PAPS — Sole Active Sulfate Donor & Hepatic Detoxification
 */
export function PapsSulfoconjugationScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#b45309"
        stepLabel="01 / PAPS SYNTHESIS"
        title={beats[0].title}
        body={beats[0].body}
      >
        {/* Fixed S1S4B1: enlarged APS box with generous padding for Step 2 Phosphorylation */}
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.6" />
          <text x="350" y="30" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            STAGE 1: SULFATE ACTIVATION — PAPS (SOLE SULFATE DONOR)
          </text>

          <g transform="translate(22, 48)">
            <rect width="176" height="122" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="88" y="42" textAnchor="middle" fill="#78350f" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ATP + SO₄²⁻
            </text>
            <text x="88" y="72" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              ATP Sulfurylase
            </text>
            <text x="88" y="98" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Step 1 Activation
            </text>

            <path d="M 182 61 L 214 61" stroke="#b45309" strokeWidth="4" className="svg-flow" />
            <polygon points="210,53 224,61 210,69" fill="#b45309" />

            <rect x="228" width="164" height="122" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
            <text x="310" y="42" textAnchor="middle" fill="#78350f" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
              APS
            </text>
            <text x="310" y="72" textAnchor="middle" fill="#78350f" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + ATP (APS Kinase)
            </text>
            <text x="310" y="98" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Step 2 Phosphorylation
            </text>

            <path d="M 398 61 L 430 61" stroke="#b45309" strokeWidth="4" className="svg-flow" />
            <polygon points="426,53 440,61 426,69" fill="#b45309" />

            <g transform="translate(444, 0)">
              <g className="svg-pulse">
                <rect width="212" height="122" rx="12" fill="#92400e" stroke="#451a03" strokeWidth="2.4" />
                <text x="106" y="44" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800" fontFamily="Outfit, sans-serif">
                  PAPS
                </text>
                <text x="106" y="74" textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Active SO₄²⁻ Donor
                </text>
                <text x="106" y="100" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  100% Exclusive Source
                </text>
              </g>
            </g>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#0369a1"
        stepLabel="02 / MATRIX & STEROIDS"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.6" />
          <text x="350" y="30" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            STAGE 2: BIOSYNTHETIC SULFOTRANSFERASE TARGETS
          </text>

          <g transform="translate(26, 48)">
            <rect width="308" height="122" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2.2" />
            <text x="154" y="38" textAnchor="middle" fill="#0369a1" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Sulfated GAGs
            </text>
            <text x="154" y="68" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Chondroitin &amp; Heparan Sulfates
            </text>
            <text x="154" y="96" textAnchor="middle" fill="#0c4a6e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cartilage, Bone &amp; Basement Matrix
            </text>
          </g>

          <g transform="translate(366, 48)">
            <rect width="308" height="122" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.2" />
            <text x="154" y="38" textAnchor="middle" fill="#6d28d9" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Steroids &amp; Cerebrosides
            </text>
            <text x="154" y="68" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Sulfolipids &amp; Steroid Sulfates
            </text>
            <text x="154" y="96" textAnchor="middle" fill="#5b21b6" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Myelin Sheath &amp; Hormone Transport
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / DETOXIFICATION"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.6" />
          <text x="350" y="30" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            STAGE 3: HEPATIC DETOXIFICATION OF XENOBIOTICS
          </text>

          <g transform="translate(26, 48)">
            <rect width="260" height="122" rx="12" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.2" />
            <text x="130" y="38" textAnchor="middle" fill="#dc2626" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Toxic Phenols &amp; Indoles
            </text>
            <text x="130" y="68" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Gut Tryptophan Putrefaction
            </text>
            <text x="130" y="96" textAnchor="middle" fill="#991b1b" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Lipophilic → Toxic Load
            </text>
          </g>

          <path d="M 296 109 L 382 109" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="376,99 394,109 376,119" fill="#047857" />
          <text x="342" y="90" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            + PAPS
          </text>

          <g transform="translate(400, 48)">
            <g className="svg-pulse">
              <rect width="274" height="122" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.4" />
              <text x="137" y="38" textAnchor="middle" fill="#065f46" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Indoxyl &amp; Phenyl Sulfate
              </text>
              <text x="137" y="68" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Water-Soluble Conjugate
              </text>
              <text x="137" y="96" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Non-Toxic → Renal Clearance
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}
