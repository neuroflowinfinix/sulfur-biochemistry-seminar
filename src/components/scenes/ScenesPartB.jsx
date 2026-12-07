import React, { useState } from 'react';

/** Act 6: Sulfur Co-Enzymes (Thiamine, Biotin, Lipoic Acid, CoA-SH) & SAM Methyl Donor */
export function CoenzymesSamScene({ beat }) {
  const coenzymes = [
    { name: 'Thiamine (B1)', role: 'Thiazole sulfur ring (TPP)', x: 34, y: 42, color: '#38bdf8', minBeat: 0 },
    { name: 'Biotin (B7)', role: 'Thiophene ring carboxylation', x: 342, y: 42, color: '#34d399', minBeat: 0 },
    { name: 'Lipoic Acid', role: 'Dithiolane -S-S- redox arm', x: 34, y: 174, color: '#a78bfa', minBeat: 1 },
    { name: 'Pantothenic -> CoA', role: 'Terminal -SH thioester energy', x: 342, y: 174, color: '#facc15', minBeat: 1 },
  ];

  return (
    <svg viewBox="0 0 640 460" style={{ width: '100%', height: '100%' }}>
      {/* Central Sulfur Energy Hub */}
      <circle cx="320" cy="160" r="46" fill="rgba(250, 204, 21, 0.16)" stroke="#facc15" strokeWidth="2.5" className="svg-spin-slow" strokeDasharray="8 5" />
      <circle cx="320" cy="160" r="32" fill="#0b1224" stroke="#22d3ee" strokeWidth="2" />
      <text x="320" y="157" textAnchor="middle" fill="#fde047" fontSize="15" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
        S-COFACTOR
      </text>
      <text x="320" y="175" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
        CATALYSIS
      </text>

      {/* Connector conduits */}
      <line x1="274" y1="142" x2="210" y2="108" stroke="#38bdf8" strokeWidth="2.5" className="svg-flow" />
      <line x1="366" y1="142" x2="430" y2="108" stroke="#34d399" strokeWidth="2.5" className="svg-flow" />
      <line x1="274" y1="178" x2="210" y2="214" stroke="#a78bfa" strokeWidth="2.5" className="svg-flow" />
      <line x1="366" y1="178" x2="430" y2="214" stroke="#facc15" strokeWidth="2.5" className="svg-flow" />

      {coenzymes.map((item) => (
        <g
          key={item.name}
          transform={`translate(${item.x}, ${item.y})`}
          style={{ opacity: beat >= item.minBeat ? 1 : 0.28, transition: 'opacity 0.5s ease' }}
        >
          <rect width="264" height="96" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke={item.color} strokeWidth="2" />
          <text x="18" y="34" fill={item.color} fontSize="17" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            {item.name}
          </text>
          <text x="18" y="58" fill="#e2e8f0" fontSize="12.5" fontFamily="Inter, sans-serif">
            {item.role}
          </text>
          <text x="18" y="80" fill="#94a3b8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            SULFUR-CONTAINING CO-ENZYME
          </text>
        </g>
      ))}

      {/* Bottom Stage: SAM Transmethylation Reactor */}
      <g transform="translate(34, 304)" style={{ opacity: beat >= 2 ? 1 : 0.25, transition: 'opacity 0.5s ease' }}>
        <rect width="572" height="128" rx="16" fill="rgba(15, 23, 42, 0.95)" stroke="#22d3ee" strokeWidth="2" />
        <text x="22" y="32" fill="#22d3ee" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          SAM (S-ADENOSYL METHIONINE) — PRIMARY METHYL DONOR
        </text>

        <rect x="22" y="50" width="150" height="58" rx="10" fill="rgba(250, 204, 21, 0.14)" stroke="#facc15" />
        <text x="97" y="74" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Methionine + ATP
        </text>
        <text x="97" y="94" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono, monospace">
          MAT Activation
        </text>

        <path d="M 176 79 L 222 79" stroke="#facc15" strokeWidth="3.5" className="svg-flow" />

        <rect x="224" y="46" width="142" height="66" rx="12" fill="rgba(34, 211, 238, 0.18)" stroke="#22d3ee" strokeWidth="2" />
        <text x="295" y="72" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SAM (-S+-CH3)
        </text>
        <text x="295" y="94" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontFamily="Inter, sans-serif">
          High-energy sulfonium
        </text>

        <path d="M 370 79 L 424 79" stroke="#34d399" strokeWidth="3.5" className="svg-flow" />
        <circle r="5.5" fill="#fde047">
          <animateMotion dur="1.4s" repeatCount="indefinite" path="M 370 79 L 424 79" />
        </circle>

        <rect x="426" y="50" width="124" height="58" rx="10" fill="rgba(16, 185, 129, 0.16)" stroke="#34d399" />
        <text x="488" y="74" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Transmethylation
        </text>
        <text x="488" y="94" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="Inter, sans-serif">
          Donates -CH3 group
        </text>
      </g>
    </svg>
  );
}

