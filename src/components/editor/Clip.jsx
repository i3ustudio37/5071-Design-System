import React from 'react';
import { Icon } from '../brand/Icon.jsx';
import { Waveform } from './Waveform.jsx';

const KIND = {
  video:   { fill: 'var(--track-video)',   edge: 'var(--track-video-edge)',   icon: null },
  audio:   { fill: 'var(--track-audio)',   edge: 'var(--track-audio-edge)',   icon: 'music' },
  text:    { fill: 'var(--track-text)',    edge: 'var(--track-text-edge)',    icon: 'type' },
  sticker: { fill: 'var(--track-sticker)', edge: 'var(--track-sticker-edge)', icon: 'sparkles' },
  effect:  { fill: 'var(--track-effect)',  edge: 'var(--track-effect-edge)',  icon: 'wand-2' },
};

/**
 * Clip — one segment on the timeline. Video clips show a filmstrip of
 * thumbnails; audio clips a waveform; text/sticker/effect a labelled bar.
 * Selected clips get crimson trim handles.
 */
export function Clip({
  kind = 'video',
  label,
  duration,
  thumb,
  thumbs,
  selected = false,
  height,
  width = 160,
  onClick,
  style,
  ...rest
}) {
  const k = KIND[kind] || KIND.video;
  const h = height || (kind === 'video' ? 'var(--track-h-video)' : kind === 'audio' ? 'var(--track-h-audio)' : 'var(--track-h-text)');
  const strip = thumbs && thumbs.length ? thumbs : (thumb ? [thumb, thumb, thumb, thumb] : null);

  return (
    <div onClick={onClick} style={{
      position: 'relative', width, height: h, flex: '0 0 auto',
      borderRadius: 'var(--clip-radius)',
      background: k.fill,
      boxShadow: selected ? 'inset 0 0 0 2px var(--clip-selected)' : `inset 0 0 0 1px ${k.edge}`,
      overflow: 'hidden', cursor: onClick ? 'pointer' : 'default',
      transition: 'box-shadow var(--dur-fast, 120ms) var(--ease-out, ease)',
      ...style,
    }} {...rest}>
      {strip && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
          {strip.map((src, i) => (
            <div key={i} style={{
              flex: 1, backgroundImage: `url(${src})`, backgroundSize: 'cover',
              backgroundPosition: 'center', borderRight: i < strip.length - 1 ? '1px solid rgba(0,0,0,.35)' : 'none',
            }} />
          ))}
        </div>
      )}
      {kind === 'audio' && (
        <div style={{ position: 'absolute', inset: '4px 6px' }}>
          <Waveform height="100%" bars={Math.max(12, Math.round(width / 5))} />
        </div>
      )}
      {(label || duration) && (
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 0,
          display: 'flex', alignItems: 'center', gap: 4, padding: '2px 6px',
          background: strip ? 'linear-gradient(to top, rgba(8,8,7,.82), rgba(8,8,7,0))' : 'transparent',
        }}>
          {k.icon && !strip && <Icon name={k.icon} size={11} color="var(--text-muted)" />}
          {label && <span style={{
            font: 'var(--fw-semibold) 10px/1 var(--font-sans)', color: 'var(--text)',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{label}</span>}
          {duration && <span style={{
            marginLeft: 'auto', font: 'var(--fw-medium) 9px/1 var(--font-mono)',
            color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums',
          }}>{duration}</span>}
        </div>
      )}
      {selected && ['left', 'right'].map(side => (
        <div key={side} style={{
          position: 'absolute', top: 0, bottom: 0, [side]: 0, width: 10,
          background: 'var(--clip-selected)', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          borderRadius: side === 'left' ? 'var(--clip-radius) 0 0 var(--clip-radius)' : '0 var(--clip-radius) var(--clip-radius) 0',
        }}>
          <div style={{ width: 2, height: '38%', background: 'var(--on-accent)', borderRadius: 1 }} />
        </div>
      ))}
    </div>
  );
}
