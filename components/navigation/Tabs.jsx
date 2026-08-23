import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * Tabs — underline tab bar. Active tab gets crimson label + indicator.
 * items: [{value,label,icon?}]
 */
export function Tabs({ items = [], value, onChange, style, ...rest }) {
  const list = items.map((t) => (typeof t === 'string' ? { value: t, label: t } : t));
  return (
    <div style={{
      display: 'flex', gap: 4,
      borderBottom: '1px solid var(--border)',
      ...style,
    }} {...rest}>
      {list.map((t) => {
        const active = t.value === value;
        return (
          <button
            key={t.value}
            onClick={() => onChange && onChange(t.value)}
            style={{
              position: 'relative',
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '12px 14px', border: 'none', background: 'transparent',
              cursor: 'pointer',
              color: active ? 'var(--text)' : 'var(--text-subtle)',
              font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)',
              transition: 'color var(--dur-fast) var(--ease-standard)',
            }}
          >
            {t.icon && <Icon name={t.icon} size={16} color={active ? 'var(--accent)' : 'currentColor'} />}
            {t.label}
            <span style={{
              position: 'absolute', left: 8, right: 8, bottom: -1, height: 2,
              background: 'var(--accent)', borderRadius: 2,
              transform: active ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform var(--dur-base) var(--ease-out)',
            }} />
          </button>
        );
      })}
    </div>
  );
}
