import type { BibleChapter } from '../types/bible';
import {
  JOHN_BOOK_TITLE,
  JOHN_CHAPTERS_1_TO_6,
  JOHN_TRANSLATION_NAME,
  JOHN_TRANSLATION_NOTE,
} from './john/chapters1to6';
import { JOHN_CHAPTERS_7_TO_12 } from './john/chapters7to12';
import { JOHN_CHAPTERS_13_TO_21 } from './john/chapters13to21';

export {
  JOHN_BOOK_TITLE,
  JOHN_TRANSLATION_NAME,
  JOHN_TRANSLATION_NOTE,
};

export const JOHN_CHAPTERS: BibleChapter[] = [
  ...JOHN_CHAPTERS_1_TO_6,
  ...JOHN_CHAPTERS_7_TO_12,
  ...JOHN_CHAPTERS_13_TO_21,
];
