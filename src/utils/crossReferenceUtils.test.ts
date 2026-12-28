import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_GOSPEL_CHAPTERS, GOSPEL_BOOKS } from '../data/gospelsData';
import {
  buildCrossReferenceIndex,
  buildSynopticColumns,
  getCrossReferencesForPericope,
  parseGospelReference,
  resolveParsedGospelReference,
  tokenizeInlineGospelCitations,
} from './crossReferenceUtils';

test('parseGospelReference handles single, range, disjoint, cross-chapter, and chapter-only formats', () => {
  const single = parseGospelReference('Lk 17,6');
  assert.ok(single);
  assert.equal(single.bookId, 'lk');
  assert.equal(single.startChapter, 17);
  assert.equal(single.startVerse, 6);
  assert.deepEqual(single.ranges, [{ chapter: 17, startVerse: 6, endVerse: 6 }]);

  const range = parseGospelReference('Jan 21,15–17');
  assert.ok(range);
  assert.equal(range.bookId, 'jn');
  assert.deepEqual(range.ranges, [{ chapter: 21, startVerse: 15, endVerse: 17 }]);

  const disjoint = parseGospelReference('Lk 6,31.37–42');
  assert.ok(disjoint);
  assert.deepEqual(disjoint.ranges, [
    { chapter: 6, startVerse: 31, endVerse: 31 },
    { chapter: 6, startVerse: 37, endVerse: 42 },
  ]);

  const crossChapter = parseGospelReference('Mk 4,35–5,20');
  assert.ok(crossChapter);
  assert.equal(crossChapter.ranges.length, 2);
  assert.deepEqual(crossChapter.ranges[0], {
    chapter: 4,
    startVerse: 35,
    endVerse: 999,
  });
  assert.deepEqual(crossChapter.ranges[1], {
    chapter: 5,
    startVerse: 1,
    endVerse: 20,
  });

  assert.equal(parseGospelReference('Iz 53,4'), null);
  assert.equal(parseGospelReference('1 Kor 11,23'), null);
  assert.equal(parseGospelReference('1 Jan 1,1'), null);
});

test('every Gospel cross-reference across all 4 books resolves cleanly against ALL_GOSPEL_CHAPTERS', () => {
  const index = buildCrossReferenceIndex(ALL_GOSPEL_CHAPTERS);
  let checked = 0;

  for (const chapter of ALL_GOSPEL_CHAPTERS) {
    for (const pericope of chapter.pericopes) {
      for (const rawRef of pericope.crossReferences) {
        const parsed = parseGospelReference(rawRef);
        if (!parsed) continue;
        checked++;
        const resolved = resolveParsedGospelReference(
          parsed,
          index.chaptersByKey,
        );
        assert.ok(
          resolved,
          `Failed to resolve "${rawRef}" in ${pericope.id}`,
        );
        assert.ok(
          resolved.verses.length > 0,
          `Resolved "${rawRef}" in ${pericope.id} had 0 verses`,
        );
      }
    }
  }

  assert.ok(
    checked >= 450,
    `Expected >= 450 resolved Gospel references, got ${checked}`,
  );
});

test('tokenizeInlineGospelCitations links Gospel mentions without linking numbered epistles', () => {
  const index = buildCrossReferenceIndex(ALL_GOSPEL_CHAPTERS);
  const sample =
    'Spolu s Mt 16,18 a Lk 22,32 srov. Jan 19,25–27 i 1 Jan 1,1–3.';
  const segments = tokenizeInlineGospelCitations(sample, index.chaptersByKey);
  const citations = segments
    .filter((s) => s.type === 'citation')
    .map((s) => s.content);

  assert.deepEqual(citations, ['Mt 16,18', 'Lk 22,32', 'Jan 19,25–27']);
});

test('bidirectional backlinks and synoptic columns connect all 4 Gospels smartly', () => {
  const index = buildCrossReferenceIndex(ALL_GOSPEL_CHAPTERS);

  // Mt 16,13-20 (Petrovo vyznání) links across Mk, Lk, Jan
  const mt16 = ALL_GOSPEL_CHAPTERS.find(
    (c) => c.bookId === 'mt' && c.chapter === 16,
  )!;
  const mt16Verse18 = mt16.verses.find((v) => v.verse === 18)!;
  const mt16Pericope = mt16.pericopes.find(
    (p) => p.id === mt16Verse18.pericopeId,
  )!;
  const mtBundle = getCrossReferencesForPericope(index, mt16Pericope);
  assert.ok(mtBundle.outgoingGospel.some((r) => r.bookId === 'mk'));
  assert.ok(mtBundle.outgoingGospel.some((r) => r.bookId === 'lk'));
  assert.ok(mtBundle.outgoingGospel.some((r) => r.bookId === 'jn'));
  assert.equal(mtBundle.parallelBooksCount, 4);

  const columns = buildSynopticColumns(index, mt16Pericope.id, mtBundle);
  assert.deepEqual(
    columns.map((c) => c.bookId),
    ['mt', 'mk', 'lk', 'jn'],
  );
  assert.equal(columns[0].isCurrent, true);

  // Backlink check: Mk 8,27-38 should discover Mt 16,13-20 even if incoming
  const mk8 = ALL_GOSPEL_CHAPTERS.find(
    (c) => c.bookId === 'mk' && c.chapter === 8,
  )!;
  const mk8Verse27 = mk8.verses.find((v) => v.verse === 27)!;
  const mk8Pericope = mk8.pericopes.find(
    (p) => p.id === mk8Verse27.pericopeId,
  )!;
  const mkBundle = getCrossReferencesForPericope(index, mk8Pericope);
  assert.ok(
    mkBundle.allUniqueGospelRefs.some((r) => r.bookId === 'mt'),
    'Mk 8,27 should connect back to Mt 16',
  );
  assert.ok(
    mkBundle.allUniqueGospelRefs.some((r) => r.bookId === 'lk'),
    'Mk 8,27 should connect to Lk 9',
  );

  // Verify canonical ordering of books matches GOSPEL_BOOKS
  assert.equal(GOSPEL_BOOKS.length, 4);
});
