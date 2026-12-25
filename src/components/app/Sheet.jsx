import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * Sheet — generic bottom sheet. iOS: detent heights, no handle by default.
 * Android: drag handle, taller corner radius. Use PropertyPanel for editor tools.
 */
export function Sheet({
  open = true,
  title,
  platform = 'android',
  detent = 'medium',
  scrim = true,
  onClose,
  footer,
  children,
  style,
  ...rest
}) {
  if (!open) return null;
  const android = platform === 'android';
  const h = { small: '32%', medium: '52%', large: '88%' }[detent] || detent;
  return (
    <div style={{
      position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
      justifyContent: 'flex-end', zIndex: 30, ...style,
    }} {...rest}>
      {scrim && <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'var(--overlay)', backdropFilter: 'blur(3px)' }} />}
      <div style={{
        position: 'relative', height: h, display: 'flex', flexDirection: 'column',
        background: 'var(--bg-elevated)', borderTop: '1px solid var(--border)',
        borderRadius: `${android ? 28 : 12}px ${android ? 28 : 12}px 0 0`,
        boxShadow: 'var(--shadow-xl, 0 -18px 48px rgba(0,0,0,.5))',
      }}>
        {android && (
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10 }}>
            <div style={{ width: 32, height: 4, borderRadius: 2, background: 'var(--border-strong)' }} />
          </div>
        )}
        {(title || onClose) && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: android ? '10px 16px 6px' : '14px 12px 8px' }}>
            {title && <span style={{ font: 'var(--fw-semibold) var(--fs-md)/1.2 var(--font-sans)', color: 'var(--text)' }}>{title}</span>}
            {onClose && !android && (
              <button onClick={onClose} aria-label="Close" style={{
                marginLeft: 'auto', width: 32, height: 32, border: 'none', borderRadius: '50%',
                background: 'var(--surface-3)', color: 'var(--text-muted)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
              }}><Icon name="x" size={16} /></button>
            )}
          </div>
        )}
        <div style={{ flex: 1, overflowY: 'auto', padding: '4px 16px 16px' }}>{children}</div>
        {footer && <div style={{ padding: '12px 16px calc(16px + env(safe-area-inset-bottom, 0px))', borderTop: '1px solid var(--border)' }}>{footer}</div>}
      </div>
    </div>
  );
}
