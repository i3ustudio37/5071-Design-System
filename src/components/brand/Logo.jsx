import React from 'react';

/**
 * Logo — the 5071 brand mark. Renders the supplied PNG artwork
 * (never a redrawn/approximated mark).
 *
 * variant: "mark" (square) | "horizontal"
 * tone:    "white" | "ink" | "crimson"  (matches available artwork)
 *
 * Path resolution: pass `base` = relative path to the design-system
 * root from the consuming page (default assumes assets are alongside).
 */
export function Logo({
  variant = 'horizontal',
  tone = 'white',
  height,
  base = '',
  alt = '5071',
  style,
  className,
  ...rest
}) {
  const file = `logo-${variant === 'mark' ? 'mark' : 'horizontal'}-${tone}.png`;
  const src = `${base ? base.replace(/\/$/, '') + '/' : ''}assets/logo/${file}`;
  const h = height ?? (variant === 'mark' ? 40 : 28);
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={{ height: h, width: 'auto', display: 'block', ...style }}
      {...rest}
    />
  );
}
