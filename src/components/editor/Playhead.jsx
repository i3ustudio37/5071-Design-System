import React from 'react';

/**
 * Playhead — the crimson current-time indicator. Absolutely positioned inside
 * a relatively-positioned timeline body. The only crimson on the timeline.
 */
export function Playhead({ left = '50%', label, style, ...rest }) {
  return (
    <div style={{
      position: 'absolute', top: 0, bottom: 0, left, width: 2,
      background: 'var(--playhead)', pointerEvents: 'none', zIndex: 4, ...style,
    }} {...rest}>
      <div style={{
        position: 'absolute', top: -5, left: '50%', transform: 'translateX(-50%)',
        width: 10, height: 10, borderRadius: 2, background: 'var(--playhead)',
      }} />
      {label && (
        <div style={{
          position: 'absolute', top: -26, left: '50%', transform: 'translateX(-50%)',
          padding: '2px 6px', borderRadius: 'var(--radius-xs)', background: 'var(--playhead)',
          color: 'var(--on-accent)', font: 'var(--fw-bold) 10px/1 var(--font-mono)',
          letterSpacing: 'var(--ls-wide)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums',
        }}>{label}</div>
      )}
    </div>
  );
}
