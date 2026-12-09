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
    meta: '2026, sole developer',
    summary:
      'A multi-tenant log platform: a Go API, a React dashboard, and a Go SDK that ships logs from your services.',
    tech: 'Go, React, TypeScript, PostgreSQL, ClickHouse, Redis',
    cta: 'Read the case study',
  },
  groundwork: {
    slug: 'groundwork',
    name: 'groundwork',
    meta: '2026, author, public on GitHub',
    summary:
      'A Claude Code plugin that holds an AI coding assistant to my own standards: a design before any code, and evidence before anything is called done.',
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
    summary: 'A CPU designed from scratch in VHDL and verified against simulated waveforms in Quartus.',
    href: 'https://github.com/iliescua/SingleCycleProcessor',
  },
  {
    name: 'Embedded code game',
    meta: '2019',
    summary:
      'A code-matching game on a microcontroller board, driving its keypad, speaker, LCD, LEDs and rotary encoder.',
    href: 'https://github.com/iliescua/EmbeddedCodeGame',
  },
];
