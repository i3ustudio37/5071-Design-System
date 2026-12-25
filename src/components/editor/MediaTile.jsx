import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * MediaTile — a thumbnail cell for the media picker / album grid. Shows
 * duration, an optional selection index, and a selected state.
 */
export function MediaTile({
  src,
  duration,
  selected = false,
  index,
  kind = 'video',
  ratio = '1 / 1',
  onClick,
  style,
  ...rest
}) {
  return (
    <button onClick={onClick} style={{
      position: 'relative', aspectRatio: ratio, width: '100%', padding: 0,
      border: 'none', borderRadius: 'var(--radius-sm)', overflow: 'hidden',
      background: src ? `center/cover url(${src})` : 'var(--surface-2)',
      boxShadow: selected ? 'inset 0 0 0 2px var(--accent)' : 'inset 0 0 0 1px var(--border)',
      cursor: 'pointer', display: 'block', ...style,
    }} {...rest}>
      {!src && (
        <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={kind === 'audio' ? 'music' : 'image'} size={18} color="var(--text-subtle)" />
        </span>
      )}
      {index != null && (
        <span style={{
          position: 'absolute', top: 6, right: 6, width: 20, height: 20, borderRadius: '50%',
          background: 'var(--accent)', color: 'var(--on-accent)',
          font: 'var(--fw-bold) 11px/20px var(--font-mono)', textAlign: 'center',
        }}>{index}</span>
      )}
      {duration && (
        <span style={{
          position: 'absolute', left: 6, bottom: 6, padding: '1px 5px',
          borderRadius: 'var(--radius-xs)', background: 'rgba(8,8,7,.7)',
          font: 'var(--fw-medium) 10px/1.4 var(--font-mono)', color: 'var(--text)',
          fontVariantNumeric: 'tabular-nums',
        }}>{duration}</span>
      )}
    </button>
  );
}
