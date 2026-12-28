import type { BibleChapter } from '../types/bible';
import {
  MARK_CHAPTERS_1_TO_2,
  MARK_TRANSLATION_NAME,
  MARK_TRANSLATION_NOTE,
} from './mark/chapters1to2';
import { MARK_CHAPTERS_3_TO_8 } from './mark/chapters3to8';
import { MARK_CHAPTERS_9_TO_16 } from './mark/chapters9to16';

export const MARK_BOOK_TITLE = 'Evangelium podle sv. Marka';
export { MARK_TRANSLATION_NAME, MARK_TRANSLATION_NOTE };

export const MARK_CHAPTERS: BibleChapter[] = [
  ...MARK_CHAPTERS_1_TO_2,
  ...MARK_CHAPTERS_3_TO_8,
  ...MARK_CHAPTERS_9_TO_16,
];
