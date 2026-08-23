# Training App — UI Kit

An interactive, high-fidelity recreation of the **5071 mobile training app**
(dark theme). It composes the design-system primitives — nothing is
re-implemented locally.

## Run
Open `index.html`. The `_ds_bundle.js` (auto-generated at project root) provides
`window.Ds5071DesignSystem_2d9879`.

## Flow
Login → Dashboard (Badges / History / Stats + workout of the week) → Workouts
list → Workout detail → in-workout Timer (live countdown ring) → Completed →
back to Dashboard. Bottom tab bar switches Home / Workouts / Profile.

## Files
- `index.html` — phone frame, status bar, mounts the app.
- `screens.jsx` — all screens (Login, Dashboard, Workouts, WorkoutDetail, Timer, Completed, Settings).
- `app.jsx` — phone shell, bottom nav, screen router.

## Components used
Button, IconButton, Badge, Tag, Input, Field, Card, StatTile, ProgressRing,
Avatar, ListItem, SegmentedControl, Switch, Icon, Logo.

## Notes
- **No client photography was supplied.** Workout "media" areas use an
  icon-forward dark placeholder rather than fake photos. Drop real gym imagery
  into `Card media` / `ExerciseMedia` when available.
- Charts (the stats sparkline, the progress ring) are functional SVG data-viz,
  not decorative art.
