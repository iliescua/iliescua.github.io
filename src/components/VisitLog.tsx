import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import { getEntries, getTotal, log, subscribe, type LogEntry } from '../lib/visit-log';

const NO_ENTRIES: LogEntry[] = [];
const VISIBLE = 12;

/**
 * "Your visit, logged": a live tail of what this visitor has done on the site,
 * in the style of the log platform it advertises. Lives in the layout with
 * transition:persist, so it keeps its place across page navigations.
 */
export default function VisitLog() {
  const entries = useSyncExternalStore(subscribe, getEntries, () => NO_ENTRIES);
  const total = useSyncExternalStore(subscribe, getTotal, () => 0);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Keep the newest line in view, as a tail does.
  useEffect(() => {
    const body = bodyRef.current;
    if (open && body) body.scrollTop = body.scrollHeight;
  }, [open, entries]);

  const toggle = () => {
    if (!open) log('visit log opened');
    setOpen(!open);
  };

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') close();
  };

  return (
    <div className="visit-log" onKeyDown={onKeyDown}>
      {open && (
        <div id={panelId} role="region" aria-label="Your visit, logged" className="visit-log__panel">
          <div className="visit-log__head">
            <span>
              <b>Live tail</b> <span className="dim">this visit</span>
            </span>
            <button type="button" className="visit-log__close btn" onClick={close} aria-label="Close the visit log">
              ×
            </button>
          </div>
          <div className="visit-log__body code" ref={bodyRef} tabIndex={0}>
            {entries.slice(-VISIBLE).map((entry) => (
              <div key={entry.id}>
                <span className="dim">{entry.time}</span>{' '}
                <span className={entry.level === 'WARN' ? 'level-warn' : 'level-info'}>{entry.level}</span>{' '}
                {entry.message} {entry.detail && <span className="dim">{entry.detail}</span>}
              </div>
            ))}
          </div>
          <p className="visit-log__note">Recorded in your browser for this visit only. Nothing is sent anywhere.</p>
        </div>
      )}
      <button
        ref={toggleRef}
        type="button"
        className="visit-log__toggle btn"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
      >
        <span className="visit-log__dot pulse" aria-hidden="true" />
        <span className="visit-log__label">Your visit, logged</span>
        <span className="visit-log__count">
          {total}
          <span className="visually-hidden"> events</span>
        </span>
      </button>
    </div>
  );
}
