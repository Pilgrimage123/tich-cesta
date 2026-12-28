import type {
  BibleChapter,
  BiblePericope,
  BibleVerse,
} from '../types/bible';
import { getBookShortName } from './bibleUtils';

export type GospelBookId = 'mt' | 'mk' | 'lk' | 'jn';

export const CANONICAL_GOSPEL_ORDER: GospelBookId[] = ['mt', 'mk', 'lk', 'jn'];

export interface GospelVerseRange {
  chapter: number;
  startVerse: number;
  endVerse: number;
}

export interface ParsedGospelReference {
  raw: string;
  bookId: GospelBookId;
  shortBook: string;
  ranges: GospelVerseRange[];
  startChapter: number;
  startVerse: number;
}

export interface ResolvedVerseSnippet {
  chapter: number;
  verse: number;
  text: string;
}

export interface ResolvedGospelReference {
  id: string;
  raw: string;
  label: string;
  bookId: GospelBookId;
  bookName: string;
  shortBook: string;
  chapterNumber: number;
  startVerse: number;
  endVerse: number;
  ranges: GospelVerseRange[];
  pericopeId: string;
  pericopeTitle: string;
  pericopeRangeLabel: string;
  verses: ResolvedVerseSnippet[];
  totalMatchedVerses: number;
  relation: 'outgoing' | 'incoming' | 'parallel';
  relationLabel: string;
}

export interface CrossReferenceIndex {
  chaptersByKey: Map<string, BibleChapter>;
  pericopesById: Map<
    string,
    {
      bookId: GospelBookId;
      bookName: string;
      shortBook: string;
      chapter: BibleChapter;
      pericope: BiblePericope;
      verses: BibleVerse[];
    }
  >;
  outgoingByPericopeId: Map<string, ResolvedGospelReference[]>;
  incomingByPericopeId: Map<string, ResolvedGospelReference[]>;
  /** How many distinct pericopes explicitly link to each target pericope (to suppress generic hubs in 2-hop matching). */
  incomingDegreeByPericopeId: Map<string, number>;
}

export interface GospelCrossReferenceBundle {
  outgoingGospel: ResolvedGospelReference[];
  otherScriptureRefs: string[];
  incomingBacklinks: ResolvedGospelReference[];
  transitiveParallels: ResolvedGospelReference[];
  allUniqueGospelRefs: ResolvedGospelReference[];
  /** Number of distinct Gospel books represented (including the current book when viewing parallels). */
  parallelBooksCount: number;
}

export interface InlineTextSegment {
  type: 'text' | 'citation';
  content: string;
  reference?: ParsedGospelReference;
}

const BOOK_TOKEN_TO_ID: Record<string, GospelBookId> = {
  mt: 'mt',
  mat: 'mt',
  matouš: 'mt',
  matouše: 'mt',
  mk: 'mk',
  mar: 'mk',
  marek: 'mk',
  marka: 'mk',
  lk: 'lk',
  luk: 'lk',
  lukáš: 'lk',
  lukáše: 'lk',
  jan: 'jn',
  jn: 'jn',
  jana: 'jn',
};

const GOSPEL_ORDER_INDEX: Record<string, number> = {
  mt: 0,
  mk: 1,
  lk: 2,
  jn: 3,
};

function makeChapterKey(bookId: string, chapter: number): string {
  return `${bookId}:${chapter}`;
}

export function normalizeGospelBookToken(token: string): GospelBookId | null {
  const lower = token.trim().toLowerCase().replace(/\.$/, '');
  return BOOK_TOKEN_TO_ID[lower] ?? null;
}

/**
 * Matches a single Gospel citation such as:
 * - "Lk 17,6"
 * - "Mk 7,1–23"
 * - "Lk 6,31.37–42"
 * - "Mt 12,22–32.46–50"
 * - "Mk 4,35–5,20"
 * - "Jan 18,28–19,16"
 * - "Jan 6"
 */
const SINGLE_GOSPEL_REF_PATTERN =
  /^(Mt|Mk|Lk|Jan|Jn|Matouš|Matouše|Marek|Marka|Lukáš|Lukáše|Jana)\s+(\d{1,2})(?:,(\d{1,3}(?:\s*[–-]\s*\d{1,2},\d{1,3}|\s*[–-]\s*\d{1,3})?(?:\.\d{1,3}(?:\s*[–-]\s*\d{1,3})?)*))?$/i;

