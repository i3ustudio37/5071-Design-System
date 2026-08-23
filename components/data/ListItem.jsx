import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * ListItem — a row: optional leading media/icon, title + meta,
 * optional trailing content or chevron. Used for workouts, settings,
 * exercise lists.
 */
export function ListItem({
  title,
  meta,
  leading,          // node — icon/thumbnail/date block
  trailing,         // node — replaces default chevron
  chevron = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const interactive = !!onClick;
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '12px 14px',
        borderRadius: 'var(--radius-md)',
        background: interactive && hover ? 'var(--surface-2)' : 'transparent',
        cursor: interactive ? 'pointer' : 'default',
        transition: 'background var(--dur-fast) var(--ease-standard)',
        ...style,
      }}
      {...rest}
    >
      {leading && <div style={{ flex: '0 0 auto', display: 'flex' }}>{leading}</div>}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <span style={{
          font: 'var(--fw-semibold) var(--fs-sm)/1.2 var(--font-sans)',
          color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>{title}</span>
        {meta && <span style={{
          font: 'var(--fw-regular) var(--fs-xs)/1.2 var(--font-sans)',
          color: 'var(--text-subtle)',
        }}>{meta}</span>}
      </div>
      {trailing && <div style={{ flex: '0 0 auto' }}>{trailing}</div>}
      {!trailing && chevron && <Icon name="chevron-right" size={18} color="var(--text-subtle)" />}
    </div>
  );
}
