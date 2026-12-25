# 5071 Design System — design.md

Complete design specification for **5071training**: a sports & fitness training brand
and its mobile video-editing product. This file is self-contained — every value needed
to rebuild the system is written out below.

**Personality:** sports, professional, tech-engineered. Dark-first, high contrast, one
decisive crimson accent. **Explicitly no neon.**

Source of truth: `styles.css` → `tokens/*.css`. Component contracts: `components/**/*.d.ts`.

---

## 1. Principles

1. **One accent per view.** Crimson marks the single most important thing — primary CTA,
   active tab, live metric, progress arc, playhead. Everything else is the charcoal ramp.
   Never crimson on crimson.
2. **Flat before decorated.** Solid fills and hairline borders do the structural work. No
   decorative gradients, no glows, no patterns, no frosted glass. The only sanctioned
   gradient is the ink protection fade over photo/video media.
3. **Dark is the default.** `:root` is dark. `[data-theme="light"]` exists for documents,
   print and marketing only.
4. **Numbers are first-class.** Metrics are large and tabular in the display face; units
   follow small in mono. Timers use `font-variant-numeric: tabular-nums`.
5. **Snappy, never bouncy.** Short durations, decisive easing, no elastic, no long fades.

---

## 2. Color

### 2.1 Brand primitives

| Token | Value | Note |
|---|---|---|
| `--brand-ink` | `#1A1A19` | near-black charcoal |
| `--brand-crimson` | `#DC1045` | C7 M98 Y61 K0 |
| `--brand-white` | `#FFFFFF` | |

### 2.2 Neutral ramp (neutral charcoal, toward brand ink)

| Token | Value |
|---|---|
| `--n-0` | `#FFFFFF` |
| `--n-50` | `#F6F6F5` |
| `--n-100` | `#EDEDEC` |
| `--n-200` | `#DCDCDA` |
| `--n-300` | `#C0C0BE` |
| `--n-400` | `#9C9C99` |
| `--n-500` | `#767674` |
| `--n-600` | `#575755` |
| `--n-700` | `#3D3D3B` |
| `--n-800` | `#2A2A28` |
| `--n-900` | `#1A1A19` (= brand ink) |
| `--n-950` | `#0E0E0D` (deepest surface) |

### 2.3 Crimson ramp

| Token | Value |
|---|---|
| `--crimson-50` | `#FDE8ED` |
| `--crimson-100` | `#FBC6D3` |
| `--crimson-200` | `#F79BB3` |
| `--crimson-300` | `#F26088` |
| `--crimson-400` | `#E8467A` |
| `--crimson-500` | `#DC1045` (brand) |
| `--crimson-600` | `#C10D3C` |
| `--crimson-700` | `#9E0A31` |
| `--crimson-800` | `#7A0826` |

### 2.4 Support hues — muted, no neon

| Token | Value | Role |
|---|---|---|
| `--green-500` / `--green-600` | `#1E9E63` / `#167A4C` | success |
| `--amber-500` / `--amber-600` / `--amber-700` | `#E8A33D` / `#C9862A` / `#8A5A17` | warning |
| `--steel-500` / `--steel-600` | `#3E7CB1` / `#2F6293` | info, secondary data |

`--amber-700` exists for one reason: amber-600 is only 2.8:1 against the light `--bg`, so
it fails as warning text or as a warning edge there. It is the light theme's `--warning`
and has no role on dark.

### 2.5 Semantic aliases — DARK (default)

