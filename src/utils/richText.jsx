import React from 'react';

function renderInlineFormatting(text, colorClass = '') {
  const tokenRegex = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className={`rt-bold ${colorClass}`}>
          {renderInlineFormatting(part.slice(2, -2), colorClass)}
        </strong>
      );
    }
    if (part.startsWith('__') && part.endsWith('__')) {
      return (
        <u key={idx} className={`rt-underline ${colorClass}`}>
          {renderInlineFormatting(part.slice(2, -2), colorClass)}
        </u>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className={`rt-italic ${colorClass}`}>
          {renderInlineFormatting(part.slice(1, -1), colorClass)}
        </em>
      );
    }
    return (
      <span key={idx} className={colorClass || undefined}>
        {part}
      </span>
    );
  });
}

export function renderRichText(raw) {
  if (!raw) return null;
  const colorBlockRegex = /\[\[(gold|blue|green|red|purple)\|([^\]]+)\]\]/g;
  const nodes = [];
  let lastIdx = 0;
  let match;
  let keyCounter = 0;

  while ((match = colorBlockRegex.exec(raw)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(
        <React.Fragment key={`t-${keyCounter++}`}>
          {renderInlineFormatting(raw.slice(lastIdx, match.index))}
        </React.Fragment>
      );
    }
    const colorClass = `rt-${match[1]}`;
    nodes.push(
      <React.Fragment key={`c-${keyCounter++}`}>
        {renderInlineFormatting(match[2], colorClass)}
      </React.Fragment>
    );
    lastIdx = colorBlockRegex.lastIndex;
  }

  if (lastIdx < raw.length) {
    nodes.push(
      <React.Fragment key={`t-${keyCounter++}`}>
        {renderInlineFormatting(raw.slice(lastIdx))}
      </React.Fragment>
    );
  }
  return nodes;
}

/** Reusable In-Situ Clinical Callout Box rendered beside diagrams via SVG <foreignObject> */
export function DiagramCallout({
  x,
  y,
  w = 340,
  h = 155,
  accent = '#0369a1',
  stepLabel,
  title,
  body,
  active = false,
}) {
  return (
    <foreignObject x={x} y={y} width={w} height={h} style={{ overflow: 'visible' }}>
      <div
        xmlns="http://www.w3.org/1999/xhtml"
        className={`diagram-callout ${active ? 'is-active' : ''}`}
        style={{ borderLeftColor: accent }}
      >
        <div className="callout-head">
          <span className="callout-step" style={{ color: accent, background: `${accent}14` }}>
            {stepLabel}
          </span>
          <span className="callout-title">{title}</span>
        </div>
        <div className="callout-body">{renderRichText(body)}</div>
      </div>
    </foreignObject>
  );
}
