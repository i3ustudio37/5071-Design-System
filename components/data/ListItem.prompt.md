**ListItem** — a tappable row: leading media/icon, title + meta, trailing content or chevron. For workout lists, exercise rows, settings, history.

```jsx
<ListItem leading={<Icon name="dumbbell" />} title="Quads & Deltoids"
  meta="27 exercises completed" chevron onClick={...} />
<ListItem title="Notifications" meta="Change notification settings"
  trailing={<Switch checked={on} onChange={setOn} />} />
```
