**Icon** — renders a single Lucide stroke glyph; the 5071 icon language (2px stroke, no fill, no neon). Use inline in buttons, list rows, stat tiles.

```jsx
<Icon name="dumbbell" size={20} />
<Icon name="timer" size={16} color="var(--accent)" />
```

Names are Lucide names. Common in-app: `activity`, `dumbbell`, `timer`, `flame`, `trophy`, `heart-pulse`, `chevron-right`, `settings`, `home`, `bar-chart-2`, `play`, `pause`. The component lazy-loads Lucide from CDN once.
