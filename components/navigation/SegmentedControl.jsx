import React from 'react';

/**
 * SegmentedControl — 2–4 exclusive options in a track (the
 * BADGES / HISTORY / STATS switcher). Active pill uses crimson.
 */
export function SegmentedControl({
  options = [],       // string[] or [{value,label}]
  value,
  onChange,
  size = 'md',        // sm | md
  style,
  ...rest
}) {
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const h = size === 'sm' ? 30 : 38;
  const fs = size === 'sm' ? 'var(--fs-2xs)' : 'var(--fs-xs)';
  return (
    <div style={{
      display: 'inline-flex', gap: 4, padding: 4,
      background: 'var(--surface-inset)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      ...style,
    }} {...rest}>
      {opts.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange && onChange(o.value)}
            style={{
              height: h, padding: '0 16px', border: 'none',
              borderRadius: 'var(--radius-sm)', cursor: 'pointer',
              background: active ? 'var(--accent)' : 'transparent',
              color: active ? 'var(--on-accent)' : 'var(--text-muted)',
              font: `var(--fw-bold) ${fs}/1 var(--font-sans)`,
              letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase',
              transition: 'background var(--dur-fast) var(--ease-standard), color var(--dur-fast)',
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
