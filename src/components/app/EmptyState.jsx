import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * EmptyState — no drafts, no media, no search results. One line of coach copy
 * and at most one action; never an illustration.
 */
export function EmptyState({
  icon = 'inbox',
  title,
  body,
  action,
  onAction,
  style,
  ...rest
}) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 10, padding: '48px 32px', textAlign: 'center', ...style,
    }} {...rest}>
      <span style={{
        width: 44, height: 44, borderRadius: 'var(--radius-md)', display: 'flex',
        alignItems: 'center', justifyContent: 'center', background: 'var(--surface-2)',
        boxShadow: 'inset 0 0 0 1px var(--border)',
      }}>
        <Icon name={icon} size={20} color="var(--text-subtle)" />
      </span>
      {title && <span style={{ font: 'var(--fw-semibold) var(--fs-md)/1.2 var(--font-sans)', color: 'var(--text)' }}>{title}</span>}
      {body && <span style={{ font: 'var(--fw-regular) var(--fs-xs)/1.5 var(--font-sans)', color: 'var(--text-muted)', maxWidth: 260, textWrap: 'pretty' }}>{body}</span>}
      {action && (
        <button onClick={onAction} style={{
          marginTop: 6, padding: '9px 16px', borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-strong)', background: 'transparent', cursor: 'pointer',
          color: 'var(--text)', font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)',
        }}>{action}</button>
      )}
    </div>
  );
}
