import React from 'react';

export interface ListItemProps extends React.HTMLAttributes<HTMLDivElement> {
  title: React.ReactNode;
  /** Secondary line under the title. */
  meta?: React.ReactNode;
  /** Leading node: icon, thumbnail, or date block. */
  leading?: React.ReactNode;
  /** Trailing node (replaces the chevron), e.g. a Badge or count. */
  trailing?: React.ReactNode;
  /** Show a trailing chevron when no `trailing` node. */
  chevron?: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

export function ListItem(props: ListItemProps): JSX.Element;