| Token | Value |
|---|---|
| `--bg` | `var(--n-950)` `#0E0E0D` |
| `--bg-elevated` | `var(--n-900)` `#1A1A19` |
| `--surface` | `#1F1F1E` |
| `--surface-2` | `#272726` |
| `--surface-3` | `#333331` |
| `--surface-inset` | `#141413` |
| `--border` | `rgba(255,255,255,0.10)` |
| `--border-strong` | `rgba(255,255,255,0.18)` |
| `--border-accent` | `var(--crimson-500)` |
| `--text` | `#F6F6F5` |
| `--text-muted` | `#ABABA8` |
| `--text-subtle` | `#82827F` |
| `--text-inverse` | `#1A1A19` |
| `--accent` | `var(--crimson-500)` |
| `--accent-hover` | `var(--crimson-400)` |
| `--accent-press` | `var(--crimson-600)` |
| `--accent-soft` | `rgba(220,16,69,0.14)` |
| `--on-accent` | `#FFFFFF` |
| `--success` / `--warning` / `--danger` / `--info` | `var(--green-500)` / `var(--amber-500)` / `var(--crimson-500)` / `var(--steel-500)` |
| `--focus-ring` | `rgba(220,16,69,0.45)` |
| `--overlay` | `rgba(8,8,7,0.66)` |
| `--grid-line` | `rgba(255,255,255,0.07)` |

### 2.6 Semantic aliases — LIGHT (`[data-theme="light"]`)

| Token | Value |
|---|---|
| `--bg` | `var(--n-50)` |
| `--bg-elevated` | `var(--n-0)` |
| `--surface` | `#FFFFFF` |
| `--surface-2` | `#F6F6F5` |
| `--surface-3` | `#EDEDEC` |
| `--surface-inset` | `#F0F0EE` |
| `--border` | `rgba(26,26,25,0.12)` |
| `--border-strong` | `rgba(26,26,25,0.22)` |
| `--text` | `#1A1A19` |
| `--text-muted` | `#575755` |
| `--text-subtle` | `#6E6E6C` |
| `--text-inverse` | `#FFFFFF` |
| `--accent-hover` | `var(--crimson-600)` |
| `--accent-press` | `var(--crimson-700)` |
| `--accent-soft` | `rgba(220,16,69,0.10)` |
| `--success` / `--warning` / `--danger` / `--info` | `var(--green-600)` / `var(--amber-700)` / `var(--crimson-600)` / `var(--steel-600)` |
| `--focus-ring` | `rgba(220,16,69,0.35)` |
| `--overlay` | `rgba(26,26,25,0.42)` |
| `--grid-line` | `rgba(26,26,25,0.08)` |

### 2.7 Contrast on light

The light scope is not the dark scope inverted — two roles need their own values there,
because the ramp position that works on `#0E0E0D` fails on `#F6F6F5`:

| Role | Dark | Light | Why light differs |
|---|---|---|---|
| `--text-subtle` | `#82827F` (5.1:1) | `#6E6E6C` (4.7:1) | `--n-400` `#9C9C99` is 2.6:1 on light and cannot carry text |
| `--warning` | `--amber-500` (7.4:1) | `--amber-700` (5.5:1) | `--amber-600` is 2.8:1 on light |

Everything else clears 4.5:1 in both scopes. Crimson is the one to watch in the other
direction: `--accent` `#DC1045` is 6.5:1 on light (fine as small text) but only 2.7:1 on
dark — on dark, small crimson text uses `--crimson-400` `#E8467A` (5.1:1), while filled
crimson with `--on-accent` white is 7.0:1 in both.

---

## 3. Typography

### 3.1 Families

| Token | Stack | Use |
|---|---|---|
| `--font-display` | `'Saira Condensed', 'Saira SemiCondensed', system-ui, sans-serif` | athletic headlines, big numbers |
| `--font-sans` | `'Saira', system-ui, -apple-system, sans-serif` | body, controls, labels |
| `--font-mono` | `'JetBrains Mono', ui-monospace, 'SFMono-Regular', monospace` | data readouts, metric units, tags |

> **Substitution — needs client confirmation.** The 5071 wordmark uses a custom geometric
> display face that was never supplied. Saira is a close-in-spirit stand-in, not the real
> brand font. Swap it in `tokens/fonts.css` when the real files arrive.

### 3.2 Weights

`--fw-regular 400` · `--fw-medium 500` · `--fw-semibold 600` · `--fw-bold 700` · `--fw-extra 800`

