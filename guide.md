# 5071 Design System

A design system for **5071training** — a sports & fitness training brand. The
personality brief given by the client: **sports, professional, 科技感 (a tech /
engineered feel) — and explicitly _no neon_.** That single line drives every
decision here: high-contrast dark-first surfaces, one decisive crimson accent,
technical monospace data readouts, restrained shadows, and snappy (never bouncy)
motion.

> **Namespace:** components are exposed on `window.Ds5071DesignSystem_2d9879`.
> **Consumers link one file:** `styles.css` (which `@import`s every token + font).

---

## Sources provided

Everything in this system was derived from the client-supplied assets — there
was **no codebase or Figma file**. Sources (stored under `assets/`):

- **`assets/brand-guide-reference.png`** — the brand color/logo spec sheet. Defines
  the three brand values (Ink `#1A1A19`, Crimson `#DC1045`, White `#FFFFFF`) and
  shows the square (方形) and horizontal (橫向) logo lockups.
- **`assets/logo/`** — the official logo artwork (originally white-on-transparent
  PNGs). Ink and crimson recolors were generated from the originals for use on
  light backgrounds — see Iconography.
- Two fitness-app mockups (a pink-themed tracker and a dark "HOTBODY" tracker)
  were provided as **directional inspiration only** — not 5071 product screens.
  They informed the training-app UI kit's information architecture (profile
  stats, workout lists, in-workout timer ring) but none of their visuals were
  copied.

### ⚠️ Font substitution (needs client confirmation)
The 5071 wordmark uses a **custom geometric display face that was not supplied**.
For running text this system substitutes the **Saira** superfamily (athletic,
technical) + **JetBrains Mono** (data). These are close in spirit but are _not_
the real brand font. **Please send the display font files** so we can replace the
substitute and, if desired, add a true display `@font-face`.

---

## CONTENT FUNDAMENTALS

How 5071 writes. The voice is a **coach on the floor**: direct, confident,
economical. It respects the athlete's time.

- **Person & address:** Speak to the athlete as **"you"**; the brand is **"we"**
  only when it must be. Most UI copy is imperative — the app tells you what to do
  next. e.g. *"Start workout." "Next exercise." "Complete all 8 to finish."*
- **Tone:** Motivating but never hype-y or shouty. No exclamation spam, no "crush
  it 💪". Encouragement is earned and understated: *"Workout completed."* not
  *"AMAZING JOB!!!"*
- **Casing:** Sentence case for headings and body. **UPPERCASE is reserved** for
  two roles only: mono eyebrow/metric labels (`WORKOUT OF THE WEEK`, `78 KG`) and
  high-energy action buttons (`GO`, `START WORKOUT`). Never uppercase paragraphs.
- **Numbers & units:** Numbers are first-class citizens — big, tabular, in the
  display face; units follow small in mono (`178 cm`, `07:29`, `1 / 8`). Use
  tabular figures so timers and counters don't jitter.
