**Logo** — the official 5071 mark (PNG artwork; do not redraw). Choose `variant` and a `tone` that contrasts with its background.

```jsx
<Logo variant="horizontal" tone="white" height={28} base=".." />
<Logo variant="mark" tone="crimson" height={48} />
```

On dark surfaces use `tone="white"` (or `crimson`); on light use `tone="ink"`. Set `base` to the relative path from your page to the design-system root so the image resolves.
