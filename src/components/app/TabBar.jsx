import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * TabBar — primary bottom navigation. iOS: 49pt, crimson icon+label for the
 * active item. Android: 80dp, crimson indicator pill behind the active icon.
 */
export function TabBar({
  items = [],
  active,
  onSelect,
  platform = 'ios',
  style,
  ...rest
}) {
  const ios = platform === 'ios';
  return (
    <div style={{
      flex: '0 0 auto', display: 'flex', alignItems: ios ? 'flex-start' : 'center',
      height: ios ? 49 : 80, background: 'var(--bg-elevated)',
      borderTop: '1px solid var(--border)', paddingTop: ios ? 6 : 0, ...style,
    }} {...rest}>
      {items.map(it => {
        const on = it.id === active;
        return (
          <button key={it.id} onClick={() => onSelect && onSelect(it.id)} style={{
            flex: 1, border: 'none', background: 'transparent', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: ios ? 3 : 4, padding: 0, minHeight: ios ? 44 : 48,
            color: on ? (ios ? 'var(--accent)' : 'var(--text)') : 'var(--text-subtle)',
          }}>
            <span style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: ios ? 'auto' : 60, height: ios ? 'auto' : 30,
              borderRadius: 'var(--radius-pill)',
              background: !ios && on ? 'var(--accent-soft)' : 'transparent',
              boxShadow: !ios && on ? 'inset 0 0 0 1px var(--border-accent)' : 'none',
            }}>
              <Icon name={it.icon} size={ios ? 22 : 20} />
            </span>
            <span style={{
              font: `${on ? 'var(--fw-semibold)' : 'var(--fw-medium)'} ${ios ? '10px' : '11px'}/1 var(--font-sans)`,
            }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}
