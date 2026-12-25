import React from 'react';
import { Icon } from '../brand/Icon.jsx';

/**
 * Track — one horizontal lane of the timeline. Holds Clips, with an optional
 * lane glyph on the left and an "add" affordance at the end.
 */
export function Track({
  kind = 'video',
  icon,
  height,
  children,
  onAdd,
  addLabel = 'Add',
  style,
  ...rest
}) {
  const h = height || (kind === 'video' ? 'var(--track-h-video)' : kind === 'audio' ? 'var(--track-h-audio)' : 'var(--track-h-text)');
  const glyph = icon || { video: 'film', audio: 'music', text: 'type', sticker: 'sparkles', effect: 'wand-2' }[kind];
  return (
    <div style={{ display: 'flex', alignItems: 'stretch', gap: 6, height: h, ...style }} {...rest}>
      {glyph && (
        <div style={{
          width: 20, flex: '0 0 20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name={glyph} size={13} color="var(--text-subtle)" />
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 3, minWidth: 0 }}>
        {children}
        {onAdd && (
          <button onClick={onAdd} style={{
            flex: '0 0 auto', width: 34, border: '1px dashed var(--border-strong)',
            background: 'transparent', borderRadius: 'var(--clip-radius)',
            color: 'var(--text-subtle)', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', padding: 0,
          }} aria-label={addLabel}>
            <Icon name="plus" size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
