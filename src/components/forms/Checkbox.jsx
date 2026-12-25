import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/** Checkbox — square, crimson when checked. */
export function Checkbox({ checked = false, onChange, label, disabled = false, style, ...rest }) {
  return (
    <label style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1,
      font: 'var(--fw-medium) var(--fs-sm)/1 var(--font-sans)', color: 'var(--text)',
      userSelect: 'none', ...style,
    }} {...rest}>
      <span
        onClick={() => !disabled && onChange && onChange(!checked)}
        style={{
          width: 20, height: 20, flex: '0 0 auto',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: 'var(--radius-xs)',
          border: '1px solid',
          borderColor: checked ? 'var(--accent)' : 'var(--border-strong)',
          background: checked ? 'var(--accent)' : 'var(--surface-inset)',
          transition: 'all var(--dur-fast) var(--ease-standard)',
        }}
      >
        {checked && <Icon name="check" size={14} color="#fff" strokeWidth={3} />}
      </span>
      {label}
    </label>
  );
}
