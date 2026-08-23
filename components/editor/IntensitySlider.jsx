import React from 'react';

/**
 * IntensitySlider — the editor's parameter control: mono label + tabular value
 * above a thin track. Supports a centred origin for bipolar params (-100..100).
 */
export function IntensitySlider({
  label,
  value = 50,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  bipolar = false,
  onChange,
  style,
  ...rest
}) {
  const pct = ((value - min) / (max - min)) * 100;
  const zeroPct = ((0 - min) / (max - min)) * 100;
  const fillLeft = bipolar ? Math.min(pct, zeroPct) : 0;
  const fillWidth = bipolar ? Math.abs(pct - zeroPct) : pct;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, ...style }} {...rest}>
      {(label || label === '') && (
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <span style={{
            font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)',
            textTransform: 'uppercase', color: 'var(--text-subtle)',
          }}>{label}</span>
          <span style={{
            font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-mono)', color: 'var(--text)',
            fontVariantNumeric: 'tabular-nums',
          }}>{value}{unit}</span>
        </div>
      )}
      <div style={{ position: 'relative', height: 24, display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, height: 3, borderRadius: 2, background: 'var(--surface-3)' }} />
        <div style={{ position: 'absolute', left: `${fillLeft}%`, width: `${fillWidth}%`, height: 3, borderRadius: 2, background: 'var(--accent)' }} />
        {bipolar && <div style={{ position: 'absolute', left: `${zeroPct}%`, width: 1, height: 9, background: 'var(--border-strong)' }} />}
        <div style={{
          position: 'absolute', left: `${pct}%`, transform: 'translateX(-50%)',
          width: 16, height: 16, borderRadius: '50%', background: 'var(--text)',
          boxShadow: 'var(--shadow-sm, 0 1px 3px rgba(0,0,0,.5))',
        }} />
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange && onChange(Number(e.target.value))}
          aria-label={label}
          style={{ position: 'absolute', inset: 0, width: '100%', opacity: 0, cursor: 'pointer', margin: 0 }} />
      </div>
    </div>
  );
}
