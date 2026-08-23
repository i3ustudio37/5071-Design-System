import React from 'react';

export type ClipKind = 'video' | 'audio' | 'text' | 'sticker' | 'effect';

export interface ClipProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Track class — drives the muted lane hue. */
  kind?: ClipKind;
  label?: string;
  /** Mono duration readout, e.g. "0:04". */
  duration?: string;
  /** Single thumbnail repeated as a filmstrip. */
  thumb?: string;
  /** Explicit filmstrip frames (wins over thumb). */
  thumbs?: string[];
  /** Crimson trim handles + selection ring. */
  selected?: boolean;
  height?: number | string;
  width?: number | string;
}

export function Clip(props: ClipProps): JSX.Element;
