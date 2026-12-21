import assert from 'node:assert/strict';
import test from 'node:test';
import { formatMonthStamp, getOwnerYearMonth, NOW_ENTRY, resolveNowDisplay } from './now';
import { NOTE_ENTRIES } from './notes';
import { validateAllContent, validateNowEntry, validateWorkEntries } from './validate';
import { getHeroProofEntry, getSortedWorkEntries, WORK_ENTRIES, type WorkEntry } from './work';

test('live content passes all schema and link checks', () => {
  const errors = validateAllContent(WORK_ENTRIES, NOW_ENTRY, NOTE_ENTRIES);
  assert.deepEqual(errors, []);
});

test('rejects duplicate, non-3-digit IDs, invalid status, non-HTTPS link, and >4 stack items', () => {
  const badEntries = [
    {
      number: '1',
      title: 'Bad ID',
      status: 'SHIPPED',
      summary: 'Summary.',
    },
    {
      number: '001',
      title: 'Dup A',
      status: 'PILOT',
      summary: 'Summary.',
      link: { label: 'Demo', href: 'http://example.com' },
      stack: ['a', 'b', 'c', 'd', 'e'],
    },
    {
      number: '001',
      title: 'Dup B',
      status: 'UNKNOWN' as WorkEntry['status'],
      summary: 'Summary.',
    },
  ] satisfies WorkEntry[];

  const errors = validateWorkEntries(badEntries);
  assert.equal(errors.length, 5);
});

test('rejects invalid Now month format', () => {
  assert.equal(validateNowEntry({ month: '2026-13', text: 'Hi', approved: true }).length, 1);
  assert.equal(validateNowEntry({ month: '2026-12', text: 'Hi', approved: true }).length, 0);
});

test('Now display respects Asia/Kolkata month and approval flag', () => {
  // 2026-12-31 18:30:00Z is 2027-01-01 00:00:00+05:30 in Asia/Kolkata
  const istJan = new Date('2026-12-31T18:30:00.000Z');
  assert.equal(getOwnerYearMonth(istJan), '2027-01');

  const stale = resolveNowDisplay(
    { month: '2026-12', text: 'Current work.', approved: true },
    'No update for this month yet.',
    istJan,
  );
  assert.deepEqual(stale, { text: 'No update for this month yet.', monthLabel: null });

  const unapproved = resolveNowDisplay(
    { month: '2027-01', text: 'Draft.', approved: false },
    'No update for this month yet.',
    istJan,
  );
  assert.deepEqual(unapproved, { text: 'No update for this month yet.', monthLabel: null });

  const active = resolveNowDisplay(
    { month: '2027-01', text: 'Approved.', approved: true },
    'No update for this month yet.',
    istJan,
  );
  assert.deepEqual(active, { text: 'Approved.', monthLabel: 'January 2027' });
  assert.equal(formatMonthStamp('2026-12'), 'December 2026');
});

test('Hero proof entry prefers 001 with context, or falls back to first with context', () => {
  const proof = getHeroProofEntry(WORK_ENTRIES);
  assert.equal(proof?.number, '001');

  const without001 = WORK_ENTRIES.filter((e) => e.number !== '001');
  assert.equal(getHeroProofEntry(without001)?.number, '002');
  assert.equal(getHeroProofEntry([]), undefined);
  assert.deepEqual(
    getSortedWorkEntries([WORK_ENTRIES[1], WORK_ENTRIES[0]]).map((e) => e.number),
    ['001', '002'],
  );
});
