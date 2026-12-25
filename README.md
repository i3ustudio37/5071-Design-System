# 5071 Design System

**Live version:** https://claude.ai/artifact/Xtx2kMqhj9qeBJpXYmXMDq

This repository is a copy of the live page above, which is the source of truth. Change tokens, docs and previews there, not here: the next sync overwrites them.

| Path | Contents |
|---|---|
| `styles.css` | Link this one file. It loads the tokens, fonts and base styles. |
| `tokens.json` | Every color, type, spacing, radius and shadow token, with usage notes. |
| `tokens.css` | The same tokens as CSS custom properties. Generated from `tokens.json`. |
| `components/bundle.js` | All components on `window.Ds5071DesignSystem_2d9879`. Needs React 18 loaded first. |
| `components/<Name>/` | `preview.html` (open it from a clone or a local server) and, where written, usage rules in `README.md`. |
| `index.html`, `site/` | The showcase website. It reads the files above, so it updates with every sync. |
| `src/components/` | Component source (`.jsx`) and prop types (`.d.ts`) that `bundle.js` was built from. |
| `design.md`, `guide.md` | The full specification and the original design guide. They predate this layout, so some paths they mention no longer exist. |
| `assets/` | Logo artwork and the brand reference sheet. |

Dark is the default theme. Set `data-theme="light"` on the root element for light.

