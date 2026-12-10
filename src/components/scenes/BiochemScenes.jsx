import React from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/**
 * Slide 1: Structural Cross-Linking & Connective Matrices
 * Beat 0: Disulfide Bridges (-S-S-) in Human Insulin (51 aa) & IgG Antibody
 * Beat 1: Cysteine-Rich Alpha-Keratin Fibers (Hair & Nails)
 * Beat 2: Chondroitin-4/6-Sulfate Cartilage & Bone Matrix Hydration
 */
export function StructuralArchitectureScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="ribBlueS1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id="ribTealS1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="helixGoldS1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <radialGradient id="sBondS1" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <radialGradient id="hydShellS1" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#bae6fd" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.24" />
        </radialGradient>
        <filter id="dropS1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Disulfide Bridges (-S-S-) — Human Insulin & IgG */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropS1)" />
          <text x="338" y="29" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            COVALENT DISULFIDE BRIDGES (-S-S-): INSULIN (51 AA) &amp; IgG
          </text>

          {/* Insulin Sub-panel */}
          <g transform="translate(20, 42)">
            <rect width="380" height="134" rx="12" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
            <text x="190" y="20" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              HUMAN INSULIN (A: 21 aa | B: 30 aa)
            </text>
            {/* Intra-chain A6-A11 */}
            <path d="M 86 52 Q 134 24, 182 52" fill="none" stroke="#d97706" strokeWidth="3.5" className="svg-flow" />
            <text x="134" y="34" textAnchor="middle" fill="#92400e" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              A6-A11
            </text>
            {/* A-Chain */}
            <rect x="46" y="53" width="248" height="12" rx="6" fill="url(#ribBlueS1)" />
            <text x="332" y="63" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              A-Chain
            </text>
            {/* Inter-chain A7-B7 & A20-B19 */}
            <line x1="98" y1="65" x2="98" y2="104" stroke="#d97706" strokeWidth="4.5" className="svg-flow" />
            <circle cx="98" cy="84" r="8" fill="url(#sBondS1)" />
            <text x="130" y="88" fill="#92400e" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              A7-B7
            </text>
            <line x1="252" y1="65" x2="252" y2="104" stroke="#d97706" strokeWidth="4.5" className="svg-flow" />
            <circle cx="252" cy="84" r="8" fill="url(#sBondS1)" />
            <text x="292" y="88" fill="#92400e" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              A20-B19
            </text>
            {/* B-Chain */}
            <rect x="24" y="104" width="332" height="12" rx="6" fill="url(#ribTealS1)" />
            <text x="190" y="129" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              B-Chain (30 Amino Acids)
            </text>
          </g>

          {/* IgG Antibody Sub-panel */}
          <g transform="translate(416, 42)">
            <rect width="240" height="134" rx="12" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2" />
            <text x="120" y="20" textAnchor="middle" fill="#6d28d9" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              IMMUNOGLOBULIN (IgG)
            </text>
            <g transform="translate(120, 82)">
              <g className="svg-float">
                <path d="M 0 40 L 0 0 L -36 -32 M 0 0 L 36 -32" stroke="#6d28d9" strokeWidth="8" strokeLinecap="round" fill="none" />
                <path d="M -26 -10 L -50 -34 M 26 -10 L 50 -34" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" fill="none" />
                <circle cx="-43" cy="-32" r="5" fill="#06b6d4" className="svg-spark" />
                <circle cx="43" cy="-32" r="5" fill="#06b6d4" className="svg-spark" />
                <line x1="-11" y1="12" x2="11" y2="12" stroke="#d97706" strokeWidth="3.5" className="svg-flow" />
                <line x1="-11" y1="22" x2="11" y2="22" stroke="#d97706" strokeWidth="3.5" className="svg-flow" />
                <circle cx="-24" cy="-10" r="4.5" fill="url(#sBondS1)" />
                <circle cx="24" cy="-10" r="4.5" fill="url(#sBondS1)" />
              </g>
            </g>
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
          stepLabel="01 / -S-S- BRIDGES"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Cysteine-Rich Alpha-Keratin (Hair & Nails) */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.8" filter="url(#dropS1)" />
          <text x="338" y="29" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            CYSTEINE-RICH ALPHA-KERATIN (HAIR &amp; NAILS)
          </text>

          <g transform="translate(20, 44)">
            <rect width="188" height="62" rx="10" fill="#ffffff" stroke="#d97706" strokeWidth="1.8" />
            <path d="M 18 28 C 46 10, 74 44, 108 24 C 134 10, 154 36, 170 18" fill="none" stroke="#78350f" strokeWidth="9" strokeLinecap="round" />
            <path d="M 18 28 C 46 10, 74 44, 108 24 C 134 10, 154 36, 170 18" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="6 5" />
            <text x="94" y="54" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              HAIR (~14% CYSTEINE)
            </text>
          </g>

          <g transform="translate(20, 118)">
            <rect width="188" height="62" rx="10" fill="#ffffff" stroke="#d97706" strokeWidth="1.8" />
            <rect x="24" y="10" width="140" height="26" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="94" y="27" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Hard Alpha-Keratin
            </text>
            <text x="94" y="54" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              NAIL PLATE LAMINAE
            </text>
          </g>

          <g transform="translate(226, 44)">
            <rect width="430" height="136" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <g transform="translate(22, 16)">
              <g className="svg-stretch">
                <path
                  d="M 8 28 Q 48 6, 88 28 T 168 28 T 248 28 T 328 28 T 384 28"
                  fill="none"
                  stroke="url(#helixGoldS1)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <path
                  d="M 8 86 Q 48 108, 88 86 T 168 86 T 248 86 T 328 86 T 384 86"
                  fill="none"
                  stroke="url(#ribBlueS1)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                {[64, 144, 224, 304, 360].map((rx) => (
                  <g key={rx}>
                    <line x1={rx} y1="33" x2={rx} y2="81" stroke="#b45309" strokeWidth="4" className="svg-flow" />
                    <circle cx={rx} cy="48" r="8.5" fill="url(#sBondS1)" />
                    <text x={rx} y="52" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      S
                    </text>
                    <circle cx={rx} cy="68" r="8.5" fill="url(#sBondS1)" />
                    <text x={rx} y="72" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      S
                    </text>
                  </g>
                ))}
              </g>
            </g>
            <text x="215" y="126" textAnchor="middle" fill="#0c4a6e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              DENSE -S-S- RUNGS -&gt; TENSILE STRENGTH &amp; INSOLUBILITY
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
          stepLabel="02 / KERATIN"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Chondroitin Sulfates — Cartilage & Bone Matrix */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropS1)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            CHONDROITIN-4/6-SULFATES: CARTILAGE &amp; BONE HYDRATION
          </text>

          <g transform="translate(20, 44)">
            <rect width="176" height="136" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <g transform="translate(88, 22)">
              <g className="svg-squish">
                <rect x="-54" y="-8" width="108" height="20" rx="5" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
                <text x="0" y="6" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  AXIAL LOAD
                </text>
                <path d="M -18 16 L -18 28 L -25 28 L -14 38 L -3 28 L -10 28 L -10 16 Z" fill="#0284c7" />
                <path d="M 10 16 L 10 28 L 3 28 L 14 38 L 25 28 L 18 28 L 18 16 Z" fill="#0284c7" />
              </g>
            </g>
            <rect x="22" y="76" width="132" height="22" rx="10" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.8" className="svg-cushion" />
            <text x="88" y="91" textAnchor="middle" fill="#0c4a6e" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Articular Cushion
            </text>
            <rect x="26" y="106" width="124" height="20" rx="5" fill="#fde68a" stroke="#b45309" strokeWidth="1.5" />
            <text x="88" y="120" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              BONE MATRIX
            </text>
          </g>

          <g transform="translate(212, 44)">
            <g className="svg-cushion">
              <rect width="444" height="136" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2" />
              <path
                d="M 28 70 C 90 42, 146 98, 222 70 C 298 42, 354 98, 416 70"
                fill="none"
                stroke="#047857"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {[78, 174, 270, 366].map((sx, idx) => (
                <g key={sx} transform={`translate(${sx}, ${idx % 2 === 0 ? 48 : 88})`}>
                  <circle r="27" fill="url(#hydShellS1)" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="4 3" className="svg-pulse" />
                  <line x1="0" y1="0" x2="0" y2={idx % 2 === 0 ? 14 : -14} stroke="#b45309" strokeWidth="3" />
                  <rect x="-27" y="-12" width="54" height="24" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
                  <text x="0" y="4" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    SO4(2-)
                  </text>
                  <text x="0" y={idx % 2 === 0 ? -18 : 26} textAnchor="middle" fill="#0369a1" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    H2O Shell
                  </text>
                </g>
              ))}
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
          stepLabel="03 / GAG MATRIX"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Slide 2: Sulfhydryl Catalysis & Cellular Redox Shield
 * Beat 0: Nucleophilic -SH Enzyme Active Sites (100% Catalytic Velocity)
 * Beat 1: Heavy-Metal (Hg++, Pb++) Mercaptide Inhibition
 * Beat 2: Glutathione (GSH) Peroxide Detox & NADPH Regeneration Cycle
 */
