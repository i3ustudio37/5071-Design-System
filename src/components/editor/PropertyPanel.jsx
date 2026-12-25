import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * PropertyPanel — the bottom sheet that rises over the timeline when a clip
 * tool is chosen. Title row + optional back/close + content.
 */
export function PropertyPanel({
  title,
  eyebrow,
  onBack,
  onClose,
  onConfirm,
  height,
  children,
  style,
  ...rest
}) {
  const ghost = {
    width: 32, height: 32, borderRadius: 'var(--radius-sm)', border: 'none',
    background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
  };
  return (
    <div style={{
      background: 'var(--bg-elevated)', borderTop: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
      boxShadow: 'var(--shadow-lg, 0 -12px 32px rgba(0,0,0,.45))',
      height, display: 'flex', flexDirection: 'column', ...style,
    }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px 8px' }}>
        {onBack && <button style={ghost} onClick={onBack} aria-label="Back"><Icon name="chevron-left" size={18} /></button>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
          {eyebrow && <span style={{
            font: 'var(--fw-bold) 9px/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)',
            textTransform: 'uppercase', color: 'var(--text-subtle)',
          }}>{eyebrow}</span>}
          {title && <span style={{ font: 'var(--fw-semibold) var(--fs-sm)/1.2 var(--font-sans)', color: 'var(--text)' }}>{title}</span>}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          {onConfirm && <button onClick={onConfirm} aria-label="Confirm" style={{ ...ghost, color: 'var(--accent)' }}><Icon name="check" size={19} /></button>}
          {onClose && <button style={ghost} onClick={onClose} aria-label="Close"><Icon name="x" size={18} /></button>}
        </div>
      </div>
      <div style={{ padding: '4px 16px 16px', overflowY: 'auto', flex: 1 }}>{children}</div>
    </div>
  );
}
