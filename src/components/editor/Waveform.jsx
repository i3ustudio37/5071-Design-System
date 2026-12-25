import React from 'react';

/**
 * Waveform — deterministic audio waveform bars. No canvas; pure divs so it
 * scales inside clips and audio panels alike.
 */
export function Waveform({
  peaks,
  bars = 48,
  height = 20,
  color = 'var(--track-audio-edge)',
  seed = 7,
  gap = 1,
  style,
  ...rest
}) {
  const data = React.useMemo(() => {
    if (peaks && peaks.length) return peaks;
    const out = [];
    let s = seed * 9301;
    for (let i = 0; i < bars; i++) {
      s = (s * 9301 + 49297) % 233280;
      const r = s / 233280;
      const env = 0.45 + 0.55 * Math.abs(Math.sin(i / (bars / 6)));
      out.push(Math.max(0.12, Math.min(1, r * 0.7 + env * 0.5)));
    }
    return out;
  }, [peaks, bars, seed]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap, height, width: '100%', ...style }} {...rest}>
      {data.map((v, i) => (
        <div key={i} style={{
          flex: 1, height: `${Math.round(v * 100)}%`, minWidth: 1,
          background: color, borderRadius: 1,
        }} />
      ))}
    </div>
  );
}
