import React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Lucide icon name. */
  icon?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  /** Fully round instead of rounded-square. */
  round?: boolean;
  disabled?: boolean;
  'aria-label'?: string;
}

export function IconButton(props: IconButtonProps): JSX.Element;
