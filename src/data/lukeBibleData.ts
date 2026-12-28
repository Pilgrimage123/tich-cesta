import type { BibleChapter } from '../types/bible';
import {
  LUKE_BOOK_TITLE,
  LUKE_CHAPTERS_1_TO_6,
  LUKE_TRANSLATION_NAME,
  LUKE_TRANSLATION_NOTE,
} from './luke/chapters1to6';
import { LUKE_CHAPTERS_7_TO_12 } from './luke/chapters7to12';
import { LUKE_CHAPTERS_13_TO_18 } from './luke/chapters13to18';
import { LUKE_CHAPTERS_19_TO_24 } from './luke/chapters19to24';

export {
  LUKE_BOOK_TITLE,
  LUKE_TRANSLATION_NAME,
  LUKE_TRANSLATION_NOTE,
};

export const LUKE_CHAPTERS: BibleChapter[] = [
  ...LUKE_CHAPTERS_1_TO_6,
  ...LUKE_CHAPTERS_7_TO_12,
  ...LUKE_CHAPTERS_13_TO_18,
  ...LUKE_CHAPTERS_19_TO_24,
];
