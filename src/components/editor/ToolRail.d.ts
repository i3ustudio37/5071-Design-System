import React from 'react';

export interface ToolRailItem {
  id: string;
  /** Lucide icon name. */
  icon: string;
  label: string;
}

export interface ToolRailProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: ToolRailItem[];
  /** Id of the active tool. */
  active?: string;
  onSelect?: (id: string) => void;
  /** Tighter item width for sub-tool rows. */
  compact?: boolean;
}

export function ToolRail(props: ToolRailProps): JSX.Element;
