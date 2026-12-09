import { useEffect, useRef } from 'react';
import { LEVELS, sampleGrid, traceLevel, type Bump, type Grid } from '../lib/contours';
import { prefersReducedMotion, subscribeTheme } from '../lib/theme';

/**
 * Animated contour lines behind the hero. The pointer raises a hill in the
 * terrain that eases in and out. Stops drawing while off screen or in a hidden
 * tab; with reduced motion it draws one still frame and redraws only when the
 * size or theme changes.
 */
export default function ContourField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    // Pointer movement is tracked over the whole hero, not just the canvas,
    // which sits behind the hero's text. The island's own wrapper element is
    // between them, so the hero marks itself rather than relying on parentElement.
    const host = canvas?.closest<HTMLElement>('[data-contour-host]') ?? canvas;
    const context = canvas?.getContext('2d');
    if (!canvas || !host || !context) return;

    const still = prefersReducedMotion();
    const start = performance.now();
    // Pointer position eases toward its target so the hill glides rather than jumps.
    const target = { x: 0, y: 0, strength: 0 };
    const bump: Bump = { x: 0, y: 0, strength: 0 };
    let grid: Grid | undefined;
    let colors = readColors(canvas);
    let visible = true;
    let frame = 0;

    const draw = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      if (width === 0 || height === 0) return;

      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      bump.x += (target.x - bump.x) * 0.08;
      bump.y += (target.y - bump.y) * 0.08;
      bump.strength += (target.strength - bump.strength) * 0.06;

      const t = still ? 0 : (now - start) / 1000;
      grid = sampleGrid(width, height, t, bump, grid);
      context.lineJoin = 'round';
      context.lineCap = 'round';
      for (const level of LEVELS) {
        context.beginPath();
        traceLevel(grid, level.value, context);
        context.strokeStyle = level.index ? colors.index : colors.line;
        context.lineWidth = level.index ? 1.5 : 1;
        context.stroke();
      }
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (still) {
        frame = requestAnimationFrame(draw);
      } else if (visible && !document.hidden) {
        frame = requestAnimationFrame(loop);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (still) return;
      const rect = canvas.getBoundingClientRect();
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;
      target.strength = 1;
      // Arriving after the hill has faded: start it under the pointer rather
      // than sliding it in from wherever it was last.
      if (bump.strength < 0.02) {
        bump.x = target.x;
        bump.y = target.y;
      }
    };
    const onLeave = () => {
      target.strength = 0;
    };

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      run();
    });
    const resize = new ResizeObserver(() => {
      if (still) run();
    });
    const unsubscribeTheme = subscribeTheme(() => {
      colors = readColors(canvas);
      if (still) run();
    });

    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', run);
    visibility.observe(canvas);
    resize.observe(canvas);
    run();

    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', run);
      visibility.disconnect();
      resize.disconnect();
      unsubscribeTheme();
    };
  }, []);

  return <canvas ref={canvasRef} className="contours" aria-hidden="true" />;
}

/** Line colours come from the theme tokens, which are registered as colours so they resolve here. */
function readColors(element: Element) {
  const style = getComputedStyle(element);
  return {
    line: style.getPropertyValue('--contour').trim(),
    index: style.getPropertyValue('--contour-index').trim(),
  };
}
