import { useMemo } from 'react';
import type { BibleChapter } from '../types/bible';
import {
  type ParsedGospelReference,
  tokenizeInlineGospelCitations,
} from '../utils/crossReferenceUtils';

interface LinkedScriptureTextProps {
  text: string;
  chaptersByKey: Map<string, BibleChapter>;
  onSelectCitation: (ref: ParsedGospelReference) => void;
  className?: string;
}

/**
 * Renders commentary prose with subtle, clickable inline Gospel citations
 * (e.g., "Mt 16,18", "Lk 22,32", "Jan 19,25–27") while leaving non-Gospel
 * books and numbered epistles (e.g., "1 Jan 1,1") as plain text.
 */
export function LinkedScriptureText({
  text,
  chaptersByKey,
  onSelectCitation,
  className,
}: LinkedScriptureTextProps) {
  const segments = useMemo(
    () => tokenizeInlineGospelCitations(text, chaptersByKey),
    [text, chaptersByKey],
  );

  return (
    <span className={className}>
      {segments.map((segment, index) => {
        if (segment.type === 'citation' && segment.reference) {
          const ref = segment.reference;
          return (
            <button
              key={`cit-${index}-${segment.content}`}
              type="button"
              onClick={() => onSelectCitation(ref)}
              title={`Zobrazit náhled ${ref.raw}`}
              className="inline rounded-sm border-b border-[var(--color-accent)]/70 font-medium text-[var(--color-primary)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              {segment.content}
            </button>
          );
        }
        return <span key={`txt-${index}`}>{segment.content}</span>;
      })}
    </span>
  );
}
