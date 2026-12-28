import type { BibleChapter } from '../types/bible';
import {
  MATTHEW_BOOK_TITLE,
  MATTHEW_CHAPTERS_1_TO_7,
  MATTHEW_TRANSLATION_NAME,
  MATTHEW_TRANSLATION_NOTE,
} from './matthew/chapters1to7';
import { MATTHEW_CHAPTERS_8_TO_14 } from './matthew/chapters8to14';
import { MATTHEW_CHAPTERS_15_TO_21 } from './matthew/chapters15to21';
import { MATTHEW_CHAPTERS_22_TO_28 } from './matthew/chapters22to28';

export {
  MATTHEW_BOOK_TITLE,
  MATTHEW_TRANSLATION_NAME,
  MATTHEW_TRANSLATION_NOTE,
};

export const MATTHEW_CHAPTERS: BibleChapter[] = [
  ...MATTHEW_CHAPTERS_1_TO_7,
  ...MATTHEW_CHAPTERS_8_TO_14,
  ...MATTHEW_CHAPTERS_15_TO_21,
  ...MATTHEW_CHAPTERS_22_TO_28,
];
