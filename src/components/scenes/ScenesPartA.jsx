import React from 'react';

/** Act 1: Element 16 Title + Rotating 2-8-6 Bohr Atom + Rhombic Crystal + 1% Protein Mass Meter */
export function Element16Scene({ beat, onOpenVideo }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="lightSulfurAura" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.55" />
          <stop offset="52%" stopColor="#fef08a" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#fffef9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lightCrystalA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="lightCrystalB" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>
        <linearGradient id="goldFillGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#facc15" />
        </linearGradient>
      </defs>

      {/* Sunlit Studio Backdrop Accent */}
      <circle cx="640" cy="345" r="290" fill="url(#lightSulfurAura)" />

      {/* Left Column: 1% Body Protein Weight Liquid Column */}
      <g
        transform="translate(76, 175)"
        style={{
          opacity: beat >= 1 ? 1 : 0.32,
          transform: `translate(76px, ${beat >= 1 ? 175 : 190}px)`,
          transition: 'all 0.65s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        <rect width="268" height="330" rx="22" fill="#ffffff" stroke="#f59e0b" strokeWidth="2.5" />
        <rect x="0" y="0" width="268" height="48" rx="22" fill="#fef3c7" />
        <text x="134" y="30" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PROTEIN MASS BENCHMARK
        </text>

        {/* Animated Liquid Cylinder */}
        <rect x="44" y="76" width="66" height="214" rx="14" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
        <rect
          x="48"
          y={beat >= 1 ? 218 : 264}
          width="58"
          height={beat >= 1 ? 68 : 22}
          rx="10"
          fill="url(#goldFillGrad)"
          style={{ transition: 'all 0.85s cubic-bezier(0.22,1,0.36,1)' }}
        />
        <text x="132" y="132" fill="#d97706" fontSize="42" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          ~1%
        </text>
        <text x="132" y="160" fill="#0f172a" fontSize="15" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          By Weight
        </text>
        <text x="132" y="186" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
          Anchored inside
        </text>
        <text x="132" y="205" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
          body proteins as
        </text>
        <text x="132" y="224" fill="#0284c7" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">
          Cysteine &amp; Methionine
        </text>
        <text x="132" y="260" fill="#64748b" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
          2-8-6 VALENCE
        </text>
      </g>

      {/* Center: Giant 3D Bohr Atom + Rhombic Sulfur Crystal */}
      <g transform="translate(640, 340)">
        <circle r="218" fill="none" stroke="rgba(2, 132, 199, 0.28)" strokeWidth="2" strokeDasharray="10 8" className="svg-spin-slow" />
        <circle r="164" fill="none" stroke="rgba(217, 119, 6, 0.35)" strokeWidth="2.2" className="svg-spin-rev" />
        <circle r="110" fill="none" stroke="rgba(5, 150, 105, 0.35)" strokeWidth="1.8" />

        {/* 6 Outer Valence Electrons */}
        <g className="svg-spin-slow">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="218" cy="0" r="9" fill="#0284c7" />
              <circle cx="218" cy="0" r="3.5" fill="#ffffff" />
            </g>
          ))}
        </g>

        {/* 8 Middle Shell Electrons */}
        <g className="svg-spin-rev">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="164" cy="0" r="6.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          ))}
        </g>

        {/* 2 Inner Shell Electrons */}
        <g className="svg-spin-med">
          {[0, 180].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <circle cx="110" cy="0" r="5" fill="#059669" />
            </g>
          ))}
        </g>

        {/* Faceted Rhombic Sulfur Crystal */}
        <g className="svg-float">
          <polygon points="0,-86 60,-22 40,76 -40,76 -60,-22" fill="url(#lightCrystalA)" stroke="#92400e" strokeWidth="2.5" />
          <polygon points="0,-86 60,-22 0,12 -60,-22" fill="rgba(255,255,255,0.48)" />
          <polygon points="0,12 60,-22 40,76 0,76" fill="url(#lightCrystalB)" opacity="0.65" />
          <text x="0" y="18" textAnchor="middle" fill="#0f172a" fontSize="48" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            S
          </text>
          <text x="0" y="-36" textAnchor="middle" fill="#78350f" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            16
          </text>
        </g>
      </g>

      {/* Connector conduits to 4 Core Biochemical Domains */}
      <g style={{ opacity: beat >= 2 ? 1 : 0.25, transition: 'opacity 0.55s ease' }}>
        <path d="M 858 340 L 936 225" stroke="#0284c7" strokeWidth="3" fill="none" className="svg-flow" />
        <path d="M 858 340 L 936 305" stroke="#d97706" strokeWidth="3" fill="none" className="svg-flow" />
        <path d="M 858 340 L 936 385" stroke="#7c3aed" strokeWidth="3" fill="none" className="svg-flow" />
        <path d="M 858 340 L 936 465" stroke="#059669" strokeWidth="3" fill="none" className="svg-flow" />
      </g>

      {/* Right Column: 4 Core Biochemical Domains */}
      <g
        transform="translate(936, 175)"
        style={{
          opacity: beat >= 2 ? 1 : 0.35,
          transition: 'opacity 0.6s ease',
        }}
      >
        {[
          { label: '1. -S-S- Disulfide Bridges', sub: 'Insulin & IgG structural locks', color: '#0284c7', bg: '#e0f2fe', y: 0 },
          { label: '2. Keratin & Chondroitin', sub: 'Hair, nails, cartilage & bone', color: '#d97706', bg: '#fef3c7', y: 84 },
          { label: '3. -SH Enzymes & PAPS', sub: 'Glutathione, Co-enzymes, Detox', color: '#7c3aed', bg: '#f3e8ff', y: 168 },
          { label: '4. 1 g/day Urinary SO4', sub: '80% Inorganic / 10% Ethereal / 10% Neutral', color: '#059669', bg: '#d1fae5', y: 252 },
        ].map((item) => (
          <g key={item.label} transform={`translate(0, ${item.y})`}>
            <rect width="278" height="72" rx="14" fill="#ffffff" stroke={item.color} strokeWidth="2" />
            <rect x="10" y="14" width="10" height="44" rx="5" fill={item.color} />
            <text x="32" y="34" fill="#0f172a" fontSize="14.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
              {item.label}
            </text>
            <text x="32" y="54" fill="#475569" fontSize="12" fontFamily="Inter, sans-serif">
              {item.sub}
            </text>
          </g>
        ))}
      </g>

      {/* Clickable Crystal MP4 Trigger Pill */}
      <g
        transform="translate(76, 114)"
        style={{ cursor: 'pointer' }}
        onClick={(e) => {
          e.stopPropagation();
          onOpenVideo('crystal-intro');
        }}
      >
        <rect width="256" height="40" rx="20" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <circle cx="22" cy="20" r="12" fill="#d97706" />
        <polygon points="19,14 28,20 19,26" fill="#ffffff" />
        <text x="44" y="25" fill="#92400e" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          PLAY CRYSTAL INTRO MP4
        </text>
      </g>
    </svg>
  );
}

