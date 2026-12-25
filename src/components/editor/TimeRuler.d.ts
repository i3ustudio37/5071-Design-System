import React from 'react';

export interface TimeRulerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Total seconds shown. */
  duration?: number;
  /** Zoom: pixels per second. */
  pxPerSec?: number;
  /** Seconds between labelled ticks. */
  majorEvery?: number;
  /** Minor ticks per major interval. */
  minorPerMajor?: number;
}

export function TimeRuler(props: TimeRulerProps): JSX.Element;