/** Act 7: PAPS Hepatic Sulfoconjugation 3-Stage Fluid Pipeline */
export function PapsDetoxScene({ beat }) {
  return (
    <svg viewBox="0 0 640 460" style={{ width: '100%', height: '100%' }}>
      {/* Stylized Translucent Liver Backdrop */}
      <path
        d="M 92 142 C 92 74, 230 48, 390 66 C 510 78, 578 134, 548 205 C 516 268, 412 246, 336 276 C 242 314, 102 276, 92 142 Z"
        fill="rgba(244, 63, 94, 0.11)"
        stroke="rgba(251, 113, 133, 0.35)"
        strokeWidth="2"
      />
      <text x="320" y="42" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        HEPATIC SULFOCONJUGATION PIPELINE (LIVER)
      </text>

      {/* Fluid Flow Tube Connecting 3 Stages */}
      <path d="M 184 185 L 456 185" stroke="#22d3ee" strokeWidth="10" strokeLinecap="round" opacity="0.25" />
      <path d="M 184 185 L 456 185" stroke="#facc15" strokeWidth="4" className="svg-flow" />

      {/* Stage 1: Input Stage */}
      <g transform="translate(26, 106)">
        <rect width="174" height="162" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#fb7185" strokeWidth="2" />
        <rect width="174" height="34" rx="14" fill="rgba(244, 63, 94, 0.25)" />
        <text x="87" y="22" textAnchor="middle" fill="#fda4af" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          1. INPUT STAGE
        </text>
        <text x="16" y="60" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Entering Liver:
        </text>
        <text x="16" y="84" fill="#cbd5e1" fontSize="12" fontFamily="Inter, sans-serif">
          - Toxic phenols & indoles
        </text>
        <text x="16" y="102" fill="#94a3b8" fontSize="11" fontFamily="Inter, sans-serif">
          (from gut putrefaction)
        </text>
        <text x="16" y="128" fill="#cbd5e1" fontSize="12" fontFamily="Inter, sans-serif">
          - Glycosaminoglycan
        </text>
        <text x="16" y="144" fill="#cbd5e1" fontSize="12" fontFamily="Inter, sans-serif">
          (GAG) precursors
        </text>
      </g>

      {/* Stage 2: PAPS Catalyst Stage */}
      <g transform="translate(226, 92)" style={{ opacity: beat >= 1 ? 1 : 0.3, transition: 'opacity 0.5s ease' }}>
        <rect width="188" height="190" rx="16" fill="rgba(250, 204, 21, 0.14)" stroke="#facc15" strokeWidth="2.8" />
        <rect width="188" height="36" rx="16" fill="rgba(250, 204, 21, 0.28)" />
        <text x="94" y="23" textAnchor="middle" fill="#fef08a" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2. CATALYST: PAPS
        </text>
        <circle cx="94" cy="80" r="28" fill="#facc15" className="svg-float" />
        <text x="94" y="85" textAnchor="middle" fill="#050814" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SO4(2-)
        </text>
        <text x="94" y="128" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          ONLY Active Donor
        </text>
        <text x="94" y="148" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontFamily="Inter, sans-serif">
          Phosphoadenosine
        </text>
        <text x="94" y="166" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontFamily="Inter, sans-serif">
          Phosphosulfate
        </text>
      </g>

      {/* Stage 3: Output Stage */}
      <g transform="translate(440, 106)" style={{ opacity: beat >= 2 ? 1 : 0.3, transition: 'opacity 0.5s ease' }}>
        <rect width="174" height="162" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#34d399" strokeWidth="2" />
        <rect width="174" height="34" rx="14" fill="rgba(16, 185, 129, 0.25)" />
        <text x="87" y="22" textAnchor="middle" fill="#6ee7b7" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          3. OUTPUT STAGE
        </text>
        <text x="16" y="60" fill="#6ee7b7" fontSize="13.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Detoxified &amp; Polar:
        </text>
        <text x="16" y="84" fill="#f8fafc" fontSize="12.5" fontWeight="600" fontFamily="Inter, sans-serif">
          Indoxyl Sulfate
        </text>
        <text x="16" y="104" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
          Water-soluble conjugate
        </text>
        <text x="16" y="122" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
          excreted safely in urine.
        </text>
        <text x="16" y="146" fill="#7dd3fc" fontSize="11" fontFamily="JetBrains Mono, monospace">
          + Sulfated GAGs
        </text>
      </g>

      {/* Animated traveling sulfate particles */}
      {beat >= 1 && (
        <circle r="6" fill="#fde047">
          <animateMotion dur="2s" repeatCount="indefinite" path="M 196 185 L 444 185" />
        </circle>
      )}

      {/* Key Takeaway Banner */}
      <g transform="translate(36, 326)">
        <rect width="568" height="96" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#facc15" strokeWidth="1.6" />
        <text x="284" y="32" textAnchor="middle" fill="#fde047" fontSize="14.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          KEY BIOCHEMICAL RULE: PAPS MONOPOLY
        </text>
        <text x="284" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="12.5" fontFamily="Inter, sans-serif">
          Without PAPS, sulfate cannot be attached to phenols for hepatic detoxification,
        </text>
        <text x="284" y="76" textAnchor="middle" fill="#e2e8f0" fontSize="12.5" fontFamily="Inter, sans-serif">
          nor introduced into glycosaminoglycans for cartilage and connective tissue matrix.
        </text>
      </g>
    </svg>
  );
}

