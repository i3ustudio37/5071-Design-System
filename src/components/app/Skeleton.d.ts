import React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: 'text' | 'title' | 'thumb' | 'tile' | 'circle';
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  /** Number of stacked bars (text only; the last is shortened). */
  lines?: number;
}

export function Skeleton(props: SkeletonProps): JSX.Element;
