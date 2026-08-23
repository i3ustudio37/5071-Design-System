import React from 'react';

export interface IntensitySliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  label?: string;
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  /** Suffix after the value, e.g. "%" or "s". */
  unit?: string;
  /** Fill from zero instead of from the left (e.g. -100..100). */
  bipolar?: boolean;
  onChange?: (value: number) => void;
}

export function IntensitySlider(props: IntensitySliderProps): JSX.Element;
