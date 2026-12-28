import type { BibleBook, BibleChapter } from '../types/bible';
import {
  MATTHEW_BOOK_TITLE,
  MATTHEW_CHAPTERS,
  MATTHEW_TRANSLATION_NAME,
  MATTHEW_TRANSLATION_NOTE,
} from './matthewBibleData';
import {
  MARK_BOOK_TITLE,
  MARK_CHAPTERS,
  MARK_TRANSLATION_NAME,
  MARK_TRANSLATION_NOTE,
} from './markBibleData';
import {
  LUKE_BOOK_TITLE,
  LUKE_CHAPTERS,
  LUKE_TRANSLATION_NAME,
  LUKE_TRANSLATION_NOTE,
} from './lukeBibleData';
import {
  JOHN_BOOK_TITLE,
  JOHN_CHAPTERS,
  JOHN_TRANSLATION_NAME,
  JOHN_TRANSLATION_NOTE,
} from './johnBibleData';

export const GOSPEL_BOOKS: BibleBook[] = [
  {
    id: 'mt',
    shortName: 'Mt',
    name: 'Matouš',
    fullTitle: MATTHEW_BOOK_TITLE,
    translationName: MATTHEW_TRANSLATION_NAME,
    translationNote: MATTHEW_TRANSLATION_NOTE,
    chapters: MATTHEW_CHAPTERS,
  },
  {
    id: 'mk',
    shortName: 'Mk',
    name: 'Marek',
    fullTitle: MARK_BOOK_TITLE,
    translationName: MARK_TRANSLATION_NAME,
    translationNote: MARK_TRANSLATION_NOTE,
    chapters: MARK_CHAPTERS,
  },
  {
    id: 'lk',
    shortName: 'Lk',
    name: 'Lukáš',
    fullTitle: LUKE_BOOK_TITLE,
    translationName: LUKE_TRANSLATION_NAME,
    translationNote: LUKE_TRANSLATION_NOTE,
    chapters: LUKE_CHAPTERS,
  },
  {
    id: 'jn',
    shortName: 'Jan',
    name: 'Jan',
    fullTitle: JOHN_BOOK_TITLE,
    translationName: JOHN_TRANSLATION_NAME,
    translationNote: JOHN_TRANSLATION_NOTE,
    chapters: JOHN_CHAPTERS,
  },
];

export const ALL_GOSPEL_CHAPTERS: BibleChapter[] = GOSPEL_BOOKS.flatMap(
  (book) => book.chapters,
);
