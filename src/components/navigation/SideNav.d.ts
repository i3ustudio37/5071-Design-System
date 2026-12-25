import React from 'react';

export interface SideNavItem { value: string; label: string; icon?: string; /** Renders a link instead of a button. */ href?: string; }
export interface SideNavGroup { /** Uppercase mono label above the group. */ label?: string; items: (string | SideNavItem)[]; }

export interface SideNavProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items?: (string | SideNavItem | SideNavGroup)[];
  value?: string;
  onChange?: (value: string) => void;
  /** Top slot, usually the Logo. */
  header?: React.ReactNode;
  /** Bottom slot, pinned under a hairline. */
  footer?: React.ReactNode;
  /** Rail width in px or any CSS length. Default 240. */
  width?: number | string;
  /** Accessible name of the navigation. Default "Main". */
  label?: string;
}

export function SideNav(props: SideNavProps): JSX.Element;
