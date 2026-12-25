import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * ExportProgress — the render/export readout: big mono percentage, a thin
 * determinate bar, and the output spec line.
 */
export function ExportProgress({
  value = 0,
  status = 'Exporting',
  spec,
  eta,
  done = false,
  style,
  ...rest
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, ...style }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        {done
          ? <Icon name="check-circle-2" size={26} color="var(--success)" />
          : <span style={{
              font: 'var(--fw-bold) var(--fs-4xl)/0.9 var(--font-display)', color: 'var(--text)',
              letterSpacing: 'var(--ls-tight)', fontVariantNumeric: 'tabular-nums',
            }}>{Math.round(value)}<span style={{ fontSize: '0.5em' }}>%</span></span>}
        <span style={{
          marginLeft: 'auto', font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
          letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase',
          color: done ? 'var(--success)' : 'var(--text-subtle)',
        }}>{status}</span>
      </div>
      <div style={{ height: 4, borderRadius: 2, background: 'var(--surface-3)', overflow: 'hidden' }}>
        <div style={{
          width: `${done ? 100 : value}%`, height: '100%',
          background: done ? 'var(--success)' : 'var(--accent)',
          transition: 'width 280ms var(--ease-out, ease)',
        }} />
      </div>
      {(spec || eta) && (
        <div style={{
          display: 'flex', gap: 8, font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)',
          color: 'var(--text-subtle)', letterSpacing: 'var(--ls-wide)',
        }}>
          {spec && <span>{spec}</span>}
          {spec && eta && <span>·</span>}
          {eta && <span>{eta}</span>}
        </div>
      )}
    </div>
  );
}
