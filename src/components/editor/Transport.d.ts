import React from 'react';

export interface TransportProps extends React.HTMLAttributes<HTMLDivElement> {
  playing?: boolean;
  /** Mono current timecode. */
  current?: string;
  /** Mono total timecode. */
  total?: string;
  onPlay?: () => void;
  onStepBack?: () => void;
  onStepForward?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onFullscreen?: () => void;
}

export function Transport(props: TransportProps): JSX.Element;
