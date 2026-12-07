import React from 'react';

/** Act 1: Rotating Bohr Atom + Rhombic Crystal + 1% Mass Counter */
export function Element16Scene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 640 460" className="w-full h-full" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="sulfurGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#eab308" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0b1224" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="crystalFace1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
        <linearGradient id="crystalFace2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a16207" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <filter id="neonBlur">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ambient radial energy */}
      <circle cx="320" cy="220" r="190" fill="url(#sulfurGlow)" />

      {/* Outer Bohr Electron Shells */}
      <g transform="translate(320, 215)">
        <circle r="158" fill="none" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.5" strokeDasharray="6 6" className="svg-spin-slow" />
        <circle r="118" fill="none" stroke="rgba(250, 204, 21, 0.35)" strokeWidth="1.6" className="svg-spin-rev" />
        <circle r="78" fill="none" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1.4" />

        {/* Rotating Valence Electrons (6 valence on outer shell) */}
        <g className="svg-spin-slow">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="158" cy="0" r="6" fill="#22d3ee" filter="url(#neonBlur)" />
              <circle cx="158" cy="0" r="2.5" fill="#ffffff" />
            </g>
          ))}
        </g>

        {/* Inner 8 electrons */}
        <g className="svg-spin-rev">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="118" cy="0" r="4.5" fill="#fde047" />
            </g>
          ))}
        </g>

        {/* Rhombic Sulfur Crystal Core */}
        <g className="svg-float">
          <polygon points="0,-62 42,-16 28,54 -28,54 -42,-16" fill="url(#crystalFace1)" stroke="#fef9c3" strokeWidth="1.8" />
          <polygon points="0,-62 42,-16 0,8 -42,-16" fill="rgba(255,255,255,0.28)" />
          <polygon points="0,8 42,-16 28,54 0,54" fill="url(#crystalFace2)" opacity="0.72" />
          <text x="0" y="10" textAnchor="middle" fill="#050814" fontSize="34" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            S
          </text>
          <text x="0" y="-26" textAnchor="middle" fill="#050814" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            16
          </text>
        </g>
      </g>

      {/* Beat 1 Callout: 1% Body Protein Weight */}
      <g
        transform="translate(30, 345)"
        style={{ opacity: beat >= 1 ? 1 : 0.25, transition: 'opacity 0.5s ease' }}
      >
        <rect width="195" height="82" rx="12" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" strokeWidth={beat === 1 ? '2' : '1'} />
        <text x="16" y="30" fill="#facc15" fontSize="24" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          ~1% Mass
        </text>
        <text x="16" y="52" fill="#cbd5e1" fontSize="12" fontFamily="Inter, sans-serif">
          Sulfur by weight in
        </text>
        <text x="16" y="68" fill="#cbd5e1" fontSize="12" fontFamily="Inter, sans-serif">
          human body proteins
        </text>
      </g>

      {/* Beat 2 Callout: Four Metabolic Domains */}
      <g
        transform="translate(410, 345)"
        style={{ opacity: beat >= 2 ? 1 : 0.25, transition: 'opacity 0.5s ease' }}
      >
        <rect width="205" height="82" rx="12" fill="rgba(15, 23, 42, 0.9)" stroke="#22d3ee" strokeWidth={beat === 2 ? '2' : '1'} />
        <text x="16" y="28" fill="#22d3ee" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          ACTIVE ARCHITECTURE
        </text>
        <text x="16" y="49" fill="#f8fafc" fontSize="12.5" fontFamily="Inter, sans-serif">
          -S-S- Bridges | -SH Thiols
        </text>
        <text x="16" y="67" fill="#cbd5e1" fontSize="12.5" fontFamily="Inter, sans-serif">
          PAPS Detox | 1g/day SO4
        </text>
      </g>

      {/* Presenter & Reel Pill on canvas */}
      <g
        transform="translate(24, 22)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('crystal-intro');
        }}
      >
        <rect width="218" height="36" rx="18" fill="rgba(15,23,42,0.88)" stroke="rgba(250,204,21,0.55)" />
        <polygon points="18,11 30,18 18,25" fill="#facc15" />
        <text x="40" y="22" fill="#fef08a" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          PLAY CRYSTAL MP4 CLIP
        </text>
      </g>
    </svg>
  );
}

