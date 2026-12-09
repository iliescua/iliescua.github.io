export const site = {
  name: 'Andrew Iliescu',
  title: 'Andrew Iliescu, software engineer',
  description:
    'Andrew Iliescu is a senior software engineer who builds web apps and the APIs behind them, from the interface down to the hardware.',
  email: 'iliescuandrew@gmail.com',
  github: 'https://github.com/iliescua',
  linkedin: 'https://www.linkedin.com/in/andrew-iliescu',
  source: 'https://github.com/iliescua/iliescua.github.io',
  resume: '/resume.pdf',
} as const;

/** Home page sections, in page order. Drives the header nav and the visit log's section events. */
export const sections = [
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;
