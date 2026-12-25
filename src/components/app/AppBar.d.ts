import React from 'react';

export interface AppBarAction {
  id?: string;
  /** Lucide icon name. */
  icon: string;
  label?: string;
  /** Tint the glyph crimson (primary action only). */
  accent?: boolean;
  onClick?: () => void;
}

export interface AppBarProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  /** ios = 44pt bar (centred title); android = 64dp bar (left title). */
  platform?: 'ios' | 'android';
  /** iOS large title under the bar — list roots only. */
  large?: boolean;
  onBack?: () => void;
  /** iOS back label next to the chevron. */
  backLabel?: string;
  actions?: AppBarAction[];
  /** Hairline under the bar (use when content scrolls beneath). */
  border?: boolean;
}

export function AppBar(props: AppBarProps): JSX.Element;
