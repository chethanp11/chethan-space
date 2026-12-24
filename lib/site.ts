export const siteConfig = {
  name: 'Chethan Space',
  author: 'Chethan Puttegowda',
  title: 'Principal AI Engineer',
  writingHeading: 'Perspectives on enterprise AI',
  careerHeading: 'Leading enterprise AI engineering',
  description: 'Chethan Puttegowda, Principal AI Engineer in Bengaluru. Independent writing and open-source tools for enterprise AI, AI safety and evaluations.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://chethan-space.vercel.app',
  links: {
    youtube: 'https://www.youtube.com/@chethanp11',
    x: 'https://x.com/chethanp1109',
    linkedin: 'https://www.linkedin.com/in/chethanp11',
    github: 'https://github.com/chethanp11'
  }
};

export const navItems = [
  { href: '/#projects', label: 'Projects' },
  { href: '/#frameworks', label: 'Frameworks' },
  { href: '/#writing', label: 'Writing' },
  { href: '/#journey', label: 'Journey' },
  { href: '/#beyond', label: 'Beyond work' },
  { href: '/#contact', label: 'Contact' }
] as const;
