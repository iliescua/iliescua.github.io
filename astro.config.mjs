// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Built for the domain root. GitHub Pages serves a repository there only when it
// is named iliescua.github.io or has a custom domain (which also replaces site).
// Internal links are written as root paths such as /work/nimtrace, so serving
// this anywhere other than a domain root would need base set here and every
// internal href updated to include it.
export default defineConfig({
  site: 'https://iliescua.github.io',
  integrations: [react()],
});
