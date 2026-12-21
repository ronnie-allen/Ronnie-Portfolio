export const VALID_STATUSES = ['SHIPPED', 'PILOT', 'SHELVED'] as const;

export type Status = (typeof VALID_STATUSES)[number];

export type WorkEntry = {
  number: string; // stable; three digits, e.g. '001'; never reuse an ID
  title: string;
  status: Status;
  summary: string; // one sentence, target 120 characters; wrap, never truncate
  context?: string; // public evidence or scope, e.g. 'Hackathon build · 2026'
  link?: { label: string; href: string }; // one verified project-specific HTTPS link
  stack?: readonly string[]; // at most four confirmed tools, not required
};

export const WORK_ENTRIES: readonly WorkEntry[] = [
  {
    number: '001',
    title: 'Shiksha Saathi',
    status: 'SHIPPED',
    summary:
      'An AI learning tool for government school teachers, built as a team for SahAI for Shiksha.',
    context: 'Hackathon build · 14th place (Top 30), SahAI for Shiksha 2026',
    link: {
      label: 'Team write-up',
      href: 'https://www.linkedin.com/posts/j-dharshan-kumar_top-30certificateandproductscreenshots-activity-7489208896683925504-FnzT',
    },
  },
  {
    number: '002',
    title: 'Patient Monitoring System',
    status: 'SHIPPED',
    summary: 'Turns uploaded lab reports into a patient summary for hospital staff.',
    context: 'Hackathon build · 2024',
    link: {
      label: 'Team write-up',
      href: 'https://www.linkedin.com/posts/j-dharshan-kumar_innovation-hackathon-ai-activity-7251808017845755904-bN_Y',
    },
  },
];

export function getSortedWorkEntries(entries: readonly WorkEntry[]): WorkEntry[] {
  return [...entries].sort((a, b) => Number(a.number) - Number(b.number));
}

export function getHeroProofEntry(entries: readonly WorkEntry[]): WorkEntry | undefined {
  const sorted = getSortedWorkEntries(entries);
  const entry001 = sorted.find((entry) => entry.number === '001' && Boolean(entry.context));
  if (entry001) return entry001;
  return sorted.find((entry) => Boolean(entry.context));
}