export function CatalysisRedoxScene({ beat, beats }) {
  const inhibited = beat >= 1;
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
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
        <filter id="dropS2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Top Left Zone (Beats 0 & 1): Enzyme Catalytic Pocket + Inhibition Bar */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="364" rx="18" fill="#f8fafc" stroke={inhibited ? '#dc2626' : '#0369a1'} strokeWidth="2.8" filter="url(#dropS2)" />
          <text x="338" y="32" textAnchor="middle" fill="#0f172a" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            ENZYME CATALYTIC POCKET (-SH THIOL SITE &amp; HEAVY-METAL BLOCKADE)
          </text>

          <g transform="translate(68, 52)">
            <path
              d="M 88 122 C 18 52, 98 0, 198 10 L 198 66 L 158 96 L 200 136 L 200 194 C 98 208, 18 168, 88 122 Z"
              fill="url(#enzBodyS2)"
              stroke="#0c4a6e"
              strokeWidth="2.5"
            />
            <text x="112" y="102" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
              ENZYME
            </text>
            <text x="112" y="122" textAnchor="middle" fill="#fef08a" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Catalytic Fold
            </text>

            {/* Nucleophilic -SH Groups */}
            <g className={!inhibited ? 'svg-pulse' : ''}>
              <line x1="176" y1="78" x2="216" y2="78" stroke="#b45309" strokeWidth="5" />
              <circle cx="230" cy="78" r="20" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
              <text x="230" y="83" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                -SH
              </text>

              <line x1="176" y1="130" x2="216" y2="130" stroke="#b45309" strokeWidth="5" />
              <circle cx="230" cy="130" r="20" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
              <text x="230" y="135" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                -SH
              </text>
            </g>

            {/* Substrate Docking / Deflection */}
            <g
              transform={!inhibited ? 'translate(278, 60)' : 'translate(384, 16) rotate(14)'}
              opacity={!inhibited ? 1 : 0.48}
              style={{ transition: 'all 0.55s ease' }}
            >
              <polygon points="0,44 38,8 136,8 136,80 38,80" fill="#d1fae5" stroke="#047857" strokeWidth="2.5" />
              <text x="78" y="41" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
                Substrate
              </text>
              <text x="78" y="60" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                {!inhibited ? 'ACTIVE TURNOVER' : 'BLOCKED OUT'}
              </text>
            </g>

            {/* Heavy Metal Mercaptide Blockers (Beat >= 1) */}
            <g className={`beat-stage ${inhibited ? 'visible' : 'hidden'}`}>
              <g transform="translate(284, 104)">
                <g className="svg-pop">
                  <line x1="-36" y1="-18" x2="-18" y2="-8" stroke="#dc2626" strokeWidth="4.5" />
                  <line x1="-36" y1="18" x2="-18" y2="8" stroke="#dc2626" strokeWidth="4.5" />
                  <circle cx="0" cy="0" r="30" fill="url(#heavyS2)" stroke="#7f1d1d" strokeWidth="2.5" />
                  <text x="0" y="6" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    Hg++
                  </text>
                </g>
              </g>
              <g transform="translate(362, 164)">
                <g className="svg-pop">
                  <circle cx="0" cy="0" r="24" fill="url(#heavyS2)" stroke="#7f1d1d" strokeWidth="2" />
                  <text x="0" y="5" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    Pb++
                  </text>
                </g>
              </g>
            </g>
          </g>

          {/* Kinetic Velocity Bar */}
          <g transform="translate(48, 284)">
            <rect width="580" height="58" rx="12" fill={!inhibited ? '#ecfdf5' : '#fef2f2'} stroke={!inhibited ? '#047857' : '#dc2626'} strokeWidth="2" />
            <text x="290" y="23" textAnchor="middle" fill={!inhibited ? '#065f46' : '#991b1b'} fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              {!inhibited ? 'FREE -SH NUCLEOPHILE: 100% CATALYTIC VELOCITY' : 'HEAVY METAL MERCAPTIDE (-S-Hg-S-): ENZYME HALTED'}
            </text>
            <rect x="40" y="34" width="500" height="12" rx="6" fill="rgba(15,23,42,0.1)" />
            <rect
              x="40"
              y="34"
              width={!inhibited ? '480' : '44'}
              height="12"
              rx="6"
              fill={!inhibited ? '#10b981' : '#ef4444'}
              style={{ transition: 'width 0.6s ease, fill 0.4s ease' }}
            />
          </g>
        </g>
      </g>

      {/* Bottom Left Zone (Beat 2): Glutathione (GSH) Tripeptide & Redox Cycle */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 418)">
          <rect width="676" height="248" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropS2)" />
          <text x="338" y="30" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            GLUTATHIONE (Glu-Cys(-SH)-Gly) ANTIOXIDANT REDOX CYCLE
          </text>

          <g transform="translate(22, 46)">
            <rect width="166" height="184" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2" />
            <text x="83" y="22" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              TRIPEPTIDE
            </text>
            {[
              { y: 34, label: 'Glu', bg: '#eff6ff', stroke: '#0369a1', tc: '#0c4a6e' },
              { y: 84, label: 'Cys (-SH)', bg: '#fef3c7', stroke: '#b45309', tc: '#92400e' },
              { y: 134, label: 'Gly', bg: '#f5f3ff', stroke: '#6d28d9', tc: '#5b21b6' },
            ].map((aa) => (
              <g key={aa.label} transform={`translate(21, ${aa.y})`}>
                <rect width="124" height="36" rx="8" fill={aa.bg} stroke={aa.stroke} strokeWidth="2" />
                <text x="62" y="23" textAnchor="middle" fill={aa.tc} fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                  {aa.label}
                </text>
              </g>
            ))}
          </g>

          <g transform="translate(206, 46)">
            <rect width="448" height="184" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />

            <g transform="translate(18, 48)">
              <g className="svg-pulse">
                <rect width="126" height="86" rx="12" fill="#d1fae5" stroke="#047857" strokeWidth="2.5" />
                <text x="63" y="34" textAnchor="middle" fill="#065f46" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
                  2 GSH
                </text>
                <text x="63" y="54" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Active -SH
                </text>
                <text x="63" y="72" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  2 x (-SH)
                </text>
              </g>
            </g>

            <g transform="translate(304, 48)">
              <rect width="126" height="86" rx="12" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
              <text x="63" y="34" textAnchor="middle" fill="#92400e" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
                GSSG
              </text>
              <text x="63" y="54" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Disulfide Dimer
              </text>
              <text x="63" y="72" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                GS - S - SG
              </text>
            </g>

            <path d="M 146 58 Q 224 14, 302 58" fill="none" stroke="#0369a1" strokeWidth="3.5" className="svg-flow" />
            <polygon points="296,49 309,61 290,63" fill="#0369a1" />
            <rect x="160" y="10" width="128" height="32" rx="6" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
            <text x="224" y="25" textAnchor="middle" fill="#0c4a6e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              H2O2 -&gt; 2 H2O
            </text>
            <text x="224" y="38" textAnchor="middle" fill="#0369a1" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              GSH Peroxidase
            </text>

            <path d="M 302 126 Q 224 170, 146 126" fill="none" stroke="#6d28d9" strokeWidth="3.5" className="svg-flow" />
            <polygon points="152,135 139,123 158,121" fill="#6d28d9" />
            <rect x="150" y="142" width="148" height="32" rx="6" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="1.5" />
            <text x="224" y="157" textAnchor="middle" fill="#5b21b6" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              NADPH -&gt; NADP+
            </text>
            <text x="224" y="170" textAnchor="middle" fill="#6d28d9" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              GSH Reductase
            </text>
          </g>
        </g>
      </g>

      {/* Right Column: Three Non-Overlapping Callouts */}
      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#b45309" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#b45309"
          stepLabel="01 / CATALYSIS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="734,344 804,344" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="344" r="5" fill="#dc2626" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={194}
          accent="#dc2626"
          stepLabel="02 / INHIBITION"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <polyline points="734,567 804,567" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#047857" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#047857"
          stepLabel="03 / REDOX SHIELD"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Slide 3: Sulfur Co-Enzymes & Universal Transmethylation
 * Beat 0: Thiamine (B1 / TPP) & Biotin (B7) Sulfur Rings
 * Beat 1: Lipoic Acid & Pantothenic Acid -> CoA-SH Thioester
 * Beat 2: S-Adenosyl Methionine (SAM) Universal Methyl (-CH3) Donor
 */
