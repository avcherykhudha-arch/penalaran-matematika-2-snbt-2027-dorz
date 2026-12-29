import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: 'text'; value: string }
  | { type: 'inline-math'; value: string }
  | { type: 'display-math'; value: string };

function tokenizeMathAndText(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        value: input.slice(lastIndex, match.index),
      });
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      segments.push({
        type: 'display-math',
        value: token.slice(2, -2).trim(),
      });
    } else {
      segments.push({
        type: 'inline-math',
        value: token.slice(1, -1).trim(),
      });
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < input.length) {
    segments.push({ type: 'text', value: input.slice(lastIndex) });
  }
  return segments;
}

function renderBoldInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const lines = useMemo(() => text.split('\n'), [text]);

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const segments = tokenizeMathAndText(line);
        return (
          <React.Fragment key={lineIdx}>
            {lineIdx > 0 && <br />}
            {segments.map((seg, segIdx) => {
              if (seg.type === 'text') {
                return (
                  <React.Fragment key={segIdx}>
                    {renderBoldInline(seg.value)}
                  </React.Fragment>
                );
              }
              let html = '';
              try {
                html = katex.renderToString(seg.value, {
                  displayMode: seg.type === 'display-math',
                  throwOnError: false,
                  strict: 'ignore',
                });
              } catch {
                return <span key={segIdx}>{seg.value}</span>;
              }
              if (seg.type === 'display-math') {
                return (
                  <span
                    key={segIdx}
                    className="block my-2 overflow-x-auto slim-scroll text-center"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              return (
                <span
                  key={segIdx}
                  className="align-baseline"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              );
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
};
