import React, { useState } from 'react';

/** Act 6: Sulfur Co-Enzymes (Thiamine, Biotin, Lipoic Acid, CoA-SH) & SAM Methyl Donor */
export function CoenzymesSamScene({ beat }) {
  const coenzymes = [
    { name: 'Thiamine (B1)', role: 'Thiazole sulfur ring (TPP)', x: 84, y: 120, color: '#0284c7', bg: '#f0f9ff', minBeat: 0 },
    { name: 'Biotin (B7)', role: 'Thiophene ring carboxylation', x: 760, y: 120, color: '#059669', bg: '#ecfdf5', minBeat: 0 },
    { name: 'Lipoic Acid', role: 'Dithiolane -S-S- redox arm', x: 84, y: 268, color: '#7c3aed', bg: '#f5f3ff', minBeat: 1 },
    { name: 'Pantothenic -> CoA-SH', role: 'Terminal -SH thioester energy', x: 760, y: 268, color: '#d97706', bg: '#fffbeb', minBeat: 1 },
  ];

  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      {/* Central Sulfur Co-Enzyme Core */}
      <g transform="translate(640, 245)">
        <circle r="92" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" strokeDasharray="10 6" className="svg-spin-slow" />
        <circle r="66" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
        <text x="0" y="-4" textAnchor="middle" fill="#b45309" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          S-COFACTOR
        </text>
        <text x="0" y="20" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CATALYSIS
        </text>
      </g>

      {/* Animated Conduits */}
      <line x1="550" y1="222" x2="520" y2="178" stroke="#0284c7" strokeWidth="4" className="svg-flow" />
      <line x1="730" y1="222" x2="760" y2="178" stroke="#059669" strokeWidth="4" className="svg-flow" />
      <line x1="550" y1="268" x2="520" y2="322" stroke="#7c3aed" strokeWidth="4" className="svg-flow" />
      <line x1="730" y1="268" x2="760" y2="322" stroke="#d97706" strokeWidth="4" className="svg-flow" />

      {coenzymes.map((item) => (
        <g
          key={item.name}
          transform={`translate(${item.x}, ${item.y})`}
          style={{ opacity: beat >= item.minBeat ? 1 : 0.3, transition: 'opacity 0.55s ease' }}
        >
          <rect width="436" height="114" rx="18" fill={item.bg} stroke={item.color} strokeWidth="2.4" />
          <circle cx="34" cy="36" r="10" fill={item.color} />
          <text x="56" y="43" fill="#0f172a" fontSize="21" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            {item.name}
          </text>
          <text x="26" y="74" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
            {item.role}
          </text>
          <text x="26" y="98" fill={item.color} fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            SULFUR-CONTAINING CO-ENZYME
          </text>
        </g>
      ))}

      {/* Bottom Stage: SAM Transmethylation Turbine */}
      <g transform="translate(84, 412)" style={{ opacity: beat >= 2 ? 1 : 0.3, transition: 'opacity 0.55s ease' }}>
        <rect width="1112" height="154" rx="22" fill="#ffffff" stroke="#0284c7" strokeWidth="2.4" />
        <text x="32" y="34" fill="#0284c7" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SAM (S-ADENOSYL METHIONINE) — UNIVERSAL METHYL (-CH3) DONOR
        </text>

        <rect x="32" y="54" width="276" height="78" rx="14" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
        <text x="170" y="88" textAnchor="middle" fill="#b45309" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Methionine + ATP
        </text>
        <text x="170" y="112" textAnchor="middle" fill="#475569" fontSize="12.5" fontFamily="JetBrains Mono, monospace">
          MAT Activation
        </text>

        <path d="M 314 93 L 402 93" stroke="#d97706" strokeWidth="5" className="svg-flow" />

        <rect x="406" y="50" width="290" height="86" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.4" />
        <text x="551" y="86" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SAM (-S+-CH3)
        </text>
        <text x="551" y="114" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">
          High-energy sulfonium methyl group
        </text>

        <path d="M 702 93 L 802 93" stroke="#059669" strokeWidth="5" className="svg-flow" />
        <circle r="7" fill="#f59e0b">
          <animateMotion dur="1.3s" repeatCount="indefinite" path="M 702 93 L 802 93" />
        </circle>

        <rect x="806" y="54" width="274" height="78" rx="14" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <text x="943" y="88" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Transmethylation
        </text>
        <text x="943" y="112" textAnchor="middle" fill="#334155" fontSize="12.5" fontFamily="Inter, sans-serif">
          Donates -CH3 to acceptor substrates
        </text>
      </g>
    </svg>
  );
}

