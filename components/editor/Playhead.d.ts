import React from 'react';

export interface PlayheadProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Offset within the positioned timeline body. */
  left?: number | string;
  /** Timecode chip above the head. */
  label?: string;
}

export function Playhead(props: PlayheadProps): JSX.Element;
