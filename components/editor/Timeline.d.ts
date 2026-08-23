import React from 'react';

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  duration?: number;
  /** Zoom: pixels per second. */
  pxPerSec?: number;
  /** Current time in seconds — positions the playhead. */
  time?: number;
  /** Timecode chip on the playhead. */
  timeLabel?: string;
  ruler?: boolean;
  /** Dead space before/after the content so the head can reach the ends. */
  padStart?: number;
  /** Track lanes. */
  children?: React.ReactNode;
}

export function Timeline(props: TimelineProps): JSX.Element;
