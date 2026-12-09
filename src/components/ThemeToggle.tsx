import { useSyncExternalStore, type MouseEvent } from 'react';
import { currentTheme, setTheme, subscribeTheme, type Theme } from '../lib/theme';
import { log } from '../lib/visit-log';

// The theme is unknown while the page is built, so the server snapshot is null
// and React fills in the real value right after hydration. Until then CSS picks
// which icon shows, so the button is never wrong on screen.
const getServerSnapshot = (): Theme | null => null;

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, getServerSnapshot);
  const next: Theme = theme === 'night' ? 'day' : 'night';

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    // A keyboard press reports 0, 0; let the reveal start from the button instead.
    const origin =
      event.clientX || event.clientY
        ? { x: event.clientX, y: event.clientY }
        : centreOf(event.currentTarget);
    setTheme(next, origin);
    log('theme switched', `theme=${next}`);
  };

  return (
    <button
      type="button"
      className="icon-button btn"
      onClick={toggle}
      aria-label={theme ? `Switch to the ${next} theme` : 'Switch theme'}
    >
      <svg className="theme-icon theme-icon--moon" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
        <path d="M16 12.2 A6.6 6.6 0 1 1 7.8 4 A5.2 5.2 0 0 0 16 12.2 Z" />
      </svg>
      <svg className="theme-icon theme-icon--sun" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
        <circle cx="10" cy="10" r="3.6" />
        <path d="M10 1.8 V3.6 M10 16.4 V18.2 M1.8 10 H3.6 M16.4 10 H18.2 M4.2 4.2 L5.5 5.5 M14.5 14.5 L15.8 15.8 M4.2 15.8 L5.5 14.5 M14.5 5.5 L15.8 4.2" />
      </svg>
    </button>
  );
}

function centreOf(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}
