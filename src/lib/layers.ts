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
