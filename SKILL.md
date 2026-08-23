---
name: 5071-design
description: Use this skill to generate well-branded interfaces and assets for 5071 (5071training, a sports/fitness training brand), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick facts
- **Brand:** 5071training — sports performance training. Voice: a coach on the floor — direct, confident, economical. Address the athlete as "you"; imperative UI copy; sentence case except UPPERCASE mono labels + high-energy CTAs. No emoji.
- **Feel:** dark-first, high-contrast, engineered ("科技感"), **no neon**. One crimson accent, charcoal ink ramp, technical mono data readouts, restrained shadows, snappy (non-bouncy) motion.
- **Core colors:** Ink `#1A1A19`, Crimson `#DC1045`, White `#FFFFFF`.
- **Type:** Display = Saira Condensed · Body/UI = Saira · Data = JetBrains Mono. (Substitutes for the unsupplied custom display face — flag if the real font is needed.)
- **Icons:** Lucide, 2px stroke, no fill. Never hand-draw icons or use emoji.

## Files
- `readme.md` — full design guide: content fundamentals, visual foundations, iconography, component index.
- `styles.css` — single entry point; link it, then read tokens via CSS custom properties.
- `tokens/` — colors, typography, spacing, elevation, fonts, base.
- `components/` — React primitives (namespace `window.Ds5071DesignSystem_2d9879`).
- `guidelines/` — foundation specimen cards.
- `ui_kits/training-app/` and `ui_kits/marketing-site/` — full product recreations to copy from.
- `assets/logo/` — official logo artwork (never redraw it).

## Working with it
1. Link `styles.css` and set `data-theme="dark"` (default) or `"light"`.
2. Load `_ds_bundle.js` and pull components off `window.Ds5071DesignSystem_2d9879`.
3. Use tokens, not hardcoded values. One crimson accent per view. Big tabular numbers for metrics.
