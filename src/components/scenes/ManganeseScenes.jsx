import React from 'react';
import { SlideGridRow } from '../../utils/richText.jsx';

/**
 * Manganese Slide 1: Enzyme Cofactors (Glycolysis, TCA Cycle & Urea/Nitrogen)
 */
export function MnMetabolicEnzymesScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#047857"
        stepLabel="01 / CARBOHYDRATES"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <linearGradient id="mnTileM1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            MANGANESE (25 Mn) CARBOHYDRATE ENZYME ACTIVATION
          </text>

          <g transform="translate(22, 44)">
            <g className="svg-float">
              <rect width="122" height="134" rx="14" fill="url(#mnTileM1)" stroke="#065f46" strokeWidth="2.4" />
              <text x="61" y="28" textAnchor="middle" fill="#d1fae5" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                25
              </text>
              <text x="61" y="78" textAnchor="middle" fill="#ffffff" fontSize="40" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mn
              </text>
              <text x="61" y="104" textAnchor="middle" fill="#ecfdf5" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Manganese
              </text>
              <text x="61" y="124" textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                54.94
              </text>
            </g>
          </g>

          <path d="M 152 111 L 194 111" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="188,103 202,111 188,119" fill="#047857" />

          {[
            { y: 42, title: 'Hexokinase', sub: 'Glucose → G-6-P (Glycolysis)', stroke: '#0369a1', tc: '#0c4a6e' },
            { y: 90, title: 'Phosphoglucomutase', sub: 'G-1-P ⇌ G-6-P (Glycogen)', stroke: '#047857', tc: '#065f46' },
            { y: 138, title: 'Pyruvate Carboxylase', sub: 'Pyruvate → OAA (Gluconeogenesis)', stroke: '#b45309', tc: '#78350f' },
          ].map((enz) => (
            <g key={enz.title} transform={`translate(210, ${enz.y})`}>
              <rect width="468" height="40" rx="9" fill="#ffffff" stroke={enz.stroke} strokeWidth="2" />
              <text x="16" y="25" fill={enz.tc} fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                {enz.title}
              </text>
              <text x="454" y="25" textAnchor="end" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {enz.sub}
              </text>
            </g>
          ))}
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#0369a1"
        stepLabel="02 / TCA CYCLE"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            MITOCHONDRIAL TCA CYCLE ENZYMES ACTIVATED BY Mn²⁺
          </text>

          <g transform="translate(154, 114)">
            <g className="svg-spin-slow">
              <circle r="62" fill="none" stroke="#0284c7" strokeWidth="5" strokeDasharray="16 8" />
            </g>
            <g className="svg-pulse">
              <circle r="34" fill="#0369a1" />
              <text x="0" y="-2" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
                TCA
              </text>
              <text x="0" y="16" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Mn²⁺
              </text>
            </g>
          </g>

          <g transform="translate(278, 46)">
            <rect width="398" height="60" rx="11" fill="#ffffff" stroke="#0369a1" strokeWidth="2.2" />
            <text x="199" y="26" textAnchor="middle" fill="#0c4a6e" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Isocitrate Dehydrogenase
            </text>
            <text x="199" y="47" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Isocitrate → Alpha-Ketoglutarate + NADH
            </text>
          </g>

          <g transform="translate(278, 120)">
            <rect width="398" height="60" rx="11" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <text x="199" y="26" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Succinate Dehydrogenase
            </text>
            <text x="199" y="47" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Succinate → Fumarate (Complex II / FADH₂)
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#b45309"
        stepLabel="03 / NITROGEN"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            UREA CYCLE &amp; NITROGEN METABOLISM METALLOENZYMES
          </text>

          {[
            {
              x: 22,
              title: 'Arginase',
              badge: 'UREA CYCLE',
              line1: 'Arginine →',
              line2: 'Urea + Ornithine',
              stroke: '#b45309',
              tc: '#78350f',
            },
            {
              x: 246,
              title: 'Glutamine Synthetase',
              badge: 'NH₃ DETOX',
              line1: 'Glutamate + NH₃ →',
              line2: 'Glutamine',
              stroke: '#047857',
              tc: '#065f46',
            },
            {
              x: 470,
              title: 'Peptidases',
              badge: 'PROTEOLYSIS',
              line1: 'Peptide Bonds →',
              line2: 'Free Amino Acids',
              stroke: '#6d28d9',
              tc: '#5b21b6',
            },
          ].map((card) => (
            <g key={card.title} transform={`translate(${card.x}, 44)`}>
              <g className="svg-pulse">
                <rect width="208" height="136" rx="12" fill="#ffffff" stroke={card.stroke} strokeWidth="2.2" />
                <rect x="26" y="12" width="156" height="22" rx="6" fill={card.stroke} />
                <text x="104" y="27" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {card.badge}
                </text>
                <text x="104" y="58" textAnchor="middle" fill={card.tc} fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  {card.title}
                </text>
                <text x="104" y="90" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {card.line1}
                </text>
                <text x="104" y="112" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {card.line2}
                </text>
              </g>
            </g>
          ))}
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Manganese Slide 2: Glycosyltransferases, Bone/Reproduction/CNS & RNA Polymerase
 */