export function CoenzymesSamScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="samCoreS3" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <filter id="dropS3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Thiamine (B1) & Biotin (B7) */}
      <g className="svg-pop">
        <g transform="translate(56, 32)">
          <rect width="326" height="194" rx="18" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropS3)" />
          <text x="163" y="30" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            THIAMINE (VITAMIN B1 / TPP)
          </text>
          <g transform="translate(163, 96)">
            <g className="svg-float">
              <polygon points="0,-36 36,-12 22,30 -22,30 -36,-12" fill="#ffffff" stroke="#0369a1" strokeWidth="3" />
              <circle cx="0" cy="-36" r="14" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
              <text x="0" y="-31" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                S
              </text>
              <text x="0" y="8" textAnchor="middle" fill="#0c4a6e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Thiazole
              </text>
            </g>
          </g>
          <text x="163" y="156" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">
            Pyruvate Decarboxylase Co-Factor
          </text>
          <text x="163" y="176" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Pyruvate -&gt; Acetyl-CoA
          </text>
        </g>

        <g transform="translate(406, 32)">
          <rect width="326" height="194" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropS3)" />
          <text x="163" y="30" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            BIOTIN (VITAMIN B7)
          </text>
          <g transform="translate(163, 92)">
            <g className="svg-float">
              <polygon points="-38,-28 2,-28 14,6 -32,18" fill="#d1fae5" stroke="#047857" strokeWidth="2.5" />
              <polygon points="2,-28 40,-8 32,28 -10,24 14,6" fill="#ffffff" stroke="#047857" strokeWidth="3" />
              <circle cx="32" cy="28" r="14" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
              <text x="32" y="33" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                S
              </text>
            </g>
          </g>
          <text x="163" y="156" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">
            Thiophene CO2 Carboxylase Carrier
          </text>
          <text x="163" y="176" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Pyruvate / Acetyl-CoA Carboxylase
          </text>
        </g>

        <polyline points="734,129 804,129" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="129" r="5" fill="#0369a1" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={194}
          accent="#0369a1"
          stepLabel="01 / S-RINGS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Lipoic Acid & Pantothenic Acid -> CoA-SH */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 250)">
          <rect width="326" height="194" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.8" filter="url(#dropS3)" />
          <text x="163" y="30" textAnchor="middle" fill="#6d28d9" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            LIPOIC ACID (LIPOAMIDE)
          </text>
          <g transform="translate(163, 62)">
            <g className="svg-pendulum">
              <line x1="0" y1="0" x2="0" y2="38" stroke="#6d28d9" strokeWidth="4" />
              <polygon points="-20,38 20,38 14,68 -14,68" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.8" />
              <circle cx="-14" cy="68" r="12" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
              <text x="-14" y="72" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                S
              </text>
              <circle cx="14" cy="68" r="12" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
              <text x="14" y="72" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                S
              </text>
            </g>
          </g>
          <text x="163" y="158" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">
            Redox-Active Dithiolane Arm
          </text>
          <text x="163" y="178" textAnchor="middle" fill="#6d28d9" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            PDH &amp; Alpha-KGDH Complexes
          </text>
        </g>

        <g transform="translate(406, 250)">
          <rect width="326" height="194" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.8" filter="url(#dropS3)" />
          <text x="163" y="30" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            PANTOTHENIC ACID -&gt; CoA-SH
          </text>
          <g transform="translate(29, 64)">
            <rect width="116" height="54" rx="10" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="58" y="24" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">
              Acyl Group
            </text>
            <text x="58" y="42" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CH3-C(=O)
            </text>
            <path d="M 120 27 Q 132 14, 142 27 T 162 27" fill="none" stroke="#dc2626" strokeWidth="4" className="svg-spark" />
            <rect x="166" y="2" width="102" height="50" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="217" y="24" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S-CoA
            </text>
            <text x="217" y="42" textAnchor="middle" fill="#dc2626" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ~ Thioester
            </text>
          </g>
          <text x="163" y="158" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">
            High-Energy Acyl Group Transfer
          </text>
          <text x="163" y="178" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            TCA Cycle &amp; Beta-Oxidation
          </text>
        </g>

        <polyline points="734,347 804,347" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="347" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={806}
          y={250}
          w={578}
          h={194}
          accent="#6d28d9"
          stepLabel="02 / THIOL COFACTORS"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): S-Adenosyl Methionine (SAM) Universal Methyl Donor */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#f8fafc" stroke="#b45309" strokeWidth="2.8" filter="url(#dropS3)" />
          <text x="338" y="29" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            S-ADENOSYL METHIONINE (SAM): UNIVERSAL TRANSMETHYLATION
          </text>

          <g transform="translate(20, 46)">
            <rect width="128" height="44" rx="8" fill="#eff6ff" stroke="#0369a1" strokeWidth="1.8" />
            <text x="64" y="20" textAnchor="middle" fill="#0c4a6e" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              L-Methionine
            </text>
            <text x="64" y="36" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + ATP (MAT)
            </text>

            <path d="M 64 48 L 64 70" stroke="#b45309" strokeWidth="3.5" className="svg-flow" />

            <g transform="translate(64, 112)">
              <g className="svg-float">
                <circle r="40" fill="url(#samCoreS3)" stroke="#78350f" strokeWidth="2" />
                <text x="0" y="-4" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
                  SAM
                </text>
                <text x="0" y="14" textAnchor="middle" fill="#fef3c7" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Ad-S+-CH3
                </text>
              </g>
              <g transform="translate(46, -24)">
                <g className="svg-spark">
                  <circle r="17" fill="#d1fae5" stroke="#047857" strokeWidth="2" />
                  <text x="0" y="4" textAnchor="middle" fill="#065f46" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    -CH3
                  </text>
                </g>
              </g>
            </g>
          </g>

          <path d="M 162 126 L 214 126" stroke="#047857" strokeWidth="4" className="svg-flow" />
          <polygon points="210,118 224,126 210,134" fill="#047857" />

          {[
            { x: 230, y: 46, title: 'DNA Methylation', sub: 'Epigenetic Control', bg: '#eff6ff', stroke: '#0369a1', tc: '#0c4a6e' },
            { x: 448, y: 46, title: 'Epinephrine', sub: 'From Norepinephrine', bg: '#fffbeb', stroke: '#b45309', tc: '#92400e' },
            { x: 230, y: 120, title: 'Creatine Fuel', sub: 'From Guanidoacetate', bg: '#ecfdf5', stroke: '#047857', tc: '#065f46' },
            { x: 448, y: 120, title: 'Phosphatidylcholine', sub: 'Membrane Lecithin', bg: '#f5f3ff', stroke: '#6d28d9', tc: '#5b21b6' },
          ].map((card) => (
            <g key={card.title} transform={`translate(${card.x}, ${card.y})`}>
              <rect width="206" height="60" rx="10" fill={card.bg} stroke={card.stroke} strokeWidth="2" />
              <text x="103" y="26" textAnchor="middle" fill={card.tc} fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                {card.title}
              </text>
              <text x="103" y="46" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {card.sub}
              </text>
            </g>
          ))}
        </g>

        <polyline points="734,567 804,567" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#b45309" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#b45309"
          stepLabel="03 / SAM DONOR"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Slide 4: PAPS — Sole Active Sulfate Donor & Hepatic Detoxification
 * Beat 0: Two-Step Sulfate Activation (ATP + SO4(2-) -> APS -> PAPS)
 * Beat 1: Structural GAG & Steroid Hormone Sulfation
 * Beat 2: Hepatic Detoxification of Gut Phenols & Indoles -> Indoxyl Sulfate
 */
export function PapsSulfoconjugationScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="dropS4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Stage 1 (Beat 0): ATP + SO4(2-) -> APS -> PAPS */}
      <g transform="translate(56, 36)">
        <g className="svg-pop">
          <rect width="676" height="190" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="3" filter="url(#dropS4)" />
          <text x="338" y="34" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
            STAGE 1: SULFATE ACTIVATION — PAPS (SOLE SULFATE DONOR)
          </text>

          <g transform="translate(30, 56)">
            <rect width="176" height="104" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
            <text x="88" y="36" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ATP + SO4(2-)
            </text>
            <text x="88" y="64" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              ATP Sulfurylase
            </text>
            <text x="88" y="86" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Step 1 Activation
            </text>

            <path d="M 184 52 L 222 52" stroke="#b45309" strokeWidth="4" className="svg-flow" />
            <polygon points="218,44 234,52 218,60" fill="#b45309" />

            <rect x="238" width="132" height="104" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
            <text x="304" y="42" textAnchor="middle" fill="#92400e" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
              APS
            </text>
            <text x="304" y="68" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + ATP (APS Kinase)
            </text>
            <text x="304" y="88" textAnchor="middle" fill="#92400e" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Step 2 Phosphorylation
            </text>

            <path d="M 376 52 L 414 52" stroke="#b45309" strokeWidth="4" className="svg-flow" />
            <polygon points="410,44 426,52 410,60" fill="#b45309" />

            <rect x="430" width="186" height="104" rx="12" fill="#b45309" stroke="#78350f" strokeWidth="2.5" className="svg-pulse" />
            <text x="523" y="42" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="800" fontFamily="Outfit, sans-serif">
              PAPS
            </text>
            <text x="523" y="68" textAnchor="middle" fill="#fef3c7" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Active SO4(2-) Donor
            </text>
            <text x="523" y="88" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              100% Exclusive Source
            </text>
          </g>
        </g>
      </g>

      <g className="svg-pop">
        <polyline points="734,131 804,131" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="131" r="5" fill="#b45309" />
        <DiagramCallout
          x={806}
          y={36}
          w={578}
          h={190}
          accent="#b45309"
          stepLabel="01 / PAPS SYNTHESIS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Stage 2 (Beat 1): GAG Matrix & Steroid Hormone Sulfation */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 252)">
          <rect width="676" height="190" rx="18" fill="#eff6ff" stroke="#0369a1" strokeWidth="3" filter="url(#dropS4)" />
          <text x="338" y="34" textAnchor="middle" fill="#0c4a6e" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
            STAGE 2: BIOSYNTHETIC SULFOTRANSFERASE TARGETS
          </text>

          <g transform="translate(30, 56)">
            <rect width="292" height="104" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2.2" />
            <text x="146" y="34" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Sulfated GAGs
            </text>
            <text x="146" y="60" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Chondroitin &amp; Heparan Sulfates
            </text>
            <text x="146" y="84" textAnchor="middle" fill="#0c4a6e" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cartilage, Bone &amp; Basement Matrix
            </text>
          </g>

          <g transform="translate(354, 56)">
            <rect width="292" height="104" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.2" />
            <text x="146" y="34" textAnchor="middle" fill="#6d28d9" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Steroids &amp; Cerebrosides
            </text>
            <text x="146" y="60" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Sulfolipids &amp; Steroid Sulfates
            </text>
            <text x="146" y="84" textAnchor="middle" fill="#5b21b6" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Myelin Sheath &amp; Hormone Transport
            </text>
          </g>
        </g>

        <polyline points="734,347 804,347" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="347" r="5" fill="#0369a1" />
        <DiagramCallout
          x={806}
          y={252}
          w={578}
          h={190}
          accent="#0369a1"
          stepLabel="02 / MATRIX &amp; STEROIDS"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Stage 3 (Beat 2): Hepatic Detoxification of Phenols & Indoles */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="196" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="3" filter="url(#dropS4)" />
          <text x="338" y="34" textAnchor="middle" fill="#065f46" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
            STAGE 3: HEPATIC DETOXIFICATION OF XENOBIOTICS
          </text>

          <g transform="translate(30, 56)">
            <rect width="248" height="108" rx="12" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.2" />
            <text x="124" y="34" textAnchor="middle" fill="#dc2626" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Toxic Phenols &amp; Indoles
            </text>
            <text x="124" y="60" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Gut Tryptophan Putrefaction
            </text>
            <text x="124" y="84" textAnchor="middle" fill="#991b1b" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Lipophilic -&gt; Toxic Load
            </text>
          </g>

          <path d="M 288 110 L 358 110" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="352,100 370,110 352,120" fill="#047857" />
          <text x="328" y="92" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            + PAPS
          </text>

          <g transform="translate(376, 56)">
            <g className="svg-pulse">
              <rect width="270" height="108" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.5" />
              <text x="135" y="34" textAnchor="middle" fill="#065f46" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Indoxyl &amp; Phenyl Sulfate
              </text>
              <text x="135" y="60" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Water-Soluble Conjugate
              </text>
              <text x="135" y="84" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Non-Toxic -&gt; Renal Clearance
              </text>
            </g>
          </g>
        </g>

        <polyline points="734,566 804,566" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="566" r="5" fill="#047857" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={196}
          accent="#047857"
          stepLabel="03 / DETOXIFICATION"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}
