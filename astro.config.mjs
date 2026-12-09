// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Built for the domain root. GitHub Pages serves a repository there only when it
// is named iliescua.github.io or has a custom domain (which also replaces site).
// Any other repository is served under /<repo-name>/ and needs
// base: '/<repo-name>' here. Internal links go through withBase in
// src/lib/base.ts, so they follow base with no other change.
export default defineConfig({
  site: 'https://iliescua.github.io',
  integrations: [react()],
});
