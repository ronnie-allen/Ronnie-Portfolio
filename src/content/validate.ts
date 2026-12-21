import { NOW_ENTRY, type NowEntry } from './now';
import { NOTE_ENTRIES, type NoteEntry } from './notes';
import { VALID_STATUSES, WORK_ENTRIES, type WorkEntry } from './work';

const THREE_DIGIT_ID_RE = /^\d{3}$/;
const YEAR_MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;

export function isValidHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateWorkEntries(entries: readonly WorkEntry[]): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  for (const entry of entries) {
    if (!THREE_DIGIT_ID_RE.test(entry.number)) {
      errors.push(`Work entry "${entry.title}" has invalid 3-digit ID "${entry.number}".`);
    } else if (seenIds.has(entry.number)) {
      errors.push(`Duplicate Work entry ID "${entry.number}".`);
    } else {
      seenIds.add(entry.number);
    }

    if (!VALID_STATUSES.includes(entry.status)) {
      errors.push(`Work entry ${entry.number} has invalid status "${String(entry.status)}".`);
    }

    if (!entry.title.trim()) {
      errors.push(`Work entry ${entry.number} is missing a title.`);
    }

    if (!entry.summary.trim()) {
      errors.push(`Work entry ${entry.number} is missing a summary.`);
    }

    if (entry.link) {
      if (!entry.link.label.trim()) {
        errors.push(`Work entry ${entry.number} link is missing a label.`);
      }
      if (!isValidHttpsUrl(entry.link.href)) {
        errors.push(
          `Work entry ${entry.number} link "${entry.link.href}" must be a valid HTTPS URL.`,
        );
      }
    }

    if (entry.stack && entry.stack.length > 4) {
      errors.push(
        `Work entry ${entry.number} has ${entry.stack.length} stack items (max 4 allowed).`,
      );
    }
  }

  return errors;
}

export function validateNowEntry(entry: NowEntry): string[] {
  const errors: string[] = [];

  if (!YEAR_MONTH_RE.test(entry.month)) {
    errors.push(`Now month "${entry.month}" must match YYYY-MM (01-12).`);
  }

  if (!entry.text.trim()) {
    errors.push('Now entry text must not be empty.');
  }

  return errors;
}

export function validateNoteEntries(entries: readonly NoteEntry[]): string[] {
  const errors: string[] = [];

  for (const note of entries) {
    if (!note.title.trim()) {
      errors.push('Note entry is missing a title.');
    }
    if (!note.date.trim()) {
      errors.push(`Note "${note.title}" is missing a date.`);
    }
    if (!note.destination.trim()) {
      errors.push(`Note "${note.title}" is missing a destination.`);
    }
    if (!isValidHttpsUrl(note.href)) {
      errors.push(`Note "${note.title}" link "${note.href}" must be a valid HTTPS URL.`);
    }
  }

  return errors;
}

export function validateAllContent(
  work: readonly WorkEntry[] = WORK_ENTRIES,
  now: NowEntry = NOW_ENTRY,
  notes: readonly NoteEntry[] = NOTE_ENTRIES,
): string[] {
  return [
    ...validateWorkEntries(work),
    ...validateNowEntry(now),
    ...validateNoteEntries(notes),
  ];
}