/** Act 7: PAPS Hepatic Sulfoconjugation Pipeline */
export function PapsDetoxScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      {/* Stylized Light Anatomical Liver Silhouette */}
      <path
        d="M 160 220 C 160 110, 440 72, 760 100 C 1020 120, 1140 205, 1080 320 C 1020 420, 810 385, 660 430 C 480 488, 178 430, 160 220 Z"
        fill="#ffe4e6"
        fillOpacity="0.45"
        stroke="#fb7185"
        strokeWidth="2.5"
      />
      <text x="640" y="138" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        HEPATIC SULFOCONJUGATION PIPELINE (LIVER LOBULE)
      </text>

      {/* Main Fluid Conduit Across All 3 Stages */}
      <path d="M 380 286 L 900 286" stroke="#bae6fd" strokeWidth="14" strokeLinecap="round" />
      <path d="M 380 286 L 900 286" stroke="#d97706" strokeWidth="5" className="svg-flow" />

      {/* Stage 1: Input Stage */}
      <g transform="translate(84, 174)">
        <rect width="318" height="232" rx="20" fill="#ffffff" stroke="#e11d48" strokeWidth="2.4" />
        <rect width="318" height="44" rx="20" fill="#ffe4e6" />
        <text x="159" y="28" textAnchor="middle" fill="#be123c" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          1. INPUT TO LIVER
        </text>
        <text x="24" y="82" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Incoming Substrates:
        </text>
        <text x="24" y="114" fill="#334155" fontSize="14" fontFamily="Inter, sans-serif">
          - Toxic phenols &amp; indoles
        </text>
        <text x="36" y="136" fill="#64748b" fontSize="12.5" fontFamily="Inter, sans-serif">
          (from gut bacterial action)
        </text>
        <text x="24" y="174" fill="#334155" fontSize="14" fontFamily="Inter, sans-serif">
          - Glycosaminoglycan
        </text>
        <text x="36" y="196" fill="#334155" fontSize="14" fontFamily="Inter, sans-serif">
          (GAG) matrix precursors
        </text>
      </g>

      {/* Stage 2: PAPS Monopoly Catalyst */}
      <g transform="translate(468, 156)" style={{ opacity: beat >= 1 ? 1 : 0.35, transition: 'opacity 0.55s ease' }}>
        <rect width="344" height="268" rx="24" fill="#fffbeb" stroke="#d97706" strokeWidth="3.2" />
        <rect width="344" height="48" rx="24" fill="#fde68a" />
        <text x="172" y="30" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. SOLE CATALYST: PAPS
        </text>
        <circle cx="172" cy="118" r="42" fill="#facc15" stroke="#b45309" strokeWidth="2.5" className="svg-float" />
        <text x="172" y="125" textAnchor="middle" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SO4(2-)
        </text>
        <text x="172" y="186" textAnchor="middle" fill="#b45309" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          ONLY Active Sulfate Donor
        </text>
        <text x="172" y="214" textAnchor="middle" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
          Phosphoadenosine Phosphosulfate
        </text>
        <text x="172" y="238" textAnchor="middle" fill="#64748b" fontSize="12" fontFamily="JetBrains Mono, monospace">
          MANDATORY FOR SULFATION
        </text>
      </g>

      {/* Stage 3: Output Stage */}
      <g transform="translate(878, 174)" style={{ opacity: beat >= 2 ? 1 : 0.35, transition: 'opacity 0.55s ease' }}>
        <rect width="318" height="232" rx="20" fill="#ffffff" stroke="#059669" strokeWidth="2.4" />
        <rect width="318" height="44" rx="20" fill="#d1fae5" />
        <text x="159" y="28" textAnchor="middle" fill="#047857" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          3. DETOXIFIED OUTPUT
        </text>
        <text x="24" y="82" fill="#047857" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Water-Soluble Conjugates:
        </text>
        <text x="24" y="116" fill="#0f172a" fontSize="16" fontWeight="700" fontFamily="Inter, sans-serif">
          Indoxyl Sulfate
        </text>
        <text x="24" y="142" fill="#475569" fontSize="13.5" fontFamily="Inter, sans-serif">
          Safely cleared in urine via
        </text>
        <text x="24" y="162" fill="#475569" fontSize="13.5" fontFamily="Inter, sans-serif">
          renal glomerular filtration.
        </text>
        <text x="24" y="202" fill="#0284c7" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          + SULFATED GAGs
        </text>
      </g>

      {beat >= 1 && (
        <circle r="8" fill="#d97706">
          <animateMotion dur="1.8s" repeatCount="indefinite" path="M 400 286 L 880 286" />
        </circle>
      )}

      {/* Key Biochemical Rule Banner */}
      <g transform="translate(140, 456)">
        <rect width="1000" height="106" rx="18" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.2" />
        <text x="500" y="38" textAnchor="middle" fill="#b45309" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          KEY BIOCHEMICAL RULE: PAPS MONOPOLY
        </text>
        <text x="500" y="66" textAnchor="middle" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
          If sulfate is to be introduced into glycosaminoglycans or phenols for detoxification,
        </text>
        <text x="500" y="88" textAnchor="middle" fill="#0284c7" fontSize="14.5" fontWeight="700" fontFamily="Inter, sans-serif">
          it can ONLY be donated by Phosphoadenosine Phosphosulfate (PAPS).
        </text>
      </g>
    </svg>
  );
}

