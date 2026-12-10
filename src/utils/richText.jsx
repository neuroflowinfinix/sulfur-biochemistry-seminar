import React from 'react';

const NON_BREAKING_CHEMICAL_RE =
  /(-S-S-|Ad-S⁺-CH₃|Glu-Cys\(-SH\)-Gly|-S-Hg-S-|-CH₃|-SH|→\s*PAPS|SO₄²⁻|H₂O₂|O₂•⁻|HCO₃⁻|H₂CO₃|Mn-SOD|CoA-SH|5–10\s*g\/day\)?|5–8\s*g\/day\)?|100\s*µg\/day\)?)/g;

function wrapChemicalTokens(text, keyPrefix) {
  const segments = text.split(NON_BREAKING_CHEMICAL_RE);
  return segments.map((seg, i) => {
    if (!seg) return null;
    if (i % 2 === 1) {
      return (
        <span key={`${keyPrefix}-nw-${i}`} className="rt-nowrap">
          {seg}
        </span>
      );
    }
    return <React.Fragment key={`${keyPrefix}-tx-${i}`}>{seg}</React.Fragment>;
  });
}

function renderInlineFormatting(text, colorClass = '', keyPrefix = 'il') {
  const tokenRegex = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    const k = `${keyPrefix}-${idx}`;
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={k} className={`rt-bold ${colorClass}`}>
          {renderInlineFormatting(part.slice(2, -2), colorClass, k)}
        </strong>
      );
    }
    if (part.startsWith('__') && part.endsWith('__')) {
      return (
        <span key={k} className={`rt-pill ${colorClass}`}>
          {renderInlineFormatting(part.slice(2, -2), colorClass, k)}
        </span>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={k} className={`rt-italic ${colorClass}`}>
          {renderInlineFormatting(part.slice(1, -1), colorClass, k)}
        </em>
      );
    }
    return (
      <span key={k} className={colorClass || undefined}>
        {wrapChemicalTokens(part, k)}
      </span>
    );
  });
}

export function renderRichText(raw) {
  if (!raw) return null;
  // Strip any accidental whitespace between closing highlight/pill delimiters and trailing punctuation
  const normalized = raw.replace(/(\]\]|__|\*\*|\*)[ \t]+([.,;:)])/g, '$1$2');
  const colorBlockRegex = /\[\[(gold|blue|green|red|purple)\|([^\]]+)\]\]/g;
  const nodes = [];
  let lastIdx = 0;
  let match;
  let keyCounter = 0;

  while ((match = colorBlockRegex.exec(normalized)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(
        <React.Fragment key={`t-${keyCounter++}`}>
          {renderInlineFormatting(normalized.slice(lastIdx, match.index), '', `t-${keyCounter}`)}
        </React.Fragment>
      );
    }
    const colorClass = `rt-${match[1]}`;
    nodes.push(
      <React.Fragment key={`c-${keyCounter++}`}>
        {renderInlineFormatting(match[2], colorClass, `c-${keyCounter}`)}
      </React.Fragment>
    );
    lastIdx = colorBlockRegex.lastIndex;
  }

  if (lastIdx < normalized.length) {
    nodes.push(
      <React.Fragment key={`t-${keyCounter++}`}>
        {renderInlineFormatting(normalized.slice(lastIdx), '', `e-${keyCounter}`)}
      </React.Fragment>
    );
  }
  return nodes;
}

/** Semantic Callout Card paired beside an SVG diagram inside a shared CSS Grid row */
export function CalloutCard({
  accent = '#0369a1',
  stepLabel,
  title,
  body,
  active = false,
  compact = false,
}) {
  return (
    <article
      className={`diagram-callout ${active ? 'is-active' : 'is-past'} ${compact ? 'is-compact' : ''}`}
      style={{ '--callout-accent': accent }}
    >
      <div className="callout-head">
        <span className="callout-step" style={{ color: accent, background: `${accent}16` }}>
          {stepLabel}
        </span>
        <h3 className="callout-title">{typeof title === 'string' ? wrapChemicalTokens(title, 'ct') : title}</h3>
      </div>
      <div className="callout-body">{renderRichText(body)}</div>
    </article>
  );
}

/** Shared CSS Grid row pairing a custom SVG panel with a pixel-aligned CalloutCard */
export function SlideGridRow({
  visible = true,
  active = false,
  accent = '#0369a1',
  stepLabel,
  title,
  body,
  compact = false,
  children,
}) {
  if (!visible) return null;
  return (
    <div className={`slide-grid-row ${active ? 'is-active-row' : 'is-revealed-row'}`}>
      <div className="slide-diagram-cell">{children}</div>
      <div className="row-connector-bridge" aria-hidden="true" style={{ '--bridge-color': accent }}>
        <span className="bridge-dot" />
        <span className="bridge-line" />
        <span className="bridge-arrow" />
      </div>
      <div className="slide-callout-cell">
        <CalloutCard
          accent={accent}
          stepLabel={stepLabel}
          title={title}
          body={body}
          active={active}
          compact={compact}
        />
      </div>
    </div>
  );
}
