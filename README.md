# 5071 Design System

Design system for **5071training** — a sports & fitness training brand and its mobile
video-editing product. Dark-first, high-contrast, one decisive crimson accent.
Sports, professional, engineered. Explicitly no neon.

**Coding agents and design tools: start with [`AGENTS.md`](./AGENTS.md).**
It carries the reading order, the non-negotiable rules, the token values, the component
index, and the platform differences.

---

## What's here

| Path | Contents |
|---|---|
| `AGENTS.md` | Entry point for agents. Reading order, hard rules, quick token reference. |
| `readme.md` | The full design guide — voice, visual foundations, iconography, component index, platform rules. |
| `styles.css` | Single CSS entry point. Imports every token file. Consumers link this one file. |
| `tokens/` | All design values as CSS custom properties — colors, typography, spacing, elevation, fonts, editor. |
| `components/` | Every component: `<Name>.jsx` reference implementation, `<Name>.d.ts` prop contract, `<Name>.prompt.md` usage rules. |
| `guidelines/` | Rendered specimens — colors, type, spacing, brand, iOS / Android / parity. |
| `ui_kits/` | Full product surfaces: `editor-app` (13 interactive screens), `training-app`, `marketing-site`. |
| `templates/` | Copy-to-start layouts — marketing landing, app dashboard, video editor. |
| `assets/` | Logo lockups and recolors, brand-guide reference. |
| `SKILL.md` | Condensed brand brief. |

Open `5071 Editor App.html` or `5071 App Shell.html` directly in a browser — no server,
no build step.

## Core values

**Brand** — Ink `#1A1A19` · Crimson `#DC1045` · White `#FFFFFF`

**Type** — Display: Saira Condensed · Body/UI: Saira · Data/labels: JetBrains Mono
(uppercase, wide tracking). Saira is a **substitute** for an unsupplied custom display
face; swap it in `tokens/fonts.css` when the real files arrive.

**Radius** — 10px controls · 14px cards · 999px pills
**Motion** — 120/180/280ms ease-out. Snappy, never bouncy.

## Hard rules

1. Use tokens, never literals.
2. One crimson per view. Everything else is the charcoal ramp.
3. No neon, no decorative gradients, no glows, no frosted glass.
4. Dark is default; the light scope is for docs, print and marketing only.
5. Icons are Lucide only — 2px stroke, no fill, `currentColor`. Never emoji.
6. The logo is supplied artwork. Never redraw, retrace or approximate it.

## Components

`window.Ds5071DesignSystem_2d9879`

- **brand** — Logo, Icon
- **core** — Button, IconButton, Badge, Tag
- **forms** — Input, Select, Checkbox, Radio, Switch, Field
- **data** — Card, StatTile, ProgressRing, Avatar, ListItem
- **navigation** — Tabs, SegmentedControl
- **feedback** — Dialog
- **app** — AppBar, TabBar, Sheet, Toast, EmptyState, Skeleton (each takes `platform: "ios" | "android"`)
- **editor** — Timeline, Track, Clip, Playhead, TimeRuler, Transport, ToolRail, IntensitySlider, ColorGrade, PropertyPanel, MediaTile, Waveform, MarkerStrip, ExportProgress

## Platforms

The brand never forks — color, type, iconography, spacing and the timeline language are
identical on iOS and Android. Only the chrome adapts: 390×844 pt with safe-area insets
and `scale(0.97)` press on iOS; 360×800 dp edge-to-edge with state layer and ripple on
Android. Details in `guidelines/platform-parity.card.html`.

## Generated — do not edit or commit

`_ds_bundle.js` · `_ds_manifest.json` · `_adherence.oxlintrc.json`
