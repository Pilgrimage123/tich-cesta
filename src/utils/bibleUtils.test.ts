import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_GOSPEL_CHAPTERS, GOSPEL_BOOKS } from '../data/gospelsData';
import { JOHN_CHAPTERS } from '../data/johnBibleData';
import { LUKE_CHAPTERS } from '../data/lukeBibleData';
import { MARK_CHAPTERS } from '../data/markBibleData';
import { MATTHEW_CHAPTERS } from '../data/matthewBibleData';
import {
  buildAiProviderUrl,
  buildBibleAiPrompt,
  buildVerseKey,
  findDifficultPassageForVerse,
  findDifficultPassageStartingAtVerse,
  findDifficultPassagesInPericope,
  findPericopeForVerse,
  formatVerseQuote,
  getBookShortName,
  getDifficultPassageRanges,
  isVerseInDifficultPassage,
  listAllDifficultPassages,
  resolveSavedVerses,
} from './bibleUtils';

const EXPECTED_MATTHEW_COUNTS = [
  25, 23, 17, 25, 48, 34, 29, 34, 38, 42, 30, 50, 58, 36, 39, 28, 27, 35, 30, 34,
  46, 46, 39, 51, 46, 75, 66, 20,
];

const EXPECTED_MARK_COUNTS = [
  45, 28, 35, 41, 43, 56, 37, 39, 49, 52, 33, 44, 37, 72, 47, 20,
];

const EXPECTED_LUKE_COUNTS = [
  80, 52, 38, 44, 39, 49, 50, 56, 62, 42, 54, 59, 35, 35, 32, 31, 37, 43, 48, 47,
  38, 71, 56, 53,
];

const EXPECTED_JOHN_COUNTS = [
  51, 25, 36, 54, 47, 72, 53, 59, 41, 42, 57, 50, 38, 31, 27, 33, 26, 40, 42, 31,
  25,
];

test('formatVerseQuote avoids double wrapping verses already enclosed in or bordering quotes', () => {
  assert.equal(formatVerseQuote('„Chci, buď čist.“'), '„Chci, buď čist.“');
  assert.equal(formatVerseQuote('Počátek evangelia'), '„Počátek evangelia“');
  assert.equal(
    formatVerseQuote('„Běda vám, zákonici a fariseové.'),
    '„Běda vám, zákonici a fariseové.“',
  );
  assert.equal(
    formatVerseQuote('on však bude vás křtíti Duchem svatým.“'),
    '„on však bude vás křtíti Duchem svatým.“',
  );

  for (const ch of ALL_GOSPEL_CHAPTERS) {
    for (const v of ch.verses) {
      const quoted = formatVerseQuote(v.text);
      assert.equal(
        quoted.includes('„„') || quoted.includes('““'),
        false,
        `Doubled quotes in ${ch.bookId} ${ch.chapter},${v.verse}: ${quoted}`,
      );
    }
  }
});

test('GOSPEL_BOOKS contains all four Gospels (89 ch, 3780 v total)', () => {
  assert.equal(GOSPEL_BOOKS.length, 4);
  assert.equal(MATTHEW_CHAPTERS.length, 28);
  assert.equal(MARK_CHAPTERS.length, 16);
  assert.equal(LUKE_CHAPTERS.length, 24);
  assert.equal(JOHN_CHAPTERS.length, 21);
  assert.equal(ALL_GOSPEL_CHAPTERS.length, 89);

  MATTHEW_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.bookId, 'mt');
    assert.equal(ch.chapter, idx + 1);
    assert.equal(
      ch.verses.length,
      EXPECTED_MATTHEW_COUNTS[idx],
      `Mt ${idx + 1} verse count mismatch`,
    );
  });

  MARK_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.bookId, 'mk');
    assert.equal(ch.chapter, idx + 1);
    assert.equal(
      ch.verses.length,
      EXPECTED_MARK_COUNTS[idx],
      `Mk ${idx + 1} verse count mismatch`,
    );
  });

  LUKE_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.bookId, 'lk');
    assert.equal(ch.chapter, idx + 1);
    assert.equal(
      ch.verses.length,
      EXPECTED_LUKE_COUNTS[idx],
      `Lk ${idx + 1} verse count mismatch`,
    );
  });

  JOHN_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.bookId, 'jn');
    assert.equal(ch.chapter, idx + 1);
    assert.equal(
      ch.verses.length,
      EXPECTED_JOHN_COUNTS[idx],
      `Jn ${idx + 1} verse count mismatch`,
    );
  });

  const mtTotal = MATTHEW_CHAPTERS.reduce((acc, ch) => acc + ch.verses.length, 0);
  const mkTotal = MARK_CHAPTERS.reduce((acc, ch) => acc + ch.verses.length, 0);
  const lkTotal = LUKE_CHAPTERS.reduce((acc, ch) => acc + ch.verses.length, 0);
  const jnTotal = JOHN_CHAPTERS.reduce((acc, ch) => acc + ch.verses.length, 0);
  assert.equal(mtTotal, 1071);
  assert.equal(mkTotal, 678);
  assert.equal(lkTotal, 1151);
  assert.equal(jnTotal, 880);
  assert.equal(mtTotal + mkTotal + lkTotal + jnTotal, 3780);
});

