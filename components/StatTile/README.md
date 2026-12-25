**StatTile** — a single metric: big display number + mono unit + uppercase label. The workhorse of the training dashboards (height, weight, reps, calories, streaks).

```jsx
<StatTile value="178" unit="cm" label="Height" />
<StatTile value="1,275" unit="min" label="Total time" icon="timer" delta="+12%" />
```

Use `align="center"` inside centered cards. `delta`/`deltaTone` show a change chip.