export function MnMatrixGlycosylScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#0369a1"
        stepLabel="01 / MATRIX SYNTHESIS"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            GLYCOSYLTRANSFERASES (Mn INTEGRAL CO-FACTOR)
          </text>

          <g transform="translate(22, 46)">
            <g className="svg-pulse">
              <rect width="238" height="130" rx="14" fill="#0369a1" />
              <text x="119" y="38" textAnchor="middle" fill="#bae6fd" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Mn²⁺ METALLOENZYME
              </text>
              <text x="119" y="70" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
                Glycosyltransferases
              </text>
              <text x="119" y="102" textAnchor="middle" fill="#e0f2fe" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Sugar Chain Elongation
              </text>
            </g>
          </g>

          <path d="M 268 111 L 320 111" stroke="#0369a1" strokeWidth="4.5" className="svg-flow" />
          <polygon points="314,103 328,111 314,119" fill="#0369a1" />

          {[
            { y: 42, label: 'Mucopolysaccharides (GAGs)', stroke: '#047857', tc: '#065f46' },
            { y: 90, label: 'Chondroitin Sulfate (Cartilage)', stroke: '#b45309', tc: '#78350f' },
            { y: 138, label: 'Glycoproteins (Cell Surface)', stroke: '#6d28d9', tc: '#5b21b6' },
          ].map((out) => (
            <g key={out.label} transform={`translate(334, ${out.y})`}>
              <rect width="342" height="40" rx="9" fill="#ffffff" stroke={out.stroke} strokeWidth="2" />
              <text x="171" y="25" textAnchor="middle" fill={out.tc} fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                {out.label}
              </text>
            </g>
          ))}
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#b45309"
        stepLabel="02 / SYSTEMIC ROLES"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            SYSTEMIC PHYSIOLOGY: SKELETAL, REPRODUCTIVE &amp; NEURAL ROLES
          </text>

          {[
            { x: 22, title: 'Bone Formation', sub: 'Osteoid & Cartilage', detail: 'Skeletal Ossification', stroke: '#b45309', tc: '#78350f' },
            { x: 246, title: 'Reproduction', sub: 'Gonadal & Steroid', detail: 'Normal Fertility', stroke: '#6d28d9', tc: '#5b21b6' },
            { x: 470, title: 'Nervous System', sub: 'Glutamine & Neuro-', detail: 'Transmitter Balance', stroke: '#0369a1', tc: '#0c4a6e' },
          ].map((sys) => (
            <g key={sys.title} transform={`translate(${sys.x}, 44)`}>
              <g className="svg-float">
                <rect width="208" height="134" rx="14" fill="#ffffff" stroke={sys.stroke} strokeWidth="2.4" />
                <circle cx="104" cy="34" r="16" fill={sys.stroke} />
                <text x="104" y="34" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Mn
                </text>
                <text x="104" y="74" textAnchor="middle" fill={sys.tc} fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                  {sys.title}
                </text>
                <text x="104" y="98" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {sys.sub}
                </text>
                <text x="104" y="118" textAnchor="middle" fill={sys.tc} fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {sys.detail}
                </text>
              </g>
            </g>
          ))}
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#6d28d9"
        stepLabel="03 / RNA POLYMERASE"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#5b21b6" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            RNA POLYMERASE CATALYTIC ACTIVITY (GENE TRANSCRIPTION)
          </text>

          <g transform="translate(22, 44)">
            <rect width="656" height="136" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />

            <g transform="translate(22, 28)">
              <g className="svg-stretch">
                <path d="M 0 22 Q 48 4, 96 22 T 192 22 T 288 22" fill="none" stroke="#0369a1" strokeWidth="6" strokeLinecap="round" />
                <path d="M 0 54 Q 48 72, 96 54 T 192 54 T 288 54" fill="none" stroke="#0f766e" strokeWidth="6" strokeLinecap="round" />
              </g>
            </g>
            <text x="166" y="116" textAnchor="middle" fill="#0c4a6e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              DNA TEMPLATE DUPLEX
            </text>

            <g transform="translate(362, 68)">
              <g className="svg-pulse">
                <ellipse rx="76" ry="44" fill="#ede9fe" stroke="#6d28d9" strokeWidth="3" />
                <text x="0" y="-4" textAnchor="middle" fill="#5b21b6" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  RNA Pol
                </text>
                <text x="0" y="18" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Mn²⁺ Cofactor
                </text>
              </g>
            </g>

            <path d="M 442 68 L 500 68" stroke="#b45309" strokeWidth="4.5" className="svg-flow" />
            <polygon points="494,60 508,68 494,76" fill="#b45309" />
            <rect x="514" y="34" width="122" height="68" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="575" y="64" textAnchor="middle" fill="#78350f" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              mRNA
            </text>
            <text x="575" y="86" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              5&apos; → 3&apos; Strand
            </text>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Manganese Slide 3: Mitochondrial Mn-SOD, Oxygen Toxicity & Lipid Peroxidation Shield
 */
