import React from 'react';

export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options?: (string | { value: string; label: string })[];
  value?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md';
}

export function SegmentedControl(props: SegmentedControlProps): JSX.Element;
