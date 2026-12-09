/**
 * The visit log: a record of what this visitor did, kept in memory in their own
 * browser and never stored or sent. Module state is shared by every island and
 * script that imports it, and survives page navigation because the router swaps
 * pages without reloading.
 */

export type LogLevel = 'INFO' | 'WARN';

export interface LogEntry {
  id: number;
  time: string;
  level: LogLevel;
  message: string;
  detail: string;
}

/** Keeps a long visit from growing the list without bound. */
export const LOG_CAPACITY = 40;

export function appendCapped<T>(entries: readonly T[], entry: T, capacity: number): T[] {
  const next = [...entries, entry];
  return next.length > capacity ? next.slice(next.length - capacity) : next;
}

export function formatClock(date: Date): string {
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
}

let entries: LogEntry[] = [];
let total = 0;
const listeners = new Set<() => void>();

export function log(message: string, detail = '', level: LogLevel = 'INFO'): void {
  total += 1;
  entries = appendCapped(entries, { id: total, time: formatClock(new Date()), level, message, detail }, LOG_CAPACITY);
  listeners.forEach((listener) => listener());
}

/** Entries in order, oldest first. A new array after every change, for useSyncExternalStore. */
export function getEntries(): LogEntry[] {
  return entries;
}

/** Every event this visit, including those trimmed from the list. */
export function getTotal(): number {
  return total;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
