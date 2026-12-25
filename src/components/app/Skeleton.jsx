import React from 'react';

/**
 * Skeleton — loading placeholder. Shapes: text, title, thumb, tile, circle.
 * A slow neutral shimmer; collapses to a static block under reduced motion.
 */
export function Skeleton({
  shape = 'text',
  width,
  height,
  radius,
  lines = 1,
  style,
  ...rest
}) {
  const preset = {
    text:   { h: 12, r: 'var(--radius-xs)', w: '100%' },
    title:  { h: 20, r: 'var(--radius-xs)', w: '60%' },
    thumb:  { h: 46, r: 'var(--radius-sm)', w: 46 },
    tile:   { h: 0,  r: 'var(--radius-sm)', w: '100%' },
    circle: { h: 40, r: '50%', w: 40 },
  }[shape] || {};

  const bar = (i) => (
    <div key={i} style={{
      width: i && i === lines - 1 && shape === 'text' ? '70%' : (width ?? preset.w),
      height: height ?? preset.h,
      aspectRatio: shape === 'tile' && !height ? '1 / 1' : undefined,
      borderRadius: radius ?? preset.r,
      background: 'linear-gradient(90deg, var(--surface-2) 25%, var(--surface-3) 37%, var(--surface-2) 63%)',
      backgroundSize: '400% 100%',
      animation: 'ds5071-skeleton 1.4s ease-in-out infinite',
    }} />
  );

  return (
    <React.Fragment>
      <style>{'@keyframes ds5071-skeleton{0%{background-position:100% 50%}100%{background-position:0 50%}}@media (prefers-reduced-motion:reduce){[data-skeleton]>*{animation:none!important}}'}</style>
      <div data-skeleton style={{ display: 'flex', flexDirection: 'column', gap: 8, ...style }} {...rest}>
        {Array.from({ length: lines }).map((_, i) => bar(i))}
      </div>
    </React.Fragment>
  );
}