/** Act 2: Dietary Sources (Cysteine & Methionine Accepted vs Inorganic Na+/K+/Mg++ Blocked) */
export function DietarySourcesScene({ beat }) {
  return (
    <svg viewBox="0 0 640 460" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="portalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Top Channel: Organic Amino Acids ACCEPTED */}
      <rect x="28" y="34" width="584" height="178" rx="18" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.45)" strokeWidth="1.6" />
      <text x="48" y="62" fill="#34d399" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        UTILIZED PATHWAY: ORGANIC SULFUR AMINO ACIDS
      </text>

      {/* Cysteine & Methionine Hex Modules */}
      <g transform="translate(52, 82)">
        <rect width="150" height="106" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#facc15" strokeWidth="2" />
        <text x="75" y="32" textAnchor="middle" fill="#facc15" fontSize="18" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Cysteine
        </text>
        <text x="75" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontFamily="JetBrains Mono, monospace">
          -CH2-SH
        </text>
        <text x="75" y="82" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="Inter, sans-serif">
          Reactive Thiol Donor
        </text>
      </g>

      <g transform="translate(220, 82)">
        <rect width="155" height="106" rx="12" fill="rgba(15, 23, 42, 0.92)" stroke="#22d3ee" strokeWidth="2" />
        <text x="77" y="32" textAnchor="middle" fill="#22d3ee" fontSize="18" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Methionine
        </text>
        <text x="77" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontFamily="JetBrains Mono, monospace">
          -CH2-CH2-S-CH3
        </text>
        <text x="77" y="82" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="Inter, sans-serif">
          Essential Amino Acid
        </text>
      </g>

      {/* Animated Fluid Stream into Systemic Pool */}
      <path d="M 382 135 C 425 135, 435 135, 470 135" stroke="#10b981" strokeWidth="5" fill="none" className="svg-flow" />
      <circle r="6" fill="#facc15">
        <animateMotion dur="1.6s" repeatCount="indefinite" path="M 382 135 L 470 135" />
      </circle>
      <circle r="4.5" fill="#22d3ee">
        <animateMotion dur="1.6s" begin="0.8s" repeatCount="indefinite" path="M 382 135 L 470 135" />
      </circle>

      <g transform="translate(474, 82)" style={{ opacity: beat >= 2 ? 1 : 0.55, transition: 'opacity 0.5s ease' }}>
        <rect width="118" height="106" rx="14" fill="url(#portalGrad)" stroke="#34d399" strokeWidth="2" />
        <text x="59" y="42" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          SYSTEMIC
        </text>
        <text x="59" y="62" textAnchor="middle" fill="#fef08a" fontSize="14" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          SULFUR POOL
        </text>
        <text x="59" y="86" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontFamily="JetBrains Mono, monospace">
          BIOAVAILABLE
        </text>
      </g>

      {/* Bottom Channel: Inorganic Sulfates REJECTED */}
      <g style={{ opacity: beat >= 1 ? 1 : 0.28, transition: 'opacity 0.5s ease' }}>
        <rect x="28" y="244" width="584" height="182" rx="18" fill="rgba(244, 63, 94, 0.08)" stroke="rgba(251, 113, 133, 0.5)" strokeWidth="1.6" />
        <text x="48" y="274" fill="#fb7185" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          NON-UTILIZED PATHWAY: DIETARY INORGANIC SULFATES
        </text>

        {['Na+ Sulfate', 'K+ Sulfate', 'Mg++ Sulfate'].map((label, idx) => (
          <g key={label} transform={`translate(${52 + idx * 124}, 296)`}>
            <rect width="110" height="92" rx="12" fill="rgba(15, 23, 42, 0.9)" stroke="#fb7185" strokeWidth="1.5" />
            <text x="55" y="42" textAnchor="middle" fill="#fda4af" fontSize="15" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              {label.split(' ')[0]}
            </text>
            <text x="55" y="62" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontFamily="Inter, sans-serif">
              SO4(2-)
            </text>
          </g>
        ))}

        {/* Animated Deflection Barrier */}
        <line x1="436" y1="292" x2="436" y2="402" stroke="#f43f5e" strokeWidth="5" strokeLinecap="round" />
        <path d="M 412 325 L 434 345 L 412 365" stroke="#fb7185" strokeWidth="3" fill="none" />
        <g transform="translate(460, 296)">
          <rect width="132" height="92" rx="12" fill="rgba(244, 63, 94, 0.16)" stroke="#f43f5e" strokeWidth="1.8" />
          <text x="66" y="40" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            NOT UTILIZED
          </text>
          <text x="66" y="60" textAnchor="middle" fill="#fecdd3" fontSize="11" fontFamily="Inter, sans-serif">
            Cannot enter
          </text>
          <text x="66" y="76" textAnchor="middle" fill="#fecdd3" fontSize="11" fontFamily="Inter, sans-serif">
            protein synthesis
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 3: Disulfide Bridges (-S-S-) Locking Polypeptides (Insulin & Immunoglobulins) */
export function DisulfideScene({ beat }) {
  const locked = beat >= 1;
  return (
    <svg viewBox="0 0 640 460" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="chainA" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id="chainB" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>

      <text x="320" y="38" textAnchor="middle" fill="#fef08a" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        {locked ? 'OXIDIZED COVALENT LOCK: -S-S- DISULFIDE BRIDGE' : 'REDUCED POLYPEPTIDE CHAINS: APPROACHING -SH THIOLS'}
      </text>

      {/* Polypeptide Strand A */}
      <g transform={`translate(0, ${locked ? 0 : -14})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 65 126 Q 150 86, 235 126 T 405 126 T 575 126"
          fill="none"
          stroke="url(#chainA)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <text x="72" y="92" fill="#7dd3fc" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain A (e.g. Insulin A-Chain)
        </text>
        {/* Cysteine S nodes on Chain A */}
        <circle cx="215" cy="126" r="17" fill="#facc15" stroke="#fef9c3" strokeWidth="2.5" />
        <text x="215" y="131" textAnchor="middle" fill="#050814" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          S
        </text>
        <circle cx="425" cy="126" r="17" fill="#facc15" stroke="#fef9c3" strokeWidth="2.5" />
        <text x="425" y="131" textAnchor="middle" fill="#050814" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          S
        </text>
      </g>

      {/* Animated Disulfide Cross-Links */}
      <g style={{ opacity: locked ? 1 : 0.18, transition: 'opacity 0.6s ease' }}>
        <line x1="215" y1="143" x2="215" y2="233" stroke="#facc15" strokeWidth="6" className={locked ? 'svg-flow' : ''} />
        <line x1="425" y1="143" x2="425" y2="233" stroke="#facc15" strokeWidth="6" className={locked ? 'svg-flow' : ''} />
        <rect x="174" y="172" width="82" height="30" rx="8" fill="#050814" stroke="#facc15" strokeWidth="1.8" />
        <text x="215" y="192" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          -S-S-
        </text>
        <rect x="384" y="172" width="82" height="30" rx="8" fill="#050814" stroke="#facc15" strokeWidth="1.8" />
        <text x="425" y="192" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          -S-S-
        </text>
      </g>

      {/* Polypeptide Strand B */}
      <g transform={`translate(0, ${locked ? 0 : 14})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 65 250 Q 150 290, 235 250 T 405 250 T 575 250"
          fill="none"
          stroke="url(#chainB)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <text x="72" y="294" fill="#6ee7b7" fontSize="13" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain B (e.g. Insulin B-Chain)
        </text>
        <circle cx="215" cy="250" r="17" fill="#facc15" stroke="#fef9c3" strokeWidth="2.5" />
        <text x="215" y="255" textAnchor="middle" fill="#050814" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          S
        </text>
        <circle cx="425" cy="250" r="17" fill="#facc15" stroke="#fef9c3" strokeWidth="2.5" />
        <text x="425" y="255" textAnchor="middle" fill="#050814" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          S
        </text>
      </g>

      {/* Clinical Examples: Insulin & Immunoglobulin Y-Model */}
      <g transform="translate(36, 324)" style={{ opacity: beat >= 1 ? 1 : 0.25, transition: 'opacity 0.5s ease' }}>
        <rect width="272" height="106" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="18" y="30" fill="#38bdf8" fontSize="16" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Insulin Hormone
        </text>
        <text x="18" y="54" fill="#e2e8f0" fontSize="12" fontFamily="Inter, sans-serif">
          21-aa A-chain & 30-aa B-chain locked
        </text>
        <text x="18" y="72" fill="#e2e8f0" fontSize="12" fontFamily="Inter, sans-serif">
          by inter-chain disulfide bridges.
        </text>
        <text x="18" y="92" fill="#fde047" fontSize="11" fontFamily="JetBrains Mono, monospace">
          ACTIVE HORMONE FOLDING
        </text>
      </g>

      <g transform="translate(332, 324)" style={{ opacity: beat >= 2 ? 1 : 0.25, transition: 'opacity 0.5s ease' }}>
        <rect width="272" height="106" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#a78bfa" strokeWidth="1.8" />
        {/* Custom Y-shaped Immunoglobulin SVG */}
        <g transform="translate(212, 18)">
          <path d="M 22 72 L 22 38 L 4 12 M 22 38 L 40 12" stroke="#c4b5fd" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M 10 24 L 0 10 M 34 24 L 44 10" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" fill="none" />
          <line x1="16" y1="45" x2="28" y2="45" stroke="#facc15" strokeWidth="3" />
          <line x1="16" y1="53" x2="28" y2="53" stroke="#facc15" strokeWidth="3" />
        </g>
        <text x="18" y="30" fill="#c4b5fd" fontSize="16" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Immunoglobulins
        </text>
        <text x="18" y="54" fill="#e2e8f0" fontSize="12" fontFamily="Inter, sans-serif">
          Heavy & light chains linked via
        </text>
        <text x="18" y="72" fill="#e2e8f0" fontSize="12" fontFamily="Inter, sans-serif">
          hinge -S-S- bridges.
        </text>
        <text x="18" y="92" fill="#fde047" fontSize="11" fontFamily="JetBrains Mono, monospace">
          ANTIBODY ARCHITECTURE
        </text>
      </g>
    </svg>
  );
}

/** Act 4: Chondroitin Sulfates (Cartilage & Bone) + Keratin (Hair & Nails) */
export function StructuralTissuesScene({ beat }) {
  return (
    <svg viewBox="0 0 640 460" style={{ width: '100%', height: '100%' }}>
      {/* Left Chamber: Cartilage & Bone Chondroitin Sulfates */}
      <g style={{ opacity: beat >= 0 ? 1 : 0.35 }}>
        <rect x="24" y="28" width="286" height="404" rx="18" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="44" y="58" fill="#38bdf8" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          CHONDROITIN SULFATES
        </text>
        <text x="44" y="80" fill="#f8fafc" fontSize="18" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Cartilage & Bone Matrix
        </text>

        {/* Animated Articular Joint & Sulfated GAG Brushes */}
        <g transform="translate(167, 200)">
          {/* Upper Bone Epiphysis */}
          <path d="M -68 -95 C -68 -55, -88 -42, -74 -20 C -50 -6, 50 -6, 74 -20 C 88 -42, 68 -55, 68 -95 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          {/* Articular Cartilage Cushion (Sulfated Matrix) */}
          <rect x="-74" y="-14" width="148" height="28" rx="12" fill="rgba(34, 211, 238, 0.35)" stroke="#22d3ee" strokeWidth="2.5" className="svg-float" />
          {/* Sulfur Cross-Brushes */}
          {[-50, -25, 0, 25, 50].map((x) => (
            <g key={x}>
              <line x1={x} y1="-10" x2={x} y2="10" stroke="#facc15" strokeWidth="3" />
              <circle cx={x} cy="0" r="3.5" fill="#fef08a" />
            </g>
          ))}
          {/* Lower Bone Epiphysis */}
          <path d="M -74 22 C -50 10, 50 10, 74 22 C 88 45, 68 58, 68 95 L -68 95 C -68 58, -88 45, -74 22 Z" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
        </g>

        <rect x="44" y="330" width="246" height="82" rx="12" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(56,189,248,0.4)" />
        <text x="58" y="356" fill="#7dd3fc" fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">
          Weight-Bearing Matrix
        </text>
        <text x="58" y="376" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
          Negatively charged SO4 groups bind
        </text>
        <text x="58" y="394" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
          water for cartilage shock absorption.
        </text>
      </g>

      {/* Right Chamber: Keratin Hair & Nail Cables */}
      <g style={{ opacity: beat >= 1 ? 1 : 0.25, transition: 'opacity 0.5s ease' }}>
        <rect x="330" y="28" width="286" height="404" rx="18" fill="rgba(250, 204, 21, 0.08)" stroke="#facc15" strokeWidth="1.8" />
        <text x="350" y="58" fill="#facc15" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          SULFUR-RICH KERATIN
        </text>
        <text x="350" y="80" fill="#f8fafc" fontSize="18" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Hair & Nail Tensile Fibers
        </text>

        {/* Coiled-Coil Alpha Keratin Helices with Dense Disulfide Rungs */}
        <g transform="translate(362, 118)">
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(0, ${row * 44})`}>
              <path d="M 8 18 Q 62 0, 114 18 T 216 18" fill="none" stroke="#fde047" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M 8 18 Q 62 36, 114 18 T 216 18" fill="none" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
            </g>
          ))}
          {/* Vertical -S-S- Macro Scaling Rungs */}
          {[42, 92, 142, 188].map((x) => (
            <g key={x}>
              <line x1={x} y1="18" x2={x} y2="150" stroke="#22d3ee" strokeWidth="3" className="svg-flow-slow" />
              <circle cx={x} cy="40" r="5" fill="#facc15" />
              <circle cx={x} cy="84" r="5" fill="#facc15" />
              <circle cx={x} cy="128" r="5" fill="#facc15" />
            </g>
          ))}
        </g>

        <rect x="350" y="330" width="246" height="82" rx="12" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(250,204,21,0.45)" />
        <text x="364" y="356" fill="#fde047" fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">
          Macro Tensile Rigidity
        </text>
        <text x="364" y="376" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
          High cysteine density forms dense
        </text>
        <text x="364" y="394" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
          -S-S- cross-links in hair & nail plates.
        </text>
      </g>
    </svg>
  );
}

/** Act 5: -SH Thiol Active Sites & Glutathione (GSH) Antioxidant Defense */
export function ThiolCatalystScene({ beat }) {
  return (
    <svg viewBox="0 0 640 460" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="thiolAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#050814" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="320" cy="210" r="175" fill="url(#thiolAura)" />

      {/* Central Hexagonal -SH Thiol Key */}
      <g transform="translate(320, 210)">
        <polygon
          points="0,-82 71,-41 71,41 0,82 -71,41 -71,-41"
          fill="rgba(15, 23, 42, 0.95)"
          stroke="#facc15"
          strokeWidth="3.5"
          className="svg-float"
        />
        <polygon
          points="0,-66 57,-33 57,33 0,66 -57,33 -57,-33"
          fill="rgba(250, 204, 21, 0.14)"
          stroke="#22d3ee"
          strokeWidth="1.5"
        />
        <text x="0" y="-4" textAnchor="middle" fill="#fde047" fontSize="34" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          -SH
        </text>
        <text x="0" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          THIOL CORE
        </text>
      </g>

      {/* Top Node: Enzyme Active Pocket */}
      <g transform="translate(185, 24)">
        <rect width="270" height="72" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38bdf8" strokeWidth="2" />
        <text x="135" y="28" textAnchor="middle" fill="#38bdf8" fontSize="15" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Enzyme Active Site Catalysis
        </text>
        <text x="135" y="50" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontFamily="Inter, sans-serif">
          -SH nucleophile binds & activates substrates
        </text>
      </g>
      <line x1="320" y1="96" x2="320" y2="128" stroke="#38bdf8" strokeWidth="3.5" className="svg-flow" />

      {/* Left Node: Glutathione (GSH) Antioxidant Shield */}
      <g transform="translate(24, 178)" style={{ opacity: beat >= 1 ? 1 : 0.25, transition: 'opacity 0.5s ease' }}>
        <rect width="186" height="122" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#10b981" strokeWidth="2" />
        <text x="93" y="30" textAnchor="middle" fill="#34d399" fontSize="16" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Glutathione (GSH)
        </text>
        <text x="93" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="Inter, sans-serif">
          Glu - Cys(-SH) - Gly
        </text>
        <text x="93" y="78" textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          Neutralizes Peroxides
        </text>
        <text x="93" y="98" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="Inter, sans-serif">
          2 GSH + H2O2 -&gt; GSSG + 2 H2O
        </text>
      </g>
      <path d="M 210 220 L 248 220" stroke="#10b981" strokeWidth="4" className="svg-flow" style={{ opacity: beat >= 1 ? 1 : 0.2 }} />

      {/* Right Node: Redox Switch 2 GSH <-> GSSG */}
      <g transform="translate(430, 178)" style={{ opacity: beat >= 2 ? 1 : 0.25, transition: 'opacity 0.5s ease' }}>
        <rect width="186" height="122" rx="14" fill="rgba(15, 23, 42, 0.94)" stroke="#a78bfa" strokeWidth="2" />
        <text x="93" y="30" textAnchor="middle" fill="#c4b5fd" fontSize="15" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Redox Cycling
        </text>
        <text x="93" y="58" textAnchor="middle" fill="#fde047" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          2 R-SH  &lt;=&gt;  R-S-S-R
        </text>
        <text x="93" y="84" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
          Protects thiol enzymes from
        </text>
        <text x="93" y="102" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontFamily="Inter, sans-serif">
          irreversible oxidative loss.
        </text>
      </g>
      <path d="M 392 220 L 430 220" stroke="#a78bfa" strokeWidth="4" className="svg-flow" style={{ opacity: beat >= 2 ? 1 : 0.2 }} />

      {/* Bottom Summary Strip */}
      <g transform="translate(74, 344)">
        <rect width="492" height="82" rx="14" fill="rgba(15, 23, 42, 0.9)" stroke="rgba(250, 204, 21, 0.4)" />
        <text x="246" y="32" textAnchor="middle" fill="#fde047" fontSize="14" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Active-Site Integrity Depends on Unblocked -SH Groups
        </text>
        <text x="246" y="56" textAnchor="middle" fill="#cbd5e1" fontSize="12" fontFamily="Inter, sans-serif">
          Heavy metals or oxidation of -SH thiol pockets immediately inhibit catalytic enzyme velocity.
        </text>
      </g>
    </svg>
  );
}