function parseRangeSegment(
  chapter: number,
  body: string | undefined,
): GospelVerseRange[] {
  if (!body) {
    return [{ chapter, startVerse: 1, endVerse: 999 }];
  }

  const compact = body.replace(/\s+/g, '');
  const parts = compact.split('.').filter(Boolean);
  const ranges: GospelVerseRange[] = [];

  for (const part of parts) {
    // Cross-chapter span inside a part, e.g. "35–5,20"
    const crossChapter = part.match(/^(\d{1,3})[–-](\d{1,2}),(\d{1,3})$/);
    if (crossChapter) {
      const startV = Number(crossChapter[1]);
      const endCh = Number(crossChapter[2]);
      const endV = Number(crossChapter[3]);
      if (endCh > chapter) {
        ranges.push({ chapter, startVerse: startV, endVerse: 999 });
        for (let ch = chapter + 1; ch < endCh; ch++) {
          ranges.push({ chapter: ch, startVerse: 1, endVerse: 999 });
        }
        ranges.push({ chapter: endCh, startVerse: 1, endVerse: endV });
      } else {
        ranges.push({
          chapter,
          startVerse: Math.min(startV, endV),
          endVerse: Math.max(startV, endV),
        });
      }
      continue;
    }

    // Same-chapter range, e.g. "1–23" or "37–42"
    const sameChapter = part.match(/^(\d{1,3})[–-](\d{1,3})$/);
    if (sameChapter) {
      const a = Number(sameChapter[1]);
      const b = Number(sameChapter[2]);
      ranges.push({
        chapter,
        startVerse: Math.min(a, b),
        endVerse: Math.max(a, b),
      });
      continue;
    }

    // Single verse, e.g. "6" or "31"
    const single = part.match(/^(\d{1,3})$/);
    if (single) {
      const v = Number(single[1]);
      ranges.push({ chapter, startVerse: v, endVerse: v });
    }
  }

  return ranges;
}

export function parseGospelReference(
  rawRef: string,
): ParsedGospelReference | null {
  const trimmed = rawRef.trim();
  const match = trimmed.match(SINGLE_GOSPEL_REF_PATTERN);
  if (!match) return null;

  const bookId = normalizeGospelBookToken(match[1]);
  if (!bookId) return null;

  const startChapter = Number(match[2]);
  if (!Number.isFinite(startChapter) || startChapter < 1) return null;

  const ranges = parseRangeSegment(startChapter, match[3]);
  if (ranges.length === 0) return null;

  return {
    raw: trimmed,
    bookId,
    shortBook: getBookShortName(bookId),
    ranges,
    startChapter,
    startVerse: ranges[0].startVerse,
  };
}

/**
 * Splits commentary text into plain text and clickable Gospel citation tokens.
 * Guards against numbered epistles/OT books like "1 Jan 1,1", "2 Jan", "3 Jan".
 */
const INLINE_CITATION_REGEX =
  /(?<![\dA-Za-zÁČĎÉĚÍŇÓŘŠŤÚŮÝŽáčďéěíňóřšťúůýž])((?:Mt|Mk|Lk|Jan|Jn|Matouš|Matouše|Marek|Marka|Lukáš|Lukáše)\s+\d{1,2}(?:,\d{1,3}(?:[–-]\d{1,2},\d{1,3}|[–-]\d{1,3})?(?:\.\d{1,3}(?:[–-]\d{1,3})?)*)?)(?![A-Za-zÁČĎÉĚÍŇÓŘŠŤÚŮÝŽáčďéěíňóřšťúůýž])/g;

