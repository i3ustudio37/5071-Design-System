**Tag** — pill-shaped filter/category chip. Toggle `selected` for active filters; add `onDismiss` for removable tags.

```jsx
<Tag icon="dumbbell" selected onClick={...}>Strength</Tag>
<Tag onDismiss={...}>Chest & Abs</Tag>
```

Unlike Badge (status), Tag is interactive/filter UI: sentence case, pill radius, selectable.