test('every verse across all 89 chapters is sequential, clean of digits/artifacts, and maps to a valid pericope', () => {
  for (const chapter of ALL_GOSPEL_CHAPTERS) {
    assert.ok(chapter.pericopes.length >= 1, `${chapter.id} needs pericopes`);
    const pericopeIds = new Set(chapter.pericopes.map((p) => p.id));
    let previousText = '';

    chapter.verses.forEach((verse, idx) => {
      assert.equal(
        verse.verse,
        idx + 1,
        `${chapter.id} verse numbering broken at ${idx + 1}`,
      );
      assert.equal(
        pericopeIds.has(verse.pericopeId),
        true,
        `${chapter.id}:${verse.verse} references unknown pericope ${verse.pericopeId}`,
      );
      const pericope = findPericopeForVerse(chapter, verse.verse);
      assert.equal(pericope.id, verse.pericopeId);

      assert.equal(
        /\d/.test(verse.text),
        false,
        `${chapter.id}:${verse.verse} contains unexpected digit: "${verse.text}"`,
      );
      assert.equal(
        /[*°®^\\/<>|=~@#$%&+]/.test(verse.text),
        false,
        `${chapter.id}:${verse.verse} contains residual OCR symbol: "${verse.text}"`,
      );
      assert.equal(
        verse.text.trim().length > 0,
        true,
        `${chapter.id}:${verse.verse} is empty`,
      );
      assert.notEqual(
        verse.text.trim(),
        previousText,
        `${chapter.id}:${verse.verse} duplicates preceding verse`,
      );
      previousText = verse.text.trim();
    });

    for (const p of chapter.pericopes) {
      assert.ok(p.title.trim().length > 3);
      assert.ok(p.summary.trim().length > 10);
      assert.ok(p.context.trim().length > 20);
      assert.ok(p.catholicTradition.trim().length > 20);
      assert.ok(p.lectioDivinaQuestion.trim().length > 10);
      assert.ok(p.prayerImpulse.trim().length > 10);
      assert.ok(p.crossReferences.length >= 1);
    }
  }
});

test('findPericopeForVerse resolves Mk 2,5 and Mt 5,3 accurately', () => {
  const mk2 = MARK_CHAPTERS[1];
  const mkPericope = findPericopeForVerse(mk2, 5);
  assert.equal(mkPericope.id, 'mk-2-1-12');
  assert.equal(mkPericope.rangeLabel, 'Mk 2,1–12');

  const mt5 = MATTHEW_CHAPTERS[4];
  const mtPericope = findPericopeForVerse(mt5, 3);
  assert.equal(mtPericope.id, 'mt-5-1-16');
  assert.equal(mtPericope.rangeLabel, 'Mt 5,1–16');
});

test('every difficult passage across all four Gospels has valid bounds, pericope, and depth', () => {
  const mtDifficult = listAllDifficultPassages(MATTHEW_CHAPTERS);
  const mkDifficult = listAllDifficultPassages(MARK_CHAPTERS);
  const lkDifficult = listAllDifficultPassages(LUKE_CHAPTERS);
  const jnDifficult = listAllDifficultPassages(JOHN_CHAPTERS);
  assert.equal(mtDifficult.length, 32);
  assert.equal(mkDifficult.length, 30);
  assert.equal(lkDifficult.length, 19);
  assert.equal(jnDifficult.length, 15);

  for (const chapter of ALL_GOSPEL_CHAPTERS) {
    const maxVerse = chapter.verses.length;
    const pericopeIds = new Set(chapter.pericopes.map((p) => p.id));
    for (const dp of chapter.difficultPassages) {
      assert.equal(
        dp.verseStart >= 1 && dp.verseStart <= dp.verseEnd,
        true,
        `${dp.id} invalid bounds`,
      );
      assert.equal(dp.verseEnd <= maxVerse, true, `${dp.id} exceeds chapter`);
      assert.equal(
        pericopeIds.has(dp.pericopeId),
        true,
        `${dp.id} missing pericope`,
      );

      const ranges = getDifficultPassageRanges(dp);
      assert.ok(ranges.length >= 1, `${dp.id} needs >=1 range`);
      for (const range of ranges) {
        assert.ok(
          range.start >= dp.verseStart &&
            range.start <= range.end &&
            range.end <= dp.verseEnd,
          `${dp.id} sub-range ${range.start}-${range.end} out of bounds`,
        );
      }

      const primaryPericopeVerses = chapter.verses
        .filter((v) => v.pericopeId === dp.pericopeId)
        .map((v) => v.verse);
      assert.equal(
        primaryPericopeVerses.some((v) => isVerseInDifficultPassage(dp, v)),
        true,
        `${dp.id} does not intersect its primary pericope ${dp.pericopeId}`,
      );

      assert.equal(dp.paragraphs.length >= 2, true, `${dp.id} needs >=2 paragraphs`);
      assert.equal(dp.keyTakeaway.length > 20, true, `${dp.id} short takeaway`);
    }
  }
});

test('findDifficultPassageForVerse matches verse ranges, disjoint ranges, and cross-pericope spans', () => {
  const ch1 = MARK_CHAPTERS[0];
  const ch2 = MARK_CHAPTERS[1];
  const mk16 = MARK_CHAPTERS[15];

  const isaias = findDifficultPassageForVerse(ch1, 2);
  assert.ok(isaias);
  assert.equal(isaias.id, 'mk-1-diff-isaias');
  assert.equal(findDifficultPassageStartingAtVerse(ch1, 1)?.id, 'mk-1-diff-isaias');
  assert.equal(findDifficultPassageStartingAtVerse(ch1, 2), null);
  assert.equal(findDifficultPassageForVerse(ch1, 6), null);

  // Disjoint verseRanges on Mk 1,24-25 and 1,34 (skips Mk 1,26-33)
  assert.equal(findDifficultPassageForVerse(ch1, 24)?.id, 'mk-1-diff-tajemstvi');
  assert.equal(findDifficultPassageForVerse(ch1, 25)?.id, 'mk-1-diff-tajemstvi');
  assert.equal(findDifficultPassageForVerse(ch1, 29), null);
  assert.equal(findDifficultPassageForVerse(ch1, 33), null);
  assert.equal(findDifficultPassageForVerse(ch1, 34)?.id, 'mk-1-diff-tajemstvi');
  assert.equal(findDifficultPassageStartingAtVerse(ch1, 24)?.id, 'mk-1-diff-tajemstvi');
  assert.equal(findDifficultPassageStartingAtVerse(ch1, 34)?.id, 'mk-1-diff-tajemstvi');

  const abiatar = findDifficultPassageForVerse(ch2, 26);
  assert.ok(abiatar);
  assert.equal(abiatar.id, 'mk-2-diff-abiatar');

  const inSabbath = findDifficultPassagesInPericope(ch2, 'mk-2-23-28');
  assert.equal(inSabbath.length, 1);
  assert.equal(inSabbath[0].id, 'mk-2-diff-abiatar');

  // Split Mt 12 difficult passages belong cleanly to their respective pericopes
  const mt12 = MATTHEW_CHAPTERS[11];
  assert.equal(findDifficultPassageForVerse(mt12, 31)?.id, 'mt-12-diff-duch');
  assert.equal(findDifficultPassageForVerse(mt12, 32)?.id, 'mt-12-diff-duch');
  assert.equal(findDifficultPassageForVerse(mt12, 35), null);
  assert.equal(findDifficultPassageForVerse(mt12, 38)?.id, 'mt-12-diff-jonas');
  assert.equal(findDifficultPassageForVerse(mt12, 40)?.id, 'mt-12-diff-jonas');
  assert.deepEqual(
    findDifficultPassagesInPericope(mt12, 'mt-12-22-37').map((d) => d.id),
    ['mt-12-diff-duch'],
  );
  assert.deepEqual(
    findDifficultPassagesInPericope(mt12, 'mt-12-38-50').map((d) => d.id),
    ['mt-12-diff-jonas'],
  );

  // Cross-pericope Mk 16,8-20 surfaces in both pericopes
  assert.deepEqual(
    findDifficultPassagesInPericope(mk16, 'mk-16-1-8').map((d) => d.id),
    ['mk-16-diff-zaver'],
  );
  assert.deepEqual(
    findDifficultPassagesInPericope(mk16, 'mk-16-9-20').map((d) => d.id),
    ['mk-16-diff-zaver'],
  );

  const mt27 = MATTHEW_CHAPTERS[26];
  const bloodPassage = findDifficultPassageForVerse(mt27, 25);
  assert.ok(bloodPassage);
  assert.match(bloodPassage.questionTitle, /krev jeho na nás/i);
});

test('buildBibleAiPrompt includes citation, translation, verse text, and optional custom question', () => {
  const mt5 = MATTHEW_CHAPTERS[4];
  const verse = mt5.verses[2];
  const pericope = findPericopeForVerse(mt5, 3);

  const defaultPrompt = buildBibleAiPrompt({ chapter: mt5, verse, pericope });
  assert.match(defaultPrompt, /Matouš 5,3/);
  assert.match(defaultPrompt, /Blahoslaveni chudí duchem/);
  assert.match(defaultPrompt, /Sýkory/);

  const customPrompt = buildBibleAiPrompt({
    chapter: mt5,
    verse,
    pericope,
    userQuestion: 'Co znamená být chudý duchem?',
  });
  assert.match(customPrompt, /Moje konkrétní otázka: Co znamená být chudý duchem/);
});

test('buildAiProviderUrl creates safe https URLs with encoded prompt', () => {
  const urlGemini = buildAiProviderUrl('gemini', 'Ahoj Mk 1,1');
  const urlChatGpt = buildAiProviderUrl('chatgpt', 'Ahoj Mt 5,3');
  assert.equal(urlGemini.startsWith('https://gemini.google.com/'), true);
  assert.equal(urlChatGpt.startsWith('https://chatgpt.com/'), true);
  assert.equal(urlGemini.includes('Ahoj%20Mk%201%2C1'), true);
});

test('resolveSavedVerses formats book-specific citations in canonical order across all four Gospels', () => {
  assert.equal(getBookShortName('mt'), 'Mt');
  assert.equal(getBookShortName('mk'), 'Mk');
  assert.equal(getBookShortName('lk'), 'Lk');
  assert.equal(getBookShortName('jn'), 'Jan');

  const keys = [
    buildVerseKey('jn', 1, 14),
    buildVerseKey('mk', 2, 27),
    buildVerseKey('lk', 15, 20),
    buildVerseKey('mt', 5, 3),
    buildVerseKey('mk', 1, 15),
    buildVerseKey('lk', 2, 14),
    buildVerseKey('mt', 1, 23),
    buildVerseKey('jn', 21, 17),
  ];
  const saved = resolveSavedVerses(ALL_GOSPEL_CHAPTERS, keys);
  assert.equal(saved.length, 8);
  assert.equal(saved[0].citation, 'Mt 1,23');
  assert.equal(saved[0].bookId, 'mt');
  assert.equal(saved[1].citation, 'Mt 5,3');
  assert.equal(saved[2].citation, 'Mk 1,15');
  assert.equal(saved[2].bookId, 'mk');
  assert.equal(saved[3].citation, 'Mk 2,27');
  assert.equal(saved[4].citation, 'Lk 2,14');
  assert.equal(saved[4].bookId, 'lk');
  assert.equal(saved[5].citation, 'Lk 15,20');
  assert.equal(saved[6].citation, 'Jan 1,14');
  assert.equal(saved[6].bookId, 'jn');
  assert.equal(saved[7].citation, 'Jan 21,17');
});
