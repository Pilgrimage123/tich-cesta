import React from 'react';

interface RichTextWithLinksProps {
  text: string;
  className?: string;
}

const URL_REGEX = /(https?:\/\/[^\s]+)/g;
const TRAILING_PUNCT_REGEX = /[.,;!?)]+$/;

/**
 * Bezpečně převede prostý text s odstavci a URL na klikací odkazy
 * bez použití dangerouslySetInnerHTML a bez useknutí teček v doménách.
 */
export function RichTextWithLinks({
  text,
  className = '',
}: RichTextWithLinksProps) {
  const paragraphs = text.split('\n\n').filter((p) => p.trim().length > 0);

  return (
    <div className={`space-y-4 ${className}`}>
      {paragraphs.map((paragraph, pIdx) => {
        const parts = paragraph.split(URL_REGEX);
        return (
          <p
            key={pIdx}
            className="text-[16px] leading-[1.75] text-[var(--color-text)]"
          >
            {parts.map((part, i) => {
              if (/^https?:\/\//.test(part)) {
                const trimmedPunct = part.match(TRAILING_PUNCT_REGEX)?.[0] ?? '';
                const cleanUrl = trimmedPunct
                  ? part.slice(0, -trimmedPunct.length)
                  : part;
                return (
                  <React.Fragment key={i}>
                    <a
                      href={cleanUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/50 underline-offset-4 hover:decoration-[var(--color-accent)]"
                    >
                      {cleanUrl.replace(/^https?:\/\/(www\.)?/, '')}
                    </a>
                    {trimmedPunct}
                  </React.Fragment>
                );
              }
              return <React.Fragment key={i}>{part}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
}