### 3.3 Size scale (rem / px)

`--fs-3xs 0.6875/11` · `--fs-2xs 0.75/12` · `--fs-xs 0.8125/13` · `--fs-sm 0.875/14` ·
`--fs-md 1/16` · `--fs-lg 1.125/18` · `--fs-xl 1.375/22` · `--fs-2xl 1.75/28` ·
`--fs-3xl 2.25/36` · `--fs-4xl 3/48` · `--fs-5xl 4/64` · `--fs-6xl 5.5/88`

### 3.4 Line height

`--lh-tight 1.02` · `--lh-snug 1.15` · `--lh-normal 1.4` · `--lh-relaxed 1.6`

### 3.5 Letter spacing — display tight, labels/mono wide

`--ls-tightest -0.03em` · `--ls-tight -0.015em` · `--ls-normal 0` ·
`--ls-wide 0.04em` · `--ls-wider 0.08em` · `--ls-widest 0.14em`

### 3.6 Semantic roles

| Token | Composition |
|---|---|
| `--text-display` | bold · `--fs-5xl` / `--lh-tight` · display |
| `--text-h1` | bold · `--fs-3xl` / `--lh-snug` · display |
| `--text-h2` | semibold · `--fs-2xl` / `--lh-snug` · sans |
| `--text-h3` | semibold · `--fs-xl` / `--lh-snug` · sans |
| `--text-body` | regular · `--fs-md` / `--lh-relaxed` · sans |
| `--text-label` | semibold · `--fs-sm` / `--lh-normal` · sans |

### 3.7 Three recurring type patterns

- **`.eyebrow`** — mono, bold, `--fs-2xs`, `--ls-widest`, uppercase, crimson.
- **`.metric`** — display, bold, `--fs-4xl`, `--ls-tight`, `tabular-nums`.
- **`.metric-unit`** — mono, medium, `--fs-2xs`, `--ls-wide`, uppercase, `--text-muted`.

Sentence case everywhere else. Uppercase is reserved for mono labels and high-energy CTAs.

---

## 4. Spacing, radius, sizing

**Grid:** 4px base.
`--space-1 4` · `2 8` · `3 12` · `4 16` · `5 20` · `6 24` · `8 32` · `10 40` · `12 48` ·
`16 64` · `20 80` · `24 96` · `32 128` (px)

**Radius** — mostly small/medium plus a full pill; never overly round, keep an engineered edge.
`--radius-xs 4` · `sm 6` · `md 10` · `lg 14` · `xl 20` · `2xl 28` · `pill 999` ·
`--radius-card = --radius-lg`

Controls use `--radius-md`, cards `--radius-lg`, chips and tabs `--radius-pill`.

**Control heights:** `--control-sm 32` · `--control-md 40` · `--control-lg 48` ·
`--tap-min 44` (minimum touch target)

**Layout:** `--container 1200px` · `--container-wide 1440px` · `--gutter var(--space-6)` ·
`--border-w 1px` · `--border-w-thick 2px`

---

## 5. Elevation & motion

**Shadows** — cool/neutral and restrained. No glow, no neon.

| Token | Value |
|---|---|
| `--shadow-xs` | `0 1px 2px rgba(0,0,0,0.30)` |
| `--shadow-sm` | `0 2px 6px rgba(0,0,0,0.35)` |
| `--shadow-md` | `0 6px 18px rgba(0,0,0,0.40)` |
| `--shadow-lg` | `0 16px 40px rgba(0,0,0,0.48)` |
| `--shadow-xl` | `0 28px 70px rgba(0,0,0,0.55)` |
| `--shadow-accent` | `0 8px 24px rgba(220,16,69,0.32)` — **primary CTA only** |
| `--shadow-inset` | `inset 0 1px 2px rgba(0,0,0,0.35)` — pressed states, track wells |

**Motion**

