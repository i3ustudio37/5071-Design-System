import React from 'react';

export interface MediaTileProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Thumbnail image URL. */
  src?: string;
  /** Mono duration badge, e.g. "0:12". */
  duration?: string;
  selected?: boolean;
  /** Selection order number shown in the crimson dot. */
  index?: number;
  kind?: 'video' | 'photo' | 'audio';
  /** CSS aspect-ratio, e.g. "9 / 16". */
  ratio?: string;
}

export function MediaTile(props: MediaTileProps): JSX.Element;
