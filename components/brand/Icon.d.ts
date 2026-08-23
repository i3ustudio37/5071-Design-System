import React from 'react';

export interface IconProps {
  /** Lucide icon name, e.g. "activity", "dumbbell", "timer". */
  name?: string;
  /** Pixel size (width & height). */
  size?: number;
  /** Stroke thickness. 5071 default is 2. */
  strokeWidth?: number;
  /** Icon color; defaults to currentColor. */
  color?: string;
  style?: React.CSSProperties;
  className?: string;
}

export function Icon(props: IconProps): JSX.Element;
