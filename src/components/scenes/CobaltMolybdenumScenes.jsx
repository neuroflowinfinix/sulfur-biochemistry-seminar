import React from 'react';
import { CalloutCard, SlideGridRow } from '../../utils/richText.jsx';

/**
 * Cobalt & Molybdenum Slide 1: Essential Trace Elements (< 100 mg/day)
 */
export function MoCoClassificationScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#0369a1"
        stepLabel="01 / CLASSIFICATION"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <linearGradient id="moTileMC1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
            <linearGradient id="coTileMC1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#f8fafc" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0f172a" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            THE MICROMINERAL DIVIDE: TRACE ELEMENTS (&lt; 100 mg/day)
          </text>

          <g transform="translate(24, 44)">
            <g className="svg-float">
              <rect width="132" height="134" rx="16" fill="url(#moTileMC1)" stroke="#115e59" strokeWidth="2.4" />
              <text x="66" y="28" textAnchor="middle" fill="#ccfbf1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                42
              </text>
              <text x="66" y="78" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mo
              </text>
              <text x="66" y="104" textAnchor="middle" fill="#f0fdfa" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Molybdenum
              </text>
              <text x="66" y="124" textAnchor="middle" fill="#99f6e4" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                95.95
              </text>
            </g>
          </g>

          <g transform="translate(178, 48)">
            <g className="svg-pulse">
              <rect width="344" height="126" rx="14" fill="#ffffff" stroke="#0369a1" strokeWidth="2.4" />
              <text x="172" y="34" textAnchor="middle" fill="#0369a1" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                DAILY REQUIREMENT RULE
              </text>
              <rect x="46" y="48" width="252" height="40" rx="9" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
              <text x="172" y="74" textAnchor="middle" fill="#0c4a6e" fontSize="18.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                &lt; 100 mg / day
              </text>
              <text x="172" y="110" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Trace Elements / Microminerals
              </text>
            </g>
          </g>

          <g transform="translate(544, 44)">
            <g className="svg-float">
              <rect width="132" height="134" rx="16" fill="url(#coTileMC1)" stroke="#1e3a8a" strokeWidth="2.4" />
              <text x="66" y="28" textAnchor="middle" fill="#dbeafe" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                27
              </text>
              <text x="66" y="78" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="800" fontFamily="Outfit, sans-serif">
                Co
              </text>
              <text x="66" y="104" textAnchor="middle" fill="#eff6ff" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Cobalt
              </text>
              <text x="66" y="124" textAnchor="middle" fill="#bfdbfe" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                58.93
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#0f766e"
        stepLabel="02 / MOLYBDENUM"
        title={beats[1].title}
        body={beats[1].body}
      >
        {/* Fixed S3S1B2: Refined botanical Dietary Cereals wheat stalks and anatomical two-lobed Liver */}
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <linearGradient id="liverGradMC" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="55%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#9f1239" />
            </linearGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#115e59" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            MOLYBDENUM (Mo): CEREAL SOURCE → HEPATIC CO-FACTOR STORE
          </text>

          {/* Refined Botanical Wheat/Cereal Ears */}
          <g transform="translate(20, 44)">
            <rect width="204" height="136" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
            <text x="102" y="25" textAnchor="middle" fill="#0f766e" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Dietary Cereals
            </text>
            <g transform="translate(102, 74)">
              {/* Stem + Two Crossed Wheat Ears */}
              <path d="M 0 36 L 0 -24" stroke="#b45309" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M -22 32 Q -10 8, -28 -18" fill="none" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 22 32 Q 10 8, 28 -18" fill="none" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
              {[-18, -6, 6, 18].map((ky, i) => (
                <g key={i}>
                  <ellipse cx="-8" cy={ky} rx="6" ry="3.8" transform={`rotate(-35 -8 ${ky})`} fill="#fde68a" stroke="#b45309" strokeWidth="1.4" />
                  <ellipse cx="8" cy={ky} rx="6" ry="3.8" transform={`rotate(35 8 ${ky})`} fill="#fcd34d" stroke="#b45309" strokeWidth="1.4" />
                </g>
              ))}
              <ellipse cx="0" cy="-26" rx="4.5" ry="7" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" />
            </g>
            <text x="102" y="124" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Primary Mo Source
            </text>
          </g>

          <path d="M 232 112 L 288 112" stroke="#0f766e" strokeWidth="4.5" className="svg-flow" />
          <polygon points="282,102 298,112 282,122" fill="#0f766e" />

          {/* Refined Anatomical Two-Lobed Liver */}
          <g transform="translate(304, 44)">
            <g className="svg-pulse">
              <rect width="204" height="136" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2.2" />
              <g transform="translate(102, 62)">
                {/* Right Lobe (larger) & Left Lobe (tapered) */}
                <path
                  d="M -66 10 C -72 -24, -18 -38, 18 -28 C 44 -20, 68 -14, 70 0 C 70 10, 38 14, 16 14 C -2 14, -12 34, -38 34 C -58 34, -64 24, -66 10 Z"
                  fill="url(#liverGradMC)"
                  stroke="#881337"
                  strokeWidth="2.2"
                />
                {/* Falciform Ligament Divider */}
                <path d="M 10 -29 Q 6 -6, 12 14" fill="none" stroke="#ffe4e6" strokeWidth="2.4" strokeLinecap="round" />
                <text x="-22" y="4" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  LIVER
                </text>
              </g>
              <text x="102" y="124" textAnchor="middle" fill="#991b1b" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Primary Storage Organ
              </text>
            </g>
          </g>

          <g transform="translate(524, 44)">
            <rect width="156" height="136" rx="12" fill="#0f766e" />
            <text x="78" y="48" textAnchor="middle" fill="#ccfbf1" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              REDOX ROLE
            </text>
            <text x="78" y="80" textAnchor="middle" fill="#ffffff" fontSize="17.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Critical
            </text>
            <text x="78" y="102" textAnchor="middle" fill="#ffffff" fontSize="17.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Co-Factor
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#1d4ed8"
        stepLabel="03 / COBALT"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#1e3a8a" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            COBALT (Co): UNIQUE STRUCTURAL ATOM OF VITAMIN B12
          </text>

          <g transform="translate(24, 44)">
            <rect width="180" height="136" rx="12" fill="#1d4ed8" />
            <text x="90" y="54" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="800" fontFamily="Outfit, sans-serif">
              Co
            </text>
            <text x="90" y="86" textAnchor="middle" fill="#dbeafe" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Element 27
            </text>
            <text x="90" y="110" textAnchor="middle" fill="#bfdbfe" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Structural Mineral
            </text>
          </g>

          <path d="M 214 112 L 278 112" stroke="#1d4ed8" strokeWidth="4.5" className="svg-flow" />
          <polygon points="272,102 288,112 272,122" fill="#1d4ed8" />

          <g transform="translate(294, 44)">
            <g className="svg-pulse">
              <rect width="382" height="136" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2.4" />
              <text x="191" y="38" textAnchor="middle" fill="#6d28d9" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
                VITAMIN B12 (COBALAMIN)
              </text>
              <text x="191" y="72" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Only life-sustaining human vitamin with Co
              </text>
              <rect x="48" y="90" width="286" height="30" rx="8" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="1.5" />
              <text x="191" y="110" textAnchor="middle" fill="#5b21b6" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                CORRIN CORE → ERYTHROPOIESIS
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Cobalt & Molybdenum Slide 2: Molybdenum Physiology, Molybdoprotein & Enzymes
 */
export function MoPhysiologyEnzymesScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#0369a1"
        stepLabel="01 / TURNOVER"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            DIETARY INTAKE (100 µg/day) &amp; RENAL EXCRETION
          </text>

          <g transform="translate(22, 44)">
            <rect width="212" height="134" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="106" y="34" textAnchor="middle" fill="#0c4a6e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Mean Dietary Intake
            </text>
            <rect x="28" y="48" width="156" height="40" rx="8" fill="#0369a1" />
            <text x="106" y="73" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              100 µg / day
            </text>
            <text x="106" y="114" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              GI Tract Absorption
            </text>
          </g>

          <path d="M 244 111 L 316 111" stroke="#0369a1" strokeWidth="4.5" className="svg-flow" />
          <polygon points="310,101 326,111 310,121" fill="#0369a1" />

          <g transform="translate(332, 44)">
            <rect width="344" height="134" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="2.2" />
            <text x="172" y="34" textAnchor="middle" fill="#0f766e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Primary Urinary Excretion
            </text>
            <text x="172" y="66" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Excretion rate increases with:
            </text>
            <rect x="38" y="84" width="268" height="34" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
            <text x="172" y="106" textAnchor="middle" fill="#78350f" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              High Protein &amp; Cysteine Intake
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#0f766e"
        stepLabel="02 / MOLYBDOPTERIN"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <radialGradient id="moCoreMC2" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#99f6e4" />
              <stop offset="55%" stopColor="#0f766e" />
              <stop offset="100%" stopColor="#134e4a" />
            </radialGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#115e59" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            THE MOLYBDOPROTEIN SUBSTITUTED PTERIN COMPLEX
          </text>

          <g transform="translate(186, 112)">
            <g className="svg-spin-slow">
              <circle r="66" fill="none" stroke="rgba(15, 118, 110, 0.35)" strokeWidth="2.5" strokeDasharray="8 6" />
            </g>
            {[
              { x: -64, y: -38 },
              { x: 64, y: -38 },
              { x: -64, y: 38 },
              { x: 64, y: 38 },
            ].map((pos, idx) => (
              <g key={idx}>
                <line x1="0" y1="0" x2={pos.x} y2={pos.y} stroke="#b45309" strokeWidth="4" className="svg-flow" />
                <circle cx={pos.x} cy={pos.y} r="18" fill="#fef3c7" stroke="#b45309" strokeWidth="2.4" />
                <text x={pos.x} y={pos.y} textAnchor="middle" dominantBaseline="central" fill="#78350f" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  S
                </text>
              </g>
            ))}
            <g className="svg-pulse">
              <circle r="32" fill="url(#moCoreMC2)" stroke="#115e59" strokeWidth="2.4" />
              <text x="0" y="0" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="22" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mo
              </text>
            </g>
          </g>

          <g transform="translate(342, 44)">
            <rect width="334" height="134" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="2.2" />
            <text x="167" y="36" textAnchor="middle" fill="#0f766e" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Substituted Pterin Complex
            </text>
            <text x="167" y="68" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Mo chelates dithiolene sulfur atoms
            </text>
            <rect x="30" y="86" width="274" height="32" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.5" />
            <text x="167" y="107" textAnchor="middle" fill="#115e59" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ESSENTIAL FOR ENZYME ACTIVATION
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#6d28d9"
        stepLabel="03 / ENZYME RELAY"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#5b21b6" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            KEY ENZYMATIC ACTIVATOR: PURINE ELECTRON TRANSFER CASCADE
          </text>

          <g transform="translate(22, 42)">
            <rect width="318" height="56" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="159" y="25" textAnchor="middle" fill="#0c4a6e" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Xanthine Oxidase
            </text>
            <text x="159" y="45" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Hypoxanthine → Xanthine → Uric Acid
            </text>
          </g>

          <g transform="translate(360, 42)">
            <rect width="318" height="56" rx="10" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />
            <text x="159" y="25" textAnchor="middle" fill="#5b21b6" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Aldehyde Oxidase
            </text>
            <text x="159" y="45" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Xenobiotic &amp; Aldehyde Oxidation
            </text>
          </g>

          <g transform="translate(22, 114)">
            <rect width="132" height="66" rx="10" fill="#eff6ff" stroke="#0369a1" strokeWidth="2" />
            <text x="66" y="29" textAnchor="middle" fill="#0c4a6e" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
              Purine
            </text>
            <text x="66" y="50" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              e⁻ Donor
            </text>

            <path d="M 138 33 L 176 33" stroke="#0f766e" strokeWidth="4" className="svg-flow" />

            <rect x="180" width="116" height="66" rx="10" fill="#0f766e" />
            <text x="238" y="30" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
              Mo
            </text>
            <text x="238" y="52" textAnchor="middle" fill="#ccfbf1" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Mo(VI) ⇌ (IV)
            </text>

            <path d="M 302 33 L 340 33" stroke="#b45309" strokeWidth="4" className="svg-flow" />

            <rect x="344" width="116" height="66" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="402" y="30" textAnchor="middle" fill="#78350f" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              FAD
            </text>
            <text x="402" y="52" textAnchor="middle" fill="#92400e" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Flavin Relay
            </text>

            <path d="M 466 33 L 504 33" stroke="#be123c" strokeWidth="4" className="svg-flow" />

            <g transform="translate(508, 0)">
              <g className="svg-pulse">
                <rect width="148" height="66" rx="10" fill="#fff1f2" stroke="#be123c" strokeWidth="2.2" />
                <text x="74" y="29" textAnchor="middle" fill="#be123c" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  H₂O₂
                </text>
                <text x="74" y="51" textAnchor="middle" fill="#881337" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Hydrogen Peroxide
                </text>
              </g>
            </g>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Cobalt & Molybdenum Slide 3: Clinical Deficiency, Molybdenosis & Management
 */
export function MoDeficiencyToxicityScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#0369a1"
        stepLabel="01 / DEFICIENCY"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            MOLYBDENUM DEFICIENCY: XANTHINE OXIDASE DEPRESSION
          </text>

          <g transform="translate(22, 44)">
            <rect width="194" height="134" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="97" y="34" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Xanthine Oxidase
            </text>
            <rect x="28" y="50" width="138" height="34" rx="8" fill="#fee2e2" stroke="#be123c" strokeWidth="1.8" />
            <text x="97" y="72" textAnchor="middle" fill="#be123c" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              SEVERELY LOW
            </text>
            <text x="97" y="112" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Blocked Purine Catabolism
            </text>
          </g>

          <path d="M 224 111 L 264 111" stroke="#0369a1" strokeWidth="4" className="svg-flow" />

          <g transform="translate(268, 44)">
            <rect width="204" height="60" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="102" y="27" textAnchor="middle" fill="#78350f" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              ↑ Urine Xanthine
            </text>
            <text x="102" y="48" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Xanthinuria Risk
            </text>
          </g>

          <g transform="translate(268, 118)">
            <rect width="204" height="60" rx="10" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="102" y="27" textAnchor="middle" fill="#0c4a6e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              ↓ Uric Acid
            </text>
            <text x="102" y="48" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Hypouricemia
            </text>
          </g>

          <g transform="translate(490, 44)">
            <g className="svg-pulse">
              <rect width="188" height="134" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.4" />
              <text x="94" y="42" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                CLINICAL LINK
              </text>
              <text x="94" y="74" textAnchor="middle" fill="#be123c" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
                Esophageal
              </text>
              <text x="94" y="98" textAnchor="middle" fill="#be123c" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
                Cancer Risk
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#be123c"
        stepLabel="02 / MOLYBDENOSIS"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#881337" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            MOLYBDENOSIS (TOXICITY) &amp; COPPER ABSORPTION BLOCKADE
          </text>

          {/* Precision Mo-Cu Antagonism Balance */}
          <g transform="translate(124, 126)">
            <rect x="-40" y="42" width="80" height="10" rx="5" fill="#0f172a" />
            <line x1="0" y1="-50" x2="0" y2="42" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
            <polygon points="0,-56 -9,-42 9,-42" fill="#be123c" />
            <g transform="translate(0, -50)">
              <g className="svg-pendulum">
                <line x1="-68" y1="0" x2="68" y2="0" stroke="#be123c" strokeWidth="4" strokeLinecap="round" />
                <line x1="-64" y1="0" x2="-64" y2="32" stroke="#64748b" strokeWidth="1.8" />
                <circle cx="-64" cy="40" r="19" fill="#be123c" />
                <text x="-64" y="40" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Mo
                </text>
                <line x1="64" y1="0" x2="64" y2="32" stroke="#64748b" strokeWidth="1.8" />
                <circle cx="64" cy="40" r="19" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
                <text x="64" y="40" textAnchor="middle" dominantBaseline="central" fill="#78350f" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Cu
                </text>
              </g>
            </g>
          </g>

          <g transform="translate(238, 44)">
            <rect width="440" height="62" rx="10" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
            <text x="220" y="26" textAnchor="middle" fill="#be123c" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Growth Retardation, Anemia &amp; Diarrhea
            </text>
            <text x="220" y="48" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Excess Molybdenum Intake Syndrome
            </text>
          </g>

          <g transform="translate(238, 118)">
            <rect width="440" height="60" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
            <text x="220" y="26" textAnchor="middle" fill="#78350f" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              IMPAIRS COPPER (Cu) ABSORPTION
            </text>
            <text x="220" y="46" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Induces Functional Copper Deficiency
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / MANAGEMENT"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            THERAPEUTIC MANAGEMENT: COPPER &amp; CYSTEINE ANTAGONISM
          </text>

          <g transform="translate(22, 46)">
            <rect width="168" height="132" rx="12" fill="#fffbeb" stroke="#b45309" strokeWidth="2.2" />
            <text x="84" y="42" textAnchor="middle" fill="#78350f" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
              Copper (Cu)
            </text>
            <text x="84" y="72" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Antagonizes Mo
            </text>
            <text x="84" y="102" textAnchor="middle" fill="#b45309" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Restores Cu Stores
            </text>
          </g>

          <text x="206" y="118" textAnchor="middle" fill="#047857" fontSize="24" fontWeight="800">
            +
          </text>

          <g transform="translate(222, 46)">
            <rect width="168" height="132" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <text x="84" y="42" textAnchor="middle" fill="#065f46" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
              Cysteine
            </text>
            <text x="84" y="72" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Thiol (-SH) Donor
            </text>
            <text x="84" y="102" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Aids Mo Clearance
            </text>
          </g>

          <path d="M 398 112 L 452 112" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="446,102 462,112 446,122" fill="#047857" />

          <g transform="translate(468, 46)">
            <g className="svg-pulse">
              <rect width="208" height="132" rx="12" fill="#047857" />
              <text x="104" y="44" textAnchor="middle" fill="#ffffff" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mo REMOVED
              </text>
              <text x="104" y="74" textAnchor="middle" fill="#d1fae5" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Toxic symptoms reduced
              </text>
              <text x="104" y="106" textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                EFFECTIVE THERAPY
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Cobalt & Molybdenum Slide 4: Persistent Corrin Ring Progressive Diagram
 */