- **Length:** Short. Labels are 1–3 words; supporting lines are one clause.
  Marketing headlines are punchy verb phrases (*"Train harder."* / *"Built for
  the work, not the hype."*).
- **Emoji:** **Not used** in product UI. (The brand feel is engineered, not
  playful.) Icons carry meaning instead — see Iconography.
- **Jargon:** Real training vocabulary is welcome and precise — reps, sets, rest,
  splits, RPE. Don't dumb it down; the audience trains.

**Example microcopy set:**
> Eyebrow: `WORKOUT OF THE WEEK` · Title: `Quads & Deltoids` · Meta: `27 exercises
> completed · 10/08/2020` · Primary CTA: `START WORKOUT` · Empty state: `No
> sessions yet. Pick a split to begin.`

---

## VISUAL FOUNDATIONS

The engineered-athletic look. Answers the "how does it feel" questions.

**Overall vibe.** Dark-first, high-contrast, precise. Think a pro gym at night, a
timing display, matte equipment — not a glowing arcade. The default theme is
**dark** (`[data-theme]` unset or `"dark"`); a **light** theme scope exists for
docs, print, and marketing.

**Color.** One accent, used sparingly. Crimson `#DC1045` marks the single most
important thing in any view (primary CTA, active tab, live metric, progress arc).
Everything else is the charcoal ink ramp. The brand black is `#1A1A19` — a
near-neutral charcoal, so the whole ramp stays black/gray rather than tinting
warm brown or cold blue. Support hues (green/amber/steel) are
**muted**, never saturated — no neon, ever. Avoid crimson-on-crimson; give it
room.

**Type.** Display = **Saira Condensed** (bold, tight tracking) for headlines and
big numbers — it reads athletic and a touch mechanical. Body/UI = **Saira**.
Data/labels = **JetBrains Mono**, uppercase with wide tracking for eyebrows and
units. Display sizes lean large and tight (`letter-spacing: -0.015em`); mono
labels lean small and wide (`0.14em`).

**Backgrounds.** Mostly flat solid fills (`--bg`, `--surface`). **No decorative
gradients.** The one sanctioned gradient is a **protection gradient** over photo
media (bottom-up ink fade) so text stays legible on workout imagery — see
`Card media`. Photography is treated **cool/desaturated with strong contrast**
(gritty gym imagery), often with the ink protection gradient. No patterns, no
textures, no glows.

**Corners & cards.** Engineered, not pillowy. Radii: controls `10px`
(`--radius-md`), cards `14px` (`--radius-lg`), pills `999px`. Cards are **flat by
default** — `--surface` fill + a 1px hairline `--border` (a low-opacity white on
dark, low-opacity ink on light). Shadow appears only when a card is `elevated` or
lifts on hover.

**Borders.** Hairlines do most of the structural work on dark UI (`rgba(255 255
255 / .10)`), stronger for interactive edges (`.18`). Crimson borders signal
focus/selection.

**Shadows.** Restrained and neutral — `--shadow-sm…xl` are soft black, no color.
The only tinted shadow is `--shadow-accent` (crimson glow-lift) used **only** on
the primary button to pop it off dark surfaces. There is no ambient neon glow
anywhere.

**Motion.** Snappy and decisive. Durations are short (120/180/280ms); easing is
`--ease-out` (a firm settle) — **no bounce, no elastic, no long fades**. Presses
scale to `0.97`. Progress arcs animate their stroke. All motion collapses under
`prefers-reduced-motion`.

**Interaction states.**
- **Hover:** primary button lightens (`--accent-hover`); outline/ghost gain a
  crimson edge or brighter text; cards lift 2px + gain `--shadow-md`; list rows
  fill to `--surface-2`.
- **Press:** `scale(0.97)`, quick.
- **Focus:** 2px crimson outline / 3px `--focus-ring` halo on inputs.
- **Selected:** crimson fill (segmented/tabs) or crimson outline + `--accent-soft`
  fill (tags).

**Transparency & blur.** Used only for the modal scrim (`--overlay` + a light
`blur(3px)`) and `--accent-soft` tints. No frosted-glass everywhere.

**Layout.** 4px spacing grid. Generous gutters. Mobile app screens are built at
390px width with a bottom tab bar; marketing at a 1200px container. Metrics are
grouped into tidy stat rows; content sits in bordered cards.

---

## ICONOGRAPHY

- **Icon set:** **Lucide** (outline, 2px stroke, no fill). It matches the
  engineered/technical feel and the line-icon language seen in the reference
  mockups. Loaded on demand from CDN by the `Icon` component
  (`unpkg.com/lucide`). **Substitution flag:** the client did not supply a custom
  icon set — Lucide is our closest-match stand-in; swap it if 5071 has house
  icons.
- **How to use:** always via the `<Icon name="…" />` component (Lucide names),
  never hand-drawn inline SVG. Default stroke width is 2, default color
  `currentColor` so icons inherit text color. Common in-app glyphs: `activity`,
  `dumbbell`, `timer`, `flame`, `trophy`, `heart-pulse`, `bar-chart-2`, `play`,
  `pause`, `home`, `settings`, `chevron-right`, `plus`.
- **Accent icons:** small metric/label icons are often crimson; navigation and
  inline icons inherit text color.
- **Emoji:** **never** used as iconography or decoration.
- **Unicode glyphs:** not used as icons (the mono middot `·` is used as a text
  separator in meta lines, which is typographic, not iconographic).
- **Logo:** the 5071 mark is **real supplied artwork** — use the `Logo` component
  or the files in `assets/logo/`. **Never redraw or approximate it.** Available
  treatments: `mark` (square) and `horizontal`, each in `white`, `ink`, and
  `crimson`.

---

## PLATFORM GUIDELINES (iOS & Android)

The brand never forks: colour, type, iconography, spacing and the timeline
language are identical on both platforms. Only platform conventions adapt.

- **iOS** (`guidelines/platform-ios.card.html`) — 390 × 844 pt canvas, safe-area
  insets, 44 pt nav bar / 49 pt tab bar, large titles on list roots, HIG type
  role → token mapping, 44 pt targets, scale-0.97 press, sheet detents, haptics.
- **Android** (`guidelines/platform-android.card.html`) — 360 × 800 dp canvas,
  edge-to-edge + window insets, 64 dp top app bar / 80 dp navigation bar, M3 type
  role → token mapping, 48 dp targets, state layer + ripple instead of scale, no
  tonal elevation tint, dynamic colour off, predictive back.
- **Parity** (`guidelines/platform-parity.card.html`) — the component mapping
  table plus the explicit "never forks / always forks" lists.

The `ui_kits/editor-app/` screens are drawn at the iOS canvas (390 pt). When
building the Android target, keep every value and swap only the chrome,
feedback and target minimums listed in the parity card.

---

## Components

All exposed on `window.Ds5071DesignSystem_2d9879`. Grouped by concern under
`components/`.

**Brand** (`components/brand/`)
- **Logo** — official 5071 mark (PNG artwork; mark/horizontal × white/ink/crimson).
- **Icon** — Lucide stroke glyph wrapper (the icon language).

**Core** (`components/core/`)
- **Button** — primary/secondary/ghost/danger action; sizes, icons, uppercase, loading.
- **IconButton** — icon-only control (toolbars, cards, nav).
- **Badge** — uppercase mono status/count pill.
- **Tag** — interactive filter/category chip (selectable, dismissible).

**Forms** (`components/forms/`)
- **Input** — text field on an inset well, crimson focus ring.
- **Select** — styled native dropdown.
- **Checkbox** — square multi-select.
- **Radio** — single-select dot.
- **Switch** — on/off setting toggle.
- **Field** — label + hint/error wrapper for any control.

**Data** (`components/data/`)
- **Card** — base surface; flat/elevated/interactive, optional media header.
- **StatTile** — big-number metric readout (the dashboard workhorse).
- **ProgressRing** — circular progress / in-workout timer ring.
- **Avatar** — user image/initials, accent ring, presence dot.
- **ListItem** — tappable row (workouts, exercises, settings, history).

**Navigation** (`components/navigation/`)
- **Tabs** — underline tab bar for page sections.
- **SegmentedControl** — exclusive 2–4 option switch (Badges/History/Stats).

**Feedback** (`components/feedback/`)
- **Dialog** — centered modal over a blurred scrim.

**App shell** (`components/app/`) — cross-platform mobile chrome; each takes a
`platform` prop (`ios` | `android`) per the Platform guidelines
- **AppBar** — top chrome: iOS 44pt centred title (+ optional large title), Android 64dp left title.
- **TabBar** — primary bottom navigation: iOS 49pt crimson item, Android 80dp indicator pill.
- **Sheet** — generic bottom sheet with detents; Android adds a drag handle.
- **Toast** — transient feedback: iOS floating pill, Android snackbar with an action.
- **EmptyState** — no drafts / no media / no results; one line, at most one action.
- **Skeleton** — loading placeholders (text, title, thumb, tile, circle).

**Editor** (`components/editor/`) — the video-editing product surface- **Timeline** — scrollable timeline body: ruler, track lanes, one playhead.
- **Track** — one lane (video / audio / text / sticker / effect) with an add affordance.
- **Clip** — a segment: filmstrip for video, waveform for audio, labelled bar otherwise.
- **Playhead** — the crimson current-time indicator + timecode chip.
- **TimeRuler** — tick strip with mono timecodes.
- **Transport** — play/pause, frame step, undo/redo, timecode readout.
- **ToolRail** — the scrolling bottom tool row (Edit, Audio, Text, Filter…).
- **IntensitySlider** — parameter control, unipolar or centred/bipolar.
- **ColorGrade** — colour adjustment panel (param chips + slider).
- **PropertyPanel** — bottom sheet that rises over the timeline for a tool.
- **MediaTile** — camera-roll thumbnail with duration and selection order.
- **Waveform** — deterministic audio bars, in clips and audio panels.
- **MarkerStrip** — mark-while-watching strip that turns a long take into highlights.
- **ExportProgress** — render percentage, bar, and output spec.

### Timeline colour rule
Tracks carry a **weak hue per class** (video charcoal, audio teal, text sand,
sticker violet, effect rust — `tokens/editor.css`). **Crimson is reserved for the
playhead, clip selection, and the primary action.** Never colour a clip crimson
to mean "video".

Each component directory also has a `.d.ts` (props contract), a `.prompt.md`
(usage), and a `@dsCard` HTML specimen shown on the Design System tab.

### Intentional additions
Because there was no source component inventory, this is a standard from-scratch
set sized to the brand's needs. Two brand-specific primitives were added beyond
the generic kit because the product demands them:
- **StatTile** & **ProgressRing** — the training product is metric- and
  timer-centric; these encode the big-number + mono-unit and countdown-ring
  motifs so they're consistent everywhere.
- **Icon** — a thin Lucide wrapper, added so iconography stays consistent and is
  never hand-rolled.

---

## Index / manifest

Root files:
- **`styles.css`** — global entry point (import-only). Consumers link this.
- **`tokens/`** — `colors.css`, `typography.css`, `spacing.css`, `elevation.css`,
  `fonts.css`, `editor.css` (timeline chrome + track hues), `base.css`.
- **`components/`** — reusable primitives (see above), grouped by concern.
- **`guidelines/`** — foundation specimen cards (Colors, Type, Spacing, Brand) and
  the iOS / Android / Parity platform cards.
- **`ui_kits/`** — full-screen product recreations:
  - `ui_kits/training-app/` — the 5071 mobile training app (dark).
  - `ui_kits/marketing-site/` — the 5071 marketing landing page.
  - `ui_kits/editor-app/` — the 5071 mobile video editor (13 screens, interactive).
- **`templates/`** — copy-to-start artifacts consuming projects can seed a design
  from (shown in the Templates picker):
  - `templates/marketing-landing/` — dark athletic landing page (hero, stats, CTA).
  - `templates/app-dashboard/` — mobile training dashboard screen in a phone frame.
  - `templates/video-editor/` — mobile editing screen: preview, transport, timeline, tool rail.
- **`assets/`** — `logo/` (all lockups + recolors) and the brand-guide reference.
- **`SKILL.md`** — Agent-Skills manifest for using this system in Claude Code.

_Generated files (do not edit): `_ds_bundle.js`, `_ds_manifest.json`,
`_adherence.oxlintrc.json`._
