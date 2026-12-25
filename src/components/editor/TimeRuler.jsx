import React from 'react';

function fmt(s) {
  const m = Math.floor(s / 60), r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, '0')}`;
}

/**
 * TimeRuler — the tick strip above the tracks. Major tick + mono timecode
 * every `majorEvery` seconds, minor ticks between.
 */
export function TimeRuler({
  duration = 30,
  pxPerSec = 24,
  majorEvery = 5,
  minorPerMajor = 5,
  style,
  ...rest
}) {
  const majors = Math.floor(duration / majorEvery) + 1;
  return (
    <div style={{
      position: 'relative', height: 'var(--ruler-h)', width: duration * pxPerSec,
      flex: '0 0 auto', ...style,
    }} {...rest}>
      {Array.from({ length: majors }).map((_, i) => {
        const t = i * majorEvery;
        return (
          <React.Fragment key={i}>
            <div style={{ position: 'absolute', left: t * pxPerSec, top: 0, bottom: 6, width: 1, background: 'var(--timeline-ruler)' }} />
            <span style={{
              position: 'absolute', left: t * pxPerSec + 4, top: 1,
              font: 'var(--fw-medium) 9px/1 var(--font-mono)', color: 'var(--text-subtle)',
              letterSpacing: 'var(--ls-wide)', fontVariantNumeric: 'tabular-nums',
            }}>{fmt(t)}</span>
            {i < majors - 1 && Array.from({ length: minorPerMajor - 1 }).map((__, j) => (
              <div key={j} style={{
                position: 'absolute', left: (t + (j + 1) * (majorEvery / minorPerMajor)) * pxPerSec,
                bottom: 6, height: 4, width: 1, background: 'var(--timeline-ruler-minor)',
              }} />
            ))}
          </React.Fragment>
        );
      })}
    </div>
  );
}
