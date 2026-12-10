export interface FeaturedWork {
  slug: 'nimtrace' | 'groundwork';
  name: string;
  meta: string;
  summary: string;
  tech: string;
  cta: string;
}

export interface EarlierWork {
  name: string;
  meta: string;
  summary: string;
  href: string;
}

export const featured: Record<FeaturedWork['slug'], FeaturedWork> = {
  nimtrace: {
    slug: 'nimtrace',
    name: 'NimTrace',
    meta: '2025 to 2026, sole developer',
    summary:
      "A log platform I'm building on my own. Services send their logs through a small Go library, a Go API stores and searches them, and a React dashboard lets you watch them arrive live.",
    tech: 'Go, React, TypeScript, PostgreSQL, ClickHouse, Redis',
    cta: 'Read the case study',
  },
  groundwork: {
    slug: 'groundwork',
    name: 'groundwork',
    meta: '2026, public on GitHub',
    summary:
      'A plugin that teaches Claude Code how I like to work: talk through the design before writing code, and show that something works before calling it done.',
    tech: 'Claude Code skills and hooks, shell',
    cta: 'Read about groundwork',
  },
};

export const earlier: EarlierWork[] = [
  {
    name: 'FlashBoard',
    meta: '2021, with Sam Jansen',
    summary:
      "An Android app that turns a phone's sensors into live speed, g-force and altitude readouts, and plots each run on a map.",
    href: 'https://github.com/iliescua/app_dev_final_project',
  },
  {
    name: 'Single-cycle processor',
    meta: '2019',
    summary: 'A CPU I designed from scratch in VHDL, then checked against simulated waveforms in Quartus.',
    href: 'https://github.com/iliescua/SingleCycleProcessor',
  },
  {
    name: 'Embedded code game',
    meta: '2019',
    summary:
      'A code-matching game for a microcontroller board that drives its keypad, speaker, LCD, LEDs and rotary encoder.',
    href: 'https://github.com/iliescua/EmbeddedCodeGame',
  },
];
