import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * Transport — play/pause, frame step, undo/redo and the mono timecode readout
 * that sits between the preview and the timeline.
 */
export function Transport({
  playing = false,
  current = '00:00',
  total = '00:00',
  onPlay,
  onStepBack,
  onStepForward,
  onUndo,
  onRedo,
  onFullscreen,
  style,
  ...rest
}) {
  const ghost = {
    width: 32, height: 32, borderRadius: 'var(--radius-sm)', border: 'none',
    background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
  };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, ...style }} {...rest}>
      {onUndo && <button style={ghost} onClick={onUndo} aria-label="Undo"><Icon name="undo-2" size={16} /></button>}
      {onRedo && <button style={ghost} onClick={onRedo} aria-label="Redo"><Icon name="redo-2" size={16} /></button>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, margin: '0 auto' }}>
        {onStepBack && <button style={ghost} onClick={onStepBack} aria-label="Previous frame"><Icon name="chevron-first" size={16} /></button>}
        <button onClick={onPlay} aria-label={playing ? 'Pause' : 'Play'} style={{
          width: 38, height: 38, borderRadius: 'var(--radius-pill)', border: 'none',
          background: 'var(--surface-3)', color: 'var(--text)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
        }}>
          <Icon name={playing ? 'pause' : 'play'} size={17} />
        </button>
        {onStepForward && <button style={ghost} onClick={onStepForward} aria-label="Next frame"><Icon name="chevron-last" size={16} /></button>}
        <span style={{
          marginLeft: 8, font: 'var(--fw-medium) var(--fs-3xs)/1 var(--font-mono)',
          letterSpacing: 'var(--ls-wide)', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums',
        }}>
          <span style={{ color: 'var(--text)' }}>{current}</span> / {total}
        </span>
      </div>
      {onFullscreen && <button style={ghost} onClick={onFullscreen} aria-label="Fullscreen"><Icon name="maximize-2" size={15} /></button>}
    </div>
  );
}