| Token | Value |
|---|---|
| `--dur-fast` | `120ms` |
| `--dur-base` | `180ms` |
| `--dur-slow` | `280ms` |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `--press-scale` | `0.97` |

Under `prefers-reduced-motion: reduce` all three durations collapse to `0ms`.

**Interaction states**

- **Hover** — primary lightens to `--accent-hover`; outline and ghost gain a crimson edge;
  cards lift 2px and gain `--shadow-md`; list rows fill to `--surface-2`.
- **Focus** — 2px crimson outline plus a 3px `--focus-ring` halo on inputs.
- **Selected** — crimson fill on segmented controls and tabs; crimson outline plus
  `--accent-soft` fill on tags.
- **Press** — `scale(0.97)` on iOS; state layer and ripple on Android, no scale.

---

## 6. Video editor tokens

Track hues are **muted — a weak hue per track class — so crimson stays exclusive to the
playhead, clip selection, and the primary action.** Never color a clip crimson to mean
"video".

### 6.1 Track hues (dark)

| Class | Fill | Edge |
|---|---|---|
| video | `#3A3A38` | `#55554F` |
| audio | `#24443F` | `#3C6A62` |
| text | `#46402F` | `#6E644A` |
| sticker | `#3A3346` | `#5C5170` |
| effect | `#402F31` | `#6B4C50` |

### 6.2 Track hues (light)

video `#D6D6D3` / `#B4B4B0` · audio `#C3DAD6` / `#92B7B1` · text `#E2DBC6` / `#BEB496` ·
sticker `#DAD3E4` / `#B2A7C4` · effect `#E6D2D4` / `#C2A3A7`

### 6.3 Timeline chrome

| Token | Dark | Light |
|---|---|---|
| `--timeline-bg` | `#121211` | `var(--n-100)` |
| `--timeline-ruler` | `rgba(255,255,255,0.28)` | `rgba(26,26,25,0.35)` |
| `--timeline-ruler-minor` | `rgba(255,255,255,0.12)` | `rgba(26,26,25,0.14)` |
| `--playhead` | `var(--crimson-500)` | — |
| `--clip-selected` | `var(--crimson-500)` | — |
| `--clip-radius` | `6px` | — |

### 6.4 Timeline metrics

`--track-h-video 56px` · `--track-h-audio 32px` · `--track-h-text 26px` ·
`--ruler-h 22px` · `--timeline-gap 4px`

### 6.5 Highlight marking

For the long-form → highlights flow (mark while watching, the system strings marks into
clips): `--marker var(--crimson-400)` · `--marker-soft rgba(232,70,122,0.22)`

---

## 7. Iconography & logo

Icons are **Lucide only** — outline, 2px stroke, no fill, `currentColor` — always through
the `Icon` component, never hand-drawn SVG. Common glyphs: `activity`, `dumbbell`,
`timer`, `flame`, `trophy`, `heart-pulse`, `bar-chart-2`, `play`, `pause`,
`chevron-right`.

**Emoji are never used** as iconography or decoration.

The logo is **real supplied artwork** in `assets/logo/`. Use the `Logo` component — mark
or horizontal lockup, in white, ink or crimson. Never redraw, retrace, recolor outside
those variants, or approximate it.

---

## 8. Voice

A coach on the floor: direct, confident, economical. Speak to the athlete as "you"; the
brand is "we" only when it must be. Most UI copy is imperative. Motivating but never
hype-y — encouragement is earned and understated. Labels run one to three words;
supporting lines are one clause. Real training vocabulary is welcome and precise.

Examples: `WORKOUT OF THE WEEK` · `Quads & Deltoids` · `27 exercises completed` ·
`START WORKOUT` · `No sessions yet. Pick a split to begin.`

---

## 9. Components

Exposed on `window.Ds5071DesignSystem_2d9879`. Each directory carries a `.d.ts` prop
contract, a `.prompt.md` usage note, and a rendered specimen.

