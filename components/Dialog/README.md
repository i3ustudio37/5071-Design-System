**Dialog** — centered modal over a blurred scrim. Controlled with `open`; click scrim or × to close.

```jsx
<Dialog open={open} onClose={close} title="End workout?"
  footer={<><Button variant="ghost" onClick={close}>Cancel</Button>
           <Button variant="danger" onClick={end}>End</Button></>}>
  Your progress for this session will be saved.
</Dialog>
```
