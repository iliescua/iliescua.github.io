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
  /** Top edge of the band, drawn as an SVG path in a 1000 x 14 box. */
  wave: string;
}

/** Top of the stack first. The last layer is drawn as the dark bedrock band. */
export const layers: Layer[] = [
  {
    id: 'interface',
    name: 'Interface',
    tech: 'React, TypeScript, TanStack',
    summary: 'Interfaces people use every day, built in React and TypeScript.',
    wave: 'M0 9 C120 2 240 2 360 7 S600 13 720 8 S900 1 1000 6',
    items: [
      { text: 'Web apps that engineers use to configure and manage aircraft data.', tags: ['Astronautics'] },
      {
        text: "A log search dashboard whose request types are generated from the API's spec, so an API change breaks the build instead of the page.",
        tags: ['NimTrace'],
      },
      {
        text: 'This site: Astro, React and TypeScript, with scroll-linked animation and page transitions.',
        tags: ['This site'],
      },
    ],
  },
  {
    id: 'api',
    name: 'API',
    tech: 'Go, REST, OpenAPI',
    summary: 'APIs designed to be predictable for the people calling them.',
    wave: 'M0 5 C150 12 300 12 450 6 S700 1 820 6 S950 11 1000 8',
    items: [
      { text: '7+ APIs and backend services for aircraft data configuration.', tags: ['Astronautics'] },
      {
        text: 'A shared error-handling framework that keeps sensitive details out of responses and full context in the logs, now used in 12+ services.',
        tags: ['Astronautics'],
      },
      { text: '115 documented endpoints, and log ingestion that is safe to retry.', tags: ['NimTrace'] },
    ],
  },
  {
    id: 'services',
    name: 'Services',
    tech: 'Go, concurrency, layered design',
    summary: 'Business logic organised so each piece can be tested on its own.',
    wave: 'M0 8 C100 3 220 1 340 6 S560 13 700 9 S880 3 1000 7',
    items: [
      { text: 'A redesign that separates HTTP transport, business logic and persistence.', tags: ['Astronautics'] },
      { text: 'A computational workflow cut from [BEFORE] to [AFTER] with multithreading.', tags: ['Astronautics'] },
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
    summary: 'Picking the store that fits the workload.',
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
      { text: 'Kubernetes and CI/CD pipelines in Azure DevOps.', tags: ['Astronautics'] },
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
    summary: 'Where I started: logic, microcontrollers and sensors.',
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
