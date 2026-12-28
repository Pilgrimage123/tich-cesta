import type {
  AiProviderId,
  BibleChapter,
  BibleDifficultPassage,
  BiblePericope,
  BibleVerse,
} from '../types/bible';

export function buildVerseKey(
  bookId: string,
  chapter: number,
  verse: number,
): string {
  return `${bookId}-${chapter}-${verse}`;
}

export function findPericopeForVerse(
  chapter: BibleChapter,
  verseNumber: number,
): BiblePericope {
  const verse = chapter.verses.find((v) => v.verse === verseNumber);
  if (verse) {
    const found = chapter.pericopes.find((p) => p.id === verse.pericopeId);
    if (found) return found;
  }
  return chapter.pericopes[0];
}

export function getDifficultPassageRanges(
  dp: BibleDifficultPassage,
): Array<{ start: number; end: number }> {
  if (dp.verseRanges && dp.verseRanges.length > 0) {
    return dp.verseRanges;
  }
  return [{ start: dp.verseStart, end: dp.verseEnd }];
}

export function isVerseInDifficultPassage(
  dp: BibleDifficultPassage,
  verseNumber: number,
): boolean {
  return getDifficultPassageRanges(dp).some(
    (range) => verseNumber >= range.start && verseNumber <= range.end,
  );
}

export function findDifficultPassageForVerse(
  chapter: BibleChapter,
  verseNumber: number,
): BibleDifficultPassage | null {
  return (
    chapter.difficultPassages.find((dp) =>
      isVerseInDifficultPassage(dp, verseNumber),
    ) ?? null
  );
}

export function findDifficultPassageStartingAtVerse(
  chapter: BibleChapter,
  verseNumber: number,
): BibleDifficultPassage | null {
  return (
    chapter.difficultPassages.find((dp) =>
      getDifficultPassageRanges(dp).some(
        (range) => range.start === verseNumber,
      ),
    ) ?? null
  );
}

export function findDifficultPassagesInPericope(
  chapter: BibleChapter,
  pericopeId: string,
): BibleDifficultPassage[] {
  const pericopeVerses = chapter.verses
    .filter((v) => v.pericopeId === pericopeId)
    .map((v) => v.verse);

  return chapter.difficultPassages.filter(
    (dp) =>
      dp.pericopeId === pericopeId ||
      pericopeVerses.some((verseNumber) =>
        isVerseInDifficultPassage(dp, verseNumber),
      ),
  );
}

export function getBookShortName(bookId: string): string {
  if (bookId === 'mt') return 'Mt';
  if (bookId === 'mk') return 'Mk';
  if (bookId === 'lk') return 'Lk';
  if (bookId === 'jn') return 'Jan';
  return bookId;
}

export interface DifficultPassageIndexItem {
  bookId: string;
  bookName: string;
  chapterNumber: number;
  chapterTitle: string;
  passage: BibleDifficultPassage;
}

export function listAllDifficultPassages(
  chapters: BibleChapter[],
): DifficultPassageIndexItem[] {
  const items: DifficultPassageIndexItem[] = [];
  for (const chapter of chapters) {
    for (const passage of chapter.difficultPassages) {
      items.push({
        bookId: chapter.bookId,
        bookName: chapter.bookName,
        chapterNumber: chapter.chapter,
        chapterTitle: chapter.title,
        passage,
      });
    }
  }
  return items;
}

export interface BiblePromptInput {
  chapter: BibleChapter;
  verse: BibleVerse;
  pericope: BiblePericope;
  userQuestion?: string;
}

export function formatVerseQuote(text: string): string {
  const trimmed = text.trim();
  const openCount = (trimmed.match(/„/g) || []).length;
  const closeCount = (trimmed.match(/“/g) || []).length;

  if (
    trimmed.startsWith('„') &&
    trimmed.endsWith('“') &&
    openCount === 1 &&
    closeCount === 1
  ) {
    return trimmed;
  }

  if (trimmed.startsWith('„') && openCount > closeCount) {
    return `${trimmed}“`;
  }

  if (trimmed.endsWith('“') && closeCount > openCount) {
    return `„${trimmed}`;
  }

  const withInnerSingleQuotes = trimmed.replace(/„/g, '‚').replace(/“/g, '‘');
  return `„${withInnerSingleQuotes}“`;
}

export function buildBibleAiPrompt({
  chapter,
  verse,
  pericope,
  userQuestion,
}: BiblePromptInput): string {
  const trimmedQuestion = userQuestion?.trim();
  const baseLines = [
    `Prosím o klidný a věrný katolický výklad biblického úryvku pro osobní rozjímání:`,
    ``,
    `Úryvek: ${chapter.bookName} ${chapter.chapter},${verse.verse} (${pericope.rangeLabel} – ${pericope.title})`,
    `Překlad: ${chapter.translationName}`,
    `Text verše: ${formatVerseQuote(verse.text)}`,
    ``,
    trimmedQuestion
      ? `Moje konkrétní otázka: ${trimmedQuestion}`
      : `Prosím rozveď: 1) historický a biblický kontext pasáže, 2) souvislost s katolickou tradicí a liturgií (bez smyšlených citací), 3) jeden tichý krok pro dnešní den (Lectio Divina).`,
  ];

  return baseLines.join('\n');
}

export function buildAiProviderUrl(
  provider: AiProviderId,
  prompt: string,
): string {
  const encoded = encodeURIComponent(prompt);
  if (provider === 'chatgpt') {
    return `https://chatgpt.com/?q=${encoded}`;
  }
  return `https://gemini.google.com/app?q=${encoded}`;
}

export interface SavedVerseItem {
  key: string;
  bookId: string;
  bookName: string;
  citation: string;
  chapterNumber: number;
  verseNumber: number;
  text: string;
  pericopeTitle: string;
}

export function resolveSavedVerses(
  chapters: BibleChapter[],
  savedKeys: string[],
): SavedVerseItem[] {
  const keySet = new Set(savedKeys);
  const items: SavedVerseItem[] = [];

  for (const chapter of chapters) {
    const shortBook = getBookShortName(chapter.bookId);
    for (const verse of chapter.verses) {
      const key = buildVerseKey(chapter.bookId, chapter.chapter, verse.verse);
      if (!keySet.has(key)) continue;
      const pericope = findPericopeForVerse(chapter, verse.verse);
      items.push({
        key,
        bookId: chapter.bookId,
        bookName: chapter.bookName,
        citation: `${shortBook} ${chapter.chapter},${verse.verse}`,
        chapterNumber: chapter.chapter,
        verseNumber: verse.verse,
        text: verse.text,
        pericopeTitle: pericope.title,
      });
    }
  }

  return items;
}