```html
<link rel="stylesheet" href="styles.css">
<script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

---

5071training is a sports and fitness training brand with a mobile video-editing product. The brief: **sports, professional, engineered (科技感) — explicitly no neon.** Dark-first, high contrast, one decisive crimson accent.

## Principles

1. **One accent per view.** `accent` (crimson) marks the single most important thing — the primary CTA, the active tab, a live metric, a progress arc, the `playhead`. Everything else uses the neutral ramp (`n-0` … `n-950`) through the semantic tokens. Never crimson on crimson.
2. **Flat before decorated.** Solid fills (`surface`, `surface-2`, `surface-3`) and hairlines (`border`, `border-strong`) do the structural work. No decorative gradients, glows, patterns or frosted glass; the only gradient is the ink protection fade over photo and video media.
3. **Dark is the default.** The `dark` theme is the product. Use the `light` theme for documents, print and marketing only.
4. **Numbers are first-class.** Set metrics in `metric` (display face, tabular figures) with the unit after it in `metric-unit`. Timers use tabular figures.
5. **Snappy, never bouncy.** Motion uses `--dur-fast` / `--dur-base` / `--dur-slow` (120 / 180 / 280ms) with `--ease-out`; no elastic, no long fades. Presses scale to `--press-scale` (0.97).

## Color

- Page: `bg`; raised regions `bg-elevated`; cards and sheets `surface`; inputs and nested panels `surface-2`; hover fills and chips `surface-3`; wells `surface-inset`.
- Text: `text` for primary copy, `text-muted` for secondary copy and units, `text-subtle` for labels and tertiary copy. `on-accent` on every `accent` fill.
- Accent states: `accent` → `accent-hover` → `accent-press`; `accent-soft` for selected tags, soft badges and text selection.
- Status: `success`, `warning`, `danger`, `info` — always with a word or an icon, never colour alone. On light, warning text is `amber-700` (amber-600 is only 2.8:1 there).
- Secondary (slate, built around #7389AE): `secondary` for a second data series, category tags and secondary highlights; `secondary-strong` on hover and for text on `secondary-soft` fills; `on-secondary` on solid `secondary` fills; `border-secondary` for slate outlines. Use the `slate-50` … `slate-900` ramp only for what these do not cover. Slate never takes the primary action — that stays `accent`.
- Shadows are restrained: dark UI reads through borders and fills. `shadow-accent` lifts the primary CTA only.
- Editor: clips use the muted track hues (`track-video`, `track-audio`, `track-text`, `track-sticker`, `track-effect` and their `-edge`) so crimson stays exclusive to `playhead`, `clip-selected` and `marker`.

## Type

- **Display — Saira Condensed:** `display`, `h1`, `metric`. Athletic headlines and big numbers.
- **Sans — Saira:** `h2`, `h3`, `body`, `label`. Body copy, controls, labels.
- **Mono — JetBrains Mono:** `eyebrow`, `metric-unit`. Data readouts, units, tags — uppercase with wide tracking (`ls-wide` … `ls-widest`).
- Saira stands in for the wordmark's custom display face, which was not supplied. Swap the families when the real font files arrive.

## Space and shape

- A 4px grid: `space-1` (4px) … `space-32` (128px). Controls are `control-sm` / `control-md` / `control-lg` (32 / 40 / 48px); touch targets are at least `tap-min` (44px).
- Radii keep an engineered edge: `radius-md` (10px) on controls, `radius-lg` / `radius-card` (14px) on cards, `radius-pill` on tags and switches, `clip-radius` on timeline clips.
- Focus: a 2px `accent` outline offset 2px on every focusable element.

## Voice

A coach on the floor: direct, confident, economical. Speak to the athlete as "you"; most UI copy is imperative — "Start workout." "Next exercise." "Complete all 8 to finish."

- Motivating, never hype: "Workout completed." not "AMAZING JOB!!!". No emoji in product UI.
- Sentence case for headings and body. UPPERCASE only for mono eyebrows and metric labels (`WORKOUT OF THE WEEK`, `78 KG`) and high-energy buttons (`GO`, `START WORKOUT`).
- Short: labels are 1–3 words, supporting lines one clause. Real training vocabulary (reps, sets, rest, splits, RPE) is welcome.
- Example: eyebrow `WORKOUT OF THE WEEK` · title `Quads & Deltoids` · meta `27 exercises completed` · CTA `START WORKOUT` · empty state `No sessions yet. Pick a split to begin.`

## Iconography

Icons are Lucide only — 2px stroke, no fill, `currentColor` — rendered with `Icon` (or the `icon` props on `Button`, `IconButton`, `Tag`, `Input`). Never emoji, never filled glyphs.

## Logo

The logo is supplied artwork (`assets/logo/`): never redraw, retrace or approximate it. Use `Logo` with `tone="white"` (or `crimson`) on dark grounds and `tone="ink"` on light ones.

## Platforms

The brand never forks: colour, type, iconography, spacing and the timeline language are identical on iOS and Android. Only the chrome adapts — the app-shell components (`AppBar`, `TabBar`, `Sheet`, `Toast`) take `platform: "ios" | "android"`: 390×844pt with safe-area insets and a `scale(0.97)` press on iOS; 360×800dp edge-to-edge with a state layer and ripple on Android.

## Navigation

- `SideNav` moves between pages on wide screens; group items under mono labels when there are more than five.
- `Tabs` switches sections within a page; `SegmentedControl` switches views inside a card.
- `TabBar` is the primary navigation in the iOS and Android apps.
- The current item is always marked by the `accent` icon and indicator, never by colour of the label alone.

## Components

All components are on `window.Ds5071DesignSystem_2d9879`: brand (`Logo`, `Icon`), actions (`Button`, `IconButton`, `Badge`, `Tag`), forms (`Input`, `Select`, `Checkbox`, `Radio`, `Switch`, `Field`), data (`Card`, `StatTile`, `ProgressRing`, `Avatar`, `ListItem`), navigation (`SideNav`, `Tabs`, `SegmentedControl`), feedback (`Dialog`), app shell (`AppBar`, `TabBar`, `Sheet`, `Toast`, `EmptyState`, `Skeleton`) and the video editor (`Timeline`, `Track`, `Clip`, `Playhead`, `TimeRuler`, `Transport`, `ToolRail`, `IntensitySlider`, `ColorGrade`, `PropertyPanel`, `MediaTile`, `Waveform`, `MarkerStrip`, `ExportProgress`).

The full specification is in the **design** section; the original design guide is in the **guide** section.
