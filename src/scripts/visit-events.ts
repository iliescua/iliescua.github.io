import { sections } from '../data/site';
import { currentTheme } from '../lib/theme';
import { log } from '../lib/visit-log';

/*
 * Feeds the visit log with page loads and the home page sections a visitor
 * reaches. Bundled scripts run once per visit, so the work happens on
 * astro:page-load, which fires on the first load and after every navigation.
 */

let observer: IntersectionObserver | undefined;

document.addEventListener('astro:page-load', () => {
  log('page loaded', `path=${location.pathname} theme=${currentTheme()}`);

  observer?.disconnect();
  const seen = new Set<string>();
  // A section counts as viewed when it crosses the middle of the viewport,
  // which works for sections taller than the screen as well as short ones.
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const id = entry.target.id;
        if (entry.isIntersecting && !seen.has(id)) {
          seen.add(id);
          log('section viewed', `section=${id}`);
        }
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  for (const { id } of sections) {
    const element = document.getElementById(id);
    if (element) observer.observe(element);
  }
});
