import React from 'react';

export interface PropertyPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  /** Uppercase mono kicker above the title. */
  eyebrow?: string;
  onBack?: () => void;
  onClose?: () => void;
  /** Shows the crimson confirm check. */
  onConfirm?: () => void;
  height?: number | string;
  children?: React.ReactNode;
}

export function PropertyPanel(props: PropertyPanelProps): JSX.Element;
