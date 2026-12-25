import React, { useEffect, useRef } from 'react';

/**
 * Icon — thin wrapper over Lucide (stroke icon set). No neon, no fills.
 * Ensures the Lucide UMD script is loaded, then renders a single glyph.
 */
export function Icon({ name = 'activity', size = 20, strokeWidth = 2, color = 'currentColor', style, className, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    let cancelled = false;
    function draw() {
      if (cancelled || !ref.current) return;
      const el = ref.current;
      el.innerHTML = '';
      const i = document.createElement('i');
      i.setAttribute('data-lucide', name);
      el.appendChild(i);
      if (window.lucide && window.lucide.createIcons) {
        window.lucide.createIcons({
          attrs: { width: size, height: size, 'stroke-width': strokeWidth },
          nameAttr: 'data-lucide',
        });
      }
    }
    if (window.lucide) { draw(); return () => { cancelled = true; }; }
    // Lazy-load Lucide once
    let s = document.getElementById('lucide-cdn');
    if (!s) {
      s = document.createElement('script');
      s.id = 'lucide-cdn';
      s.src = 'https://unpkg.com/lucide@0.408.0/dist/umd/lucide.min.js';
      document.head.appendChild(s);
    }
    const onload = () => draw();
    s.addEventListener('load', onload);
    if (window.lucide) draw();
    return () => { cancelled = true; s && s.removeEventListener('load', onload); };
  }, [name, size, strokeWidth]);

  return (
    <span
      ref={ref}
      className={className}
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        width: size,
        height: size,
        color,
        lineHeight: 0,
        flex: '0 0 auto',
        ...style,
      }}
      {...rest}
    />
  );
}