export function tokenizeInlineGospelCitations(
  text: string,
  chaptersByKey?: Map<string, BibleChapter>,
): InlineTextSegment[] {
  if (!text) return [];
  const segments: InlineTextSegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(INLINE_CITATION_REGEX)) {
    const start = match.index ?? 0;
    const raw = match[1];

    // Guard against "1 Jan", "2 Jan", "3 Jan" with whitespace before match
    const preceding = text.slice(Math.max(0, start - 3), start);
    if (/\d\s+$/.test(preceding) && /^Jan\b/i.test(raw)) {
      continue;
    }

    const parsed = parseGospelReference(raw);
    if (!parsed) continue;

    // If a chapter map is supplied, verify the target chapter/verse exists.
    if (chaptersByKey) {
      const ch = chaptersByKey.get(makeChapterKey(parsed.bookId, parsed.startChapter));
      if (!ch) continue;
      const hasVerse = ch.verses.some(
        (v) =>
          v.verse >= parsed.ranges[0].startVerse &&
          v.verse <= Math.min(parsed.ranges[0].endVerse, ch.verses.length),
      );
      if (!hasVerse) continue;
    }

    // Avoid linking bare "Jan 6" only when it has no comma/chapter keyword? No, keep "Jan 6" when chapter exists!
    // Skip bare "Matouš 1" style when followed by nothing? Valid too as long as chapter exists.
    if (start > lastIndex) {
      segments.push({
        type: 'text',
        content: text.slice(lastIndex, start),
      });
    }

    segments.push({
      type: 'citation',
      content: raw,
      reference: parsed,
    });
    lastIndex = start + raw.length;
  }

  if (lastIndex < text.length) {
    segments.push({
      type: 'text',
      content: text.slice(lastIndex),
    });
  }

  return segments.length > 0 ? segments : [{ type: 'text', content: text }];
}

export function resolveParsedGospelReference(
  parsed: ParsedGospelReference,
  chaptersByKey: Map<string, BibleChapter>,
  relation: 'outgoing' | 'incoming' | 'parallel' = 'outgoing',
  relationLabel = 'Přímý odkaz',
  maxVerses = 8,
): ResolvedGospelReference | null {
  const startChapterObj = chaptersByKey.get(
    makeChapterKey(parsed.bookId, parsed.startChapter),
  );
  if (!startChapterObj) return null;

  const matchedVerses: ResolvedVerseSnippet[] = [];
  for (const range of parsed.ranges) {
    const chObj = chaptersByKey.get(makeChapterKey(parsed.bookId, range.chapter));
    if (!chObj) continue;
    for (const v of chObj.verses) {
      if (v.verse >= range.startVerse && v.verse <= range.endVerse) {
        matchedVerses.push({
          chapter: chObj.chapter,
          verse: v.verse,
          text: v.text,
        });
      }
    }
  }

  if (matchedVerses.length === 0) return null;

  const first = matchedVerses[0];
  const lastInStartChapter = matchedVerses
    .filter((v) => v.chapter === first.chapter)
    .at(-1);
  const startVerseObj =
    startChapterObj.verses.find((v) => v.verse === first.verse) ??
    startChapterObj.verses[0];
  const pericope =
    startChapterObj.pericopes.find((p) => p.id === startVerseObj.pericopeId) ??
    startChapterObj.pericopes[0];

  return {
    id: `${relation}-${parsed.bookId}-${first.chapter}-${first.verse}-${pericope.id}`,
    raw: parsed.raw,
    label: parsed.raw,
    bookId: parsed.bookId,
    bookName: startChapterObj.bookName,
    shortBook: parsed.shortBook,
    chapterNumber: first.chapter,
    startVerse: first.verse,
    endVerse: lastInStartChapter?.verse ?? first.verse,
    ranges: parsed.ranges,
    pericopeId: pericope.id,
    pericopeTitle: pericope.title,
    pericopeRangeLabel: pericope.rangeLabel,
    verses: matchedVerses.slice(0, maxVerses),
    totalMatchedVerses: matchedVerses.length,
    relation,
    relationLabel,
  };
}

