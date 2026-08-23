# Editor App — UI kit

The 5071 mobile video editor, built entirely from system components. Open
`index.html`; the left rail switches screens.

**Screens (13):** Projects · Import (camera roll) · Mark highlights · Editor ·
Trim & split · Text · Audio · Filter & colour · Transition · Effects & stickers ·
Keyframes · Templates · Export.

**Files:** `shell.jsx` (phone chrome, preview stage, option strips, shared
timeline), `screens-core.jsx`, `screens-tools.jsx`, `screens-out.jsx`, `app.jsx`
(router).

**Interactive:** media selection, marker drops on the highlights strip, tool rail
routing, clip selection, filter/transition/effect pickers, and a running export.

Footage is stood in with flat neutral fills — swap `MediaFill` for real
photography (cool, desaturated, high contrast per the brand rules).
