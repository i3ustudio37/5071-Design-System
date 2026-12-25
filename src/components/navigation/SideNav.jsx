import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * SideNav — vertical page navigation for wide screens. The Tabs language
 * turned 90°: crimson icon + 2px indicator sitting on the rail's divider.
 * items: [{value,label,icon?,href?}] or groups [{label,items:[…]}]
 */
export function SideNav({
  items = [],
  value,
  onChange,
  header,           // node — usually Logo
  footer,           // node — pinned to the bottom
  width = 240,
  label = 'Main',   // accessible name of the navigation
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(null);
  const groups = [];
  items.forEach((it) => {
    if (it && it.items) groups.push(it);
    else {
      const last = groups[groups.length - 1];
      if (last && last.loose) last.items.push(it);
      else groups.push({ loose: true, items: [it] });
    }
  });

  const row = (raw) => {
    const it = typeof raw === 'string' ? { value: raw, label: raw } : raw;
    const active = it.value === value;
    const El = it.href ? 'a' : 'button';
    return (
      <li key={it.value} style={{ position: 'relative' }}>
        <El
          href={it.href}
          type={it.href ? undefined : 'button'}
          aria-current={active ? 'page' : undefined}
          onClick={() => onChange && onChange(it.value)}
          onMouseEnter={() => setHover(it.value)}
          onMouseLeave={() => setHover(null)}
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            width: '100%', minHeight: 'var(--tap-min)', padding: '0 12px',
            border: 'none', borderRadius: 'var(--radius-md)',
            background: hover === it.value ? 'var(--surface-2)' : 'transparent',
            color: active ? 'var(--text)' : 'var(--text-muted)',
            font: 'var(--fw-semibold) var(--fs-sm)/1.2 var(--font-sans)',
            textAlign: 'left', textDecoration: 'none', cursor: 'pointer',
            transition: 'background var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard)',
          }}
        >
          {it.icon && <Icon name={it.icon} size={18} color={active ? 'var(--accent)' : 'currentColor'} />}
          <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{it.label}</span>
        </El>
        <span aria-hidden="true" style={{
          position: 'absolute', right: -12, top: 8, bottom: 8, width: 2,
          background: 'var(--accent)', borderRadius: 2,
          transform: active ? 'scaleY(1)' : 'scaleY(0)',
          transition: 'transform var(--dur-base) var(--ease-out)',
        }} />
      </li>
    );
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      width, height: '100%', background: 'var(--bg)',
      borderRight: '1px solid var(--border)',
      ...style,
    }} {...rest}>
      {header && <div style={{ padding: '24px 24px 20px' }}>{header}</div>}
      <nav aria-label={label} style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: header ? '0 12px 16px' : '16px 12px' }}>
        {groups.map((g, i) => (
          <div key={g.label || i} style={{ marginTop: i ? 20 : 0 }}>
            {g.label && <div style={{
              padding: '8px 12px',
              font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
              letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase',
              color: 'var(--text-subtle)',
            }}>{g.label}</div>}
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
              {g.items.map(row)}
            </ul>
          </div>
        ))}
      </nav>
      {footer && <div style={{ padding: '16px 12px', borderTop: '1px solid var(--border)' }}>{footer}</div>}
    </div>
  );
}
