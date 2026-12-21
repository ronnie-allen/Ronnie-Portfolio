export type NoteEntry = {
  date: string;
  title: string;
  href: string;
  destination: string;
  description?: string;
};

// Keep newer entries above older ones.
export const NOTE_ENTRIES: readonly NoteEntry[] = [
  {
    date: '29 Jan 2025',
    title: 'ORB-SLAM3 setup and first project guide',
    href: 'https://ronnieallen2005.medium.com/a-beginners-guide-to-installing-and-exploring-orb-slam3-0ef6b0f7e3fc',
    destination: 'Medium',
    description:
      "A beginner's guide to getting ORB-SLAM3 running and choosing a first project.",
  },
];
