import React from 'react';
import { TimeRuler } from './TimeRuler.jsx';
import { Playhead } from './Playhead.jsx';

/**
 * Timeline — the scrollable timeline body: ruler on top, Track lanes below,
 * one Playhead pinned over everything. Pass Track children.
 */
export function Timeline({
  duration = 30,
  pxPerSec = 24,
  time = 0,
  timeLabel,
  ruler = true,
  padStart = 40,
  children,
  style,
  ...rest
}) {
  return (
    <div style={{
      position: 'relative', background: 'var(--timeline-bg)', overflowX: 'auto',
      overflowY: 'hidden', padding: '10px 0 12px', ...style,
    }} {...rest}>
      <div style={{ position: 'relative', paddingLeft: padStart, paddingRight: padStart, width: 'max-content', minWidth: '100%' }}>
        {ruler && <TimeRuler duration={duration} pxPerSec={pxPerSec} style={{ marginBottom: 6, marginLeft: 26 }} />}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--timeline-gap)' }}>
          {children}
        </div>
        <Playhead left={padStart + 26 + time * pxPerSec} label={timeLabel} style={{ top: 4, bottom: 0 }} />
      </div>
    </div>
  );
}