function makeReferenceFromPericope(
  entry: {
    bookId: GospelBookId;
    bookName: string;
    shortBook: string;
    chapter: BibleChapter;
    pericope: BiblePericope;
    verses: BibleVerse[];
  },
  relation: 'incoming' | 'parallel',
  relationLabel: string,
  maxVerses = 8,
): ResolvedGospelReference {
  const firstVerse = entry.verses[0]?.verse ?? 1;
  const lastVerse = entry.verses.at(-1)?.verse ?? firstVerse;

  return {
    id: `${relation}-${entry.pericope.id}`,
    raw: entry.pericope.rangeLabel,
    label: entry.pericope.rangeLabel,
    bookId: entry.bookId,
    bookName: entry.bookName,
    shortBook: entry.shortBook,
    chapterNumber: entry.chapter.chapter,
    startVerse: firstVerse,
    endVerse: lastVerse,
    ranges: [
      {
        chapter: entry.chapter.chapter,
        startVerse: firstVerse,
        endVerse: lastVerse,
      },
    ],
    pericopeId: entry.pericope.id,
    pericopeTitle: entry.pericope.title,
    pericopeRangeLabel: entry.pericope.rangeLabel,
    verses: entry.verses.slice(0, maxVerses).map((v) => ({
      chapter: entry.chapter.chapter,
      verse: v.verse,
      text: v.text,
    })),
    totalMatchedVerses: entry.verses.length,
    relation,
    relationLabel,
  };
}

function compareResolvedRefs(
  a: ResolvedGospelReference,
  b: ResolvedGospelReference,
): number {
  const bookDiff =
    (GOSPEL_ORDER_INDEX[a.bookId] ?? 99) - (GOSPEL_ORDER_INDEX[b.bookId] ?? 99);
  if (bookDiff !== 0) return bookDiff;
  if (a.chapterNumber !== b.chapterNumber) {
    return a.chapterNumber - b.chapterNumber;
  }
  return a.startVerse - b.startVerse;
}

export function buildCrossReferenceIndex(
  chapters: BibleChapter[],
): CrossReferenceIndex {
  const chaptersByKey = new Map<string, BibleChapter>();
  const pericopesById = new Map<
    string,
    {
      bookId: GospelBookId;
      bookName: string;
      shortBook: string;
      chapter: BibleChapter;
      pericope: BiblePericope;
      verses: BibleVerse[];
    }
  >();

  for (const chapter of chapters) {
    chaptersByKey.set(makeChapterKey(chapter.bookId, chapter.chapter), chapter);
    const shortBook = getBookShortName(chapter.bookId);
    for (const pericope of chapter.pericopes) {
      const verses = chapter.verses.filter((v) => v.pericopeId === pericope.id);
      pericopesById.set(pericope.id, {
        bookId: chapter.bookId as GospelBookId,
        bookName: chapter.bookName,
        shortBook,
        chapter,
        pericope,
        verses,
      });
    }
  }

  const outgoingByPericopeId = new Map<string, ResolvedGospelReference[]>();
  const incomingByPericopeId = new Map<string, ResolvedGospelReference[]>();
  const incomingSourceSeen = new Map<string, Set<string>>();

  for (const [sourcePericopeId, sourceEntry] of pericopesById.entries()) {
    const outgoingList: ResolvedGospelReference[] = [];
    const seenOutgoingPericopes = new Set<string>();

    for (const rawRef of sourceEntry.pericope.crossReferences) {
      const parsed = parseGospelReference(rawRef);
      if (!parsed) continue;
      const resolved = resolveParsedGospelReference(
        parsed,
        chaptersByKey,
        'outgoing',
        'Přímý odkaz',
      );
      if (!resolved) continue;
      if (resolved.pericopeId === sourcePericopeId) continue;

      if (!seenOutgoingPericopes.has(resolved.pericopeId)) {
        seenOutgoingPericopes.add(resolved.pericopeId);
        outgoingList.push(resolved);
      }

      // Register incoming backlink from source -> every pericope touched by the parsed ranges
      const touchedPericopes = new Set<string>([resolved.pericopeId]);
      for (const range of parsed.ranges) {
        const chObj = chaptersByKey.get(makeChapterKey(parsed.bookId, range.chapter));
        if (!chObj) continue;
        for (const v of chObj.verses) {
          if (v.verse >= range.startVerse && v.verse <= range.endVerse) {
            touchedPericopes.add(v.pericopeId);
          }
        }
      }

      for (const targetPericopeId of touchedPericopes) {
        if (targetPericopeId === sourcePericopeId) continue;
        if (!incomingSourceSeen.has(targetPericopeId)) {
          incomingSourceSeen.set(targetPericopeId, new Set());
        }
        const seen = incomingSourceSeen.get(targetPericopeId)!;
        if (seen.has(sourcePericopeId)) continue;
        seen.add(sourcePericopeId);

        const list = incomingByPericopeId.get(targetPericopeId) ?? [];
        list.push(
          makeReferenceFromPericope(sourceEntry, 'incoming', 'Zpětný odkaz'),
        );
        incomingByPericopeId.set(targetPericopeId, list);
      }
    }

    outgoingByPericopeId.set(sourcePericopeId, outgoingList);
  }

  const incomingDegreeByPericopeId = new Map<string, number>();
  for (const [targetId, list] of incomingByPericopeId.entries()) {
    list.sort(compareResolvedRefs);
    incomingDegreeByPericopeId.set(targetId, list.length);
  }

  return {
    chaptersByKey,
    pericopesById,
    outgoingByPericopeId,
    incomingByPericopeId,
    incomingDegreeByPericopeId,
  };
}

