import React from 'react';

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  message: React.ReactNode;
  tone?: 'neutral' | 'success' | 'danger';
  /** ios = floating pill; android = full-width snackbar. */
  platform?: 'ios' | 'android';
  /** Override the tone glyph. */
  icon?: string;
  /** Uppercase mono action label, e.g. "Undo". */
  action?: string;
  onAction?: () => void;
}

export function Toast(props: ToastProps): JSX.Element;
