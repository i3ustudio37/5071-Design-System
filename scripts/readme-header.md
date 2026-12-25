# 5071 Design System

**Live version:** https://claude.ai/artifact/Xtx2kMqhj9qeBJpXYmXMDq

This repository is a copy of the live page above, which is the source of truth. Change tokens, docs and previews there, not here: the next sync overwrites them.

| Path | Contents |
|---|---|
| `styles.css` | Link this one file. It loads the tokens, fonts and base styles. |
| `tokens.json` | Every color, type, spacing, radius and shadow token, with usage notes. |
| `tokens.css` | The same tokens as CSS custom properties. Generated from `tokens.json`. |
| `components/bundle.js` | All 40 components on `window.Ds5071DesignSystem_2d9879`. Needs React 18 loaded first. |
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