/**
 * Returns a smart, deduplicated bundle of cross-references for a pericope:
 * 1) Explicit Gospel references from pericope.crossReferences (plus remaining OT/NT refs)
 * 2) Direct incoming backlinks from other Gospels/chapters pointing to this pericope
 * 3) Specific transitive synoptic parallels (2-hop via a non-hub shared pericope in another Gospel)
 */
export function getCrossReferencesForPericope(
  index: CrossReferenceIndex,
  pericope: BiblePericope,
): GospelCrossReferenceBundle {
  const otherScriptureRefs: string[] = [];
  for (const rawRef of pericope.crossReferences) {
    if (!parseGospelReference(rawRef)) {
      otherScriptureRefs.push(rawRef);
    }
  }

  const outgoingGospel = [
    ...(index.outgoingByPericopeId.get(pericope.id) ?? []),
  ].sort(compareResolvedRefs);

  const usedPericopeIds = new Set<string>([pericope.id]);
  for (const ref of outgoingGospel) {
    usedPericopeIds.add(ref.pericopeId);
  }

  const incomingBacklinks = (
    index.incomingByPericopeId.get(pericope.id) ?? []
  )
    .filter((ref) => !usedPericopeIds.has(ref.pericopeId))
    .sort(compareResolvedRefs);

  for (const ref of incomingBacklinks) {
    usedPericopeIds.add(ref.pericopeId);
  }

  // 2-hop synoptic parallels: only traverse neighbors that are specific (degree <= 5)
  // so generic anchor verses (like Jn 1,1 or Mt 16,18) never create noisy clusters.
  const currentEntry = index.pericopesById.get(pericope.id);
  const directNeighbors = [...outgoingGospel, ...incomingBacklinks].sort(
    (a, b) => {
      const aCross = a.bookId !== currentEntry?.bookId ? 0 : 1;
      const bCross = b.bookId !== currentEntry?.bookId ? 0 : 1;
      return aCross - bCross;
    },
  );
  const transitiveCandidates = new Map<string, ResolvedGospelReference>();

  for (const neighbor of directNeighbors) {
    const degree = index.incomingDegreeByPericopeId.get(neighbor.pericopeId) ?? 0;
    const neighborOutCount =
      (index.outgoingByPericopeId.get(neighbor.pericopeId) ?? []).length;
    if (degree > 5 || neighborOutCount > 6) continue;

    // Prefer cross-book parallels to keep noise low
    const secondHop = [
      ...(index.outgoingByPericopeId.get(neighbor.pericopeId) ?? []),
      ...(index.incomingByPericopeId.get(neighbor.pericopeId) ?? []),
    ];

    for (const candidate of secondHop) {
      if (usedPericopeIds.has(candidate.pericopeId)) continue;
      if (candidate.bookId === currentEntry?.bookId) continue;
      if (transitiveCandidates.has(candidate.pericopeId)) continue;

      const entry = index.pericopesById.get(candidate.pericopeId);
      if (!entry) continue;

      transitiveCandidates.set(
        candidate.pericopeId,
        makeReferenceFromPericope(
          entry,
          'parallel',
          `Paralela přes ${neighbor.shortBook} ${neighbor.chapterNumber},${neighbor.startVerse}`,
        ),
      );
    }
  }

  const transitiveParallels = [...transitiveCandidates.values()]
    .sort(compareResolvedRefs)
    .slice(0, 6);

  const allUniqueGospelRefs = [
    ...outgoingGospel,
    ...incomingBacklinks,
    ...transitiveParallels,
  ].sort(compareResolvedRefs);

  const booksRepresented = new Set<string>();
  if (currentEntry) {
    booksRepresented.add(currentEntry.bookId);
  }
  for (const ref of allUniqueGospelRefs) {
    booksRepresented.add(ref.bookId);
  }

  return {
    outgoingGospel,
    otherScriptureRefs,
    incomingBacklinks,
    transitiveParallels,
    allUniqueGospelRefs,
    parallelBooksCount: booksRepresented.size,
  };
}

