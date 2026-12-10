import React from 'react';
import { DiagramCallout } from '../../utils/richText.jsx';

/**
 * Manganese Slide 1: Enzyme Cofactors (Glycolysis, TCA Cycle & Urea/Nitrogen)
 */
export function MnMetabolicEnzymesScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="mnTileM1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <filter id="dropM1" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Element 25 Mn + Carbohydrate Enzymes */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropM1)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            MANGANESE (25 Mn) CARBOHYDRATE ENZYME ACTIVATION
          </text>

          <g transform="translate(24, 46)">
            <g className="svg-float">
              <rect width="118" height="128" rx="14" fill="url(#mnTileM1)" stroke="#065f46" strokeWidth="2.5" />
              <text x="59" y="28" textAnchor="middle" fill="#d1fae5" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                25
              </text>
              <text x="59" y="76" textAnchor="middle" fill="#ffffff" fontSize="40" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mn
              </text>
              <text x="59" y="102" textAnchor="middle" fill="#ecfdf5" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Manganese
              </text>
              <text x="59" y="120" textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                54.94
              </text>
            </g>
          </g>

          <path d="M 150 110 L 188 110" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="182,102 196,110 182,118" fill="#047857" />

          {[
            { y: 44, title: 'Hexokinase', sub: 'Glucose -> G-6-P (Glycolysis)', stroke: '#0369a1', tc: '#0c4a6e' },
            { y: 90, title: 'Phosphoglucomutase', sub: 'G-1-P <-> G-6-P (Glycogen)', stroke: '#047857', tc: '#065f46' },
            { y: 136, title: 'Pyruvate Carboxylase', sub: 'Pyruvate -> OAA (Gluconeogenesis)', stroke: '#b45309', tc: '#92400e' },
          ].map((enz) => (
            <g key={enz.title} transform={`translate(202, ${enz.y})`}>
              <rect width="450" height="38" rx="9" fill="#ffffff" stroke={enz.stroke} strokeWidth="2" />
              <text x="14" y="24" fill={enz.tc} fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                {enz.title}
              </text>
              <text x="436" y="24" textAnchor="end" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {enz.sub}
              </text>
            </g>
          ))}
        </g>
      </g>

      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#047857" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#047857"
          stepLabel="01 / CARBOHYDRATES"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Mitochondrial TCA Cycle Enzymes */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropM1)" />
          <text x="338" y="29" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            MITOCHONDRIAL TCA CYCLE ENZYMES ACTIVATED BY Mn2+
          </text>

          {/* Animated TCA Ring */}
          <g transform="translate(154, 114)">
            <g className="svg-spin-slow">
              <circle r="60" fill="none" stroke="#0284c7" strokeWidth="5" strokeDasharray="16 8" />
            </g>
            <g className="svg-pulse">
              <circle r="32" fill="#0369a1" />
              <text x="0" y="5" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                TCA
              </text>
              <text x="0" y="20" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Mn2+
              </text>
            </g>
          </g>

          <g transform="translate(274, 48)">
            <rect width="378" height="58" rx="11" fill="#ffffff" stroke="#0369a1" strokeWidth="2.2" />
            <text x="189" y="25" textAnchor="middle" fill="#0c4a6e" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Isocitrate Dehydrogenase
            </text>
            <text x="189" y="45" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Isocitrate -&gt; Alpha-Ketoglutarate + NADH
            </text>
          </g>

          <g transform="translate(274, 118)">
            <rect width="378" height="58" rx="11" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <text x="189" y="25" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Succinate Dehydrogenase
            </text>
            <text x="189" y="45" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Succinate -&gt; Fumarate (Complex II / FADH2)
            </text>
          </g>
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#0369a1" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#0369a1"
          stepLabel="02 / TCA CYCLE"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Nitrogen & Protein Enzymes */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.8" filter="url(#dropM1)" />
          <text x="338" y="29" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            UREA CYCLE &amp; NITROGEN METABOLISM METALLOENZYMES
          </text>

          {[
            {
              x: 24,
              title: 'Arginase',
              badge: 'UREA CYCLE',
              line1: 'Arginine ->',
              line2: 'Urea + Ornithine',
              stroke: '#b45309',
              bg: '#ffffff',
              tc: '#92400e',
            },
            {
              x: 238,
              title: 'Glutamine Synthetase',
              badge: 'NH3 DETOX',
              line1: 'Glutamate + NH3 ->',
              line2: 'Glutamine',
              stroke: '#047857',
              bg: '#ffffff',
              tc: '#065f46',
            },
            {
              x: 452,
              title: 'Peptidases',
              badge: 'PROTEOLYSIS',
              line1: 'Peptide Bonds ->',
              line2: 'Free Amino Acids',
              stroke: '#6d28d9',
              bg: '#ffffff',
              tc: '#5b21b6',
            },
          ].map((card) => (
            <g key={card.title} transform={`translate(${card.x}, 46)`}>
              <g className="svg-pulse">
                <rect width="200" height="132" rx="12" fill={card.bg} stroke={card.stroke} strokeWidth="2.2" />
                <rect x="24" y="12" width="152" height="22" rx="6" fill={card.stroke} />
                <text x="100" y="27" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {card.badge}
                </text>
                <text x="100" y="58" textAnchor="middle" fill={card.tc} fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  {card.title}
                </text>
                <text x="100" y="88" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {card.line1}
                </text>
                <text x="100" y="108" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {card.line2}
                </text>
              </g>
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
          stepLabel="03 / NITROGEN"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Manganese Slide 2: Glycosyltransferases, Bone/Reproduction/CNS & RNA Polymerase
 */
export function MnMatrixGlycosylScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="dropM2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Glycosyltransferases -> Mucopolysaccharides, Chondroitin Sulfate & Glycoproteins */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropM2)" />
          <text x="338" y="29" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            GLYCOSYLTRANSFERASES (Mn INTEGRAL CO-FACTOR)
          </text>

          <g transform="translate(24, 48)">
            <g className="svg-pulse">
              <rect width="232" height="124" rx="14" fill="#0369a1" />
              <text x="116" y="38" textAnchor="middle" fill="#bae6fd" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Mn2+ METALLOENZYME
              </text>
              <text x="116" y="68" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
                Glycosyltransferases
              </text>
              <text x="116" y="98" textAnchor="middle" fill="#e0f2fe" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                Sugar Chain Elongation
              </text>
            </g>
          </g>

          <path d="M 264 110 L 314 110" stroke="#0369a1" strokeWidth="4.5" className="svg-flow" />
          <polygon points="308,102 322,110 308,118" fill="#0369a1" />

          {[
            { y: 44, label: 'Mucopolysaccharides (GAGs)', stroke: '#047857', tc: '#065f46' },
            { y: 90, label: 'Chondroitin Sulfate (Cartilage)', stroke: '#b45309', tc: '#92400e' },
            { y: 136, label: 'Glycoproteins (Cell Surface)', stroke: '#6d28d9', tc: '#5b21b6' },
          ].map((out) => (
            <g key={out.label} transform={`translate(328, ${out.y})`}>
              <rect width="324" height="38" rx="9" fill="#ffffff" stroke={out.stroke} strokeWidth="2" />
              <text x="162" y="24" textAnchor="middle" fill={out.tc} fontSize="13.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                {out.label}
              </text>
            </g>
          ))}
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
          stepLabel="01 / MATRIX SYNTHESIS"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Bone Formation, Proper Reproduction & Nervous System */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.8" filter="url(#dropM2)" />
          <text x="338" y="29" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            SYSTEMIC PHYSIOLOGY: SKELETAL, REPRODUCTIVE &amp; NEURAL ROLES
          </text>

          {[
            {
              x: 24,
              title: 'Bone Formation',
              sub: 'Osteoid & Cartilage',
              detail: 'Skeletal Ossification',
              bg: '#ffffff',
              stroke: '#b45309',
              tc: '#92400e',
            },
            {
              x: 238,
              title: 'Reproduction',
              sub: 'Gonadal & Steroid',
              detail: 'Normal Fertility',
              bg: '#ffffff',
              stroke: '#6d28d9',
              tc: '#5b21b6',
            },
            {
              x: 452,
              title: 'Nervous System',
              sub: 'Glutamine & Neuro-',
              detail: 'Transmitter Balance',
              bg: '#ffffff',
              stroke: '#0369a1',
              tc: '#0c4a6e',
            },
          ].map((sys) => (
            <g key={sys.title} transform={`translate(${sys.x}, 48)`}>
              <g className="svg-float">
                <rect width="200" height="130" rx="14" fill={sys.bg} stroke={sys.stroke} strokeWidth="2.4" />
                <circle cx="100" cy="34" r="16" fill={sys.stroke} />
                <text x="100" y="39" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Mn
                </text>
                <text x="100" y="72" textAnchor="middle" fill={sys.tc} fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                  {sys.title}
                </text>
                <text x="100" y="96" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  {sys.sub}
                </text>
                <text x="100" y="114" textAnchor="middle" fill={sys.tc} fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  {sys.detail}
                </text>
              </g>
            </g>
          ))}
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#b45309" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#b45309" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#b45309"
          stepLabel="02 / SYSTEMIC ROLES"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): RNA Polymerase Transcriptional Activity */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.8" filter="url(#dropM2)" />
          <text x="338" y="29" textAnchor="middle" fill="#5b21b6" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            RNA POLYMERASE CATALYTIC ACTIVITY (GENE TRANSCRIPTION)
          </text>

          <g transform="translate(24, 46)">
            <rect width="628" height="134" rx="12" fill="#ffffff" stroke="#6d28d9" strokeWidth="2" />

            {/* DNA Template Strands */}
            <g transform="translate(20, 26)">
              <g className="svg-stretch">
                <path d="M 0 22 Q 48 4, 96 22 T 192 22 T 288 22" fill="none" stroke="#0369a1" strokeWidth="6" strokeLinecap="round" />
                <path d="M 0 54 Q 48 72, 96 54 T 192 54 T 288 54" fill="none" stroke="#0f766e" strokeWidth="6" strokeLinecap="round" />
              </g>
            </g>
            <text x="164" y="114" textAnchor="middle" fill="#0c4a6e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              DNA TEMPLATE DUPLEX
            </text>

            {/* Mn-RNA Polymerase Core */}
            <g transform="translate(350, 66)">
              <g className="svg-pulse">
                <ellipse rx="74" ry="44" fill="#ede9fe" stroke="#6d28d9" strokeWidth="3" />
                <text x="0" y="-4" textAnchor="middle" fill="#5b21b6" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                  RNA Pol
                </text>
                <text x="0" y="18" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  Mn2+ Cofactor
                </text>
              </g>
            </g>

            {/* Emerging mRNA Strand */}
            <path d="M 426 66 L 484 66" stroke="#b45309" strokeWidth="4.5" className="svg-flow" />
            <polygon points="478,58 492,66 478,74" fill="#b45309" />
            <rect x="496" y="34" width="116" height="64" rx="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <text x="554" y="62" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              mRNA
            </text>
            <text x="554" y="84" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              5&apos; -&gt; 3&apos; Strand
            </text>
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
          stepLabel="03 / RNA POLYMERASE"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Manganese Slide 3: Mitochondrial Mn-SOD, Oxygen Toxicity & Lipid Peroxidation Shield
 */
export function MnAntioxidantSodScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sodCoreM3" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ddd6fe" />
          <stop offset="55%" stopColor="#6d28d9" />
          <stop offset="100%" stopColor="#4c1d95" />
        </radialGradient>
        <filter id="dropM3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Mitochondrial Mn-SOD Dismutation */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.8" filter="url(#dropM3)" />
          <text x="338" y="29" textAnchor="middle" fill="#5b21b6" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            MITOCHONDRIAL SUPEROXIDE DISMUTASE (Mn-SOD METALLOENZYME)
          </text>

          <g transform="translate(24, 48)">
            <rect width="154" height="126" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2.2" />
            <text x="77" y="42" textAnchor="middle" fill="#be123c" fontSize="18" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              2 O2.-
            </text>
            <text x="77" y="70" textAnchor="middle" fill="#881337" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Toxic Superoxide
            </text>
            <text x="77" y="98" textAnchor="middle" fill="#be123c" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              + 2 H+
            </text>
          </g>

          <path d="M 186 111 L 244 111" stroke="#6d28d9" strokeWidth="4.5" className="svg-flow" />
          <polygon points="238,103 252,111 238,119" fill="#6d28d9" />

          {/* Mn-SOD Enzyme Core */}
          <g transform="translate(338, 111)">
            <g className="svg-spin-slow">
              <circle r="60" fill="none" stroke="rgba(109, 40, 217, 0.35)" strokeWidth="2.5" strokeDasharray="8 6" />
            </g>
            <g className="svg-pulse">
              <circle r="44" fill="url(#sodCoreM3)" stroke="#4c1d95" strokeWidth="2.5" />
              <text x="0" y="-2" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mn-SOD
              </text>
              <text x="0" y="18" textAnchor="middle" fill="#ddd6fe" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Mitochondrial
              </text>
            </g>
          </g>

          <path d="M 428 111 L 482 111" stroke="#047857" strokeWidth="4.5" className="svg-flow" />
          <polygon points="476,103 490,111 476,119" fill="#047857" />

          <g transform="translate(496, 48)">
            <rect width="156" height="126" rx="12" fill="#ecfdf5" stroke="#047857" strokeWidth="2.2" />
            <text x="78" y="42" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              H2O2 + O2
            </text>
            <text x="78" y="72" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Neutralized ROS
            </text>
            <text x="78" y="102" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Cleared by Catalase
            </text>
          </g>
        </g>
      </g>

      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#6d28d9" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#6d28d9"
          stepLabel="01 / Mn-SOD ENZYME"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Limiting Cellular Oxygen Toxicity */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#eff6ff" stroke="#0369a1" strokeWidth="2.8" filter="url(#dropM3)" />
          <text x="338" y="29" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            LIMITING OXYGEN TOXICITY INSIDE MITOCHONDRIA
          </text>

          {/* Mitochondrion Oval */}
          <g transform="translate(24, 46)">
            <rect width="414" height="132" rx="66" fill="#dbeafe" stroke="#0369a1" strokeWidth="3" />
            <path
              d="M 44 66 Q 82 28, 120 66 T 196 66 T 272 66 T 348 66"
              fill="none"
              stroke="#0284c7"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <text x="207" y="106" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              CRISTAE ETC &amp; mtDNA PROTECTED
            </text>
          </g>

          <g transform="translate(454, 46)">
            <g className="svg-pulse">
              <rect width="198" height="132" rx="12" fill="#ecfdf5" stroke="#047857" strokeWidth="2.5" />
              <text x="99" y="42" textAnchor="middle" fill="#065f46" fontSize="15.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                O2 Toxicity Blocked
              </text>
              <text x="99" y="72" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Prevents oxidative stress
              </text>
              <text x="99" y="104" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                ATP SYNTHESIS SAFE
              </text>
            </g>
          </g>
        </g>

        <polyline points="734,346 804,346" fill="none" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="346" r="5" fill="#0369a1" />
        <DiagramCallout
          x={806}
          y={248}
          w={578}
          h={196}
          accent="#0369a1"
          stepLabel="02 / O2 TOXICITY"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Inhibition of Lipid Peroxidation */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#ecfdf5" stroke="#047857" strokeWidth="2.8" filter="url(#dropM3)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            INHIBITION OF MEMBRANE LIPID PEROXIDATION
          </text>

          <g transform="translate(24, 48)">
            <rect width="186" height="130" rx="12" fill="#fff1f2" stroke="#be123c" strokeWidth="2" />
            <text x="93" y="42" textAnchor="middle" fill="#be123c" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
              Peroxyl Radicals
            </text>
            <text x="93" y="72" textAnchor="middle" fill="#881337" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              ROO. / OH.
            </text>
            <text x="93" y="102" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Attack PUFA Chains
            </text>
          </g>

          {/* Mn Shield Wall */}
          <g transform="translate(230, 48)">
            <g className="svg-pulse">
              <rect width="122" height="130" rx="14" fill="#047857" />
              <text x="61" y="52" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800" fontFamily="Outfit, sans-serif">
                Mn
              </text>
              <text x="61" y="78" textAnchor="middle" fill="#d1fae5" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                INHIBITS
              </text>
              <text x="61" y="98" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                PEROXIDATION
              </text>
            </g>
          </g>

          {/* Intact Phospholipid Bilayer */}
          <g transform="translate(372, 48)">
            <rect width="280" height="130" rx="12" fill="#ffffff" stroke="#047857" strokeWidth="2.2" />
            <rect x="20" y="24" width="240" height="44" rx="10" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
            <text x="140" y="51" textAnchor="middle" fill="#0c4a6e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              INTACT LIPID BILAYER
            </text>
            <text x="140" y="102" textAnchor="middle" fill="#065f46" fontSize="12.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              Cell Membrane Integrity Preserved
            </text>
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
          stepLabel="03 / LIPID SHIELD"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}

/**
 * Manganese Slide 4: Hemoglobin Synthesis, Cholesterol Biosynthesis & Summary Matrix
 */
export function MnBiosynthesisSummaryScene({ beat, beats }) {
  return (
    <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id="dropM4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Row 1 (Beat 0): Hemoglobin Synthesis */}
      <g transform="translate(56, 32)">
        <g className="svg-pop">
          <rect width="676" height="192" rx="18" fill="#fff1f2" stroke="#be123c" strokeWidth="2.8" filter="url(#dropM4)" />
          <text x="338" y="29" textAnchor="middle" fill="#881337" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            HEMOGLOBIN SYNTHESIS INVOLVES MANGANESE
          </text>

          <g transform="translate(24, 48)">
            <rect width="188" height="124" rx="12" fill="#ecfdf5" stroke="#047857" strokeWidth="2.2" />
            <text x="94" y="42" textAnchor="middle" fill="#065f46" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
              Mn Cofactor
            </text>
            <text x="94" y="72" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Erythroid Support
            </text>
            <text x="94" y="100" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              Heme + Globin Support
            </text>
          </g>

          <path d="M 222 110 L 292 110" stroke="#be123c" strokeWidth="4.5" className="svg-flow" />
          <polygon points="286,102 300,110 286,118" fill="#be123c" />

          <g transform="translate(306, 48)">
            <g className="svg-pulse">
              <rect width="346" height="124" rx="12" fill="#ffffff" stroke="#be123c" strokeWidth="2.4" />
              <circle cx="68" cy="62" r="36" fill="#fecdd3" stroke="#be123c" strokeWidth="3" />
              <text x="68" y="68" textAnchor="middle" fill="#881337" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
                Hb
              </text>
              <text x="224" y="46" textAnchor="middle" fill="#be123c" fontSize="17" fontWeight="800" fontFamily="Outfit, sans-serif">
                Hemoglobin Synthesis
              </text>
              <text x="224" y="74" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Supports RBC oxygen transport
              </text>
              <text x="224" y="100" textAnchor="middle" fill="#881337" fontSize="11.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                ESSENTIAL TRACE SUPPORT
              </text>
            </g>
          </g>
        </g>
      </g>

      <g className="svg-pop">
        <polyline points="734,128 804,128" fill="none" stroke="#be123c" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="128" r="5" fill="#be123c" />
        <DiagramCallout
          x={806}
          y={32}
          w={578}
          h={192}
          accent="#be123c"
          stepLabel="01 / HEMOGLOBIN"
          title={beats[0].title}
          body={beats[0].body}
          active={beat === 0}
        />
      </g>

      {/* Row 2 (Beat 1): Cholesterol Biosynthesis */}
      <g className={`beat-stage ${beat >= 1 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 248)">
          <rect width="676" height="196" rx="18" fill="#fffbeb" stroke="#b45309" strokeWidth="2.8" filter="url(#dropM4)" />
          <text x="338" y="29" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            CHOLESTEROL BIOSYNTHESIS (Mn-DEPENDENT PATHWAY)
          </text>

          <g transform="translate(24, 52)">
            <rect width="154" height="118" rx="12" fill="#ffffff" stroke="#0369a1" strokeWidth="2" />
            <text x="77" y="44" textAnchor="middle" fill="#0c4a6e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Acetyl-CoA
            </text>
            <text x="77" y="72" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              -&gt; Mevalonate
            </text>
            <text x="77" y="96" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Precursor Pool
            </text>
          </g>

          <path d="M 186 111 L 236 111" stroke="#b45309" strokeWidth="4.5" className="svg-flow" />

          <g transform="translate(242, 52)">
            <rect width="166" height="118" rx="12" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
            <text x="83" y="42" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
              Mn-Activated
            </text>
            <text x="83" y="68" textAnchor="middle" fill="#78350f" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              FPP Synthase
            </text>
            <text x="83" y="96" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              Isoprenoid Steps
            </text>
          </g>

          <path d="M 416 111 L 466 111" stroke="#047857" strokeWidth="4.5" className="svg-flow" />

          <g transform="translate(472, 52)">
            <g className="svg-pulse">
              <rect width="180" height="118" rx="12" fill="#047857" />
              <text x="90" y="44" textAnchor="middle" fill="#ffffff" fontSize="17.5" fontWeight="800" fontFamily="Outfit, sans-serif">
                Cholesterol
              </text>
              <text x="90" y="72" textAnchor="middle" fill="#d1fae5" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                27-C Sterol Nucleus
              </text>
              <text x="90" y="98" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                Membranes &amp; Steroids
              </text>
            </g>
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
          stepLabel="02 / CHOLESTEROL"
          title={beats[1].title}
          body={beats[1].body}
          active={beat === 1}
        />
      </g>

      {/* Row 3 (Beat 2): Integrated 4-Pillar Manganese Summary */}
      <g className={`beat-stage ${beat >= 2 ? 'visible' : 'hidden'}`}>
        <g transform="translate(56, 468)">
          <rect width="676" height="198" rx="18" fill="#f8fafc" stroke="#047857" strokeWidth="2.8" filter="url(#dropM4)" />
          <text x="338" y="29" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="800" fontFamily="Outfit, sans-serif">
            COMPLETE SUMMARY: BIOCHEMICAL FUNCTIONS OF MANGANESE
          </text>

          {[
            { x: 24, y: 46, title: '8+ Metabolic Enzymes', sub: 'HK, PGM, PC, IDH, SDH, Arg, GS', stroke: '#0369a1', tc: '#0c4a6e' },
            { x: 348, y: 46, title: 'Matrix, Bone & RNA Pol', sub: 'Glycosyltransferases, GAGs, CNS', stroke: '#047857', tc: '#065f46' },
            { x: 24, y: 120, title: 'Mn-SOD & Lipid Shield', sub: 'Limits O2 toxicity & peroxidation', stroke: '#6d28d9', tc: '#5b21b6' },
            { x: 348, y: 120, title: 'Hemoglobin & Cholesterol', sub: 'RBC heme & sterol biosynthesis', stroke: '#b45309', tc: '#92400e' },
          ].map((item) => (
            <g key={item.title} transform={`translate(${item.x}, ${item.y})`}>
              <rect width="304" height="62" rx="10" fill="#ffffff" stroke={item.stroke} strokeWidth="2" />
              <text x="152" y="26" textAnchor="middle" fill={item.tc} fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
                {item.title}
              </text>
              <text x="152" y="48" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                {item.sub}
              </text>
            </g>
          ))}
        </g>

        <polyline points="734,567 804,567" fill="none" stroke="#047857" strokeWidth="2.5" strokeDasharray="5 4" />
        <circle cx="734" cy="567" r="5" fill="#047857" />
        <DiagramCallout
          x={806}
          y={468}
          w={578}
          h={198}
          accent="#047857"
          stepLabel="03 / SYNTHESIS"
          title={beats[2].title}
          body={beats[2].body}
          active={beat === 2}
        />
      </g>
    </svg>
  );
}