export function CoVitaminB12Scene({ beat, beats }) {
  return (
    <div className="slide-persistent-stage is-tall-diagram">
      <div className="slide-grid-row is-active-row">
        <div className="slide-diagram-cell">
          <svg viewBox="0 0 700 634" preserveAspectRatio="xMidYMid meet" className="panel-svg">
            <defs>
              <radialGradient id="coCoreMC4" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="55%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </radialGradient>
            </defs>
            <rect width="700" height="634" rx="22" fill="#f8fafc" stroke="#1d4ed8" strokeWidth="2.8" />
            <text x="350" y="38" textAnchor="middle" fill="#1e3a8a" fontSize="19.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              VITAMIN B12 (COBALAMIN): CORRIN RING &amp; COBALT VALENCIES
            </text>

            <g transform="translate(350, 286)">
              <g className="svg-spin-slow">
                <circle r="196" fill="none" stroke="rgba(29, 78, 216, 0.2)" strokeWidth="3" strokeDasharray="10 8" />
              </g>

              <polygon points="0,-168 168,0 0,168 -168,0" fill="none" stroke="#1e3a8a" strokeWidth="4" strokeLinejoin="round" />
              <polygon points="-120,-120 120,-120 120,120 -120,120" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeDasharray="6 4" />

              {[
                { x: -78, y: -78, px: -124, py: -124, label: 'N' },
                { x: 78, y: -78, px: 124, py: -124, label: 'N' },
                { x: -78, y: 78, px: -124, py: 124, label: 'N' },
                { x: 78, y: 78, px: 124, py: 124, label: 'N' },
              ].map((n, i) => (
                <g key={i}>
                  <circle cx={n.px} cy={n.py} r="44" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="3" />
                  <line x1="0" y1="0" x2={n.x} y2={n.y} stroke="#1d4ed8" strokeWidth="4.5" className="svg-flow" />
                  <circle cx={n.x} cy={n.y} r="22" fill="#ffffff" stroke="#1e3a8a" strokeWidth="3" />
                  <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fill="#1e3a8a" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                    {n.label}
                  </text>
                </g>
              ))}

              <g className="svg-pulse">
                <circle r="54" fill="url(#coCoreMC4)" stroke="#1e3a8a" strokeWidth="3.5" />
                <text x="0" y="6" textAnchor="middle" fill="#ffffff" fontSize="32" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Co
                </text>
                <text x="0" y="28" textAnchor="middle" fill="#dbeafe" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  ~4% wt of B12
                </text>
              </g>

              <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
                <line x1="0" y1="-56" x2="0" y2="-136" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
                <g transform="translate(0, -166)">
                  <g className="svg-float">
                    <rect x="-140" y="-26" width="280" height="46" rx="10" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
                    <text x="0" y="-6" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      6th VALENCY AXIAL LIGAND
                    </text>
                    <text x="0" y="12" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                      -CN / -OH / Adenosyl / -CH₃
                    </text>
                  </g>
                </g>

                <line x1="0" y1="56" x2="0" y2="136" stroke="#6d28d9" strokeWidth="4.5" className="svg-flow" />
                <g transform="translate(0, 166)">
                  <g className="svg-float">
                    <rect x="-152" y="-20" width="304" height="46" rx="10" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.4" />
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

            <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
              <g transform="translate(36, 524)">
                <rect width="300" height="84" rx="12" fill="#ecfdf5" stroke="#047857" strokeWidth="2.2" />
                <text x="150" y="34" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Erythropoietin Stimulus
                </text>
                <text x="150" y="60" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  Drives Normal RBC Synthesis
                </text>
              </g>

              <g transform="translate(364, 524)">
                <rect width="300" height="84" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.2" />
                <text x="150" y="34" textAnchor="middle" fill="#be123c" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Warning: Polycythemia
                </text>
                <text x="150" y="60" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  Excess Co → Toxic RBC Excess
                </text>
              </g>
            </g>
          </svg>
        </div>

        <div className="row-connector-bridge" aria-hidden="true" style={{ '--bridge-color': beat === 0 ? '#1d4ed8' : beat === 1 ? '#6d28d9' : '#047857' }}>
          <span className="bridge-dot" />
          <span className="bridge-line" />
          <span className="bridge-arrow" />
        </div>

        {/* Balanced right-hand stacked callout cards */}
        <div className="slide-callout-cell stacked-callouts is-centered-stack">
          <CalloutCard accent="#1d4ed8" stepLabel="01 / CORRIN RING" title={beats[0].title} body={beats[0].body} active={beat === 0} />
          {beat >= 1 && (
            <CalloutCard accent="#6d28d9" stepLabel="02 / VALENCIES" title={beats[1].title} body={beats[1].body} active={beat === 1} />
          )}
          {beat >= 2 && (
            <CalloutCard accent="#047857" stepLabel="03 / HEMATOLOGY" title={beats[2].title} body={beats[2].body} active={beat === 2} />
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Cobalt & Molybdenum Slide 5: Persistent Summary Matrix
 */
export function MoCoSummaryMatrixScene({ beat, beats }) {
  return (
    <div className="slide-persistent-stage is-tall-diagram">
      <div className="slide-grid-row is-active-row">
        <div className="slide-diagram-cell">
          <svg viewBox="0 0 700 634" preserveAspectRatio="xMidYMid meet" className="panel-svg">
            <rect width="700" height="634" rx="20" fill="#ffffff" stroke="#0369a1" strokeWidth="2.6" />

            <rect x="20" y="20" width="180" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="110" y="52" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              PARAMETER
            </text>

            <rect x="210" y="20" width="230" height="52" rx="10" fill="#0f766e" />
            <text x="325" y="52" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              MOLYBDENUM (Mo)
            </text>

            <rect x="450" y="20" width="230" height="52" rx="10" fill="#1d4ed8" />
            <text x="565" y="52" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              COBALT (Co)
            </text>

            <g transform="translate(20, 88)">
              <rect width="660" height="92" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="90" y="52" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Primary Source
              </text>
              <rect x="190" y="10" width="230" height="72" rx="8" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.5" />
              <text x="305" y="40" textAnchor="middle" fill="#115e59" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                Cereals
              </text>
              <text x="305" y="64" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                100 µg/day requirement
              </text>
              <rect x="430" y="10" width="220" height="72" rx="8" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.5" />
              <text x="540" y="40" textAnchor="middle" fill="#1e3a8a" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                Vitamin B12
              </text>
              <text x="540" y="64" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Sole dietary Co form
              </text>
            </g>

            <g transform="translate(20, 192)">
              <rect width="660" height="92" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="90" y="52" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Structural Form
              </text>
              <rect x="190" y="10" width="230" height="72" rx="8" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.5" />
              <text x="305" y="40" textAnchor="middle" fill="#115e59" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                Molybdoprotein
              </text>
              <text x="305" y="64" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Bound by Sulfur atoms
              </text>
              <rect x="430" y="10" width="220" height="72" rx="8" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.5" />
              <text x="540" y="40" textAnchor="middle" fill="#1e3a8a" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                Corrin Ring
              </text>
              <text x="540" y="64" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Central 4-pyrrole atom
              </text>
            </g>

            <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
              <g transform="translate(20, 296)">
                <rect width="660" height="92" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="90" y="52" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Major Target
                </text>
                <rect x="190" y="10" width="230" height="72" rx="8" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.5" />
                <text x="305" y="40" textAnchor="middle" fill="#115e59" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Xanthine Oxidase
                </text>
                <text x="305" y="64" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  &amp; Aldehyde Oxidase
                </text>
                <rect x="430" y="10" width="220" height="72" rx="8" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.5" />
                <text x="540" y="40" textAnchor="middle" fill="#1e3a8a" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Erythropoietin
                </text>
                <text x="540" y="64" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  RBC stimulation
                </text>
              </g>

              <g transform="translate(20, 400)">
                <rect width="660" height="92" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x="90" y="52" textAnchor="middle" fill="#0f172a" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Deficiency Effect
                </text>
                <rect x="190" y="10" width="230" height="72" rx="8" fill="#fff1f2" stroke="#be123c" strokeWidth="1.5" />
                <text x="305" y="40" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Low Uric Acid
                </text>
                <text x="305" y="64" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  Esophageal cancer risk
                </text>
                <rect x="430" y="10" width="220" height="72" rx="8" fill="#fff1f2" stroke="#be123c" strokeWidth="1.5" />
                <text x="540" y="40" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Macrocytic Anemia
                </text>
                <text x="540" y="64" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  Via B12 deficiency
                </text>
              </g>
            </g>

            <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
              <g transform="translate(20, 504)">
                <rect width="660" height="108" rx="12" fill="#fffbeb" stroke="#b45309" strokeWidth="2" />
                <text x="90" y="58" textAnchor="middle" fill="#78350f" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  Excess / Toxicity
                </text>
                <g transform="translate(190, 12)">
                  <g className="svg-pulse">
                    <rect width="230" height="84" rx="8" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
                    <text x="115" y="32" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                      Molybdenosis
                    </text>
                    <text x="115" y="54" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                      Growth delay, impairs Cu
                    </text>
                    <text x="115" y="72" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      Tx: Cu + Cysteine
                    </text>
                  </g>
                </g>

                <g transform="translate(430, 12)">
                  <g className="svg-pulse">
                    <rect width="220" height="84" rx="8" fill="#ffffff" stroke="#be123c" strokeWidth="2" />
                    <text x="110" y="32" textAnchor="middle" fill="#be123c" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                      Polycythemia
                    </text>
                    <text x="110" y="54" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                      Toxic RBC overproduction
                    </text>
                    <text x="110" y="72" textAnchor="middle" fill="#881337" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                      Prolonged Co excess
                    </text>
                  </g>
                </g>
              </g>
            </g>
          </svg>
        </div>

        <div className="row-connector-bridge" aria-hidden="true" style={{ '--bridge-color': beat === 0 ? '#0f766e' : beat === 1 ? '#1d4ed8' : '#be123c' }}>
          <span className="bridge-dot" />
          <span className="bridge-line" />
          <span className="bridge-arrow" />
        </div>

        <div className="slide-callout-cell stacked-callouts is-centered-stack">
          <CalloutCard accent="#0f766e" stepLabel="01 / STRUCTURE" title={beats[0].title} body={beats[0].body} active={beat === 0} />
          {beat >= 1 && (
            <CalloutCard accent="#1d4ed8" stepLabel="02 / FUNCTION & LOSS" title={beats[1].title} body={beats[1].body} active={beat === 1} />
          )}
          {beat >= 2 && (
            <CalloutCard accent="#be123c" stepLabel="03 / TOXICITY" title={beats[2].title} body={beats[2].body} active={beat === 2} />
          )}
        </div>
      </div>
    </div>
  );
}