/** Act 2: Dietary Sources — Cysteine & Methionine Absorbed vs Inorganic Sulfates Deflected */
export function DietarySourcesScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="portalStreamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {/* Top Highway: Organic Sulfur Amino Acids UTILIZED */}
      <rect x="64" y="116" width="1152" height="222" rx="26" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.4" />
      <text x="94" y="152" fill="#047857" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        BIOAVAILABLE PATHWAY: ORGANIC SULFUR AMINO ACIDS ONLY
      </text>

      {/* Dietary Protein Input Ribbon */}
      <g transform="translate(94, 178)">
        <rect width="208" height="132" rx="18" fill="#ffffff" stroke="#059669" strokeWidth="2" />
        <path d="M 24 44 Q 64 20, 104 44 T 184 44" fill="none" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
        <path d="M 24 64 Q 64 88, 104 64 T 184 64" fill="none" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" />
        <text x="104" y="98" textAnchor="middle" fill="#0f172a" fontSize="15.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Dietary Proteins
        </text>
        <text x="104" y="118" textAnchor="middle" fill="#475569" fontSize="12" fontFamily="Inter, sans-serif">
          ~1% sulfur content
        </text>
      </g>

      <path d="M 304 244 L 352 244" stroke="#059669" strokeWidth="5" className="svg-flow" />

      {/* Cysteine Card */}
      <g transform="translate(354, 178)">
        <rect width="236" height="132" rx="18" fill="#ffffff" stroke="#d97706" strokeWidth="2.4" />
        <circle cx="44" cy="46" r="22" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="44" y="52" textAnchor="middle" fill="#92400e" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SH
        </text>
        <text x="80" y="44" fill="#b45309" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Cysteine
        </text>
        <text x="80" y="66" fill="#0f172a" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          -CH2-SH
        </text>
        <text x="24" y="106" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
          Reactive thiol &amp; disulfide builder
        </text>
      </g>

      {/* Methionine Card */}
      <g transform="translate(614, 178)">
        <rect width="256" height="132" rx="18" fill="#ffffff" stroke="#0284c7" strokeWidth="2.4" />
        <circle cx="44" cy="46" r="22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <text x="44" y="52" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          S-Me
        </text>
        <text x="78" y="44" fill="#0369a1" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Methionine
        </text>
        <text x="78" y="66" fill="#0f172a" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          -CH2-CH2-S-CH3
        </text>
        <text x="24" y="106" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
          Essential sulfur amino acid &amp; SAM source
        </text>
      </g>

      {/* Fluid Stream into Systemic Pool */}
      <path d="M 874 244 L 970 244" stroke="#10b981" strokeWidth="8" strokeLinecap="round" opacity="0.25" />
      <path d="M 874 244 L 970 244" stroke="#059669" strokeWidth="4" className="svg-flow" />
      <circle r="7" fill="#f59e0b">
        <animateMotion dur="1.5s" repeatCount="indefinite" path="M 874 244 L 970 244" />
      </circle>
      <circle r="6" fill="#0284c7">
        <animateMotion dur="1.5s" begin="0.75s" repeatCount="indefinite" path="M 874 244 L 970 244" />
      </circle>

      {/* Systemic Sulfur Pool */}
      <g
        transform="translate(972, 168)"
        style={{
          opacity: beat >= 2 ? 1 : 0.45,
          transition: 'opacity 0.55s ease',
        }}
      >
        <rect width="214" height="152" rx="20" fill="url(#portalStreamGrad)" stroke="#059669" strokeWidth="2.6" />
        <text x="107" y="54" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SYSTEMIC
        </text>
        <text x="107" y="78" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          SULFUR POOL
        </text>
        <rect x="34" y="98" width="146" height="32" rx="16" fill="#ffffff" stroke="#10b981" />
        <text x="107" y="119" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          UTILIZED IN TISSUES
        </text>
      </g>

      {/* Bottom Highway: Inorganic Sulfates BLOCKED */}
      <g style={{ opacity: beat >= 1 ? 1 : 0.3, transition: 'opacity 0.55s ease' }}>
        <rect x="64" y="366" width="1152" height="202" rx="26" fill="#fff1f2" stroke="#f43f5e" strokeWidth="2.4" />
        <text x="94" y="402" fill="#be123c" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          NON-UTILIZED PATHWAY: DIETARY INORGANIC SULFATES REJECTED
        </text>

        {[
          { ion: 'Na+', sub: 'Sodium Sulfate', x: 94 },
          { ion: 'K+', sub: 'Potassium Sulfate', x: 326 },
          { ion: 'Mg++', sub: 'Magnesium Sulfate', x: 558 },
        ].map((salt) => (
          <g key={salt.ion} transform={`translate(${salt.x}, 424)`} className={beat >= 1 ? 'svg-deflect' : ''}>
            <rect width="206" height="118" rx="16" fill="#ffffff" stroke="#fb7185" strokeWidth="2" />
            <text x="103" y="46" textAnchor="middle" fill="#e11d48" fontSize="26" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              {salt.ion} SO4(2-)
            </text>
            <text x="103" y="74" textAnchor="middle" fill="#475569" fontSize="13" fontFamily="Inter, sans-serif">
              {salt.sub}
            </text>
            <text x="103" y="98" textAnchor="middle" fill="#94a3b8" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
              AVAILABLE IN FOOD
            </text>
          </g>
        ))}

        {/* Cellular Deflection Wall */}
        <rect x="836" y="416" width="14" height="134" rx="7" fill="#e11d48" />
        <path d="M 800 456 L 830 483 L 800 510" fill="none" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

        <g transform="translate(882, 424)">
          <rect width="304" height="118" rx="18" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2.4" />
          <text x="152" y="48" textAnchor="middle" fill="#be123c" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
            NOT UTILIZED
          </text>
          <text x="152" y="76" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Inorganic Na+, K+, Mg++ sulfates
          </text>
          <text x="152" y="96" textAnchor="middle" fill="#881337" fontSize="13.5" fontWeight="600" fontFamily="Inter, sans-serif">
            cannot synthesize human proteins.
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Act 3: Covalent Disulfide Bridges (-S-S-) Locking Polypeptides — Insulin & Immunoglobulins */
export function DisulfideScene({ beat }) {
  const locked = beat >= 1;
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="lightChainA" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id="lightChainB" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>

      {/* Main Molecular Folding Theater */}
      <rect x="64" y="114" width="1152" height="270" rx="26" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
      <text x="640" y="148" textAnchor="middle" fill={locked ? '#b45309' : '#0284c7'} fontSize="15" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        {locked
          ? 'OXIDIZED COVALENT LOCK: -S-S- DISULFIDE BRIDGES SNAP POLYPEPTIDES TOGETHER'
          : 'REDUCED POLYPEPTIDE CHAINS: ADJACENT CYSTEINE -SH GROUPS APPROACHING'}
      </text>

      {/* Polypeptide Strand A */}
      <g transform={`translate(0, ${locked ? 0 : -18})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 140 214 Q 290 162, 440 214 T 740 214 T 1140 214"
          fill="none"
          stroke="url(#lightChainA)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <text x="150" y="176" fill="#0369a1" fontSize="15" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain A (e.g. Insulin A-Chain)
        </text>
        {[400, 740, 960].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="214" r="22" fill="#facc15" stroke="#92400e" strokeWidth="3" />
            <text x={cx} y="221" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S
            </text>
          </g>
        ))}
      </g>

      {/* Disulfide Cross-Links */}
      <g style={{ opacity: locked ? 1 : 0.16, transition: 'opacity 0.6s ease' }}>
        {[400, 740, 960].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="236" x2={cx} y2="306" stroke="#d97706" strokeWidth="7" className={locked ? 'svg-flow' : ''} />
            <rect x={cx - 46} y="256" width="92" height="32" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
            <text x={cx} y="277" textAnchor="middle" fill="#92400e" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              -S-S-
            </text>
          </g>
        ))}
      </g>

      {/* Polypeptide Strand B */}
      <g transform={`translate(0, ${locked ? 0 : 18})`} style={{ transition: 'transform 0.75s cubic-bezier(0.22,1,0.36,1)' }}>
        <path
          d="M 140 328 Q 290 380, 440 328 T 740 328 T 1140 328"
          fill="none"
          stroke="url(#lightChainB)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <text x="150" y="370" fill="#047857" fontSize="15" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Polypeptide Chain B (e.g. Insulin B-Chain)
        </text>
        {[400, 740, 960].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="328" r="22" fill="#facc15" stroke="#92400e" strokeWidth="3" />
            <text x={cx} y="335" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              S
            </text>
          </g>
        ))}
      </g>

      {/* Bottom Half: Clinical Examples */}
      <g transform="translate(64, 408)" style={{ opacity: beat >= 1 ? 1 : 0.3, transition: 'opacity 0.55s ease' }}>
        <rect width="560" height="162" rx="22" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.4" />
        {/* Custom Insulin A/B Loop Diagram */}
        <g transform="translate(405, 24)">
          <rect width="130" height="114" rx="16" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.8" />
          <path d="M 22 42 C 45 20, 85 20, 108 42" fill="none" stroke="#0284c7" strokeWidth="7" strokeLinecap="round" />
          <path d="M 18 76 C 45 96, 85 96, 112 76" fill="none" stroke="#059669" strokeWidth="7" strokeLinecap="round" />
          <line x1="36" y1="36" x2="36" y2="82" stroke="#d97706" strokeWidth="4" className="svg-flow" />
          <line x1="94" y1="36" x2="94" y2="82" stroke="#d97706" strokeWidth="4" className="svg-flow" />
          <circle cx="36" cy="59" r="6" fill="#facc15" />
          <circle cx="94" cy="59" r="6" fill="#facc15" />
        </g>
        <text x="30" y="42" fill="#0369a1" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Insulin Hormone
        </text>
        <text x="30" y="74" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
          21-aa A-chain &amp; 30-aa B-chain locked together
        </text>
        <text x="30" y="96" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
          by inter-chain &amp; intra-chain -S-S- bridges.
        </text>
        <text x="30" y="132" fill="#b45309" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          ESSENTIAL FOR BIOACTIVE HORMONE FOLDING
        </text>
      </g>

      <g transform="translate(656, 408)" style={{ opacity: beat >= 2 ? 1 : 0.3, transition: 'opacity 0.55s ease' }}>
        <rect width="560" height="162" rx="22" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.4" />
        {/* Custom Y-Shaped Antibody SVG */}
        <g transform="translate(405, 18)" className="svg-float">
          <rect width="130" height="126" rx="16" fill="#ffffff" stroke="#ddd6fe" strokeWidth="1.8" />
          <path d="M 65 110 L 65 60 L 32 22 M 65 60 L 98 22" stroke="#7c3aed" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M 44 42 L 20 18 M 86 42 L 110 18" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" fill="none" />
          <line x1="54" y1="68" x2="76" y2="68" stroke="#f59e0b" strokeWidth="4.5" />
          <line x1="54" y1="80" x2="76" y2="80" stroke="#f59e0b" strokeWidth="4.5" />
          <circle cx="40" cy="36" r="4.5" fill="#facc15" />
          <circle cx="90" cy="36" r="4.5" fill="#facc15" />
        </g>
        <text x="30" y="42" fill="#6d28d9" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Immunoglobulins (IgG)
        </text>
        <text x="30" y="74" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
          Heavy &amp; light polypeptide chains bolted via
        </text>
        <text x="30" y="96" fill="#334155" fontSize="14.5" fontFamily="Inter, sans-serif">
          disulfide hinge bridges into Y-geometry.
        </text>
        <text x="30" y="132" fill="#b45309" fontSize="12.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          ANTIBODY QUATERNARY INTEGRITY
        </text>
      </g>
    </svg>
  );
}

/** Act 4: Chondroitin Sulfates (Cartilage & Bone) + Keratin (Hair & Nails) */
export function StructuralTissuesScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      {/* Left Half: Chondroitin Sulfates in Cartilage & Bone */}
      <g style={{ opacity: beat >= 0 ? 1 : 0.35 }}>
        <rect x="64" y="114" width="560" height="458" rx="26" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.4" />
        <text x="96" y="152" fill="#0369a1" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          CHONDROITIN SULFATES (SULFATED GAG MATRIX)
        </text>
        <text x="96" y="184" fill="#0f172a" fontSize="25" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Cartilage &amp; Bone Cushion
        </text>

        {/* Animated Articular Joint */}
        <g transform="translate(344, 332)">
          {/* Upper Femoral Epiphysis */}
          <path
            d="M -110 -122 C -110 -70, -142 -50, -118 -24 C -78 -6, 78 -6, 118 -24 C 142 -50, 110 -70, 110 -122 Z"
            fill="#f8fafc"
            stroke="#94a3b8"
            strokeWidth="3"
          />
          {/* Articular Cartilage Sulfated Cushion */}
          <rect x="-120" y="-18" width="240" height="36" rx="18" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" className="svg-float" />
          {[-84, -42, 0, 42, 84].map((x) => (
            <g key={x}>
              <line x1={x} y1="-12" x2={x} y2="12" stroke="#d97706" strokeWidth="4" />
              <circle cx={x} cy="0" r="6" fill="#facc15" stroke="#92400e" strokeWidth="1.5" />
            </g>
          ))}
          {/* Lower Tibial Epiphysis */}
          <path
            d="M -118 28 C -78 12, 78 12, 118 28 C 142 58, 110 76, 110 122 L -110 122 C -110 76, -142 58, -118 28 Z"
            fill="#e2e8f0"
            stroke="#94a3b8"
            strokeWidth="3"
          />
        </g>

        <rect x="96" y="476" width="496" height="74" rx="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.8" />
        <text x="118" y="506" fill="#0369a1" fontSize="14.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Hydrated Weight-Bearing Extracellular Matrix
        </text>
        <text x="118" y="530" fill="#475569" fontSize="13.5" fontFamily="Inter, sans-serif">
          Negatively charged SO4 groups bind water for shock absorption.
        </text>
      </g>

      {/* Right Half: Sulfur-Rich Keratin in Hair & Nails */}
      <g style={{ opacity: beat >= 1 ? 1 : 0.3, transition: 'opacity 0.55s ease' }}>
        <rect x="656" y="114" width="560" height="458" rx="26" fill="#fffbeb" stroke="#d97706" strokeWidth="2.4" />
        <text x="688" y="152" fill="#b45309" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SULFUR-RICH KERATIN FIBERS
        </text>
        <text x="688" y="184" fill="#0f172a" fontSize="25" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Hair &amp; Nail Tensile Architecture
        </text>

        {/* Coiled-Coil Alpha Keratin Helices with Dense Disulfide Rungs */}
        <g transform="translate(716, 224)">
          <rect x="-18" y="-12" width="476" height="236" rx="20" fill="#ffffff" stroke="#fde68a" strokeWidth="2" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(10, ${row * 52 + 12})`}>
              <path d="M 10 20 Q 115 0, 215 20 T 420 20" fill="none" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
              <path d="M 10 20 Q 115 40, 215 20 T 420 20" fill="none" stroke="#d97706" strokeWidth="5.5" strokeLinecap="round" opacity="0.85" />
            </g>
          ))}
          {[78, 172, 266, 360].map((x) => (
            <g key={x}>
              <line x1={x} y1="22" x2={x} y2="194" stroke="#0284c7" strokeWidth="4" className="svg-flow-slow" />
              <circle cx={x} cy="56" r="7" fill="#facc15" stroke="#92400e" strokeWidth="1.5" />
              <circle cx={x} cy="108" r="7" fill="#facc15" stroke="#92400e" strokeWidth="1.5" />
              <circle cx={x} cy="160" r="7" fill="#facc15" stroke="#92400e" strokeWidth="1.5" />
            </g>
          ))}
        </g>

        <rect x="688" y="476" width="496" height="74" rx="14" fill="#ffffff" stroke="#fde68a" strokeWidth="1.8" />
        <text x="710" y="506" fill="#b45309" fontSize="14.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          Dense Cysteine Disulfide Cross-Linking
        </text>
        <text x="710" y="530" fill="#475569" fontSize="13.5" fontFamily="Inter, sans-serif">
          Microscopic -S-S- rungs create rigid macro strength in hair &amp; nails.
        </text>
      </g>
    </svg>
  );
}