| Group | Components |
|---|---|
| `brand` | Logo, Icon |
| `core` | Button, IconButton, Badge, Tag |
| `forms` | Input, Select, Checkbox, Radio, Switch, Field |
| `data` | Card, StatTile, ProgressRing, Avatar, ListItem |
| `navigation` | SideNav, Tabs, SegmentedControl |
| `feedback` | Dialog |
| `app` | AppBar, TabBar, Sheet, Toast, EmptyState, Skeleton — each takes `platform: "ios" \| "android"` |
| `editor` | Timeline, Track, Clip, Playhead, TimeRuler, Transport, ToolRail, IntensitySlider, ColorGrade, PropertyPanel, MediaTile, Waveform, MarkerStrip, ExportProgress |

Two brand-specific primitives sit beyond the generic kit because the product demands
them: **StatTile** and **ProgressRing** encode the big-number-with-mono-unit and
countdown-ring motifs so they stay consistent everywhere.

---

## 10. Platform

The brand never forks. Color, type, iconography, spacing and the timeline language are
identical on both platforms; only the chrome adapts.

| | iOS | Android |
|---|---|---|
| Canvas | 390 × 844 pt | 360 × 800 dp |
| Top chrome | 44 pt nav bar, large titles on list roots | 64 dp top app bar, left title |
| Bottom chrome | 49 pt tab bar, crimson item | 80 dp navigation bar, indicator pill |
| Targets | 44 pt minimum | 48 dp minimum |
| Press | `scale(0.97)`, haptics | state layer + ripple, no scale |
| Layout | safe-area insets, sheet detents | edge-to-edge + window insets, predictive back |
| Type | native scale | M3 type-role mapping |
| Excluded | — | no tonal elevation tint, dynamic color **off** |

The `ui_kits/editor-app/` screens (13 of them) are drawn at the **iOS** canvas. For
Android, keep every value and swap only the chrome, feedback and target minimums listed
in `guidelines/platform-parity.card.html`.

---

## 11. File map

| Path | Contents |
|---|---|
| `styles.css` | Global entry point, import-only. Consumers link this one file. |
| `tokens/base.css` | Resets and element defaults |
| `tokens/colors.css` | Brand, ramps, support hues, dark + light semantics |
| `tokens/typography.css` | Families, weights, scale, roles, type patterns |
| `tokens/spacing.css` | 4px grid, radii, control heights, layout |
| `tokens/elevation.css` | Shadows, durations, easings, press |
| `tokens/fonts.css` | `@font-face` / font loading — swap the display face here |
| `tokens/editor.css` | Timeline chrome, track hues, metrics, markers |
| `components/` | All primitives grouped by concern, with prop contracts and specimens |
| `guidelines/` | Colors, Type, Spacing, Brand cards plus iOS / Android / Parity |
| `ui_kits/` | `editor-app` (13 interactive screens), `training-app`, `marketing-site` |
| `templates/` | `marketing-landing`, `app-dashboard`, `video-editor` |
| `assets/` | Logo lockups and recolors, brand-guide reference |
| `AGENTS.md` | Instructions for coding agents consuming this system |
| `README.md` | Repo landing page |

**Generated — do not edit or commit:** `_ds_bundle.js` · `_ds_manifest.json` ·
`_adherence.oxlintrc.json`

---

## 12. Hard rules

1. Use tokens, never literals. Porting to a non-CSS platform: mirror the token names
   one-for-one in that platform's theme layer.
2. One crimson per view. Everything else is the charcoal ramp.
3. No neon, no decorative gradients, no glows, no frosted glass.
4. Dark is default; the light scope is for docs, print and marketing only.
5. Lucide icons only — 2px stroke, no fill, `currentColor`. Never emoji.
6. The logo is supplied artwork. Never redraw, retrace or approximate it.
7. Motion is snappy, never bouncy. Everything collapses under `prefers-reduced-motion`.
8. Copy voice: coach on the floor. UPPERCASE only for mono labels and high-energy CTAs.
9. Crimson in the timeline means playhead, selection, or primary action — never a track class.
