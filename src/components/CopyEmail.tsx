import { useEffect, useRef, useState } from 'react';
import { log } from '../lib/visit-log';

interface Props {
  email: string;
  /** Shows a copy icon that turns into a tick once copied. */
  icon?: boolean;
  className?: string;
}

const CONFIRM_MS = 1800;

/**
 * Copies the email address. Where the clipboard is unavailable (an insecure
 * context, or permission refused) it opens the visitor's mail app instead, so
 * the button always does something useful.
 */
export default function CopyEmail({ email, icon = false, className = '' }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), CONFIRM_MS);
    log('email copied');
  };

  return (
    <button type="button" className={`pill-button btn ${className}`} onClick={copy}>
      {icon &&
        (copied ? (
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" className="stroke-icon stroke-icon--bold">
            <path d="M3.5 9.5 L7.5 13 L14.5 5" />
          </svg>
        ) : (
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" className="stroke-icon">
            <rect x="6" y="6" width="9" height="9" rx="2" />
            <path d="M12 6 V4.5 A1.5 1.5 0 0 0 10.5 3 H4.5 A1.5 1.5 0 0 0 3 4.5 V10.5 A1.5 1.5 0 0 0 4.5 12 H6" />
          </svg>
        ))}
      <span>{copied ? 'Copied to clipboard' : 'Copy email address'}</span>
      <span className="visually-hidden" role="status">
        {copied ? `${email} copied to clipboard` : ''}
      </span>
    </button>
  );
}
