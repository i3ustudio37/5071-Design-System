**Field** — wraps any control with an uppercase mono label, hint text, and error state.

```jsx
<Field label="Email" hint="We never share it.">
  <Input iconLeft="mail" placeholder="you@5071.com" />
</Field>
<Field label="Password" error="Too short" required>
  <Input type="password" invalid />
</Field>
```
