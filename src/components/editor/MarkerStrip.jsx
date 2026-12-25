import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * MarkerStrip — the long-form → highlights primitive. A scrub bar you tap
 * while watching; each tap drops a marker, and the marked spans become the
 * highlight cut. `markers` are {at, len} in seconds.
 */
export function MarkerStrip({
  duration = 600,
  time = 0,
  markers = [],
  height = 44,
  onMark,
  markLabel = 'MARK',
  style,
  ...rest
}) {
  const pct = v => `${(v / duration) * 100}%`;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, ...style }} {...rest}>
      <div style={{
        position: 'relative', flex: 1, height, borderRadius: 'var(--radius-sm)',
        background: 'var(--surface-inset)', boxShadow: 'inset 0 0 0 1px var(--border)',
        overflow: 'hidden',
      }}>
        {markers.map((m, i) => (
          <div key={i} style={{
            position: 'absolute', top: 0, bottom: 0, left: pct(m.at), width: pct(m.len || 6),
            background: 'var(--marker-soft)', borderLeft: '2px solid var(--marker)',
          }} />
        ))}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: pct(time), width: 2, background: 'var(--playhead)' }} />
      </div>
      {onMark && (
        <button onClick={onMark} style={{
          flex: '0 0 auto', height, minWidth: 72, padding: '0 14px', border: 'none',
          borderRadius: 'var(--radius-sm)', background: 'var(--accent)', color: 'var(--on-accent)',
          font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, cursor: 'pointer',
        }}>
          <Icon name="flag" size={13} />{markLabel}
        </button>
      )}
    </div>
  );
}
