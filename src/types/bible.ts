export interface BibleVerse {
  verse: number;
  text: string;
  pericopeId: string;
  footnote?: string;
}

export interface BiblePericope {
  id: string;
  rangeLabel: string;
  title: string;
  summary: string;
  context: string;
  catholicTradition: string;
  lectioDivinaQuestion: string;
  prayerImpulse: string;
  crossReferences: string[];
}

export interface BibleDifficultPassage {
  id: string;
  pericopeId: string;
  verseStart: number;
  verseEnd: number;
  verseRanges?: Array<{ start: number; end: number }>;
  rangeLabel: string;
  questionTitle: string;
  shortHint: string;
  paragraphs: string[];
  keyTakeaway: string;
}

export interface BibleChapter {
  id: string;
  bookId: string;
  bookName: string;
  chapter: number;
  title: string;
  subtitle: string;
  translationName: string;
  translationNote: string;
  pericopes: BiblePericope[];
  difficultPassages: BibleDifficultPassage[];
  verses: BibleVerse[];
}

export interface BibleBook {
  id: string;
  shortName: string;
  name: string;
  fullTitle: string;
  translationName: string;
  translationNote: string;
  chapters: BibleChapter[];
}

export type AiProviderId = 'gemini' | 'chatgpt';

