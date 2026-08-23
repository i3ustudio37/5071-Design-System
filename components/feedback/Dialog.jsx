import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * Dialog — centered modal over a scrim. Controlled via `open`.
 */
export function Dialog({ open, onClose, title, children, footer, width = 440, style, ...rest }) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
        background: 'var(--overlay)',
        backdropFilter: 'blur(3px)',
        animation: 'fade-in var(--dur-base) var(--ease-out)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        style={{
          width, maxWidth: '100%',
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-xl)',
          overflow: 'hidden',
          animation: 'pop-in var(--dur-base) var(--ease-out)',
          ...style,
        }}
        {...rest}
      >
        {title && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '18px 20px', borderBottom: '1px solid var(--border)',
          }}>
            <h3 style={{ font: 'var(--fw-semibold) var(--fs-lg)/1 var(--font-sans)', color: 'var(--text)' }}>{title}</h3>
            <button onClick={onClose} aria-label="Close" style={{
              display: 'inline-flex', border: 'none', background: 'transparent',
              color: 'var(--text-subtle)', cursor: 'pointer', padding: 4,
            }}><Icon name="x" size={18} /></button>
          </div>
        )}
        <div style={{ padding: 20, color: 'var(--text)', font: 'var(--text-body)' }}>{children}</div>
        {footer && (
          <div style={{
            display: 'flex', justifyContent: 'flex-end', gap: 10,
            padding: '14px 20px', borderTop: '1px solid var(--border)',
            background: 'var(--surface)',
          }}>{footer}</div>
        )}
      </div>
    </div>
  );
}
