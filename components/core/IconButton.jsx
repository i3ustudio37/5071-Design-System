import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/** IconButton — square/round icon-only control. */
export function IconButton({
  icon = 'plus',
  variant = 'secondary',  // primary | secondary | ghost
  size = 'md',            // sm | md | lg
  round = false,
  disabled = false,
  'aria-label': ariaLabel,
  style,
  ...rest
}) {
  const dim = { sm: 32, md: 40, lg: 48 }[size];
  const iconSize = { sm: 16, md: 18, lg: 22 }[size];

  const variants = {
    primary: { background: 'var(--accent)', color: 'var(--on-accent)', border: '1px solid transparent', boxShadow: 'var(--shadow-accent)' },
    secondary: { background: 'var(--surface-2)', color: 'var(--text)', border: '1px solid var(--border)' },
    ghost: { background: 'transparent', color: 'var(--text-muted)', border: '1px solid transparent' },
  }[variant];

  return (
    <button
      aria-label={ariaLabel || icon}
      disabled={disabled}
      onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = 'scale(var(--press-scale))')}
      onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: dim, height: dim,
        borderRadius: round ? 'var(--radius-pill)' : 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        transition: 'transform var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-standard)',
        ...variants, ...style,
      }}
      {...rest}
    >
      <Icon name={icon} size={iconSize} />
    </button>
  );
}
