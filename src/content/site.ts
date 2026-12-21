export type NavItem = {
  id: 'now' | 'work' | 'notes' | 'contact';
  label: string;
};

export const SITE = {
  title: 'Ronnie A Jeffrey | Work Index',
  description:
    'An index of AI and web projects, experiments, and engineering notes.',
  wordmark: 'RAJ / INDEX',
  nav: [
    { id: 'now', label: 'Now' },
    { id: 'work', label: 'Work' },
    { id: 'notes', label: 'Notes' },
    { id: 'contact', label: 'Contact' },
  ] as readonly NavItem[],
  hero: {
    eyebrow: 'WORK INDEX / RONNIE A JEFFREY',
    firstName: 'Ronnie A',
    lastName: 'Jeffrey',
    intro: 'I build AI tools and web apps. This index shows where each one got to.',
    fallbackCta: 'See the work ↓',
  },
  sections: {
    now: {
      number: '01',
      title: 'Now',
      emptyFallback: 'No update for this month yet.',
    },
    work: {
      number: '02',
      title: 'Work',
      intro: 'What I built, and where it got to.',
      legend:
        'Shipped = released or judged. Pilot = tried by intended users. Shelved = set aside.',
      emptyFallback: 'No work entries published yet.',
    },
    notes: {
      number: '03',
      title: 'Notes',
      intro: 'The stuff I wish someone had written down before I started.',
      emptyFallback: 'No notes published yet.',
    },
    contact: {
      number: '04',
      title: 'Contact',
      copy: "Working on something interesting? Tell me what you're building.",
      linkLabel: 'Email Ronnie',
      email: 'ronnieallen2005@gmail.com',
    },
  },
  footer: {
    owner: 'Ronnie A Jeffrey',
    backToTopLabel: 'Back to top ↑',
  },
} as const;
