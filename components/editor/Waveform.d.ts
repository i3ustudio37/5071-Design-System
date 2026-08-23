import React from 'react';

export interface WaveformProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Explicit peak values 0..1. Omit to generate a deterministic waveform. */
  peaks?: number[];
  /** Bar count when peaks are generated. */
  bars?: number;
  height?: number | string;
  color?: string;
  /** Seed for the generated waveform, so a clip always looks the same. */
  seed?: number;
  gap?: number;
}

export function Waveform(props: WaveformProps): JSX.Element;