export function MnAntioxidantSodScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#6d28d9"
        stepLabel="01 / Mn-SOD ENZYME"
        title={beats[0].title}
        body={beats[0].body}
      >
        {/* Fixed S4S3B1: generous vertical padding inside red 2 O2.- box so + 2 H+ never crowds bottom */}
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <defs>
            <radialGradient id="sodCoreM3" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ddd6fe" />
              <stop offset="55%" stopColor="#6d28d9" />
              <stop offset="100%" stopColor="#4c1d95" />
            </radialGradient>
          </defs>
          <rect width="700" height="198" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#5b21b6" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            MITOCHONDRIAL SUPEROXIDE DISMUTASE (Mn-SOD METALLOENZYME)
          </text>

          <g transform="translate(22, 44)">
            <rect width="164" height="136" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.2" />
            <text x="82" y="42" textAnchor="middle" fill="#be123c" fontSize="19" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              2 O₂•⁻
            </text>
            <text x="82" y="72" textAnchor="middle" fill="#881337" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Toxic Superoxide
            </text>
            <text x="82" y="106" textAnchor="middle" fill="#be123c" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + 2 H⁺
            </text>
          </g>

          <path d="M 194 112 L 254 112" stroke="#6d28d9" strokeWidth="4.5" className="svg-flow" />
          <polygon points="248,104 262,112 248,120" fill="#6d28d9" />

          <g transform="translate(350, 112)">
            <g className="svg-spin-slow">
              <circle r="62" fill="none" stroke="rgba(109, 40, 217, 0.35)" strokeWidth="2.5" strokeDasharray="8 6" />
            </g>
            <g className="svg-pulse">
              <circle r="46" fill="url(#sodCoreM3)" stroke="#4c1d95" strokeWidth="2.4" />
              <text x="0" y="-2" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mn-SOD
              </text>
              <text x="0" y="18" textAnchor="middle" fill="#ddd6fe" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Mitochondrial
              </text>
            </g>
          </g>

          <path d="M 442 112 L 498 112" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="492,104 506,112 492,120" fill="#047857" />

          <g transform="translate(512, 44)">
            <rect width="166" height="136" rx="12" fill="#ecfdf5" stroke="#047857" strokeWidth="2.2" />
            <text x="83" y="42" textAnchor="middle" fill="#065f46" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              H₂O₂ + O₂
            </text>
            <text x="83" y="72" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Neutralized ROS
            </text>
            <text x="83" y="106" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cleared by Catalase
            </text>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#0369a1"
        stepLabel="02 / O₂ TOXICITY"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#0c4a6e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            LIMITING OXYGEN TOXICITY INSIDE MITOCHONDRIA
          </text>

          <g transform="translate(22, 44)">
            <rect width="424" height="136" rx="68" fill="#dbeafe" stroke="#0369a1" strokeWidth="2.8" />
            <path
              d="M 48 68 Q 86 28, 124 68 T 200 68 T 276 68 T 352 68"
              fill="none"
              stroke="#0284c7"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <text x="212" y="110" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CRISTAE ETC &amp; mtDNA PROTECTED
            </text>
          </g>

          <g transform="translate(464, 44)">
            <g className="svg-pulse">
              <rect width="214" height="136" rx="12" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
              <text x="107" y="42" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                O₂ Toxicity Blocked
              </text>
              <text x="107" y="74" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Prevents oxidative stress
              </text>
              <text x="107" y="108" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                ATP SYNTHESIS SAFE
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / LIPID SHIELD"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            INHIBITION OF MEMBRANE LIPID PEROXIDATION
          </text>

          <g transform="translate(22, 44)">
            <rect width="194" height="136" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2" />
            <text x="97" y="42" textAnchor="middle" fill="#be123c" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Peroxyl Radicals
            </text>
            <text x="97" y="74" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ROO• / OH•
            </text>
            <text x="97" y="106" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Attack PUFA Chains
            </text>
          </g>

          <g transform="translate(234, 44)">
            <g className="svg-pulse">
              <rect width="128" height="136" rx="14" fill="#047857" />
              <text x="64" y="54" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mn
              </text>
              <text x="64" y="82" textAnchor="middle" fill="#d1fae5" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                INHIBITS
              </text>
              <text x="64" y="104" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                PEROXIDATION
              </text>
            </g>
          </g>

          <g transform="translate(380, 44)">
            <rect width="298" height="136" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <rect x="24" y="26" width="250" height="46" rx="10" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
            <text x="149" y="54" textAnchor="middle" fill="#0c4a6e" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              INTACT LIPID BILAYER
            </text>
            <text x="149" y="106" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">
              Cell Membrane Integrity Preserved
            </text>
          </g>
        </svg>
      </SlideGridRow>
    </div>
  );
}

