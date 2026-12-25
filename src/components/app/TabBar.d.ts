import React from 'react';

export interface TabBarItem {
  id: string;
  /** Lucide icon name. */
  icon: string;
  label: string;
}

export interface TabBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 3–5 destinations. */
  items?: TabBarItem[];
  active?: string;
  onSelect?: (id: string) => void;
  /** ios = 49pt crimson icon+label; android = 80dp indicator pill. */
  platform?: 'ios' | 'android';
}

export function TabBar(props: TabBarProps): JSX.Element;
