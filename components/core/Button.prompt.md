**Button** — the primary action control. Crimson fill for the single primary action per view; outline/ghost for secondary. Set `uppercase` for high-energy CTAs (hero, in-workout).

```jsx
<Button variant="primary" iconRight="chevron-right">Start workout</Button>
<Button variant="secondary" size="sm">History</Button>
<Button variant="ghost" iconLeft="settings">Settings</Button>
<Button variant="primary" uppercase block>Go</Button>
```

Variants: `primary` `secondary` `ghost` `danger`. Sizes: `sm` `md` `lg`. Also `iconLeft`/`iconRight` (Lucide names), `block`, `loading`, `disabled`.
