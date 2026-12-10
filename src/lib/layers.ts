/** Every wave is drawn in a box this many units wide and this many px tall. */
export const WAVE_WIDTH = 1000;
export const WAVE_HEIGHT = 14;

/**
 * Where a wave meets the left and right edges of its box, as y values.
 *
 * The sides of a selected band's outline are drawn to these ends, so a wave
 * that stops short of either edge would leave the outline open. Such a wave
 * throws instead, which fails the build. Only absolute commands made of x y
 * pairs are accepted, because the parse reads the first pair as the start and
 * the last pair as the end.
 */
export function waveEnds(d: string): { left: number; right: number } {
  if (!/^\s*M[\d\s.,MLCSQT-]*$/.test(d)) {
    throw new Error(`A wave may only use absolute M, L, C, S, Q and T commands: ${d}`);
  }
  const n = (d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
  if (n.length < 4 || n.length % 2 !== 0 || n[0] !== 0 || n[n.length - 2] !== WAVE_WIDTH) {
    throw new Error(`A wave must run from x 0 to x ${WAVE_WIDTH}: ${d}`);
  }
  return { left: n[1], right: n[n.length - 1] };
}

export interface BandSides {
  leftTop: number;
  leftBottom: number;
  rightTop: number;
  rightBottom: number;
}

/**
 * Where a band's two side lines start and end, in px from the band's top.
 *
 * A band's visible shape is its own wave on top and the next band's wave
 * underneath, because the next band is drawn over this one's lower edge. The
 * sides join the ends of those two waves. The last band has nothing below it,
 * so its sides run to its flat bottom. `waveTop` is where a band's wave box
 * sits relative to the band's top; the box is WAVE_HEIGHT px tall for
 * WAVE_HEIGHT units, so wave y values are already px.
 */
export function bandSides(
  wave: string,
  waveBelow: string | undefined,
  bandHeight: number,
  waveTop: number,
): BandSides {
  const top = waveEnds(wave);
  const below = waveBelow === undefined ? undefined : waveEnds(waveBelow);
  return {
    leftTop: waveTop + top.left,
    rightTop: waveTop + top.right,
    leftBottom: below ? bandHeight + waveTop + below.left : bandHeight,
    rightBottom: below ? bandHeight + waveTop + below.right : bandHeight,
  };
}

/**
 * Keyboard model for the layer picker, which is a radio group: arrows move
 * and wrap, Home and End jump to the ends. Returns null for any other key so
 * the browser keeps its default (Tab, Space, page scrolling).
 */
export function nextLayerIndex(key: string, current: number, count: number): number | null {
  switch (key) {
    case 'ArrowDown':
    case 'ArrowRight':
      return (current + 1) % count;
    case 'ArrowUp':
    case 'ArrowLeft':
      return (current - 1 + count) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return null;
  }
}