export interface ParallelColumnData {
  bookId: GospelBookId;
  bookName: string;
  shortBook: string;
  chapterNumber: number;
  startVerse: number;
  pericopeId: string;
  pericopeTitle: string;
  rangeLabel: string;
  isCurrent: boolean;
  relationLabel: string;
  verses: BibleVerse[];
}

/**
 * Builds canonical side-by-side synoptic columns (Mt -> Mk -> Lk -> Jan)
 * for the currently viewed pericope plus its resolved parallels across the Gospels.
 */
export function buildSynopticColumns(
  index: CrossReferenceIndex,
  currentPericopeId: string,
  bundle: GospelCrossReferenceBundle,
): ParallelColumnData[] {
  const currentEntry = index.pericopesById.get(currentPericopeId);
  if (!currentEntry) return [];

  const columns: ParallelColumnData[] = [
    {
      bookId: currentEntry.bookId,
      bookName: currentEntry.bookName,
      shortBook: currentEntry.shortBook,
      chapterNumber: currentEntry.chapter.chapter,
      startVerse: currentEntry.verses[0]?.verse ?? 1,
      pericopeId: currentEntry.pericope.id,
      pericopeTitle: currentEntry.pericope.title,
      rangeLabel: currentEntry.pericope.rangeLabel,
      isCurrent: true,
      relationLabel: 'Aktuální oddíl',
      verses: currentEntry.verses,
    },
  ];

  // Keep the best single passage per other Gospel first, plus extra distinct passages in same book if any.
  const seenPericopes = new Set<string>([currentPericopeId]);
  const sorted = [...bundle.allUniqueGospelRefs].sort((a, b) => {
    const rank = (r: ResolvedGospelReference) =>
      r.relation === 'outgoing' ? 0 : r.relation === 'incoming' ? 1 : 2;
    const rd = rank(a) - rank(b);
    if (rd !== 0) return rd;
    return compareResolvedRefs(a, b);
  });

  const perBookCount = new Map<string, number>();
  perBookCount.set(currentEntry.bookId, 1);

  for (const ref of sorted) {
    if (seenPericopes.has(ref.pericopeId)) continue;
    // Cap at 1 extra passage per other Gospel for clean side-by-side readability (max 4 books, or 2 if same-book)
    if (ref.bookId === currentEntry.bookId) continue;
    if ((perBookCount.get(ref.bookId) ?? 0) >= 1) continue;

    const entry = index.pericopesById.get(ref.pericopeId);
    if (!entry) continue;

    seenPericopes.add(ref.pericopeId);
    perBookCount.set(ref.bookId, (perBookCount.get(ref.bookId) ?? 0) + 1);

    columns.push({
      bookId: entry.bookId,
      bookName: entry.bookName,
      shortBook: entry.shortBook,
      chapterNumber: entry.chapter.chapter,
      startVerse: entry.verses[0]?.verse ?? 1,
      pericopeId: entry.pericope.id,
      pericopeTitle: entry.pericope.title,
      rangeLabel: entry.pericope.rangeLabel,
      isCurrent: false,
      relationLabel: ref.relationLabel,
      verses: entry.verses,
    });
  }

  columns.sort(
    (a, b) =>
      (GOSPEL_ORDER_INDEX[a.bookId] ?? 99) -
      (GOSPEL_ORDER_INDEX[b.bookId] ?? 99),
  );

  return columns;
}
