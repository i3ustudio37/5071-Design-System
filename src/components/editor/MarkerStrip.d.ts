import React from 'react';

export interface HighlightMarker {
  /** Start position in seconds. */
  at: number;
  /** Span length in seconds. */
  len?: number;
}

export interface MarkerStripProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Length of the source footage in seconds. */
  duration?: number;
  time?: number;
  markers?: HighlightMarker[];
  height?: number;
  /** Drops a marker at the current time. */
  onMark?: () => void;
  markLabel?: string;
}

export function MarkerStrip(props: MarkerStripProps): JSX.Element;