/**
 * Manganese Slide 4: Hemoglobin Synthesis, Cholesterol Biosynthesis & Summary Matrix
 */
export function MnBiosynthesisSummaryScene({ beat, beats }) {
  return (
    <div className="slide-rows-stage" data-beats={beat + 1}>
      <SlideGridRow
        visible={beat >= 0}
        active={beat === 0}
        accent="#be123c"
        stepLabel="01 / HEMOGLOBIN"
        title={beats[0].title}
        body={beats[0].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#881337" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            HEMOGLOBIN SYNTHESIS INVOLVES MANGANESE
          </text>

          <g transform="translate(22, 46)">
            <rect width="194" height="132" rx="12" fill="#ecfdf5" stroke="#047857" strokeWidth="2.2" />
            <text x="97" y="42" textAnchor="middle" fill="#065f46" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              Mn Cofactor
            </text>
            <text x="97" y="74" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Erythroid Support
            </text>
            <text x="97" y="104" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Heme + Globin Support
            </text>
          </g>

          <path d="M 226 112 L 298 112" stroke="#be123c" strokeWidth="4.5" className="svg-flow" />
          <polygon points="292,102 308,112 292,122" fill="#be123c" />

          <g transform="translate(314, 46)">
            <g className="svg-pulse">
              <rect width="364" height="132" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2.4" />
              <circle cx="70" cy="66" r="38" fill="#fecdd3" stroke="#be123c" strokeWidth="3" />
              <text x="70" y="66" textAnchor="middle" dominantBaseline="central" fill="#881337" fontSize="19" fontWeight="800" fontFamily="Outfit, sans-serif">
                Hb
              </text>
              <text x="234" y="48" textAnchor="middle" fill="#be123c" fontSize="17.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Hemoglobin Synthesis
              </text>
              <text x="234" y="78" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Supports RBC oxygen transport
              </text>
              <text x="234" y="106" textAnchor="middle" fill="#881337" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                ESSENTIAL TRACE SUPPORT
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 1}
        active={beat === 1}
        accent="#b45309"
        stepLabel="02 / CHOLESTEROL"
        title={beats[1].title}
        body={beats[1].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            CHOLESTEROL BIOSYNTHESIS (Mn-DEPENDENT PATHWAY)
          </text>

          <g transform="translate(22, 46)">
            <rect width="164" height="130" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="82" y="44" textAnchor="middle" fill="#0c4a6e" fontSize="16.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Acetyl-CoA
            </text>
            <text x="82" y="76" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              → Mevalonate
            </text>
            <text x="82" y="104" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Precursor Pool
            </text>
          </g>

          <path d="M 194 111 L 244 111" stroke="#b45309" strokeWidth="4.5" className="svg-flow" />

          <g transform="translate(250, 46)">
            <rect width="176" height="130" rx="12" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
            <text x="88" y="44" textAnchor="middle" fill="#78350f" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Mn-Activated
            </text>
            <text x="88" y="74" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              FPP Synthase
            </text>
            <text x="88" y="104" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Isoprenoid Steps
            </text>
          </g>

          <path d="M 434 111 L 484 111" stroke="#047857" strokeWidth="4.5" className="svg-flow" />

          <g transform="translate(490, 46)">
            <g className="svg-pulse">
              <rect width="188" height="130" rx="12" fill="#047857" />
              <text x="94" y="46" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
                Cholesterol
              </text>
              <text x="94" y="76" textAnchor="middle" fill="#d1fae5" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                27-C Sterol Nucleus
              </text>
              <text x="94" y="104" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Membranes &amp; Steroids
              </text>
            </g>
          </g>
        </svg>
      </SlideGridRow>

      <SlideGridRow
        visible={beat >= 2}
        active={beat === 2}
        accent="#047857"
        stepLabel="03 / SYNTHESIS"
        title={beats[2].title}
        body={beats[2].body}
      >
        <svg viewBox="0 0 700 198" preserveAspectRatio="xMidYMid meet" className="panel-svg">
          <rect width="700" height="198" rx="18" fill="#f8fafc" stroke="#047857" strokeWidth="2.4" />
          <text x="350" y="28" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
            COMPLETE SUMMARY: BIOCHEMICAL FUNCTIONS OF MANGANESE
          </text>

          {[
            { x: 22, y: 44, title: '8+ Metabolic Enzymes', sub: 'HK, PGM, PC, IDH, SDH, Arg, GS', stroke: '#0369a1', tc: '#0c4a6e' },
            { x: 358, y: 44, title: 'Matrix, Bone & RNA Pol', sub: 'Glycosyltransferases, GAGs, CNS', stroke: '#047857', tc: '#065f46' },
            { x: 22, y: 120, title: 'Mn-SOD & Lipid Shield', sub: 'Limits O₂ toxicity & peroxidation', stroke: '#6d28d9', tc: '#5b21b6' },
            { x: 358, y: 120, title: 'Hemoglobin & Cholesterol', sub: 'RBC heme & sterol biosynthesis', stroke: '#b45309', tc: '#78350f' },
          ].map((item) => (
            <g key={item.title} transform={`translate(${item.x}, ${item.y})`}>
              <rect width="320" height="62" rx="10" fill="#ffffff" stroke={item.stroke} strokeWidth="2" />
              <text x="160" y="26" textAnchor="middle" fill={item.tc} fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                {item.title}
              </text>
              <text x="160" y="48" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {item.sub}
              </text>
            </g>
          ))}
        </svg>
      </SlideGridRow>
    </div>
  );
}
