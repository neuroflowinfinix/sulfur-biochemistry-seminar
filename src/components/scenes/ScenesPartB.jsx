import React, { useState } from 'react';

/** Act 6: 3D Heterocyclic Sulfur Co-Enzymes (B1, B7, Lipoic, CoA-SH) & SAM Methyl Cannon */
export function CoenzymesSamScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="samOrb" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <filter id="drop3d6" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Beat 0: Central S-Cofactor 3D Gyroscope + Thiamine (B1) & Biotin (B7) */}
      <g className="svg-pop">
        <g transform="translate(640, 174)" filter="url(#drop3d6)">
          <ellipse rx="108" ry="44" fill="none" stroke="rgba(2,132,199,0.3)" strokeWidth="2.5" className="svg-gyro-a" />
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
        <circle r="7" fill="#0284c7">
          <animateMotion dur="1.2s" repeatCount="indefinite" path="M 474 100 L 556 150" />
        </circle>
        <g transform="translate(106, 36)" filter="url(#drop3d6)">
          <rect width="368" height="122" rx="61" fill="#f0f9ff" stroke="#0284c7" strokeWidth="3.2" />
          <polygon points="62,24 94,42 82,78 42,78 30,42" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" className="svg-spin-slow" />
          <text x="62" y="59" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S
          </text>
          <text x="118" y="48" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Thiamine (B1)
          </text>
          <text x="118" y="74" fill="#334155" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">
            Thiazole S-ring (TPP)
          </text>
          <text x="118" y="96" fill="#0284c7" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            DECARBOXYLATION
          </text>
        </g>

        <path d="M 724 150 L 806 100" stroke="#059669" strokeWidth="5.5" className="svg-flow" />
        <circle r="7" fill="#059669">
          <animateMotion dur="1.2s" repeatCount="indefinite" path="M 806 100 L 724 150" />
        </circle>
        <g transform="translate(806, 36)" filter="url(#drop3d6)">
          <rect width="368" height="122" rx="61" fill="#ecfdf5" stroke="#059669" strokeWidth="3.2" />
          <polygon points="62,24 94,42 82,78 42,78 30,42" fill="#a7f3d0" stroke="#047857" strokeWidth="3" className="svg-spin-rev" />
          <text x="62" y="59" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            S
          </text>
          <text x="118" y="48" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Biotin (B7)
          </text>
          <text x="118" y="74" fill="#334155" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">
            Thiophene S-ring CO2 carrier
          </text>
          <text x="118" y="96" fill="#059669" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            CARBOXYLATION
          </text>
        </g>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Lipoic Acid Pendulum + Pantothenic -> CoA-SH */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 556 198 L 474 248" stroke="#7c3aed" strokeWidth="5.5" className="svg-flow" />
        <g transform="translate(106, 188)" filter="url(#drop3d6)">
          <rect width="368" height="122" rx="61" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="3.2" />
          <g transform="translate(62, 26)" className="svg-pendulum">
            <line x1="0" y1="0" x2="0" y2="46" stroke="#7c3aed" strokeWidth="6" strokeLinecap="round" />
            <circle cx="0" cy="52" r="17" fill="url(#samOrb)" stroke="#78350f" strokeWidth="2" />
            <text x="0" y="57" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S-S
            </text>
          </g>
          <text x="118" y="48" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Lipoic Acid
          </text>
          <text x="118" y="74" fill="#334155" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">
            1,2-Dithiolane -S-S- arm
          </text>
          <text x="118" y="96" fill="#7c3aed" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            PDH REDOX SHUTTLE
          </text>
        </g>

        <path d="M 724 198 L 806 248" stroke="#d97706" strokeWidth="5.5" className="svg-flow" />
        <g transform="translate(806, 188)" filter="url(#drop3d6)">
          <rect width="368" height="122" rx="61" fill="#fffbeb" stroke="#d97706" strokeWidth="3.2" />
          <circle cx="62" cy="61" r="32" fill="url(#samOrb)" stroke="#92400e" strokeWidth="2.5" className="svg-pulse" />
          <text x="62" y="67" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            -SH
          </text>
          <text x="112" y="48" fill="#0f172a" fontSize="21" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Pantothenic -&gt; CoA
          </text>
          <text x="112" y="74" fill="#334155" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">
            Acetyl~S-CoA thioester bond
          </text>
          <text x="112" y="96" fill="#b45309" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            TCA &amp; LIPID ACTIVATION
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): 3D SAM Methyl Cannon */}
      <g transform="translate(106, 350)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`} filter="url(#drop3d6)">
        <rect width="1068" height="158" rx="79" fill="#ffffff" stroke="#0284c7" strokeWidth="3.5" />
        <text x="534" y="34" textAnchor="middle" fill="#0284c7" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SAM (S-ADENOSYL METHIONINE) — TRANSMETHYLATION ENGINE
        </text>

        <rect x="42" y="52" width="250" height="80" rx="40" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
        <text x="167" y="88" textAnchor="middle" fill="#92400e" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Methionine + ATP
        </text>
        <text x="167" y="114" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          MAT ENZYME
        </text>

        <path d="M 298 92 L 382 92" stroke="#d97706" strokeWidth="6" className="svg-flow" />

        <rect x="386" y="48" width="296" height="88" rx="44" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
        <text x="534" y="88" textAnchor="middle" fill="#0f172a" fontSize="25" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SAM (-S+-CH3)
        </text>
        <text x="534" y="114" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">
          High-Energy Sulfonium Donor
        </text>

        <path d="M 688 92 L 786 92" stroke="#059669" strokeWidth="6" className="svg-flow" />
        {beat >= 2 && (
          <>
            <circle r="11" fill="url(#samOrb)">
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
          DNA, Epinephrine, Creatine
        </text>
      </g>
    </svg>
  );
}

/** Act 7: 3D Gut-Liver-Kidney Axis & PAPS Sole Sulfate Shuttle */
export function PapsDetoxScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="liver3d" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe4e6" />
          <stop offset="55%" stopColor="#fecdd3" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
        <radialGradient id="papsCore3d" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
        <filter id="drop3d7" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      <path
        d="M 210 156 C 210 42, 480 20, 770 46 C 1020 68, 1116 148, 1060 264 C 1004 364, 794 332, 654 372 C 480 424, 226 366, 210 156 Z"
        fill="url(#liver3d)"
        fillOpacity="0.42"
        stroke="#e11d48"
        strokeWidth="3.5"
      />
      <text x="640" y="64" textAnchor="middle" fill="#be123c" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        HEPATIC SULFOCONJUGATION (ATP -&gt; APS -&gt; PAPS)
      </text>

      {/* Beat 0: Gut Flora Input (Tryptophan -> Phenol/Indole) + GAGs */}
      <g transform="translate(82, 114)" className="svg-pop" filter="url(#drop3d7)">
        <circle cx="142" cy="116" r="114" fill="#fff1f2" stroke="#e11d48" strokeWidth="4" />
        <text x="142" y="56" textAnchor="middle" fill="#be123c" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. PORTAL INPUT
        </text>
        <circle cx="94" cy="110" r="30" fill="#fda4af" stroke="#be123c" strokeWidth="2.5" className="svg-float" />
        <text x="94" y="116" textAnchor="middle" fill="#881337" fontSize="14" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Phenol
        </text>
        <circle cx="190" cy="110" r="30" fill="#fda4af" stroke="#be123c" strokeWidth="2.5" className="svg-float" />
        <text x="190" y="116" textAnchor="middle" fill="#881337" fontSize="14" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Indole
        </text>
        <rect x="46" y="158" width="192" height="36" rx="18" fill="#ffffff" stroke="#e11d48" strokeWidth="2" />
        <text x="142" y="181" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
          Gut Flora + GAGs
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): 3D PAPS Sole Sulfate Shuttle */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 340 230 L 494 230" stroke="#e11d48" strokeWidth="8" className="svg-flow" />

        <g transform="translate(640, 230)" filter="url(#drop3d7)">
          <ellipse rx="146" ry="56" fill="none" stroke="rgba(217,119,6,0.35)" strokeWidth="2.5" className="svg-gyro-a" />
          <circle r="128" fill="#fffbeb" stroke="#d97706" strokeWidth="4.5" />
          <circle r="106" fill="none" stroke="#f59e0b" strokeWidth="5" strokeDasharray="18 9" className="svg-spin-slow" />
          <text x="0" y="-60" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SOLE ACTIVE DONOR
          </text>
          <text x="0" y="-12" textAnchor="middle" fill="#b45309" fontSize="42" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            PAPS
          </text>
          <circle cx="0" cy="46" r="38" fill="url(#papsCore3d)" stroke="#78350f" strokeWidth="2.5" className="svg-float" />
          <text x="0" y="53" textAnchor="middle" fill="#ffffff" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SO4(2-)
          </text>
        </g>

        <g transform="translate(210, 428)" filter="url(#drop3d7)">
          <rect width="860" height="68" rx="34" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
          <text x="430" y="41" textAnchor="middle" fill="#92400e" fontSize="17.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            3&apos;-Phosphoadenosine-5&apos;-Phosphosulfate (PAPS) is the ONLY sulfate donor
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): Water-Soluble Indoxyl Sulfate + Sulfated GAGs */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <path d="M 772 230 L 940 230" stroke="#059669" strokeWidth="8" className="svg-flow" />
        {beat >= 2 && (
          <>
            <circle r="11" fill="url(#papsCore3d)">
              <animateMotion dur="1.3s" repeatCount="indefinite" path="M 340 230 L 940 230" />
            </circle>
            <circle r="9" fill="#059669">
              <animateMotion dur="1.3s" begin="0.65s" repeatCount="indefinite" path="M 772 230 L 940 230" />
            </circle>
          </>
        )}

        <g transform="translate(946, 114)" filter="url(#drop3d7)">
          <circle cx="126" cy="116" r="114" fill="#ecfdf5" stroke="#059669" strokeWidth="4" className="svg-pulse" />
          <text x="126" y="56" textAnchor="middle" fill="#047857" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            3. RENAL CLEARANCE
          </text>
          <text x="126" y="102" textAnchor="middle" fill="#0f172a" fontSize="22.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Indoxyl Sulfate
          </text>
          <text x="126" y="132" textAnchor="middle" fill="#059669" fontSize="15" fontWeight="700" fontFamily="Inter, sans-serif">
            Polar Detox Conjugate
          </text>
          <rect x="34" y="158" width="184" height="36" rx="18" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
          <text x="126" y="181" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            + SULFATED GAGs
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 8: 3D Liver Oxidation -> Renal Glomerulus -> ~1.0 g/day Volumetric Flask -> 80/10/10 Cylinders */
export function ExcretionFlowScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="flaskGold3d" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <filter id="drop3d8" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Beat 0: 3D Liver Oxidation */}
      <g transform="translate(94, 34)" className="svg-pop" filter="url(#drop3d8)">
        <path
          d="M 20 88 C 20 26, 150 8, 276 28 C 362 44, 382 100, 328 142 C 268 182, 166 168, 110 180 C 46 196, 20 152, 20 88 Z"
          fill="#ffe4e6"
          stroke="#e11d48"
          strokeWidth="4"
        />
        <text x="192" y="80" textAnchor="middle" fill="#be123c" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. LIVER OXIDATION
        </text>
        <text x="192" y="114" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          All S -&gt; Sulfate (SO4)
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): 3D Kidney Filtration + Volumetric Flask */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <path d="M 436 126 L 546 126" stroke="#d97706" strokeWidth="7" className="svg-flow" />
        {beat >= 1 && (
          <circle r="10" fill="#facc15" stroke="#92400e" strokeWidth="2.2">
            <animateMotion dur="1.1s" repeatCount="indefinite" path="M 436 126 L 546 126" />
          </circle>
        )}

        <g transform="translate(546, 42)" filter="url(#drop3d8)">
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

        <g transform="translate(860, 26)" filter="url(#drop3d8)">
          <circle cx="114" cy="24" r="6.5" fill="#f59e0b" className="svg-drip" />
          <path d="M 80 16 L 148 16 L 156 72 L 206 170 C 212 188, 200 202, 180 202 L 48 202 C 28 202, 16 188, 22 170 L 72 72 Z" fill="#ffffff" stroke="#64748b" strokeWidth="4" />
          <path d="M 50 122 L 178 122 L 200 170 C 204 184, 194 196, 178 196 L 50 196 C 34 196, 24 184, 28 170 Z" fill="url(#flaskGold3d)" />
          <text x="114" y="166" textAnchor="middle" fill="#78350f" fontSize="28" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            ~1.0 g/day
          </text>
          <text x="114" y="226" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            TOTAL URINARY SULFUR
          </text>
        </g>
      </g>

      {/* Beat 2 (Appears ONLY on Click 2): 80% / 10% / 10% Partition with Grams/Day Context */}
      <g transform="translate(88, 286)" className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`} filter="url(#drop3d8)">
        <rect width="1104" height="232" rx="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2.8" />

        <rect x="36" y="24" width="1032" height="50" rx="16" fill="#f1f5f9" stroke="#cbd5e1" />
        <rect x="40" y="28" width={beat >= 2 ? 818 : 70} height="42" rx="12" fill="url(#flaskGold3d)" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="862" y="28" width={beat >= 2 ? 102 : 0} height="42" rx="8" fill="#06b6d4" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="968" y="28" width={beat >= 2 ? 98 : 0} height="42" rx="10" fill="#8b5cf6" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <text x="448" y="55" textAnchor="middle" fill="#0f172a" fontSize="17.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          80% INORGANIC (~0.8 g/d) | 10% ETHEREAL | 10% NEUTRAL
        </text>

        <g transform="translate(36, 94)">
          <rect width="330" height="114" rx="20" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <text x="24" y="46" fill="#d97706" fontSize="34" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            80%
          </text>
          <text x="114" y="42" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Inorganic (~0.8 g)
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
            Ethereal (~0.1 g)
          </text>
          <text x="24" y="84" fill="#475569" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">
            Gut putrefaction (phenol/indoxyl)
          </text>
        </g>

        <g transform="translate(738, 94)">
          <rect width="330" height="114" rx="20" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.5" />
          <text x="24" y="46" fill="#7c3aed" fontSize="34" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="114" y="42" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Neutral (~0.1 g)
          </text>
          <text x="24" y="84" fill="#475569" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif">
            Unoxidized; diet-independent
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 9: 3D Specular Glassware Wet-Lab Bench with Reaction Equations & Clinical Gauge Needle */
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
        <linearGradient id="glassTube3d" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="30%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <filter id="drop3d9" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      <rect x="86" y="418" width="1108" height="26" rx="13" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.5" />

      {/* TUBE 1: INORGANIC (80%) */}
      <g
        transform="translate(134, 30)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube1Manual((prev) => (prev === null ? !showTube1Ppt : !prev));
        }}
      >
        <text x="140" y="24" textAnchor="middle" fill="#b45309" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. INORGANIC (80%)
        </text>
        {showTube1Ppt && (
          <g className="svg-pop">
            <rect x="128" y="34" width="24" height="32" rx="10" fill="#0284c7" />
            <polygon points="133,66 147,66 140,84" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.8" />
            <circle cx="140" cy="88" r="6" fill="#0284c7" className="svg-drip" />
          </g>
        )}
        <path d="M 96 96 L 96 300 A 44 44 0 0 0 184 300 L 184 96" fill="url(#glassTube3d)" stroke="#64748b" strokeWidth="4.5" filter="url(#drop3d9)" />
        <path d="M 101 168 L 101 300 A 39 39 0 0 0 179 300 L 179 168 Z" fill="#fef08a" />
        <line x1="112" y1="114" x2="112" y2="280" stroke="rgba(255,255,255,0.75)" strokeWidth="6" strokeLinecap="round" />
        {showTube1Ppt && (
          <g>
            <path d="M 101 268 L 101 300 A 39 39 0 0 0 179 300 L 179 268 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            {[112, 126, 140, 154, 168].map((cx, idx) => (
              <circle
                key={cx}
                cx={cx}
                cy={176}
                r="5.5"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="1"
                style={{ animation: `snowFall ${1.25 + idx * 0.2}s linear infinite` }}
              />
            ))}
          </g>
        )}
        <rect x="12" y="424" width="256" height="54" rx="27" fill={showTube1Ppt ? '#fef3c7' : '#f1f5f9'} stroke="#d97706" strokeWidth="2.5" />
        <text x="140" y="448" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube1Ppt ? 'BaCl2 -> White BaSO4' : 'Add Direct BaCl2'}
        </text>
        <text x="140" y="468" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          SO4(2-) + Ba2+ -&gt; BaSO4(s)
        </text>
      </g>

      {/* TUBE 2: ETHEREAL (10%) */}
      <g
        transform="translate(500, 30)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube2Manual((prev) => (prev === null ? !showTube2Ppt : !prev));
        }}
      >
        <text x="140" y="24" textAnchor="middle" fill="#0369a1" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. ETHEREAL (10%)
        </text>
        {showTube2Ppt && (
          <g className="svg-steam">
            <path d="M 124 80 Q 114 62, 124 44" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 156 80 Q 166 62, 156 44" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}
        <path d="M 96 96 L 96 274 A 44 44 0 0 0 184 274 L 184 96" fill="url(#glassTube3d)" stroke="#64748b" strokeWidth="4.5" filter="url(#drop3d9)" />
        <path d="M 101 168 L 101 274 A 39 39 0 0 0 179 274 L 179 168 Z" fill="#bae6fd" />
        <line x1="112" y1="114" x2="112" y2="256" stroke="rgba(255,255,255,0.75)" strokeWidth="6" strokeLinecap="round" />
        {showTube2Ppt && (
          <g className="svg-pop">
            <rect x="128" y="348" width="24" height="28" rx="5" fill="#475569" />
            <g transform="translate(140, 348)" className="svg-flame">
              <path d="M -20 0 Q 0 -54, 20 0 Q 0 12, -20 0 Z" fill="#f97316" />
              <path d="M -10 0 Q 0 -30, 10 0 Z" fill="#0284c7" />
            </g>
            {[118, 140, 162].map((cx, idx) => (
              <circle
                key={cx}
                cx={cx}
                cy={260}
                r="5"
                fill="#0284c7"
                style={{ animation: `bubbleRise ${0.95 + idx * 0.22}s ease-in infinite` }}
              />
            ))}
            <path d="M 101 252 L 101 274 A 39 39 0 0 0 179 274 L 179 252 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          </g>
        )}
        <rect x="12" y="424" width="256" height="54" rx="27" fill={showTube2Ppt ? '#e0f2fe' : '#f1f5f9'} stroke="#0284c7" strokeWidth="2.5" />
        <text x="140" y="448" textAnchor="middle" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube2Ppt ? 'Boil HCl + BaCl2 -> ppt' : 'Boil HCl + BaCl2'}
        </text>
        <text x="140" y="468" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Gut Stasis / Putrefaction
        </text>
      </g>

      {/* TUBE 3: NEUTRAL (10%) */}
      <g
        transform="translate(866, 30)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          setTube3Manual((prev) => (prev === null ? !showTube3Spike : !prev));
        }}
      >
        <text x="140" y="24" textAnchor="middle" fill="#6d28d9" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          3. NEUTRAL (10%)
        </text>
        <path d="M 96 96 L 96 300 A 44 44 0 0 0 184 300 L 184 96" fill="url(#glassTube3d)" stroke="#64748b" strokeWidth="4.5" filter="url(#drop3d9)" />
        <path
          d={
            showTube3Spike
              ? 'M 101 120 L 101 300 A 39 39 0 0 0 179 300 L 179 120 Z'
              : 'M 101 194 L 101 300 A 39 39 0 0 0 179 300 L 179 194 Z'
          }
          fill={showTube3Spike ? '#f59e0b' : '#ddd6fe'}
          style={{ transition: 'all 0.65s ease' }}
        />
        <line x1="112" y1="114" x2="112" y2="280" stroke="rgba(255,255,255,0.75)" strokeWidth="6" strokeLinecap="round" />
        {showTube3Spike && (
          <g className="svg-pop">
            <rect x="64" y="194" width="152" height="38" rx="19" fill="#ffffff" stroke="#b45309" strokeWidth="2.5" />
            <text x="140" y="218" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              JAUNDICE SPIKE
            </text>
          </g>
        )}
        <rect x="6" y="424" width="268" height="54" rx="27" fill={showTube3Spike ? '#f5f3ff' : '#f1f5f9'} stroke="#7c3aed" strokeWidth="2.5" />
        <text x="140" y="448" textAnchor="middle" fill="#6d28d9" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          {showTube3Spike ? 'Taurocholic Acid Spike' : 'Check Jaundice Marker'}
        </text>
        <text x="140" y="468" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Jaundice &amp; Amino Acidurias
        </text>
      </g>
    </svg>
  );
}

/** Act 10: 3D Holographic Metabolic Gyroscope + 4 Stations + Video Reel Trigger */
export function SynthesisTheaterScene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 560" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="core3d10" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="60%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
        <filter id="drop3d10" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.16" />
        </filter>
      </defs>

      <g transform="translate(640, 276)">
        <ellipse rx="236" ry="96" fill="none" stroke="rgba(2, 132, 199, 0.25)" strokeWidth="3" className="svg-gyro-a" />
        <ellipse rx="236" ry="96" transform="rotate(60)" fill="none" stroke="rgba(217, 119, 6, 0.28)" strokeWidth="3" className="svg-gyro-b" />
        <circle r="196" fill="none" stroke="rgba(217, 119, 6, 0.24)" strokeWidth="6" />
        <circle r="196" fill="none" stroke="#0284c7" strokeWidth="6.5" className="svg-flow-slow" />
        <circle r="11" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5">
          <animateMotion dur="4.8s" repeatCount="indefinite" path="M 0,-196 A 196,196 0 1,1 0,196 A 196,196 0 1,1 0,-196" />
        </circle>
        <circle r="11" fill="#059669" stroke="#ffffff" strokeWidth="2.5">
          <animateMotion dur="4.8s" begin="2.4s" repeatCount="indefinite" path="M 0,-196 A 196,196 0 1,1 0,196 A 196,196 0 1,1 0,-196" />
        </circle>

        <circle r="98" fill="url(#core3d10)" stroke="#92400e" strokeWidth="4" className="svg-pulse" filter="url(#drop3d10)" />
        <text x="0" y="-8" textAnchor="middle" fill="#0f172a" fontSize="38" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SULFUR
        </text>
        <text x="0" y="20" textAnchor="middle" fill="#78350f" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          UJJWAL V.V. | 26025
        </text>
        <text x="0" y="42" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          FIRST YEAR MBBS
        </text>
      </g>

      {/* Beat 0: Stations 1 & 2 */}
      <g transform="translate(450, 26)" className="svg-pop" filter="url(#drop3d10)">
        <rect width="380" height="92" rx="46" fill="#ecfdf5" stroke="#059669" strokeWidth="3.2" />
        <text x="190" y="38" textAnchor="middle" fill="#047857" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. ORGANIC INTAKE
        </text>
        <text x="190" y="66" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700" fontFamily="Inter, sans-serif">
          Cysteine &amp; Methionine (~1% wt)
        </text>
      </g>

      <g transform="translate(848, 230)" className="svg-pop" filter="url(#drop3d10)">
        <rect width="380" height="92" rx="46" fill="#fffbeb" stroke="#d97706" strokeWidth="3.2" />
        <text x="190" y="38" textAnchor="middle" fill="#b45309" fontSize="16.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. STRUCTURAL LOCKS
        </text>
        <text x="190" y="66" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700" fontFamily="Inter, sans-serif">
          -S-S- (Insulin, IgG), Keratin, GAGs
        </text>
      </g>

      {/* Beat 1 (Appears ONLY on Click 1): Station 3 Catalysis & PAPS */}
      <g transform="translate(450, 436)" className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`} filter="url(#drop3d10)">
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
        <g transform="translate(52, 230)" filter="url(#drop3d10)">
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
          filter="url(#drop3d10)"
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
