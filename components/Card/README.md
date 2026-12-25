**Card** — the base surface for grouped content. Flat by default (border only); `elevated` for a resting shadow, `interactive` for hover-lift. `media` adds a cover-image header with a protection gradient.

```jsx
<Card interactive media="/assets/photos/quads.jpg" mediaHeight={160}>
  <h3>Quads & Deltoids</h3>
  <Badge tone="accent">Medium</Badge>
</Card>
```
