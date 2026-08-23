import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * Toast — transient feedback. iOS: floating pill near the bottom.
 * Android: snackbar, full-width bar with an optional text action.
 */
export function Toast({
  message,
  tone = 'neutral',
  platform = 'ios',
  icon,
  action,
  onAction,
  style,
  ...rest
}) {
  const ios = platform === 'ios';
  const glyph = icon || { success: 'check-circle-2', danger: 'alert-circle', neutral: null }[tone];
  const toneColor = { success: 'var(--success)', danger: 'var(--danger)', neutral: 'var(--text-muted)' }[tone];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: ios ? '10px 16px' : '14px 12px 14px 16px',
      borderRadius: ios ? 'var(--radius-pill)' : 'var(--radius-xs)',
      background: ios ? 'var(--surface-3)' : 'var(--n-100)',
      color: ios ? 'var(--text)' : 'var(--n-900)',
      boxShadow: 'var(--shadow-lg, 0 12px 32px rgba(0,0,0,.45))',
      width: ios ? 'fit-content' : '100%', maxWidth: '100%', boxSizing: 'border-box', ...style,
    }} {...rest}>
      {glyph && <Icon name={glyph} size={16} color={ios ? toneColor : 'var(--n-700)'} />}
      <span style={{ font: 'var(--fw-medium) var(--fs-xs)/1.3 var(--font-sans)' }}>{message}</span>
      {action && (
        <button onClick={onAction} style={{
          marginLeft: 'auto', border: 'none', background: 'transparent', cursor: 'pointer',
          padding: '4px 2px', color: 'var(--accent)',
          font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
          letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase',
        }}>{action}</button>
      )}
    </div>
  );
}
