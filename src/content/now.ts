export type NowEntry = {
  month: string; // YYYY-MM in Asia/Kolkata
  text: string;
  approved: boolean;
};

export const NOW_ENTRY: NowEntry = {
  month: '2026-12',
  text: "I'm rebuilding this site as an index of what I've shipped, tested, and put aside.",
  approved: true,
};

/**
 * Returns the current YYYY-MM string in the site owner's timezone (Asia/Kolkata).
 */
export function getOwnerYearMonth(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
  }).formatToParts(date);

  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;

  if (!year || !month) {
    throw new Error('Failed to resolve Asia/Kolkata year-month.');
  }

  return `${year}-${month}`;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export function formatMonthStamp(yearMonth: string): string {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(yearMonth);
  if (!match) return yearMonth;
  const year = match[1];
  const monthIndex = Number(match[2]) - 1;
  return `${MONTH_NAMES[monthIndex]} ${year}`;
}

export function resolveNowDisplay(
  entry: NowEntry,
  fallbackText: string,
  date: Date = new Date(),
): { text: string; monthLabel: string | null } {
  if (!entry.approved || entry.month !== getOwnerYearMonth(date)) {
    return { text: fallbackText, monthLabel: null };
  }

  return {
    text: entry.text,
    monthLabel: formatMonthStamp(entry.month),
  };
}
