import React from 'react';

export interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  /** Footer node, typically action Buttons. */
  footer?: React.ReactNode;
  width?: number;
  children?: React.ReactNode;
}

export function Dialog(props: DialogProps): JSX.Element | null;
