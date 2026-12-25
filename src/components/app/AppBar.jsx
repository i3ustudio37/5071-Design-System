import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * AppBar — top chrome. iOS: 44pt bar, optional large title on list roots.
 * Android: 64dp bar, inline title, no large-title collapse.
 */
export function AppBar({
  title,
  platform = 'ios',
  large = false,
  onBack,
  backLabel,
  actions,
  border = false,
  style,
  ...rest
}) {
  const ios = platform === 'ios';
  const h = ios ? 44 : 64;
  const act = {
    width: ios ? 36 : 44, height: ios ? 36 : 44, border: 'none', background: 'transparent',
    color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center',
    justifyContent: 'center', padding: 0, borderRadius: 'var(--radius-sm)',
  };
  return (
    <div style={{
      flex: '0 0 auto', background: 'var(--bg)',
      borderBottom: border ? '1px solid var(--border)' : 'none', ...style,
    }} {...rest}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: ios ? 2 : 8, height: h, padding: ios ? '0 8px' : '0 4px 0 8px' }}>
        {onBack && (
          <button onClick={onBack} style={{ ...act, width: 'auto', gap: 2, padding: ios ? '0 6px' : 0 }} aria-label="Back">
            <Icon name={ios ? 'chevron-left' : 'arrow-left'} size={ios ? 22 : 20} />
            {ios && backLabel && <span style={{ font: 'var(--fw-regular) var(--fs-md)/1 var(--font-sans)', color: 'var(--accent)' }}>{backLabel}</span>}
          </button>
        )}
        {!(ios && large) && (
          <span style={{
            font: `var(--fw-semibold) ${ios ? 'var(--fs-md)' : 'var(--fs-xl)'}/1 var(--font-sans)`,
            color: 'var(--text)',
            position: ios ? 'absolute' : 'static', left: ios ? '50%' : undefined,
            transform: ios ? 'translateX(-50%)' : undefined,
            paddingLeft: ios || onBack ? 0 : 8,
          }}>{title}</span>
        )}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
          {(actions || []).map(a => (
            <button key={a.id || a.icon} onClick={a.onClick} aria-label={a.label || a.icon} style={act}>
              <Icon name={a.icon} size={ios ? 19 : 21} color={a.accent ? 'var(--accent)' : 'var(--text)'} />
            </button>
          ))}
        </div>
      </div>
      {ios && large && (
        <div style={{ padding: '2px 16px 10px' }}>
          <span style={{
            font: 'var(--fw-bold) var(--fs-2xl)/1 var(--font-display)',
            letterSpacing: 'var(--ls-tight)', color: 'var(--text)',
          }}>{title}</span>
        </div>
      )}
    </div>
  );
}
