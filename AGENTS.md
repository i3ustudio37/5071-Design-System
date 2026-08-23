# AGENTS.md — 5071 Design System (for Codex / coding agents)

You are implementing product UI for **5071training** (sports & fitness training brand,
now also a mobile video-editing product). This repo is a **design system + design
references**, not a production app. Your job is to **recreate these designs inside the
target codebase's own environment** (React / RN / SwiftUI / Vue / whatever exists),
using its established patterns — not to ship these HTML/JSX files as-is.

Fidelity: **high**. Colors, type, spacing and interaction states below are final.
Match them exactly.

---

## 1. Read these first, in this order

| File | What it gives you |
|---|---|
| `readme.md` | The full design guide — voice, visual foundations, iconography, component index, platform rules. **Read all of it.** |
| `styles.css` | Single CSS entry point. Imports every token file. |
| `tokens/*.css` | All design values as CSS custom properties (197 tokens). |
| `components/**/*.d.ts` | The prop contract for every component. This is the API spec. |
| `components/**/*.jsx` | Reference implementation (plain React, no build step, no deps except Lucide CDN). |
| `components/**/*.prompt.md` | Per-component usage rules and do/don't. |
| `guidelines/*.card.html` | Rendered specimens: colors, type, spacing, brand, iOS/Android/parity. |
| `ui_kits/editor-app/` | 13 interactive screens of the video editor — the primary product reference. |
| `ui_kits/training-app/`, `ui_kits/marketing-site/` | The other two product surfaces. |
| `templates/` | Copy-to-start layouts (marketing landing, app dashboard, video editor). |

Two prebuilt standalone files open in any browser with no server:
- `5071 Editor App.html` — the editor UI kit
- `5071 App Shell.html` — platform (iOS/Android) chrome guidelines

Ignore generated files: `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`.

---

## 2. Non-negotiable rules

1. **Use tokens, never literals.** `var(--accent)`, not `#DC1045`. When porting to a
   non-CSS platform, mirror the token names one-for-one in that platform's theme layer.
2. **One crimson per view.** `--accent` (#DC1045) marks the single most important
   thing — primary CTA, active tab, playhead, selection. Everything else is the
   charcoal ramp. Never crimson-on-crimson.
3. **No neon, no decorative gradients, no glows, no frosted glass.** The one sanctioned
   gradient is the ink protection fade over photo/video media.
4. **Dark is default.** `data-theme` unset = dark; `[data-theme="light"]` exists for
   docs/print/marketing only.
5. **Icons = Lucide only**, 2px stroke, no fill, `currentColor`. Never hand-draw SVG
   icons. **Never use emoji** anywhere in product UI.
6. **The logo is real supplied artwork** in `assets/logo/`. Never redraw, retrace,
   recolor outside the supplied ink/white/crimson variants, or approximate it.
7. **Motion is snappy, never bouncy.** 120/180/280ms, ease-out. Press = `scale(0.97)`
   on iOS, ripple/state-layer on Android. Everything collapses under
   `prefers-reduced-motion`.
8. **Copy voice:** coach on the floor — imperative, short, sentence case. UPPERCASE is
   reserved for mono eyebrow/metric labels and high-energy CTAs only.

### Timeline colour rule (editor)
Tracks carry a weak hue per class (video charcoal, audio teal, text sand, sticker
violet, effect rust — see `tokens/editor.css`). **Crimson is reserved for the playhead,
clip selection, and the primary action.** Never colour a clip crimson to mean "video".

---

## 3. Core values (quick reference — full set in `tokens/`)

**Brand:** Ink `#1A1A19` · Crimson `#DC1045` · White `#FFFFFF`

**Dark semantics:** `--bg #0E0E0D` · `--bg-elevated #1A1A19` · `--surface #1F1F1E` ·
`--surface-2 #272726` · `--surface-3 #333331` · `--surface-inset #141413` ·
`--text #F6F6F5` · `--text-muted #ABABA8` · `--text-subtle #82827F` ·
`--border rgba(255,255,255,.10)` · `--border-strong rgba(255,255,255,.18)` ·
`--accent #DC1045` · `--accent-hover #E8467A` · `--accent-press #C10D3C` ·
`--accent-soft rgba(220,16,69,.14)` · `--focus-ring rgba(220,16,69,.45)` ·
`--overlay rgba(8,8,7,.66)`

**Support (muted):** success `#1E9E63` · warning `#E8A33D` · info `#3E7CB1`

**Type:** Display = Saira Condensed (bold, `letter-spacing:-0.015em`) · Body/UI = Saira ·
Data/labels = JetBrains Mono (uppercase, `letter-spacing:0.14em`).
⚠️ Saira is a **substitute** for an unsupplied custom display face — flag this to the
client before shipping; swap via `tokens/fonts.css` when the real files arrive.

**Radius:** controls `--radius-md 10px` · cards `--radius-lg 14px` · pills `999px`.
**Spacing:** 4px grid. **Shadows:** neutral black, restrained; the only tinted one is
`--shadow-accent`, used *only* on the primary button.

---

## 4. Components (namespace `window.Ds5071DesignSystem_2d9879`)

Each directory holds `<Name>.jsx` + `<Name>.d.ts` (+ often `.prompt.md`). Port the
`.d.ts` prop contract verbatim into the target framework.

- `components/brand/` — Logo, Icon
- `components/core/` — Button, IconButton, Badge, Tag
- `components/forms/` — Input, Select, Checkbox, Radio, Switch, Field
- `components/data/` — Card, StatTile, ProgressRing, Avatar, ListItem
- `components/navigation/` — Tabs, SegmentedControl
- `components/feedback/` — Dialog
- `components/app/` — AppBar, TabBar, Sheet, Toast, EmptyState, Skeleton
  (each takes `platform: "ios" | "android"`)
- `components/editor/` — Timeline, Track, Clip, Playhead, TimeRuler, Transport,
  ToolRail, IntensitySlider, ColorGrade, PropertyPanel, MediaTile, Waveform,
  MarkerStrip, ExportProgress

---

## 5. Platform targets

The brand never forks — colour, type, iconography, spacing and the timeline language
are identical on both platforms. Only the chrome adapts.

- **iOS** — 390×844 pt, safe-area insets, 44 pt nav bar / 49 pt tab bar, large titles on
  list roots, 44 pt targets, `scale(0.97)` press, sheet detents, haptics.
- **Android** — 360×800 dp, edge-to-edge + window insets, 64 dp top app bar / 80 dp
  navigation bar, M3 type-role mapping, 48 dp targets, state layer + ripple (no scale),
  no tonal elevation tint, dynamic colour **off**, predictive back.

The `ui_kits/editor-app/` screens are drawn at the **iOS** canvas. For Android, keep
every value and swap only the chrome, feedback and target minimums listed in
`guidelines/platform-parity.card.html`.

---

## 6. Workflow for a new screen

1. Find the closest screen in `ui_kits/` or `templates/` and open it in a browser.
2. Read the `.d.ts` of every component it uses.
3. Rebuild it in the target codebase using that codebase's component library, mapping
   each token to the app's theme layer.
4. Verify against the HTML reference side by side: spacing, radii, weights, states.
5. If something isn't in the system, don't invent a new colour or font — compose from
   existing tokens and flag the gap.