/** Act 8: Hepatic Oxidation -> Renal Clearance -> ~1.0 g/day Urinary Breakdown (80/10/10) */
export function ExcretionFlowScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      {/* Top 3 Physiological Stations */}
      <g transform="translate(84, 118)">
        <rect width="320" height="122" rx="18" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.2" />
        <text x="160" y="38" textAnchor="middle" fill="#be123c" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          1. HEPATIC OXIDATION
        </text>
        <text x="160" y="68" textAnchor="middle" fill="#334155" fontSize="14" fontFamily="Inter, sans-serif">
          All sulfur groups oxidized in liver
        </text>
        <text x="160" y="98" textAnchor="middle" fill="#b45309" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          -&gt; Sulfate (SO4)
        </text>
      </g>

      <path d="M 408 179 L 478 179" stroke="#d97706" strokeWidth="5" className="svg-flow" />

      <g transform="translate(480, 118)" style={{ opacity: beat >= 1 ? 1 : 0.35, transition: 'opacity 0.5s ease' }}>
        <rect width="320" height="122" rx="18" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.2" />
        <text x="160" y="38" textAnchor="middle" fill="#0369a1" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          2. RENAL FILTRATION
        </text>
        <text x="160" y="68" textAnchor="middle" fill="#334155" fontSize="14" fontFamily="Inter, sans-serif">
          Cleared via kidneys into urine
        </text>
        <text x="160" y="98" textAnchor="middle" fill="#0284c7" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          Urinary Excretion
        </text>
      </g>

      <path d="M 804 179 L 874 179" stroke="#0284c7" strokeWidth="5" className="svg-flow" />

      <g transform="translate(876, 118)" style={{ opacity: beat >= 1 ? 1 : 0.35, transition: 'opacity 0.5s ease' }}>
        <rect width="320" height="122" rx="18" fill="#fffbeb" stroke="#d97706" strokeWidth="2.6" />
        <text x="160" y="38" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          3. CALIBRATED DAILY OUTPUT
        </text>
        <text x="160" y="92" textAnchor="middle" fill="#d97706" fontSize="38" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          ~1.0 g / day
        </text>
      </g>

      {/* Animated 80 / 10 / 10 Partition Panel */}
      <g transform="translate(84, 266)" style={{ opacity: beat >= 2 ? 1 : 0.32, transition: 'opacity 0.55s ease' }}>
        <rect width="1112" height="304" rx="24" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <text x="36" y="42" fill="#0f172a" fontSize="19" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Three Categories of Urinary Sulfur (Total ~1 g/day = 100%)
        </text>

        {/* Animated Stacked Meter */}
        <rect x="36" y="62" width="1040" height="44" rx="12" fill="#f1f5f9" stroke="#cbd5e1" />
        <rect
          x="40"
          y="66"
          width={beat >= 2 ? 824 : 80}
          height="36"
          rx="9"
          fill="#facc15"
          style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }}
        />
        <rect
          x="868"
          y="66"
          width={beat >= 2 ? 102 : 0}
          height="36"
          rx="6"
          fill="#06b6d4"
          style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }}
        />
        <rect
          x="974"
          y="66"
          width={beat >= 2 ? 98 : 0}
          height="36"
          rx="8"
          fill="#8b5cf6"
          style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }}
        />
        <text x="452" y="90" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          80% INORGANIC SULFATES
        </text>

        {/* Category Cards */}
        <g transform="translate(36, 128)">
          <rect width="330" height="152" rx="16" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
          <text x="22" y="38" fill="#d97706" fontSize="28" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            80%
          </text>
          <text x="96" y="36" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Inorganic Sulfates
          </text>
          <text x="22" y="72" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            Proportional to dietary protein intake.
          </text>
          <text x="22" y="94" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            Isolated directly with BaCl2 reagent.
          </text>
          <text x="22" y="130" fill="#92400e" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            DIRECT WHITE BaSO4 PRECIPITATE
          </text>
        </g>

        <g transform="translate(391, 128)">
          <rect width="330" height="152" rx="16" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2" />
          <text x="22" y="38" fill="#0284c7" fontSize="28" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="96" y="36" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Ethereal / Organic
          </text>
          <text x="22" y="72" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            Conjugated phenol &amp; indoxyl sulfates.
          </text>
          <text x="22" y="94" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            Marks intestinal putrefaction &amp; stasis.
          </text>
          <text x="22" y="130" fill="#0369a1" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            BOIL WITH HCl + ADD BaCl2
          </text>
        </g>

        <g transform="translate(746, 128)">
          <rect width="330" height="152" rx="16" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2" />
          <text x="22" y="38" fill="#7c3aed" fontSize="28" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="96" y="36" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Neutral Sulfur
          </text>
          <text x="22" y="72" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            Unoxidized (amino acids, thiocyanates).
          </text>
          <text x="22" y="94" fill="#334155" fontSize="13.5" fontFamily="Inter, sans-serif">
            Diet-independent; elevated in jaundice.
          </text>
          <text x="22" y="130" fill="#6d28d9" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            TAUROCHOLIC ACID / AMINO ACIDURIA
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 9: Interactive Wet-Lab Diagnostics — 3 Animated Test Tubes with Live Reagent Triggers */
export function DiagnosticLabScene({ beat }) {
  const [tube1Tested, setTube1Tested] = useState(false);
  const [tube2Boiled, setTube2Boiled] = useState(false);
  const [tube3Jaundice, setTube3Jaundice] = useState(false);

  const showTube1Ppt = tube1Tested || beat >= 0;
  const showTube2Ppt = tube2Boiled || beat >= 1;
  const showTube3Marker = tube3Jaundice || beat >= 2;

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
        {/* Lab Bench Surface */}
        <rect x="64" y="114" width="1152" height="412" rx="26" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />

        {/* Tube 1: Inorganic Sulfates (80%) */}
        <g transform="translate(104, 134)">
          <rect width="332" height="368" rx="20" fill="#ffffff" stroke="#d97706" strokeWidth="2.4" />
          <text x="166" y="34" textAnchor="middle" fill="#b45309" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            INORGANIC SULFATES (80%)
          </text>
          <path d="M 134 62 L 134 226 A 32 32 0 0 0 198 226 L 198 62" fill="#f1f5f9" stroke="#64748b" strokeWidth="3" />
          <path d="M 137 126 L 137 226 A 29 29 0 0 0 195 226 L 195 126 Z" fill="#fef08a" />
          {showTube1Ppt && (
            <g>
              <path d="M 137 206 L 137 226 A 29 29 0 0 0 195 226 L 195 206 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
              {[148, 160, 174, 154, 184].map((cx, idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={132}
                  r="4"
                  fill="#ffffff"
                  stroke="#94a3b8"
                  strokeWidth="0.8"
                  style={{ animation: `snowFall ${1.4 + idx * 0.22}s linear infinite` }}
                />
              ))}
            </g>
          )}
          <text x="166" y="290" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Direct BaCl2 Reagent
          </text>
          <text x="166" y="314" textAnchor="middle" fill="#b45309" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Immediate white BaSO4 precipitate
          </text>
          <text x="166" y="336" textAnchor="middle" fill="#475569" fontSize="12.5" fontFamily="Inter, sans-serif">
            Proportional to protein intake
          </text>
        </g>

        {/* Tube 2: Ethereal / Conjugated Sulfates (10%) */}
        <g transform="translate(474, 134)">
          <rect width="332" height="368" rx="20" fill="#ffffff" stroke="#0284c7" strokeWidth="2.4" />
          <text x="166" y="34" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            ETHEREAL SULFATES (10%)
          </text>
          <path d="M 134 62 L 134 212 A 32 32 0 0 0 198 212 L 198 62" fill="#f1f5f9" stroke="#64748b" strokeWidth="3" />
          <path d="M 137 126 L 137 212 A 29 29 0 0 0 195 212 L 195 126 Z" fill="#bae6fd" />
          {showTube2Ppt && (
            <g>
              <path d="M 154 264 Q 166 236, 178 264 Q 166 274, 154 264 Z" fill="#f97316" />
              <path d="M 160 264 Q 166 246, 172 264 Z" fill="#0284c7" />
              {[150, 166, 182].map((cx, idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={204}
                  r="3.5"
                  fill="#0284c7"
                  style={{ animation: `bubbleRise ${1.1 + idx * 0.2}s ease-in infinite` }}
                />
              ))}
              <path d="M 137 196 L 137 212 A 29 29 0 0 0 195 212 L 195 196 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            </g>
          )}
          <text x="166" y="294" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Boil with HCl + BaCl2
          </text>
          <text x="166" y="318" textAnchor="middle" fill="#0369a1" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Gut bacterial putrefaction / stasis
          </text>
          <text x="166" y="340" textAnchor="middle" fill="#475569" fontSize="12.5" fontFamily="Inter, sans-serif">
            No direct ppt; requires acid boiling
          </text>
        </g>

        {/* Tube 3: Neutral / Unoxidized Sulfur (10%) */}
        <g transform="translate(844, 134)">
          <rect width="332" height="368" rx="20" fill="#ffffff" stroke="#7c3aed" strokeWidth="2.4" />
          <text x="166" y="34" textAnchor="middle" fill="#6d28d9" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            NEUTRAL SULFUR (10%)
          </text>
          <path d="M 134 62 L 134 226 A 32 32 0 0 0 198 226 L 198 62" fill="#f1f5f9" stroke="#64748b" strokeWidth="3" />
          <path
            d="M 137 126 L 137 226 A 29 29 0 0 0 195 226 L 195 126 Z"
            fill={showTube3Marker ? '#fbbf24' : '#ddd6fe'}
          />
          {showTube3Marker && (
            <text x="166" y="182" textAnchor="middle" fill="#78350f" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ELEVATED
            </text>
          )}
          <text x="166" y="290" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            Diet-Independent Fraction
          </text>
          <text x="166" y="314" textAnchor="middle" fill="#6d28d9" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Obstructive jaundice (taurocholic acid)
          </text>
          <text x="166" y="336" textAnchor="middle" fill="#475569" fontSize="12.5" fontFamily="Inter, sans-serif">
            &amp; amino acidurias (urochrome, SCN-)
          </text>
        </g>
      </svg>

      {/* Interactive Lab Triggers positioned cleanly above the Explainer Caption */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'absolute',
          left: '8%',
          right: '8%',
          bottom: '134px',
          display: 'flex',
          justifyContent: 'space-around',
          gap: '16px',
          zIndex: 20,
        }}
      >
        <button type="button" className="hud-btn accent" onClick={() => setTube1Tested((v) => !v)}>
          {tube1Tested ? 'Reset Tube 1' : 'Run Direct BaCl2'}
        </button>
        <button type="button" className="hud-btn accent" onClick={() => setTube2Boiled((v) => !v)}>
          {tube2Boiled ? 'Reset Tube 2' : 'Boil HCl + BaCl2'}
        </button>
        <button type="button" className="hud-btn accent" onClick={() => setTube3Jaundice((v) => !v)}>
          {tube3Jaundice ? 'Reset Marker' : 'Simulate Jaundice Spike'}
        </button>
      </div>
    </div>
  );
}

