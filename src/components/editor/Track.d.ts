import React from 'react';

export interface TrackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Lane class — sets default height and glyph. */
  kind?: 'video' | 'audio' | 'text' | 'sticker' | 'effect';
  /** Override the lane glyph (Lucide name). */
  icon?: string;
  height?: number | string;
  /** Renders a dashed add affordance after the clips. */
  onAdd?: () => void;
  addLabel?: string;
  /** Clip children. */
  children?: React.ReactNode;
}

export function Track(props: TrackProps): JSX.Element;
