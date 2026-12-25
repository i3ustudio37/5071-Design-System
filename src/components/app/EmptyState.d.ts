import React from 'react';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Lucide icon name. */
  icon?: string;
  title?: string;
  /** One clause of coach copy. */
  body?: string;
  /** At most one action. */
  action?: string;
  onAction?: () => void;
}

export function EmptyState(props: EmptyStateProps): JSX.Element;
