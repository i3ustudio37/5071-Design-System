import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * ToolRail — the horizontally scrolling bottom tool row of the editor.
 * Items: { id, icon, label }. Sparse icons + a small label, one active item.
 */
export function ToolRail({
  items = [],
  active,
  onSelect,
  compact = false,
  style,
  ...rest
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: compact ? 4 : 2,
      overflowX: 'auto', padding: '10px 12px calc(10px + env(safe-area-inset-bottom, 0px))',
      background: 'var(--bg-elevated)', borderTop: '1px solid var(--border)',
      scrollbarWidth: 'none', ...style,
    }} {...rest}>
      {items.map(it => {
        const on = it.id === active;
        return (
          <button key={it.id} onClick={() => onSelect && onSelect(it.id)} style={{
            flex: '0 0 auto', minWidth: compact ? 56 : 64, border: 'none', background: 'transparent',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            padding: '6px 4px', cursor: 'pointer', color: on ? 'var(--text)' : 'var(--text-subtle)',
          }}>
            <span style={{
              width: 38, height: 38, borderRadius: 'var(--radius-md)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: on ? 'var(--surface-3)' : 'transparent',
              boxShadow: on ? 'inset 0 0 0 1px var(--border-strong)' : 'none',
            }}>
              <Icon name={it.icon} size={18} />
            </span>
            <span style={{
              font: 'var(--fw-medium) 10px/1 var(--font-sans)', whiteSpace: 'nowrap',
            }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}
