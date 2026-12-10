/**
 * Topographic contour lines for the hero: a smooth height field sampled on a
 * grid, then traced at fixed heights with marching squares.
 */

export interface Bump {
  x: number;
  y: number;
  /** 0 to 1. Eased toward 1 while the pointer is over the hero, toward 0 after it leaves. */
  strength: number;
}

/** Grid spacing in CSS pixels. Smaller is smoother and slower. */
export const CELL = 12;

/** Heights the lines are drawn at. Every fourth, from the second, is a heavier index contour. */
export const LEVELS = Array.from({ length: 14 }, (_, k) => ({ value: -3.25 + k * 0.5, index: k % 4 === 1 }));

/**
 * Height at (x, y) and time t in seconds: overlapping slow sine waves, a ripple
 * centered right of the name, and a raised hill under the pointer.
 */
export function height(x: number, y: number, t: number, width: number, h: number, bump: Bump): number {
  const dx = x - bump.x;
  const dy = y - bump.y;
  return (
    Math.sin(x * 0.0042 + t * 0.12) +
    Math.sin(y * 0.0061 - t * 0.09) +
    0.8 * Math.sin((x + y) * 0.0033 + t * 0.07) +
    0.9 * Math.sin(Math.hypot(x - width * 0.72, y - h * 0.38) * 0.009 - t * 0.15) +
    1.6 * bump.strength * Math.exp(-(dx * dx + dy * dy) / 26000)
  );
}

export interface Grid {
  cols: number;
  rows: number;
  values: Float32Array;
}

export function sampleGrid(width: number, h: number, t: number, bump: Bump, grid?: Grid): Grid {
  const cols = Math.ceil(width / CELL) + 1;
  const rows = Math.ceil(h / CELL) + 1;
  const values = grid && grid.values.length === cols * rows ? grid.values : new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      values[j * cols + i] = height(i * CELL, j * CELL, t, width, h, bump);
    }
  }
  return { cols, rows, values };
}

export interface PathSink {
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
}

const TOP = 0;
const RIGHT = 1;
const BOTTOM = 2;
const LEFT = 3;

/**
 * Cell edges each marching-squares case joins, as pairs. The case number has a
 * bit per corner above the level: 8 top-left, 4 top-right, 2 bottom-right,
 * 1 bottom-left. Cases 5 and 10 are saddles, where either pairing is valid; a
 * fixed choice keeps the lines from flickering between frames.
 */
const EDGES_BY_CASE: readonly (readonly number[])[] = [
  [],
  [LEFT, BOTTOM],
  [BOTTOM, RIGHT],
  [LEFT, RIGHT],
  [TOP, RIGHT],
  [LEFT, TOP, BOTTOM, RIGHT],
  [TOP, BOTTOM],
  [LEFT, TOP],
  [LEFT, TOP],
  [TOP, BOTTOM],
  [TOP, RIGHT, LEFT, BOTTOM],
  [TOP, RIGHT],
  [LEFT, RIGHT],
  [BOTTOM, RIGHT],
  [LEFT, BOTTOM],
  [],
];

/**
 * Traces the contour at `level` with marching squares: in each grid cell, the
 * corners above the level pick a case, and each case crosses the cell with zero,
 * one or two segments whose ends are placed by linear interpolation along the
 * edges. Runs every frame for every level, so it allocates nothing per cell.
 */
export function traceLevel({ cols, rows, values }: Grid, level: number, out: PathSink): void {
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const p = j * cols + i;
      const a = values[p]; // top-left
      const b = values[p + 1]; // top-right
      const c = values[p + cols + 1]; // bottom-right
      const d = values[p + cols]; // bottom-left
      const edges = EDGES_BY_CASE[(a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0)];
      if (edges.length === 0) continue;

      const x0 = i * CELL;
      const y0 = j * CELL;
      for (let e = 0; e < edges.length; e += 2) {
        out.moveTo(edgeX(edges[e], x0, level, a, b, c, d), edgeY(edges[e], y0, level, a, b, c, d));
        out.lineTo(edgeX(edges[e + 1], x0, level, a, b, c, d), edgeY(edges[e + 1], y0, level, a, b, c, d));
      }
    }
  }
}

function edgeX(edge: number, x0: number, level: number, a: number, b: number, c: number, d: number): number {
  if (edge === TOP) return x0 + (CELL * (level - a)) / (b - a);
  if (edge === BOTTOM) return x0 + (CELL * (level - d)) / (c - d);
  return edge === RIGHT ? x0 + CELL : x0;
}

function edgeY(edge: number, y0: number, level: number, a: number, b: number, c: number, d: number): number {
  if (edge === LEFT) return y0 + (CELL * (level - a)) / (d - a);
  if (edge === RIGHT) return y0 + (CELL * (level - b)) / (c - b);
  return edge === BOTTOM ? y0 + CELL : y0;
}
