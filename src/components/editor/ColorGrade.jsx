import React from 'react';
import { IntensitySlider } from './IntensitySlider.jsx';

const DEFAULTS = [
  { id: 'exposure',   label: 'Exposure',   value: 0,  bipolar: true },
  { id: 'contrast',   label: 'Contrast',   value: 12, bipolar: true },
  { id: 'saturation', label: 'Saturation', value: -8, bipolar: true },
  { id: 'temp',       label: 'Temperature', value: 0, bipolar: true },
];

/**
 * ColorGrade — the colour adjustment panel: a row of parameter chips and the
 * slider for the selected parameter. Params are {id,label,value,bipolar}.
 */
export function ColorGrade({
  params = DEFAULTS,
  active,
  onSelect,
  onChange,
  onReset,
  style,
  ...rest
}) {
  const [localActive, setLocalActive] = React.useState(active || params[0]?.id);
  const cur = params.find(p => p.id === (active || localActive)) || params[0];
  const pick = id => { setLocalActive(id); onSelect && onSelect(id); };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, ...style }} {...rest}>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {params.map(p => {
          const on = p.id === cur.id;
          return (
            <button key={p.id} onClick={() => pick(p.id)} style={{
              flex: '0 0 auto', padding: '7px 12px', borderRadius: 'var(--radius-pill)',
              border: on ? '1px solid var(--accent)' : '1px solid var(--border)',
              background: on ? 'var(--accent-soft)' : 'transparent',
              color: on ? 'var(--text)' : 'var(--text-muted)',
              font: 'var(--fw-medium) var(--fs-xs)/1 var(--font-sans)', cursor: 'pointer',
            }}>{p.label}</button>
          );
        })}
      </div>
      <IntensitySlider label={cur.label} value={cur.value} bipolar={cur.bipolar}
        min={cur.bipolar ? -100 : 0} max={100}
        onChange={v => onChange && onChange(cur.id, v)} />
      {onReset && (
        <button onClick={onReset} style={{
          alignSelf: 'flex-start', border: 'none', background: 'transparent', padding: 0,
          font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)',
          textTransform: 'uppercase', color: 'var(--text-subtle)', cursor: 'pointer',
        }}>Reset all</button>
      )}
    </div>
  );
}
