import React from 'react';

export interface ColorParam {
  id: string;
  label: string;
  value: number;
  /** Fill from the centre (‑100..100). */
  bipolar?: boolean;
}

export interface ColorGradeProps extends React.HTMLAttributes<HTMLDivElement> {
  params?: ColorParam[];
  /** Controlled active parameter id. */
  active?: string;
  onSelect?: (id: string) => void;
  onChange?: (id: string, value: number) => void;
  onReset?: () => void;
}

export function ColorGrade(props: ColorGradeProps): JSX.Element;