/** Act 10: Complete Sulfur Homeostatic Loop + Biochemical MP4 Reel Trigger */
export function SynthesisTheaterScene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      {/* Central Circular Homeostatic Orbit */}
      <g transform="translate(640, 326)">
        <circle r="196" fill="none" stroke="rgba(217, 119, 6, 0.22)" strokeWidth="4" />
        <circle r="196" fill="none" stroke="#0284c7" strokeWidth="5" className="svg-flow-slow" />
        <circle r="92" fill="#fffbeb" stroke="#d97706" strokeWidth="4" className="svg-pulse" />
        <text x="0" y="-8" textAnchor="middle" fill="#b45309" fontSize="34" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SULFUR
        </text>
        <text x="0" y="20" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          UJJWAL V.V. | 26025
        </text>
        <text x="0" y="40" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          FIRST YEAR MBBS
        </text>
      </g>

      {/* 4 Orbital Stations */}
      {[
        { title: '1. ORGANIC INTAKE', sub: 'Cysteine & Methionine (~1% protein wt)', x: 465, y: 98, color: '#059669', bg: '#ecfdf5', minBeat: 0 },
        { title: '2. STRUCTURAL LOCKS', sub: '-S-S- (Insulin, IgG), Keratin, Chondroitin', x: 846, y: 274, color: '#d97706', bg: '#fffbeb', minBeat: 0 },
        { title: '3. CATALYSIS & PAPS', sub: '-SH (GSH), Co-enzymes, SAM, Hepatic Detox', x: 465, y: 462, color: '#0284c7', bg: '#f0f9ff', minBeat: 1 },
        { title: '4. RENAL OUTPUT', sub: '~1 g/day SO4 (80% / 10% / 10% Diagnostics)', x: 84, y: 274, color: '#7c3aed', bg: '#f5f3ff', minBeat: 2 },
      ].map((node) => (
        <g
          key={node.title}
          transform={`translate(${node.x}, ${node.y})`}
          style={{ opacity: beat >= node.minBeat ? 1 : 0.34, transition: 'opacity 0.55s ease' }}
        >
          <rect width="350" height="92" rx="18" fill={node.bg} stroke={node.color} strokeWidth="2.4" />
          <text x="175" y="38" textAnchor="middle" fill={node.color} fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            {node.title}
          </text>
          <text x="175" y="64" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
            {node.sub}
          </text>
        </g>
      ))}

      {/* Integrated Launch MP4 Reel Pill */}
      <g
        transform="translate(918, 502)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('bio-overview');
        }}
      >
        <rect width="278" height="46" rx="23" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <circle cx="24" cy="23" r="14" fill="#d97706" />
        <polygon points="20,16 31,23 20,30" fill="#ffffff" />
        <text x="48" y="28" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          WATCH BIOCHEM VIDEO REEL
        </text>
      </g>
    </svg>
  );
}
