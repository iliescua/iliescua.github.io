export type Theme = 'day' | 'night';

/** localStorage key for an explicit choice. Absent means "follow the system". */
export const THEME_STORAGE_KEY = 'theme';

const DARK_QUERY = '(prefers-color-scheme: dark)';

/**
 * The theme in effect. data-theme on <html> is set only after an explicit choice;
 * without it the page follows the system setting through CSS color-scheme.
 */
export function resolveTheme(attribute: string | undefined, systemPrefersDark: boolean): Theme {
  if (attribute === 'day' || attribute === 'night') return attribute;
  return systemPrefersDark ? 'night' : 'day';
}

export function currentTheme(): Theme {
  return resolveTheme(document.documentElement.dataset.theme, matchMedia(DARK_QUERY).matches);
}

/** Calls back whenever the theme in effect may have changed: an explicit choice or a system switch. */
export function subscribeTheme(onChange: () => void): () => void {
  const media = matchMedia(DARK_QUERY);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  media.addEventListener('change', onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener('change', onChange);
  };
}

export function prefersReducedMotion(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Applies and remembers an explicit theme. With View Transitions available and
 * motion allowed, the new theme is revealed as a circle growing from (x, y).
 */
export function setTheme(next: Theme, origin?: { x: number; y: number }): void {
  const root = document.documentElement;
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked (private mode, site settings). The theme still
      // applies for this visit; it just is not remembered.
    }
  };

  if (!document.startViewTransition || prefersReducedMotion()) {
    apply();
    return;
  }

  const w = innerWidth;
  const h = innerHeight;
  const x = origin?.x ?? w - 48;
  const y = origin?.y ?? 34;
  root.style.setProperty('--vx', `${x}px`);
  root.style.setProperty('--vy', `${y}px`);
  root.style.setProperty('--vr', `${Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y)))}px`);

  // The class scopes the circular reveal to theme changes, so page navigations
  // keep the router's own transition.
  root.classList.add('theme-transition');
  const transition = document.startViewTransition(apply);
  transition.finished.finally(() => root.classList.remove('theme-transition'));
}
