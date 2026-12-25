**SideNav** — vertical page navigation for wide screens: docs, dashboards, settings. The Tabs language turned 90°: a crimson icon and a 2px indicator on the rail's divider mark the current page.

```jsx
<SideNav value={page} onChange={setPage}
  header={<Logo variant="horizontal" height={26} />}
  items={[
    { label: 'Training', items: [
      { value: 'overview', label: 'Overview', icon: 'activity' },
      { value: 'plan', label: 'Plan', icon: 'calendar' },
    ]},
    { label: 'Account', items: [{ value: 'settings', label: 'Settings', icon: 'settings' }] },
  ]}
  footer={<Button variant="ghost" iconLeft="log-out">Log out</Button>} />
```

Give it a container with a height; the list scrolls and `header`/`footer` stay put. Pass `href` on an item for a real link. Group when there are more than five items; keep labels to 1–3 words.

- Hover fills the row with `surface-2`; the current row gets no fill, so crimson stays on one item.
- Below 860px, put the same SideNav in a drawer opened from an `IconButton` with the `menu` icon.
- Use Tabs for sections within a page, and TabBar for primary navigation in the mobile apps.