/** Act 5: -SH Thiol Active Sites & Glutathione (GSH) Antioxidant Shield */
export function ThiolCatalystScene({ beat }) {
  return (
    <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="lightThiolAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fffef9" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="640" cy="340" r="245" fill="url(#lightThiolAura)" />

      {/* Top Node: Enzyme Catalytic Active Pocket */}
      <g transform="translate(410, 114)">
        <rect width="460" height="92" rx="18" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.4" />
        <text x="230" y="38" textAnchor="middle" fill="#0369a1" fontSize="20" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Enzymatic Active-Site Catalysis
        </text>
        <text x="230" y="66" textAnchor="middle" fill="#334155" fontSize="14" fontFamily="Inter, sans-serif">
          Intact -SH nucleophile binds &amp; activates metabolic substrates
        </text>
      </g>
      <line x1="640" y1="208" x2="640" y2="250" stroke="#0284c7" strokeWidth="5" className="svg-flow" />

      {/* Central Hexagonal -SH Thiol Key */}
      <g transform="translate(640, 342)">
        <polygon
          points="0,-96 84,-48 84,48 0,96 -84,48 -84,-48"
          fill="#ffffff"
          stroke="#d97706"
          strokeWidth="4.5"
          className="svg-float"
        />
        <polygon
          points="0,-78 68,-39 68,39 0,78 -68,39 -68,-39"
          fill="#fef3c7"
          stroke="#0284c7"
          strokeWidth="2"
        />
        <text x="0" y="-2" textAnchor="middle" fill="#b45309" fontSize="42" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          -SH
        </text>
        <text x="0" y="28" textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          SULFHYDRYL KEY
        </text>
      </g>

      {/* Left Chamber: Glutathione (GSH) Antioxidant Shield */}
      <g transform="translate(76, 250)" style={{ opacity: beat >= 1 ? 1 : 0.3, transition: 'opacity 0.55s ease' }}>
        <rect width="380" height="206" rx="22" fill="#ecfdf5" stroke="#059669" strokeWidth="2.4" />
        <text x="190" y="42" textAnchor="middle" fill="#047857" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Glutathione (GSH)
        </text>
        <rect x="44" y="60" width="292" height="44" rx="12" fill="#ffffff" stroke="#10b981" />
        <text x="190" y="88" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Glu — Cys(-SH) — Gly
        </text>
        <text x="190" y="136" textAnchor="middle" fill="#b45309" fontSize="14.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          NEUTRALIZES REACTIVE PEROXIDES
        </text>
        <text x="190" y="166" textAnchor="middle" fill="#334155" fontSize="14" fontFamily="Inter, sans-serif">
          2 GSH + H2O2  -&gt;  GSSG + 2 H2O
        </text>
      </g>
      <path d="M 458 342 L 548 342" stroke="#059669" strokeWidth="5" className="svg-flow" style={{ opacity: beat >= 1 ? 1 : 0.2 }} />

      {/* Right Chamber: Reversible Redox Switching */}
      <g transform="translate(824, 250)" style={{ opacity: beat >= 2 ? 1 : 0.3, transition: 'opacity 0.55s ease' }}>
        <rect width="380" height="206" rx="22" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="2.4" />
        <text x="190" y="42" textAnchor="middle" fill="#6d28d9" fontSize="22" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Thiol-Disulfide Redox Switch
        </text>
        <rect x="44" y="60" width="292" height="44" rx="12" fill="#ffffff" stroke="#8b5cf6" />
        <text x="190" y="88" textAnchor="middle" fill="#b45309" fontSize="16" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          2 R-SH   &lt;=&gt;   R-S-S-R
        </text>
        <text x="190" y="136" textAnchor="middle" fill="#334155" fontSize="14" fontFamily="Inter, sans-serif">
          Reversible cycling shields vital cellular
        </text>
        <text x="190" y="160" textAnchor="middle" fill="#334155" fontSize="14" fontFamily="Inter, sans-serif">
          proteins from irreversible oxidative stress.
        </text>
      </g>
      <path d="M 732 342 L 822 342" stroke="#7c3aed" strokeWidth="5" className="svg-flow" style={{ opacity: beat >= 2 ? 1 : 0.2 }} />

      {/* Bottom Rule Strip */}
      <g transform="translate(230, 488)">
        <rect width="820" height="72" rx="16" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
        <text x="410" y="30" textAnchor="middle" fill="#92400e" fontSize="15.5" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
          Catalytic Velocity Depends on Unblocked -SH Active Pockets
        </text>
        <text x="410" y="54" textAnchor="middle" fill="#475569" fontSize="13.5" fontFamily="Inter, sans-serif">
          Heavy metals or oxidation of -SH groups immediately inhibits enzymatic activity.
        </text>
      </g>
    </svg>
  );
}
