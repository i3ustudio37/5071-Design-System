import React from 'react';

export interface SheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  title?: string;
  /** android = drag handle + 28px radius; ios = 12px radius + close button. */
  platform?: 'ios' | 'android';
  /** Named detent or any CSS height. */
  detent?: 'small' | 'medium' | 'large' | string;
  scrim?: boolean;
  onClose?: () => void;
  /** Pinned action row at the bottom. */
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export function Sheet(props: SheetProps): JSX.Element;
