import React from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/**
 * Slide 1: Essential Trace Elements — Molybdenum (42) & Cobalt (27)
 */
export function MoCoClassificationScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="moTileMC1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id="coTileMC1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <filter id="dropMC1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.13" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Big Periodic Tiles (42 Mo & 27 Co) + < 100 mg/day Micromineral Divide */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#f8fafc" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropMC1)" />
          <text x="338" y="29" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            THE MICROMINERAL DIVIDE: TRACE ELEMENTS (&lt; 100 mg/day)
          </text>

          {/* Left Periodic Tile: 42 Mo */}
          <g transform="translate(26, 44)">
            <g className="svg-float">
              <rect width="128" height="130" rx="16" fill="url(#moTileMC1)" stroke="#115e59" strokeWidth="2.5" />
              <text x="64" y="28" textAnchor="middle" fill="#ccfbf1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                42
              </text>
              <text x="64" y="76" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mo
              </text>
              <text x="64" y="102" textAnchor="middle" fill="#f0fdfa" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Molybdenum
              </text>
              <text x="64" y="120" textAnchor="middle" fill="#99f6e4" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                95.95
              </text>
            </g>
          </g>

          {/* Center Threshold Card */}
          <g transform="translate(174, 48)">
            <g className="svg-pulse">
              <rect width="328" height="122" rx="14" fill="#ffffff" stroke="#0369a1" strokeWidth="2.5" />
              <text x="164" y="34" textAnchor="middle" fill="#0369a1" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                DAILY REQUIREMENT RULE
              </text>
              <rect x="44" y="48" width="240" height="38" rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
              <text x="164" y="73" textAnchor="middle" fill="#0c4a6e" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
                &lt; 100 mg / day
              </text>
              <text x="164" y="108" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Trace Elements / Microminerals
              </text>
            </g>
          </g>

          {/* Right Periodic Tile: 27 Co */}
          <g transform="translate(522, 44)">
            <g className="svg-float">
              <rect width="128" height="130" rx="16" fill="url(#coTileMC1)" stroke="#1e3a8a" strokeWidth="2.5" />
              <text x="64" y="28" textAnchor="middle" fill="#dbeafe" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                27
              </text>
              <text x="64" y="76" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="800" fontFamily="Outfit, sans-serif">
                Co
              </text>
              <text x="64" y="102" textAnchor="middle" fill="#eff6ff" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Cobalt
              </text>
              <text x="64" y="120" textAnchor="middle" fill="#bfdbfe" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                58.93
              </text>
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
          stepLabel="01 / CLASSIFICATION"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Molybdenum Hepatic Storage & Cereal Sources */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.8" filter="url(#dropMC1)" />
          <text x="338" y="29" textAnchor="middle" fill="#115e59" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            MOLYBDENUM (Mo): CEREAL SOURCE -&gt; HEPATIC CO-FACTOR STORE
          </text>

          {/* Cereal Grain Box */}
          <g transform="translate(24, 48)">
            <rect width="194" height="128" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
            <text x="97" y="34" textAnchor="middle" fill="#0f766e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Dietary Cereals
            </text>
            <path d="M 52 72 Q 97 44, 142 72 Q 97 100, 52 72 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <line x1="66" y1="72" x2="128" y2="72" stroke="#b45309" strokeWidth="2" />
            <text x="97" y="114" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Primary Mo Source
            </text>
          </g>

          <path d="M 226 112 L 284 112" stroke="#0f766e" strokeWidth="4.5" className="svg-flow" />
          <polygon points="278,102 294,112 278,122" fill="#0f766e" />

          {/* Liver Store Silhouette */}
          <g transform="translate(298, 48)">
            <g className="svg-pulse">
              <rect width="186" height="128" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2.2" />
              <path
                d="M 32 58 C 40 24, 120 18, 154 44 C 166 56, 150 96, 102 104 C 60 110, 26 92, 32 58 Z"
                fill="#fee2e2"
                stroke="#be123c"
                strokeWidth="2.5"
              />
              <text x="93" y="66" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                LIVER
              </text>
              <text x="93" y="118" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Primary Storage Organ
              </text>
            </g>
          </g>

          {/* Role Badge */}
          <g transform="translate(500, 48)">
            <rect width="152" height="128" rx="12" fill="#0f766e" />
            <text x="76" y="46" textAnchor="middle" fill="#ccfbf1" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              REDOX ROLE
            </text>
            <text x="76" y="76" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              Critical
            </text>
            <text x="76" y="98" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              Co-Factor
            </text>
          </g>
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#0f766e" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#0f766e"
          stepLabel="02 / MOLYBDENUM"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Cobalt Unique Integration into Vitamin B12 */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.8" filter="url(#dropMC1)" />
          <text x="338" y="29" textAnchor="middle" fill="#1e3a8a" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            COBALT (Co): UNIQUE STRUCTURAL ATOM OF VITAMIN B12
          </text>

          <g transform="translate(24, 46)">
            <rect width="174" height="134" rx="12" fill="#1d4ed8" />
            <text x="87" y="54" textAnchor="middle" fill="#ffffff" fontSize="32" fontWeight="800" fontFamily="Outfit, sans-serif">
              Co
            </text>
            <text x="87" y="84" textAnchor="middle" fill="#dbeafe" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Element 27
            </text>
            <text x="87" y="108" textAnchor="middle" fill="#bfdbfe" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Structural Mineral
            </text>
          </g>

          <path d="M 206 113 L 268 113" stroke="#1d4ed8" strokeWidth="4.5" className="svg-flow" />
          <polygon points="262,103 278,113 262,123" fill="#1d4ed8" />

          <g transform="translate(284, 46)">
            <g className="svg-pulse">
              <rect width="368" height="134" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.5" />
              <text x="184" y="38" textAnchor="middle" fill="#6d28d9" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
                VITAMIN B12 (COBALAMIN)
              </text>
              <text x="184" y="70" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Only life-sustaining human vitamin with Co
              </text>
              <rect x="44" y="88" width="280" height="30" rx="8" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="1.5" />
              <text x="184" y="108" textAnchor="middle" fill="#5b21b6" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                CORRIN CORE -&gt; ERYTHROPOIESIS
              </text>
            </g>
          </g>
        </g>

        <polyline points="734,567 804,567" fill="none" stroke="#1d4ed8" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#1d4ed8" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#1d4ed8"
          stepLabel="03 / COBALT"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Slide 2: Molybdenum — Intake/Excretion, Molybdoprotein Complex & Enzymatic Activator
 */
export function MoPhysiologyEnzymesScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="moCoreMC2" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#99f6e4" />
          <stop offset="55%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#134e4a" />
        </radialGradient>
        <filter id="dropMC2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Dietary Intake (100 ug/day) & Urinary Excretion */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropMC2)" />
          <text x="338" y="29" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            DIETARY INTAKE (100 ug/day) &amp; RENAL EXCRETION
          </text>

          <g transform="translate(24, 46)">
            <rect width="206" height="128" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="103" y="34" textAnchor="middle" fill="#0c4a6e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Mean Dietary Intake
            </text>
            <rect x="28" y="48" width="150" height="38" rx="8" fill="#0369a1" />
            <text x="103" y="73" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              100 ug / day
            </text>
            <text x="103" y="110" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              GI Tract Absorption
            </text>
          </g>

          <path d="M 238 110 L 308 110" stroke="#0369a1" strokeWidth="4.5" className="svg-flow" />
          <polygon points="302,100 318,110 302,120" fill="#0369a1" />

          <g transform="translate(324, 46)">
            <rect width="328" height="128" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="2.2" />
            <text x="164" y="32" textAnchor="middle" fill="#0f766e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Primary Urinary Excretion
            </text>
            <text x="164" y="64" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Excretion rate increases with:
            </text>
            <rect x="34" y="80" width="260" height="32" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
            <text x="164" y="101" textAnchor="middle" fill="#92400e" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              High Protein &amp; Cysteine Intake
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
          stepLabel="01 / TURNOVER"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Big Custom SVG Molybdoprotein Complex (Mo + Sulfur + Pterin Ring) */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.8" filter="url(#dropMC2)" />
          <text x="338" y="29" textAnchor="middle" fill="#115e59" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            THE MOLYBDOPROTEIN SUBSTITUTED PTERIN COMPLEX
          </text>

          {/* Big Central Mo-Sulfur Coordination Diagram */}
          <g transform="translate(186, 114)">
            <g className="svg-spin-slow">
              <circle r="66" fill="none" stroke="rgba(15, 118, 110, 0.35)" strokeWidth="2.5" strokeDasharray="8 6" />
            </g>
            {[
              { x: -62, y: -38 },
              { x: 62, y: -38 },
              { x: -62, y: 38 },
              { x: 62, y: 38 },
            ].map((pos, idx) => (
              <g key={idx}>
                <line x1="0" y1="0" x2={pos.x} y2={pos.y} stroke="#b45309" strokeWidth="4" className="svg-flow" />
                <circle cx={pos.x} cy={pos.y} r="18" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
                <text x={pos.x} y={pos.y + 5} textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  S
                </text>
              </g>
            ))}
            <g className="svg-pulse">
              <circle r="32" fill="url(#moCoreMC2)" stroke="#115e59" strokeWidth="2.5" />
              <text x="0" y="7" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mo
              </text>
            </g>
          </g>

          {/* Right: Substituted Pterin Scaffold Card */}
          <g transform="translate(334, 48)">
            <rect width="318" height="128" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="2.2" />
            <text x="159" y="34" textAnchor="middle" fill="#0f766e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Substituted Pterin Complex
            </text>
            <text x="159" y="64" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Mo chelates dithiolene sulfur atoms
            </text>
            <rect x="28" y="82" width="262" height="30" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.5" />
            <text x="159" y="102" textAnchor="middle" fill="#115e59" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ESSENTIAL FOR ENZYME ACTIVATION
            </text>
          </g>
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#0f766e" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#0f766e"
          stepLabel="02 / MOLYBDOPTERIN"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Xanthine Oxidase & Aldehyde Oxidase Electron Cascade */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.8" filter="url(#dropMC2)" />
          <text x="338" y="29" textAnchor="middle" fill="#5b21b6" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            KEY ENZYMATIC ACTIVATOR: PURINE ELECTRON TRANSFER CASCADE
          </text>

          {/* Two Target Enzymes */}
          <g transform="translate(24, 46)">
            <rect width="302" height="54" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="151" y="25" textAnchor="middle" fill="#0c4a6e" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Xanthine Oxidase
            </text>
            <text x="151" y="44" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Hypoxanthine -&gt; Xanthine -&gt; Uric Acid
            </text>
          </g>

          <g transform="translate(350, 46)">
            <rect width="302" height="54" rx="10" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />
            <text x="151" y="25" textAnchor="middle" fill="#5b21b6" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Aldehyde Oxidase
            </text>
            <text x="151" y="44" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Xenobiotic &amp; Aldehyde Oxidation
            </text>
          </g>

          {/* Electron Relay Chain: Substrate -> Mo -> FAD -> H2O2 */}
          <g transform="translate(24, 114)">
            <rect width="128" height="62" rx="10" fill="#eff6ff" stroke="#0369a1" strokeWidth="2" />
            <text x="64" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Purine
            </text>
            <text x="64" y="48" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              e- Donor
            </text>

            <path d="M 134 31 L 170 31" stroke="#0f766e" strokeWidth="4" className="svg-flow" />

            <rect x="174" width="112" height="62" rx="10" fill="#0f766e" />
            <text x="230" y="30" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
              Mo
            </text>
            <text x="230" y="50" textAnchor="middle" fill="#ccfbf1" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Mo(VI) &lt;=&gt; (IV)
            </text>

            <path d="M 292 31 L 328 31" stroke="#b45309" strokeWidth="4" className="svg-flow" />

            <rect x="332" width="112" height="62" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="388" y="30" textAnchor="middle" fill="#92400e" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              FAD
            </text>
            <text x="388" y="50" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Flavin Relay
            </text>

            <path d="M 450 31 L 486 31" stroke="#be123c" strokeWidth="4" className="svg-flow" />

            <g transform="translate(490, 0)">
              <g className="svg-pulse">
                <rect width="138" height="62" rx="10" fill="#fff1f2" stroke="#be123c" strokeWidth="2.2" />
                <text x="69" y="29" textAnchor="middle" fill="#be123c" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  H2O2
                </text>
                <text x="69" y="49" textAnchor="middle" fill="#881337" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Hydrogen Peroxide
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
          stepLabel="03 / ENZYME RELAY"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Slide 3: Molybdenum — Clinical Deficiency, Molybdenosis & Cu/Cysteine Therapy
 */
export function MoDeficiencyToxicityScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="dropMC3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Clinical Deficiency */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropMC3)" />
          <text x="338" y="29" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            MOLYBDENUM DEFICIENCY: XANTHINE OXIDASE DEPRESSION
          </text>

          <g transform="translate(24, 46)">
            <rect width="186" height="128" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="93" y="34" textAnchor="middle" fill="#0369a1" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Xanthine Oxidase
            </text>
            <rect x="28" y="48" width="130" height="32" rx="8" fill="#fee2e2" stroke="#be123c" strokeWidth="1.8" />
            <text x="93" y="69" textAnchor="middle" fill="#be123c" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              SEVERELY LOW
            </text>
            <text x="93" y="108" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Blocked Purine Catabolism
            </text>
          </g>

          <path d="M 218 110 L 256 110" stroke="#0369a1" strokeWidth="4" className="svg-flow" />

          <g transform="translate(260, 46)">
            <rect width="194" height="58" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="97" y="26" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              UP: Urine Xanthine
            </text>
            <text x="97" y="46" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Xanthinuria Risk
            </text>
          </g>

          <g transform="translate(260, 116)">
            <rect width="194" height="58" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="97" y="26" textAnchor="middle" fill="#0c4a6e" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              DOWN: Uric Acid
            </text>
            <text x="97" y="46" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Hypouricemia
            </text>
          </g>

          <g transform="translate(472, 46)">
            <g className="svg-pulse">
              <rect width="180" height="128" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.5" />
              <text x="90" y="42" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                CLINICAL LINK
              </text>
              <text x="90" y="72" textAnchor="middle" fill="#be123c" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Esophageal
              </text>
              <text x="90" y="96" textAnchor="middle" fill="#be123c" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Cancer Risk
              </text>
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
          stepLabel="01 / DEFICIENCY"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Molybdenosis Toxicity & Cu Antagonism */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.8" filter="url(#dropMC3)" />
          <text x="338" y="29" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            MOLYBDENOSIS (TOXICITY) &amp; COPPER ABSORPTION BLOCKADE
          </text>

          {/* Tilted Toxicity Scale */}
          <g transform="translate(120, 118)">
            <line x1="0" y1="-44" x2="0" y2="52" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
            <rect x="-34" y="46" width="68" height="10" rx="5" fill="#0f172a" />
            <g className="svg-pendulum">
              <line x1="-68" y1="-34" x2="68" y2="-34" stroke="#be123c" strokeWidth="4.5" />
              <circle cx="-64" cy="-8" r="18" fill="#be123c" />
              <text x="-64" y="-3" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Mo++
              </text>
              <circle cx="64" cy="-8" r="18" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
              <text x="64" y="-3" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Cu
              </text>
            </g>
          </g>

          {/* Clinical Symptoms & Cu Block */}
          <g transform="translate(232, 46)">
            <rect width="420" height="62" rx="10" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
            <text x="210" y="26" textAnchor="middle" fill="#be123c" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Growth Retardation, Anemia &amp; Diarrhea
            </text>
            <text x="210" y="48" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Excess Molybdenum Intake Syndrome
            </text>
          </g>

          <g transform="translate(232, 120)">
            <rect width="420" height="58" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
            <text x="210" y="26" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              IMPAIRS COPPER (Cu) ABSORPTION
            </text>
            <text x="210" y="46" textAnchor="middle" fill="#78350f" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Induces Functional Copper Deficiency
            </text>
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
          stepLabel="02 / MOLYBDENOSIS"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Therapeutic Management with Copper & Cysteine */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropMC3)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            THERAPEUTIC MANAGEMENT: COPPER &amp; CYSTEINE ANTAGONISM
          </text>

          <g transform="translate(24, 48)">
            <rect width="160" height="130" rx="12" fill="#fffbeb" stroke="#b45309" strokeWidth="2.2" />
            <text x="80" y="42" textAnchor="middle" fill="#92400e" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
              Copper (Cu)
            </text>
            <text x="80" y="72" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Antagonizes Mo
            </text>
            <text x="80" y="102" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Restores Cu Stores
            </text>
          </g>

          <text x="200" y="120" textAnchor="middle" fill="#047857" fontSize="24" fontWeight="800">
            +
          </text>

          <g transform="translate(216, 48)">
            <rect width="160" height="130" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <text x="80" y="42" textAnchor="middle" fill="#065f46" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
              Cysteine
            </text>
            <text x="80" y="72" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Thiol (-SH) Donor
            </text>
            <text x="80" y="102" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Aids Mo Clearance
            </text>
          </g>

          <path d="M 384 113 L 438 113" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="432,103 448,113 432,123" fill="#047857" />

          <g transform="translate(454, 48)">
            <g className="svg-pulse">
              <rect width="198" height="130" rx="12" fill="#047857" />
              <text x="99" y="44" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mo REMOVED
              </text>
              <text x="99" y="74" textAnchor="middle" fill="#d1fae5" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Toxic symptoms reduced
              </text>
              <text x="99" y="106" textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                EFFECTIVE THERAPY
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
          stepLabel="03 / MANAGEMENT"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Slide 4: Cobalt — The Big Animated Corrin Ring (Vitamin B12), Valencies & Erythropoietin
 */
export function CoVitaminB12Scene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="coCoreMC4" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="55%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </radialGradient>
        <filter id="dropMC4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Left Zone: Giant Animated Corrin Ring Macrocycle + Axial Valencies + EPO Gauge */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="634" rx="22" fill="#f8fafc" stroke="#1d4ed8" strokeWidth="3" filter="url(#dropMC4)" />
          <text x="338" y="38" textAnchor="middle" fill="#1e3a8a" fontSize="20" fontWeight="800" fontFamily="Outfit, sans-serif">
            VITAMIN B12 (COBALAMIN): CORRIN RING &amp; COBALT VALENCIES
          </text>

          {/* Corrin Macrocycle SVG Centered at (338, 286) */}
          <g transform="translate(338, 286)">
            <g className="svg-spin-slow">
              <circle r="196" fill="none" stroke="rgba(29, 78, 216, 0.2)" strokeWidth="3" strokeDasharray="10 8" />
            </g>

            {/* Macrocyclic Corrin Ring Bonds connecting 4 Pyrrole Rings */}
            <polygon
              points="0,-168 168,0 0,168 -168,0"
              fill="none"
              stroke="#1e3a8a"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <polygon
              points="-120,-120 120,-120 120,120 -120,120"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />

            {/* Four Coordinating Pyrrole Rings + Nitrogen Atoms */}
            {[
              { x: -78, y: -78, px: -124, py: -124, label: 'N' },
              { x: 78, y: -78, px: 124, py: -124, label: 'N' },
              { x: -78, y: 78, px: -124, py: 124, label: 'N' },
              { x: 78, y: 78, px: 124, py: 124, label: 'N' },
            ].map((n, i) => (
              <g key={i}>
                {/* Pyrrole Outer Ring */}
                <circle cx={n.px} cy={n.py} r="44" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="3" />
                {/* Coordinate Bond to Co */}
                <line x1="0" y1="0" x2={n.x} y2={n.y} stroke="#1d4ed8" strokeWidth="4.5" className="svg-flow" />
                <circle cx={n.x} cy={n.y} r="22" fill="#ffffff" stroke="#1e3a8a" strokeWidth="3" />
                <text x={n.x} y={n.y + 6} textAnchor="middle" fill="#1e3a8a" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {n.label}
                </text>
              </g>
            ))}

            {/* Central Cobalt Sphere (4% by weight) */}
            <g className="svg-pulse">
              <circle r="54" fill="url(#coCoreMC4)" stroke="#1e3a8a" strokeWidth="3.5" />
              <text x="0" y="6" textAnchor="middle" fill="#ffffff" fontSize="32" fontWeight="800" fontFamily="Outfit, sans-serif">
                Co
              </text>
              <text x="0" y="28" textAnchor="middle" fill="#dbeafe" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                ~4% wt of B12
              </text>
            </g>

            {/* Beat 1: 5th & 6th Axial Valencies */}
            <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
              {/* 6th Axial Ligand (Top) */}
              <line x1="0" y1="-56" x2="0" y2="-136" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
              <g transform="translate(0, -166)">
                <g className="svg-float">
                  <rect x="-136" y="-26" width="272" height="46" rx="10" fill="#ecfdf5" stroke="#047857" strokeWidth="2.5" />
                  <text x="0" y="-6" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    6th VALENCY AXIAL LIGAND
                  </text>
                  <text x="0" y="12" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                    -CN / -OH / Adenosyl / -CH3
                  </text>
                </g>
              </g>

              {/* 5th Axial Ligand (Bottom) */}
              <line x1="0" y1="56" x2="0" y2="136" stroke="#6d28d9" strokeWidth="4.5" className="svg-flow" />
              <g transform="translate(0, 166)">
                <g className="svg-float">
                  <rect x="-148" y="-20" width="296" height="46" rx="10" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.5" />
                  <text x="0" y="-1" textAnchor="middle" fill="#5b21b6" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    5th VALENCY (COVALENT LINK)
                  </text>
                  <text x="0" y="17" textAnchor="middle" fill="#6d28d9" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                    Substituted Benzimidazole Ring
                  </text>
                </g>
              </g>
            </g>
          </g>

          {/* Bottom Strip (Beat 2): Erythropoietin & Polycythemia */}
          <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
            <g transform="translate(36, 524)">
              <rect width="290" height="84" rx="12" fill="#ecfdf5" stroke="#047857" strokeWidth="2.2" />
              <text x="145" y="32" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                Erythropoietin Stimulus
              </text>
              <text x="145" y="58" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Drives Normal RBC Synthesis
              </text>
            </g>

            <g transform="translate(350, 524)">
              <rect width="290" height="84" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.2" />
              <text x="145" y="32" textAnchor="middle" fill="#be123c" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                Warning: Polycythemia
              </text>
              <text x="145" y="58" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Excess Co -&gt; Toxic RBC Excess
              </text>
            </g>
          </g>
        </g>
      </g>

      {/* Right Column: Three Non-Overlapping Callouts */}
      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#1d4ed8" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#1d4ed8" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#1d4ed8"
          stepLabel="01 / CORRIN RING"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="734,346 804,346" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#6d28d9"
          stepLabel="02 / VALENCIES"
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
          stepLabel="03 / HEMATOLOGY"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Slide 5: Summary Matrix — Molybdenum (Mo) vs. Cobalt (Co)
 */
export function MoCoSummaryMatrixScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="dropMC5" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Left Zone: Animated Comparative Matrix Table */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="634" rx="20" fill="#ffffff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropMC5)" />

          {/* Matrix Column Headers */}
          <rect x="20" y="20" width="174" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="107" y="52" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
            PARAMETER
          </text>

          <rect x="204" y="20" width="222" height="52" rx="10" fill="#0f766e" />
          <text x="315" y="52" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            MOLYBDENUM (Mo)
          </text>

          <rect x="436" y="20" width="220" height="52" rx="10" fill="#1d4ed8" />
          <text x="546" y="52" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            COBALT (Co)
          </text>

          {/* Beat 0 Rows: Primary Source & Key Structural Form */}
          <g transform="translate(20, 88)">
            <rect width="636" height="92" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="87" y="52" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Primary Source
            </text>
            <rect x="184" y="10" width="222" height="72" rx="8" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.5" />
            <text x="295" y="40" textAnchor="middle" fill="#115e59" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Cereals
            </text>
            <text x="295" y="64" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              100 ug/day requirement
            </text>
            <rect x="416" y="10" width="210" height="72" rx="8" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.5" />
            <text x="521" y="40" textAnchor="middle" fill="#1e3a8a" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Vitamin B12
            </text>
            <text x="521" y="64" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Sole dietary Co form
            </text>
          </g>

          <g transform="translate(20, 192)">
            <rect width="636" height="92" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="87" y="52" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Structural Form
            </text>
            <rect x="184" y="10" width="222" height="72" rx="8" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.5" />
            <text x="295" y="40" textAnchor="middle" fill="#115e59" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Molybdoprotein
            </text>
            <text x="295" y="64" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Bound by Sulfur atoms
            </text>
            <rect x="416" y="10" width="210" height="72" rx="8" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.5" />
            <text x="521" y="40" textAnchor="middle" fill="#1e3a8a" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Corrin Ring
            </text>
            <text x="521" y="64" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Central 4-pyrrole atom
            </text>
          </g>

          {/* Beat 1 Rows: Major Target & Deficiency Effect */}
          <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
            <g transform="translate(20, 296)">
              <rect width="636" height="92" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="87" y="52" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Major Target
              </text>
              <rect x="184" y="10" width="222" height="72" rx="8" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.5" />
              <text x="295" y="40" textAnchor="middle" fill="#115e59" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                Xanthine Oxidase
              </text>
              <text x="295" y="64" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                &amp; Aldehyde Oxidase
              </text>
              <rect x="416" y="10" width="210" height="72" rx="8" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.5" />
              <text x="521" y="40" textAnchor="middle" fill="#1e3a8a" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                Erythropoietin
              </text>
              <text x="521" y="64" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                RBC stimulation
              </text>
            </g>

            <g transform="translate(20, 400)">
              <rect width="636" height="92" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="87" y="52" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Deficiency Effect
              </text>
              <rect x="184" y="10" width="222" height="72" rx="8" fill="#fff1f2" stroke="#be123c" strokeWidth="1.5" />
              <text x="295" y="40" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Low Uric Acid
              </text>
              <text x="295" y="64" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Esophageal cancer risk
              </text>
              <rect x="416" y="10" width="210" height="72" rx="8" fill="#fff1f2" stroke="#be123c" strokeWidth="1.5" />
              <text x="521" y="40" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Macrocytic Anemia
              </text>
              <text x="521" y="64" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Via B12 deficiency
              </text>
            </g>
          </g>

          {/* Beat 2 Row: Excess / Toxicity Effect */}
          <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
            <g transform="translate(20, 504)">
              <rect width="636" height="108" rx="12" fill="#fffbeb" stroke="#b45309" strokeWidth="2" />
              <text x="87" y="58" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Excess / Toxicity
              </text>
              <g transform="translate(184, 12)">
                <g className="svg-pulse">
                  <rect width="222" height="84" rx="8" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
                  <text x="111" y="32" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                    Molybdenosis
                  </text>
                  <text x="111" y="54" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                    Growth delay, impairs Cu
                  </text>
                  <text x="111" y="72" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    Tx: Cu + Cysteine
                  </text>
                </g>
              </g>

              <g transform="translate(416, 12)">
                <g className="svg-pulse">
                  <rect width="210" height="84" rx="8" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
                  <text x="105" y="32" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                    Polycythemia
                  </text>
                  <text x="105" y="54" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                    Toxic RBC overproduction
                  </text>
                  <text x="105" y="72" textAnchor="middle" fill="#881337" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    Prolonged Co excess
                  </text>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* Right Column: Three Non-Overlapping Callouts */}
      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#0f766e" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#0f766e"
          stepLabel="01 / STRUCTURE"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <polyline points="734,346 804,346" fill="none" stroke="#1d4ed8" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#1d4ed8" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#1d4ed8"
          stepLabel="02 / FUNCTION &amp; LOSS"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <polyline points="734,567 804,567" fill="none" stroke="#be123c" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#be123c" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#be123c"
          stepLabel="03 / TOXICITY"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}