/** Act 8: Hepatic Oxidation -> Renal Filtration -> 1g/day Urinary Breakdown (80/10/10) */
export function ExcretionFlowScene({ beat }) {
  return (
    <svg viewBox="0 0 640 460" style={{ width: '100%', height: '100%' }}>
      {/* Top Flow: Liver -> Renal Conduit -> 1 g/day Total */}
      <g transform="translate(30, 26)">
        <rect width="166" height="92" rx="14" fill="rgba(244, 63, 94, 0.14)" stroke="#fb7185" strokeWidth="1.8" />
        <text x="83" y="34" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          1. LIVER OXIDATION
        </text>
        <text x="83" y="58" textAnchor="middle" fill="#f8fafc" fontSize="12" fontFamily="Inter, sans-serif">
          All S groups oxidized
        </text>
        <text x="83" y="76" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          -&gt; Sulfate (SO4)
        </text>
      </g>

      <path d="M 196 72 L 248 72" stroke="#facc15" strokeWidth="4" className="svg-flow" />

      <g transform="translate(248, 26)" style={{ opacity: beat >= 1 ? 1 : 0.35 }}>
        <rect width="144" height="92" rx="14" fill="rgba(34, 211, 238, 0.14)" stroke="#22d3ee" strokeWidth="1.8" />
        <text x="72" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          2. KIDNEY
        </text>
        <text x="72" y="58" textAnchor="middle" fill="#f8fafc" fontSize="12" fontFamily="Inter, sans-serif">
          Glomerular clearance
        </text>
        <text x="72" y="76" textAnchor="middle" fill="#22d3ee" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Urinary Excretion
        </text>
      </g>

      <path d="M 392 72 L 444 72" stroke="#22d3ee" strokeWidth="4" className="svg-flow" />

      <g transform="translate(444, 26)" style={{ opacity: beat >= 1 ? 1 : 0.35 }}>
        <rect width="166" height="92" rx="14" fill="rgba(250, 204, 21, 0.16)" stroke="#facc15" strokeWidth="2" />
        <text x="83" y="34" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          3. DAILY OUTPUT
        </text>
        <text x="83" y="66" textAnchor="middle" fill="#facc15" fontSize="26" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          ~1.0 g / day
        </text>
      </g>

      {/* Animated Partition Bar Chart (80% / 10% / 10%) */}
      <g transform="translate(30, 152)" style={{ opacity: beat >= 2 ? 1 : 0.3, transition: 'opacity 0.5s ease' }}>
        <rect width="580" height="278" rx="18" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(148, 163, 184, 0.25)" />
        <text x="24" y="34" fill="#f8fafc" fontSize="15" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Urinary Sulfur Fractionation Breakdown (Total = 100%)
        </text>

        {/* Stacked Proportional Meter */}
        <rect x="24" y="52" width="532" height="36" rx="10" fill="#050814" stroke="rgba(255,255,255,0.12)" />
        <rect x="26" y="54" width={beat >= 2 ? 422 : 40} height="32" rx="8" fill="#facc15" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="450" y="54" width={beat >= 2 ? 52 : 0} height="32" rx="4" fill="#22d3ee" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />
        <rect x="504" y="54" width={beat >= 2 ? 50 : 0} height="32" rx="6" fill="#a78bfa" style={{ transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }} />

        <text x="236" y="75" textAnchor="middle" fill="#050814" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          80% INORGANIC SULFATES
        </text>

        {/* Three Category Cards */}
        <g transform="translate(24, 110)">
          <rect width="168" height="144" rx="12" fill="rgba(250, 204, 21, 0.1)" stroke="#facc15" strokeWidth="1.6" />
          <text x="14" y="30" fill="#fde047" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            80%
          </text>
          <text x="14" y="52" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            Inorganic Sulfates
          </text>
          <text x="14" y="76" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
            Proportional to dietary
          </text>
          <text x="14" y="92" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
            protein intake.
          </text>
          <text x="14" y="122" fill="#fde047" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Direct BaCl2 ppt
          </text>
        </g>

        <g transform="translate(206, 110)">
          <rect width="168" height="144" rx="12" fill="rgba(34, 211, 238, 0.1)" stroke="#22d3ee" strokeWidth="1.6" />
          <text x="14" y="30" fill="#22d3ee" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="14" y="52" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            Ethereal Sulfates
          </text>
          <text x="14" y="76" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
            Conjugated phenol &amp;
          </text>
          <text x="14" y="92" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
            indoxyl (gut stasis).
          </text>
          <text x="14" y="122" fill="#22d3ee" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Boil HCl + BaCl2
          </text>
        </g>

        <g transform="translate(388, 110)">
          <rect width="168" height="144" rx="12" fill="rgba(167, 139, 250, 0.1)" stroke="#a78bfa" strokeWidth="1.6" />
          <text x="14" y="30" fill="#c4b5fd" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            10%
          </text>
          <text x="14" y="52" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            Neutral Sulfur
          </text>
          <text x="14" y="76" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
            Unoxidized; does NOT
          </text>
          <text x="14" y="92" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
            vary with diet.
          </text>
          <text x="14" y="122" fill="#c4b5fd" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Obstructive jaundice
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 9: Interactive Diagnostic Lab — 3 Animated Test Tubes with Live Reagent Triggers */
export function DiagnosticLabScene({ beat }) {
  const [tube1Tested, setTube1Tested] = useState(false);
  const [tube2Boiled, setTube2Boiled] = useState(false);
  const [tube3Jaundice, setTube3Jaundice] = useState(false);

  const showTube1Ppt = tube1Tested || beat >= 0;
  const showTube2Ppt = tube2Boiled || beat >= 1;
  const showTube3Marker = tube3Jaundice || beat >= 2;

  return (
    <div
      style={{ width: '100%', height: '100%', position: 'relative', display: 'flex', flexDirection: 'column', padding: '12px' }}
    >
      <svg viewBox="0 0 640 390" style={{ width: '100%', flex: 1 }}>
        {/* Tube 1: Inorganic Sulfates (80%) */}
        <g transform="translate(42, 24)">
          <rect width="168" height="340" rx="14" fill="rgba(15, 23, 42, 0.88)" stroke="#facc15" strokeWidth="1.8" />
          <text x="84" y="28" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            INORGANIC (80%)
          </text>
          {/* Test Tube Glass */}
          <path d="M 58 64 L 58 220 A 26 26 0 0 0 110 220 L 110 64" fill="rgba(255,255,255,0.05)" stroke="#94a3b8" strokeWidth="2.5" />
          {/* Urine Liquid */}
          <path d="M 60 120 L 60 220 A 24 24 0 0 0 108 220 L 108 120 Z" fill="rgba(250, 204, 21, 0.32)" />
          {/* White BaSO4 Precipitate Snow */}
          {showTube1Ppt && (
            <g>
              <path d="M 60 202 L 60 220 A 24 24 0 0 0 108 220 L 108 202 Z" fill="#f8fafc" opacity="0.92" />
              {[70, 82, 95, 76, 89].map((cx, idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={126}
                  r="3"
                  fill="#ffffff"
                  style={{ animation: `snowFall ${1.5 + idx * 0.25}s linear infinite` }}
                />
              ))}
            </g>
          )}
          <text x="84" y="268" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            Direct BaCl2 Reagent
          </text>
          <text x="84" y="288" textAnchor="middle" fill="#fde047" fontSize="11" fontFamily="Inter, sans-serif">
            Immediate white BaSO4
          </text>
          <text x="84" y="304" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="Inter, sans-serif">
            precipitate formed.
          </text>
        </g>

        {/* Tube 2: Ethereal / Conjugated Sulfates (10%) */}
        <g transform="translate(236, 24)">
          <rect width="168" height="340" rx="14" fill="rgba(15, 23, 42, 0.88)" stroke="#22d3ee" strokeWidth="1.8" />
          <text x="84" y="28" textAnchor="middle" fill="#22d3ee" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            ETHEREAL (10%)
          </text>
          <path d="M 58 64 L 58 206 A 26 26 0 0 0 110 206 L 110 64" fill="rgba(255,255,255,0.05)" stroke="#94a3b8" strokeWidth="2.5" />
          <path d="M 60 120 L 60 206 A 24 24 0 0 0 108 206 L 108 120 Z" fill="rgba(34, 211, 238, 0.26)" />

          {/* Bunsen Flame under Tube 2 when boiled */}
          {showTube2Ppt && (
            <g>
              <path d="M 76 248 Q 84 226, 92 248 Q 84 256, 76 248 Z" fill="#fb923c" />
              <path d="M 80 248 Q 84 234, 88 248 Z" fill="#38bdf8" />
              {/* Boiling bubbles */}
              {[72, 84, 96].map((cx, idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={200}
                  r="2.8"
                  fill="#7dd3fc"
                  style={{ animation: `bubbleRise ${1.1 + idx * 0.2}s ease-in infinite` }}
                />
              ))}
              {/* White BaSO4 ppt after HCl boiling */}
              <path d="M 60 194 L 60 206 A 24 24 0 0 0 108 206 L 108 194 Z" fill="#f8fafc" opacity="0.92" />
            </g>
          )}

          <text x="84" y="274" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            Boil HCl + Add BaCl2
          </text>
          <text x="84" y="294" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontFamily="Inter, sans-serif">
            Putrefaction / stasis;
          </text>
          <text x="84" y="310" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="Inter, sans-serif">
            needs acid hydrolysis.
          </text>
        </g>

        {/* Tube 3: Neutral / Unoxidized Sulfur (10%) */}
        <g transform="translate(430, 24)">
          <rect width="168" height="340" rx="14" fill="rgba(15, 23, 42, 0.88)" stroke="#a78bfa" strokeWidth="1.8" />
          <text x="84" y="28" textAnchor="middle" fill="#c4b5fd" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            NEUTRAL (10%)
          </text>
          <path d="M 58 64 L 58 220 A 26 26 0 0 0 110 220 L 110 64" fill="rgba(255,255,255,0.05)" stroke="#94a3b8" strokeWidth="2.5" />
          <path
            d="M 60 120 L 60 220 A 24 24 0 0 0 108 220 L 108 120 Z"
            fill={showTube3Marker ? 'rgba(245, 158, 11, 0.58)' : 'rgba(167, 139, 250, 0.25)'}
          />
          {showTube3Marker && (
            <text x="84" y="176" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              SPIKE
            </text>
          )}
          <text x="84" y="268" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            Diet-Independent
          </text>
          <text x="84" y="288" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontFamily="Inter, sans-serif">
            Obstructive jaundice
          </text>
          <text x="84" y="304" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="Inter, sans-serif">
            (taurocholic acid) &amp;
          </text>
          <text x="84" y="320" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="Inter, sans-serif">
            amino acidurias.
          </text>
        </g>
      </svg>

      {/* Interactive Lab Buttons (click stops propagation so presenter can trigger live demos) */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          gap: '10px',
          padding: '6px 18px 4px',
        }}
      >
        <button
          type="button"
          className="hud-btn accent"
          onClick={() => setTube1Tested((v) => !v)}
        >
          {tube1Tested ? 'Reset Tube 1' : 'Run Direct BaCl2'}
        </button>
        <button
          type="button"
          className="hud-btn accent"
          onClick={() => setTube2Boiled((v) => !v)}
        >
          {tube2Boiled ? 'Reset Tube 2' : 'Boil HCl + BaCl2'}
        </button>
        <button
          type="button"
          className="hud-btn accent"
          onClick={() => setTube3Jaundice((v) => !v)}
        >
          {tube3Jaundice ? 'Reset Marker' : 'Simulate Jaundice Spike'}
        </button>
      </div>
    </div>
  );
}

/** Act 10: Biochemical Synthesis Loop + Video Reel Trigger */
export function SynthesisTheaterScene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 640 460" style={{ width: '100%', height: '100%' }}>
      {/* Circular Homeostatic Orbit */}
      <g transform="translate(320, 215)">
        <circle r="150" fill="none" stroke="rgba(250, 204, 21, 0.25)" strokeWidth="2" />
        <circle r="150" fill="none" stroke="#22d3ee" strokeWidth="3.5" className="svg-flow-slow" />

        {/* Central Element 16 Core */}
        <circle r="56" fill="rgba(15, 23, 42, 0.96)" stroke="#facc15" strokeWidth="3" />
        <text x="0" y="-4" textAnchor="middle" fill="#fde047" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SULFUR
        </text>
        <text x="0" y="18" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          UJJWAL V.V. | 26025
        </text>
      </g>

      {/* 4 Orbital Stations */}
      {[
        { title: '1. ORGANIC INTAKE', sub: 'Cysteine & Methionine', x: 215, y: 18, color: '#34d399', minBeat: 0 },
        { title: '2. STRUCTURAL LOCKS', sub: '-S-S-, Keratin, Chondroitin', x: 416, y: 168, color: '#facc15', minBeat: 0 },
        { title: '3. CATALYSIS & PAPS', sub: '-SH, GSH, Co-enzymes, Detox', x: 215, y: 344, color: '#22d3ee', minBeat: 1 },
        { title: '4. RENAL OUTPUT', sub: '~1 g/day SO4 (80/10/10)', x: 20, y: 168, color: '#a78bfa', minBeat: 2 },
      ].map((node) => (
        <g
          key={node.title}
          transform={`translate(${node.x}, ${node.y})`}
          style={{ opacity: beat >= node.minBeat ? 1 : 0.32, transition: 'opacity 0.5s ease' }}
        >
          <rect width="208" height="72" rx="12" fill="rgba(15, 23, 42, 0.94)" stroke={node.color} strokeWidth="2" />
          <text x="104" y="28" textAnchor="middle" fill={node.color} fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {node.title}
          </text>
          <text x="104" y="50" textAnchor="middle" fill="#f8fafc" fontSize="12" fontFamily="Inter, sans-serif">
            {node.sub}
          </text>
        </g>
      ))}

      {/* Interactive Launch Video Reel Button inside Canvas */}
      <g
        transform="translate(180, 412)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('bio-overview');
        }}
      >
        <rect width="280" height="38" rx="19" fill="rgba(250, 204, 21, 0.2)" stroke="#facc15" strokeWidth="1.8" />
        <polygon points="24,11 38,19 24,27" fill="#facc15" />
        <text x="50" y="24" fill="#fef08a" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          OPEN FULL BIOCHEM VIDEO REEL
        </text>
      </g>
    </svg>
  );
}
