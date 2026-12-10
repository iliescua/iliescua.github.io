export interface LayerItem {
  text: string;
  tags: string[];
}

export interface Layer {
  id: string;
  name: string;
  tech: string;
  summary: string;
  items: LayerItem[];
  /**
   * Top edge of the band: an SVG path in a WAVE_WIDTH x WAVE_HEIGHT box (see
   * lib/layers), running from x 0 to x WAVE_WIDTH in absolute commands.
   */
  wave: string;
}

/** Top of the stack first. The last layer is drawn as the dark bedrock band. */
export const layers: Layer[] = [
  {
    id: 'interface',
    name: 'Interface',
    tech: 'React, TypeScript, TanStack',
    summary: 'The part people actually see and use, built in React and TypeScript.',
    wave: 'M0 9 C120 2 240 2 360 7 S600 13 720 8 S900 1 1000 6',
    items: [
      { text: 'React and TypeScript frontends for commercial aviation software.', tags: ['Astronautics'] },
      {
        text: "A log search dashboard whose request types are generated from the API's spec, so an API change breaks the build instead of the page.",
        tags: ['NimTrace'],
      },
      {
        text: 'This site, built with Astro, React and TypeScript, with scroll-linked animation and page transitions.',
        tags: ['This site'],
      },
    ],
  },
  {
    id: 'api',
    name: 'API',
    tech: 'Go, REST, OpenAPI',
    summary: 'APIs that behave the way the people calling them expect.',
    wave: 'M0 5 C150 12 300 12 450 6 S700 1 820 6 S950 11 1000 8',
    items: [
      { text: 'Go APIs and backend services for commercial aviation software.', tags: ['Astronautics'] },
      {
        text: 'A shared error-handling framework that returns consistent errors without exposing sensitive data. I did most of the work moving three APIs onto it.',
        tags: ['Astronautics'],
      },
      { text: '115 documented endpoints, and log ingestion that is safe to retry.', tags: ['NimTrace'] },
    ],
  },
  {
    id: 'services',
    name: 'Services',
    tech: 'Go, concurrency, layered design',
    summary: 'Business logic organized so each piece can be tested on its own.',
    wave: 'M0 8 C100 3 220 1 340 6 S560 13 700 9 S880 3 1000 7',
    items: [
      { text: 'A redesign that separates HTTP transport, business logic and persistence.', tags: ['Astronautics'] },
      { text: 'A processing job made multithreaded, cut from 20 minutes to under 2.', tags: ['Astronautics'] },
      {
        text: "Plan limits enforced at ingest, with daily caps that fail open rather than drop a customer's logs.",
        tags: ['NimTrace'],
      },
    ],
  },
  {
    id: 'data',
    name: 'Data',
    tech: 'PostgreSQL, ClickHouse, Redis',
    summary: 'Choosing the right database for each kind of data.',
    wave: 'M0 6 C130 11 260 13 400 7 S640 2 780 7 S930 12 1000 9',
    items: [
      { text: 'PostgreSQL for relational data, at work and in NimTrace.', tags: ['Astronautics', 'NimTrace'] },
      {
        text: 'ClickHouse for log events, sorted and partitioned by arrival time so time-range searches stay fast.',
        tags: ['NimTrace'],
      },
      {
        text: 'Redis for sessions, token revocation and rate limits shared across every API instance.',
        tags: ['NimTrace'],
      },
    ],
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure and tooling',
    tech: 'Docker, Kubernetes, CI/CD',
    summary: 'How the code gets built, tested and run.',
    wave: 'M0 7 C140 2 280 4 420 9 S660 13 800 7 S940 2 1000 5',
    items: [
      {
        text: 'Docker throughout, with integration tests that run against real PostgreSQL and ClickHouse in containers.',
        tags: ['NimTrace'],
      },
      { text: 'DevOps work alongside the frontend and backend, across five repositories.', tags: ['Astronautics'] },
      {
        text: 'A Claude Code plugin whose skills and hooks keep an AI assistant to a reviewable process.',
        tags: ['groundwork'],
      },
    ],
  },
  {
    id: 'hardware',
    name: 'Hardware',
    tech: 'VHDL, C, embedded',
    summary: 'Where I started in school: logic, microcontrollers and sensors.',
    wave: 'M0 9 C110 4 260 2 380 7 S620 12 760 8 S910 3 1000 6',
    items: [
      { text: 'A single-cycle CPU designed in VHDL and verified against simulated waveforms.', tags: ['School'] },
      {
        text: 'A game on a microcontroller board, driving its keypad, LCD, speaker, LEDs and rotary encoder.',
        tags: ['School'],
      },
      { text: "FlashBoard: live speed, g-force and altitude from a phone's sensors.", tags: ['School'] },
    ],
  },
];
