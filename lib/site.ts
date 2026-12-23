export const siteConfig = {
  name: 'Chethan Space',
  author: 'Chethan Puttegowda',
  title: 'Principal AI Engineer',
  description: 'Chethan Puttegowda, Principal AI Engineer in Bengaluru. Independent Python projects and field notes on agent memory, model routing, context and evaluation.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://chethan-space.vercel.app',
  links: {
    linkedin: 'https://www.linkedin.com/in/chethanp11',
    github: 'https://github.com/chethanp11',
    email: 'mailto:chethanp11@gmail.com',
    emailAddress: 'chethanp11@gmail.com'
  }
};

export const navItems = [
  { href: '/#projects', label: 'Projects' },
  { href: '/#writing', label: 'Writing' },
  { href: '/#journey', label: 'Journey' },
  { href: '/#beyond', label: 'Beyond work' },
  { href: '/#contact', label: 'Contact' }
] as const;
