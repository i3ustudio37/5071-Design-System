/* @ds-bundle: {"format":4,"namespace":"Ds5071DesignSystem_2d9879","components":[{"name":"AppBar","sourcePath":"components/app/AppBar.jsx"},{"name":"EmptyState","sourcePath":"components/app/EmptyState.jsx"},{"name":"Sheet","sourcePath":"components/app/Sheet.jsx"},{"name":"Skeleton","sourcePath":"components/app/Skeleton.jsx"},{"name":"TabBar","sourcePath":"components/app/TabBar.jsx"},{"name":"Toast","sourcePath":"components/app/Toast.jsx"},{"name":"Icon","sourcePath":"components/brand/Icon.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Avatar","sourcePath":"components/data/Avatar.jsx"},{"name":"Card","sourcePath":"components/data/Card.jsx"},{"name":"ListItem","sourcePath":"components/data/ListItem.jsx"},{"name":"ProgressRing","sourcePath":"components/data/ProgressRing.jsx"},{"name":"StatTile","sourcePath":"components/data/StatTile.jsx"},{"name":"Clip","sourcePath":"components/editor/Clip.jsx"},{"name":"ColorGrade","sourcePath":"components/editor/ColorGrade.jsx"},{"name":"ExportProgress","sourcePath":"components/editor/ExportProgress.jsx"},{"name":"IntensitySlider","sourcePath":"components/editor/IntensitySlider.jsx"},{"name":"MarkerStrip","sourcePath":"components/editor/MarkerStrip.jsx"},{"name":"MediaTile","sourcePath":"components/editor/MediaTile.jsx"},{"name":"Playhead","sourcePath":"components/editor/Playhead.jsx"},{"name":"PropertyPanel","sourcePath":"components/editor/PropertyPanel.jsx"},{"name":"TimeRuler","sourcePath":"components/editor/TimeRuler.jsx"},{"name":"Timeline","sourcePath":"components/editor/Timeline.jsx"},{"name":"ToolRail","sourcePath":"components/editor/ToolRail.jsx"},{"name":"Track","sourcePath":"components/editor/Track.jsx"},{"name":"Transport","sourcePath":"components/editor/Transport.jsx"},{"name":"Waveform","sourcePath":"components/editor/Waveform.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"SegmentedControl","sourcePath":"components/navigation/SegmentedControl.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"SideNav","sourcePath":"components/navigation/SideNav.jsx"}],"sourceHashes":{"components/app/AppBar.jsx":"2c03118782c4","components/app/EmptyState.jsx":"13bbcd4e883e","components/app/Sheet.jsx":"8a57a7d6ce96","components/app/Skeleton.jsx":"3316367d994b","components/app/TabBar.jsx":"d85d86904b66","components/app/Toast.jsx":"9fc104409506","components/brand/Icon.jsx":"089cfbc9179b","components/brand/Logo.jsx":"603a6a0837bc","components/core/Badge.jsx":"93677ac1d2b6","components/core/Button.jsx":"a50720068ecc","components/core/IconButton.jsx":"b3553c6e67f7","components/core/Tag.jsx":"29c0c1b4e972","components/data/Avatar.jsx":"f5d6e64c3ad7","components/data/Card.jsx":"85cdaaf7cc2b","components/data/ListItem.jsx":"86c86a8bf67f","components/data/ProgressRing.jsx":"089eff1f3a0c","components/data/StatTile.jsx":"152a0ad17d89","components/editor/Clip.jsx":"7a7e40265eff","components/editor/ColorGrade.jsx":"594d687c5296","components/editor/ExportProgress.jsx":"f2a0f99b8ec6","components/editor/IntensitySlider.jsx":"97c3d31d61f5","components/editor/MarkerStrip.jsx":"b4ea0bcd440a","components/editor/MediaTile.jsx":"bf04b85f48a0","components/editor/Playhead.jsx":"09f144cbcc0b","components/editor/PropertyPanel.jsx":"3ce71bafe3f8","components/editor/TimeRuler.jsx":"3e0545d7c2d1","components/editor/Timeline.jsx":"8a913ddff275","components/editor/ToolRail.jsx":"3be10570e186","components/editor/Track.jsx":"510ceb61ffbc","components/editor/Transport.jsx":"a56c60310307","components/editor/Waveform.jsx":"7ad3e14bbc44","components/feedback/Dialog.jsx":"15fc52f7e12e","components/forms/Checkbox.jsx":"504bb9cdc15d","components/forms/Field.jsx":"4472f293f043","components/forms/Input.jsx":"4c01736d15c3","components/forms/Radio.jsx":"62404063881a","components/forms/Select.jsx":"afb7f6636120","components/forms/Switch.jsx":"03b6c751d670","components/navigation/SegmentedControl.jsx":"6b006797bae0","components/navigation/Tabs.jsx":"ecb0867fe7b3","doc-page.js":"f52ae9c02fca","screens-tools.jsx":"82b5e9d3596a","ui_kits/editor-app/app.jsx":"8a8d2e1800df","ui_kits/editor-app/screens-core.jsx":"301ff2984cca","ui_kits/editor-app/screens-out.jsx":"1f7a74220e79","ui_kits/editor-app/screens-tools.jsx":"18480054a696","ui_kits/editor-app/shell.jsx":"d90e038bfd38","ui_kits/marketing-site/site.jsx":"4a84b2138132","ui_kits/training-app/app.jsx":"143eea144a2b","ui_kits/training-app/screens.jsx":"bdc95554da78","components/navigation/SideNav.jsx":"05dcdbbbdc54"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.Ds5071DesignSystem_2d9879 = window.Ds5071DesignSystem_2d9879 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/app/Skeleton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Skeleton — loading placeholder. Shapes: text, title, thumb, tile, circle.
 * A slow neutral shimmer; collapses to a static block under reduced motion.
 */
function Skeleton({
  shape = 'text',
  width,
  height,
  radius,
  lines = 1,
  style,
  ...rest
}) {
  const preset = {
    text: {
      h: 12,
      r: 'var(--radius-xs)',
      w: '100%'
    },
    title: {
      h: 20,
      r: 'var(--radius-xs)',
      w: '60%'
    },
    thumb: {
      h: 46,
      r: 'var(--radius-sm)',
      w: 46
    },
    tile: {
      h: 0,
      r: 'var(--radius-sm)',
      w: '100%'
    },
    circle: {
      h: 40,
      r: '50%',
      w: 40
    }
  }[shape] || {};
  const bar = i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: i && i === lines - 1 && shape === 'text' ? '70%' : width ?? preset.w,
      height: height ?? preset.h,
      aspectRatio: shape === 'tile' && !height ? '1 / 1' : undefined,
      borderRadius: radius ?? preset.r,
      background: 'linear-gradient(90deg, var(--surface-2) 25%, var(--surface-3) 37%, var(--surface-2) 63%)',
      backgroundSize: '400% 100%',
      animation: 'ds5071-skeleton 1.4s ease-in-out infinite'
    }
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, '@keyframes ds5071-skeleton{0%{background-position:100% 50%}100%{background-position:0 50%}}@media (prefers-reduced-motion:reduce){[data-skeleton]>*{animation:none!important}}'), /*#__PURE__*/React.createElement("div", _extends({
    "data-skeleton": true,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      ...style
    }
  }, rest), Array.from({
    length: lines
  }).map((_, i) => bar(i))));
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/app/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/brand/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useEffect,
  useRef
} = React;
/**
 * Icon — thin wrapper over Lucide (stroke icon set). No neon, no fills.
 * Ensures the Lucide UMD script is loaded, then renders a single glyph.
 */
function Icon({
  name = 'activity',
  size = 20,
  strokeWidth = 2,
  color = 'currentColor',
  style,
  className,
  ...rest
}) {
  const ref = useRef(null);
  useEffect(() => {
    let cancelled = false;
    function draw() {
      if (cancelled || !ref.current) return;
      const el = ref.current;
      el.innerHTML = '';
      const i = document.createElement('i');
      i.setAttribute('data-lucide', name);
      el.appendChild(i);
      if (window.lucide && window.lucide.createIcons) {
        window.lucide.createIcons({
          attrs: {
            width: size,
            height: size,
            'stroke-width': strokeWidth
          },
          nameAttr: 'data-lucide'
        });
      }
    }
    if (window.lucide) {
      draw();
      return () => {
        cancelled = true;
      };
    }
    // Lazy-load Lucide once
    let s = document.getElementById('lucide-cdn');
    if (!s) {
      s = document.createElement('script');
      s.id = 'lucide-cdn';
      s.src = 'https://unpkg.com/lucide@0.408.0/dist/umd/lucide.min.js';
      document.head.appendChild(s);
    }
    const onload = () => draw();
    s.addEventListener('load', onload);
    if (window.lucide) draw();
    return () => {
      cancelled = true;
      s && s.removeEventListener('load', onload);
    };
  }, [name, size, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    className: className,
    "aria-hidden": "true",
    style: {
      display: 'inline-flex',
      width: size,
      height: size,
      color,
      lineHeight: 0,
      flex: '0 0 auto',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Icon.jsx", error: String((e && e.message) || e) }); }

// components/app/AppBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AppBar — top chrome. iOS: 44pt bar, optional large title on list roots.
 * Android: 64dp bar, inline title, no large-title collapse.
 */
function AppBar({
  title,
  platform = 'ios',
  large = false,
  onBack,
  backLabel,
  actions,
  border = false,
  style,
  ...rest
}) {
  const ios = platform === 'ios';
  const h = ios ? 44 : 64;
  const act = {
    width: ios ? 36 : 44,
    height: ios ? 36 : 44,
    border: 'none',
    background: 'transparent',
    color: 'var(--text)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    borderRadius: 'var(--radius-sm)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      flex: '0 0 auto',
      background: 'var(--bg)',
      borderBottom: border ? '1px solid var(--border)' : 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: ios ? 2 : 8,
      height: h,
      padding: ios ? '0 8px' : '0 4px 0 8px'
    }
  }, onBack && /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      ...act,
      width: 'auto',
      gap: 2,
      padding: ios ? '0 6px' : 0
    },
    "aria-label": "Back"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ios ? 'chevron-left' : 'arrow-left',
    size: ios ? 22 : 20
  }), ios && backLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-regular) var(--fs-md)/1 var(--font-sans)',
      color: 'var(--accent)'
    }
  }, backLabel)), !(ios && large) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: `var(--fw-semibold) ${ios ? 'var(--fs-md)' : 'var(--fs-xl)'}/1 var(--font-sans)`,
      color: 'var(--text)',
      position: ios ? 'absolute' : 'static',
      left: ios ? '50%' : undefined,
      transform: ios ? 'translateX(-50%)' : undefined,
      paddingLeft: ios || onBack ? 0 : 8
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      alignItems: 'center',
      gap: 2
    }
  }, (actions || []).map(a => /*#__PURE__*/React.createElement("button", {
    key: a.id || a.icon,
    onClick: a.onClick,
    "aria-label": a.label || a.icon,
    style: act
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: a.icon,
    size: ios ? 19 : 21,
    color: a.accent ? 'var(--accent)' : 'var(--text)'
  }))))), ios && large && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '2px 16px 10px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-2xl)/1 var(--font-display)',
      letterSpacing: 'var(--ls-tight)',
      color: 'var(--text)'
    }
  }, title)));
}
Object.assign(__ds_scope, { AppBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/app/AppBar.jsx", error: String((e && e.message) || e) }); }

// components/app/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * EmptyState — no drafts, no media, no search results. One line of coach copy
 * and at most one action; never an illustration.
 */
function EmptyState({
  icon = 'inbox',
  title,
  body,
  action,
  onAction,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      padding: '48px 32px',
      textAlign: 'center',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--surface-2)',
      boxShadow: 'inset 0 0 0 1px var(--border)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20,
    color: "var(--text-subtle)"
  })), title && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-md)/1.2 var(--font-sans)',
      color: 'var(--text)'
    }
  }, title), body && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-regular) var(--fs-xs)/1.5 var(--font-sans)',
      color: 'var(--text-muted)',
      maxWidth: 260,
      textWrap: 'pretty'
    }
  }, body), action && /*#__PURE__*/React.createElement("button", {
    onClick: onAction,
    style: {
      marginTop: 6,
      padding: '9px 16px',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-strong)',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text)',
      font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)'
    }
  }, action));
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/app/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/app/Sheet.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Sheet — generic bottom sheet. iOS: detent heights, no handle by default.
 * Android: drag handle, taller corner radius. Use PropertyPanel for editor tools.
 */
function Sheet({
  open = true,
  title,
  platform = 'android',
  detent = 'medium',
  scrim = true,
  onClose,
  footer,
  children,
  style,
  ...rest
}) {
  if (!open) return null;
  const android = platform === 'android';
  const h = {
    small: '32%',
    medium: '52%',
    large: '88%'
  }[detent] || detent;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      zIndex: 30,
      ...style
    }
  }, rest), scrim && /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--overlay)',
      backdropFilter: 'blur(3px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: h,
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg-elevated)',
      borderTop: '1px solid var(--border)',
      borderRadius: `${android ? 28 : 12}px ${android ? 28 : 12}px 0 0`,
      boxShadow: 'var(--shadow-xl, 0 -18px 48px rgba(0,0,0,.5))'
    }
  }, android && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      paddingTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 4,
      borderRadius: 2,
      background: 'var(--border-strong)'
    }
  })), (title || onClose) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: android ? '10px 16px 6px' : '14px 12px 8px'
    }
  }, title && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-md)/1.2 var(--font-sans)',
      color: 'var(--text)'
    }
  }, title), onClose && !android && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      marginLeft: 'auto',
      width: 32,
      height: 32,
      border: 'none',
      borderRadius: '50%',
      background: 'var(--surface-3)',
      color: 'var(--text-muted)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '4px 16px 16px'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px calc(16px + env(safe-area-inset-bottom, 0px))',
      borderTop: '1px solid var(--border)'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Sheet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/app/Sheet.jsx", error: String((e && e.message) || e) }); }

// components/app/TabBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TabBar — primary bottom navigation. iOS: 49pt, crimson icon+label for the
 * active item. Android: 80dp, crimson indicator pill behind the active icon.
 */
function TabBar({
  items = [],
  active,
  onSelect,
  platform = 'ios',
  style,
  ...rest
}) {
  const ios = platform === 'ios';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      flex: '0 0 auto',
      display: 'flex',
      alignItems: ios ? 'flex-start' : 'center',
      height: ios ? 49 : 80,
      background: 'var(--bg-elevated)',
      borderTop: '1px solid var(--border)',
      paddingTop: ios ? 6 : 0,
      ...style
    }
  }, rest), items.map(it => {
    const on = it.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: () => onSelect && onSelect(it.id),
      style: {
        flex: 1,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: ios ? 3 : 4,
        padding: 0,
        minHeight: ios ? 44 : 48,
        color: on ? ios ? 'var(--accent)' : 'var(--text)' : 'var(--text-subtle)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: ios ? 'auto' : 60,
        height: ios ? 'auto' : 30,
        borderRadius: 'var(--radius-pill)',
        background: !ios && on ? 'var(--accent-soft)' : 'transparent',
        boxShadow: !ios && on ? 'inset 0 0 0 1px var(--border-accent)' : 'none'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon,
      size: ios ? 22 : 20
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        font: `${on ? 'var(--fw-semibold)' : 'var(--fw-medium)'} ${ios ? '10px' : '11px'}/1 var(--font-sans)`
      }
    }, it.label));
  }));
}
Object.assign(__ds_scope, { TabBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/app/TabBar.jsx", error: String((e && e.message) || e) }); }

// components/app/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Toast — transient feedback. iOS: floating pill near the bottom.
 * Android: snackbar, full-width bar with an optional text action.
 */
function Toast({
  message,
  tone = 'neutral',
  platform = 'ios',
  icon,
  action,
  onAction,
  style,
  ...rest
}) {
  const ios = platform === 'ios';
  const glyph = icon || {
    success: 'check-circle-2',
    danger: 'alert-circle',
    neutral: null
  }[tone];
  const toneColor = {
    success: 'var(--success)',
    danger: 'var(--danger)',
    neutral: 'var(--text-muted)'
  }[tone];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: ios ? '10px 16px' : '14px 12px 14px 16px',
      borderRadius: ios ? 'var(--radius-pill)' : 'var(--radius-xs)',
      background: ios ? 'var(--surface-3)' : 'var(--n-100)',
      color: ios ? 'var(--text)' : 'var(--n-900)',
      boxShadow: 'var(--shadow-lg, 0 12px 32px rgba(0,0,0,.45))',
      width: ios ? 'fit-content' : '100%',
      maxWidth: '100%',
      boxSizing: 'border-box',
      ...style
    }
  }, rest), glyph && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: glyph,
    size: 16,
    color: ios ? toneColor : 'var(--n-700)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) var(--fs-xs)/1.3 var(--font-sans)'
    }
  }, message), action && /*#__PURE__*/React.createElement("button", {
    onClick: onAction,
    style: {
      marginLeft: 'auto',
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      padding: '4px 2px',
      color: 'var(--accent)',
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase'
    }
  }, action));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/app/Toast.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Logo — the 5071 brand mark. Renders the supplied PNG artwork
 * (never a redrawn/approximated mark).
 *
 * variant: "mark" (square) | "horizontal"
 * tone:    "white" | "ink" | "crimson"  (matches available artwork)
 *
 * Path resolution: pass `base` = relative path to the design-system
 * root from the consuming page (default assumes assets are alongside).
 */
function Logo({
  variant = 'horizontal',
  tone = 'white',
  height,
  base = '',
  alt = '5071',
  style,
  className,
  ...rest
}) {
  const file = `logo-${variant === 'mark' ? 'mark' : 'horizontal'}-${tone}.png`;
  const src = `${base ? base.replace(/\/$/, '') + '/' : ''}assets/logo/${file}`;
  const h = height ?? (variant === 'mark' ? 40 : 28);
  return /*#__PURE__*/React.createElement("img", _extends({
    src: src,
    alt: alt,
    className: className,
    style: {
      height: h,
      width: 'auto',
      display: 'block',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Badge — compact status/count pill. Mono label, wide tracking. */
function Badge({
  children,
  tone = 'accent',
  // accent | neutral | success | warning | danger | info
  variant = 'soft',
  // soft | solid | outline
  size = 'md',
  // sm | md
  style,
  ...rest
}) {
  const hue = {
    accent: 'var(--accent)',
    neutral: 'var(--text-muted)',
    success: 'var(--success)',
    warning: 'var(--warning)',
    danger: 'var(--danger)',
    info: 'var(--info)'
  }[tone];
  const looks = {
    soft: {
      background: `color-mix(in srgb, ${hue} 16%, transparent)`,
      color: hue,
      border: '1px solid transparent'
    },
    solid: {
      background: hue,
      color: '#fff',
      border: '1px solid transparent'
    },
    outline: {
      background: 'transparent',
      color: hue,
      border: `1px solid color-mix(in srgb, ${hue} 45%, transparent)`
    }
  }[variant];
  const dims = size === 'sm' ? {
    padding: '2px 7px',
    fs: 'var(--fs-3xs)'
  } : {
    padding: '3px 9px',
    fs: 'var(--fs-2xs)'
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: dims.padding,
      font: `var(--fw-bold) ${dims.fs}/1 var(--font-mono)`,
      letterSpacing: 'var(--ls-wide)',
      textTransform: 'uppercase',
      borderRadius: 'var(--radius-sm)',
      whiteSpace: 'nowrap',
      ...looks,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — 5071 action control. Athletic: bold label, tight tracking,
 * decisive press. Primary = crimson fill w/ accent lift.
 */
function Button({
  children,
  variant = 'primary',
  // primary | secondary | ghost | danger
  size = 'md',
  // sm | md | lg
  iconLeft,
  iconRight,
  block = false,
  uppercase = false,
  disabled = false,
  loading = false,
  type = 'button',
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      h: 'var(--control-sm)',
      px: '14px',
      fs: 'var(--fs-xs)',
      icon: 15,
      gap: 6
    },
    md: {
      h: 'var(--control-md)',
      px: '20px',
      fs: 'var(--fs-sm)',
      icon: 18,
      gap: 8
    },
    lg: {
      h: 'var(--control-lg)',
      px: '28px',
      fs: 'var(--fs-md)',
      icon: 20,
      gap: 10
    }
  }[size];
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: sizes.gap,
    height: sizes.h,
    padding: `0 ${sizes.px}`,
    width: block ? '100%' : undefined,
    font: `var(--fw-bold) ${sizes.fs}/1 var(--font-sans)`,
    letterSpacing: uppercase ? 'var(--ls-wide)' : 'var(--ls-tight)',
    textTransform: uppercase ? 'uppercase' : 'none',
    borderRadius: 'var(--radius-md)',
    border: '1px solid transparent',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-standard)',
    whiteSpace: 'nowrap',
    userSelect: 'none'
  };
  const variants = {
    primary: {
      background: 'var(--accent)',
      color: 'var(--on-accent)',
      boxShadow: 'var(--shadow-accent)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text)',
      borderColor: 'var(--border-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-muted)'
    },
    danger: {
      background: 'transparent',
      color: 'var(--danger)',
      borderColor: 'color-mix(in srgb, var(--danger) 45%, transparent)'
    }
  }[variant];
  const onDown = e => {
    if (!disabled && !loading) e.currentTarget.style.transform = 'scale(var(--press-scale))';
  };
  const onUp = e => {
    e.currentTarget.style.transform = 'scale(1)';
  };
  const onEnter = e => {
    if (disabled || loading) return;
    if (variant === 'primary') e.currentTarget.style.background = 'var(--accent-hover)';else if (variant === 'secondary') e.currentTarget.style.borderColor = 'var(--accent)';else if (variant === 'ghost') e.currentTarget.style.color = 'var(--text)';else if (variant === 'danger') e.currentTarget.style.background = 'var(--accent-soft)';
  };
  const onLeave = e => {
    e.currentTarget.style.transform = 'scale(1)';
    if (variant === 'primary') e.currentTarget.style.background = 'var(--accent)';else if (variant === 'secondary') e.currentTarget.style.borderColor = 'var(--border-strong)';else if (variant === 'ghost') e.currentTarget.style.color = 'var(--text-muted)';else if (variant === 'danger') e.currentTarget.style.background = 'transparent';
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled || loading,
    onMouseDown: onDown,
    onMouseUp: onUp,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    style: {
      ...base,
      ...variants,
      ...style
    }
  }, rest), loading && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "loader-circle",
    size: sizes.icon,
    style: {
      animation: 'spin 0.8s linear infinite'
    }
  }), !loading && iconLeft && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: sizes.icon
  }), children, !loading && iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: sizes.icon
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** IconButton — square/round icon-only control. */
function IconButton({
  icon = 'plus',
  variant = 'secondary',
  // primary | secondary | ghost
  size = 'md',
  // sm | md | lg
  round = false,
  disabled = false,
  'aria-label': ariaLabel,
  style,
  ...rest
}) {
  const dim = {
    sm: 32,
    md: 40,
    lg: 48
  }[size];
  const iconSize = {
    sm: 16,
    md: 18,
    lg: 22
  }[size];
  const variants = {
    primary: {
      background: 'var(--accent)',
      color: 'var(--on-accent)',
      border: '1px solid transparent',
      boxShadow: 'var(--shadow-accent)'
    },
    secondary: {
      background: 'var(--surface-2)',
      color: 'var(--text)',
      border: '1px solid var(--border)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-muted)',
      border: '1px solid transparent'
    }
  }[variant];
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": ariaLabel || icon,
    disabled: disabled,
    onMouseDown: e => !disabled && (e.currentTarget.style.transform = 'scale(var(--press-scale))'),
    onMouseUp: e => e.currentTarget.style.transform = 'scale(1)',
    onMouseLeave: e => e.currentTarget.style.transform = 'scale(1)',
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: dim,
      height: dim,
      borderRadius: round ? 'var(--radius-pill)' : 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: 'transform var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-standard)',
      ...variants,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: iconSize
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Tag — selectable/filter chip. Sentence-case label, optional icon + dismiss. */
function Tag({
  children,
  icon,
  selected = false,
  onDismiss,
  onClick,
  style,
  ...rest
}) {
  const interactive = !!onClick;
  return /*#__PURE__*/React.createElement("span", _extends({
    onClick: onClick,
    role: interactive ? 'button' : undefined,
    tabIndex: interactive ? 0 : undefined,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '5px 12px',
      font: `var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)`,
      letterSpacing: 'var(--ls-normal)',
      borderRadius: 'var(--radius-pill)',
      cursor: interactive ? 'pointer' : 'default',
      border: '1px solid',
      borderColor: selected ? 'var(--accent)' : 'var(--border-strong)',
      background: selected ? 'var(--accent-soft)' : 'transparent',
      color: selected ? 'var(--accent)' : 'var(--text-muted)',
      transition: 'all var(--dur-fast) var(--ease-standard)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14
  }), children, onDismiss && /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      e.stopPropagation();
      onDismiss();
    },
    style: {
      display: 'inline-flex',
      marginRight: -2,
      opacity: 0.7,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 13
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Avatar — user image or initials, optional crimson ring + status dot. */
function Avatar({
  src,
  name = '',
  size = 44,
  ring = false,
  status,
  style,
  ...rest
}) {
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const statusColor = {
    online: 'var(--success)',
    busy: 'var(--danger)',
    away: 'var(--warning)'
  }[status];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      position: 'relative',
      display: 'inline-flex',
      flex: '0 0 auto',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'var(--surface-3)',
      color: 'var(--text)',
      font: `var(--fw-bold) ${Math.round(size * 0.36)}px/1 var(--font-display)`,
      border: ring ? '2px solid var(--accent)' : '2px solid transparent',
      boxSizing: 'border-box'
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials), status && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      width: size * 0.28,
      height: size * 0.28,
      borderRadius: '50%',
      background: statusColor,
      border: '2px solid var(--surface)'
    }
  }));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the core surface container. Flat fill + hairline border;
 * shadow only on elevated/hover. Optional full-bleed media header.
 */
function Card({
  children,
  elevated = false,
  interactive = false,
  media,
  // url string for a cover image header
  mediaHeight = 140,
  padding = 'var(--space-5)',
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden',
      boxShadow: elevated || interactive && hover ? 'var(--shadow-md)' : 'none',
      transform: interactive && hover ? 'translateY(-2px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-standard)',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    }
  }, rest), media && /*#__PURE__*/React.createElement("div", {
    style: {
      height: mediaHeight,
      backgroundImage: `linear-gradient(to top, rgba(22,15,13,0.85), rgba(22,15,13,0.05)), url(${media})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding
    }
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Card.jsx", error: String((e && e.message) || e) }); }

// components/data/ListItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ListItem — a row: optional leading media/icon, title + meta,
 * optional trailing content or chevron. Used for workouts, settings,
 * exercise lists.
 */
function ListItem({
  title,
  meta,
  leading,
  // node — icon/thumbnail/date block
  trailing,
  // node — replaces default chevron
  chevron = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const interactive = !!onClick;
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '12px 14px',
      borderRadius: 'var(--radius-md)',
      background: interactive && hover ? 'var(--surface-2)' : 'transparent',
      cursor: interactive ? 'pointer' : 'default',
      transition: 'background var(--dur-fast) var(--ease-standard)',
      ...style
    }
  }, rest), leading && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 auto',
      display: 'flex'
    }
  }, leading), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-sm)/1.2 var(--font-sans)',
      color: 'var(--text)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, title), meta && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-regular) var(--fs-xs)/1.2 var(--font-sans)',
      color: 'var(--text-subtle)'
    }
  }, meta)), trailing && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 auto'
    }
  }, trailing), !trailing && chevron && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-right",
    size: 18,
    color: "var(--text-subtle)"
  }));
}
Object.assign(__ds_scope, { ListItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ListItem.jsx", error: String((e && e.message) || e) }); }

// components/data/ProgressRing.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProgressRing — circular progress / timer readout (the in-workout ring).
 * SVG track + crimson arc + centered content. Functional data-viz.
 */
function ProgressRing({
  value = 0,
  // 0..100
  size = 160,
  thickness = 10,
  color = 'var(--accent)',
  track = 'var(--surface-3)',
  label,
  // centered primary (e.g. "07:29")
  sublabel,
  // centered secondary (e.g. "1/8")
  children,
  style,
  ...rest
}) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const offset = c * (1 - pct / 100);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      width: size,
      height: size,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    style: {
      transform: 'rotate(-90deg)'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: track,
    strokeWidth: thickness
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: color,
    strokeWidth: thickness,
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: offset,
    style: {
      transition: 'stroke-dashoffset var(--dur-slow) var(--ease-out)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2
    }
  }, children ?? /*#__PURE__*/React.createElement(React.Fragment, null, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-2xl)/1 var(--font-display)',
      letterSpacing: 'var(--ls-tight)',
      color: 'var(--text)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, label), sublabel && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, sublabel))));
}
Object.assign(__ds_scope, { ProgressRing });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ProgressRing.jsx", error: String((e && e.message) || e) }); }

// components/data/StatTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * StatTile — a single metric readout. Big display number + mono unit,
 * uppercase label, optional icon and delta. Core to the training UI.
 */
function StatTile({
  value,
  unit,
  label,
  icon,
  delta,
  // e.g. "+12%"
  deltaTone = 'success',
  // success | danger | neutral
  align = 'left',
  style,
  ...rest
}) {
  const deltaColor = {
    success: 'var(--success)',
    danger: 'var(--danger)',
    neutral: 'var(--text-muted)'
  }[deltaTone];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      ...style
    }
  }, rest), (label || icon) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14,
    color: "var(--accent)"
  }), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, label)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xl)/0.95 var(--font-display)',
      letterSpacing: 'var(--ls-tight)',
      color: 'var(--text)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, value), unit && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, unit), delta && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-2xs)/1 var(--font-mono)',
      color: deltaColor,
      marginLeft: 2
    }
  }, delta)));
}
Object.assign(__ds_scope, { StatTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatTile.jsx", error: String((e && e.message) || e) }); }

// components/editor/ExportProgress.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ExportProgress — the render/export readout: big mono percentage, a thin
 * determinate bar, and the output spec line.
 */
function ExportProgress({
  value = 0,
  status = 'Exporting',
  spec,
  eta,
  done = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, done ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check-circle-2",
    size: 26,
    color: "var(--success)"
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-4xl)/0.9 var(--font-display)',
      color: 'var(--text)',
      letterSpacing: 'var(--ls-tight)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, Math.round(value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.5em'
    }
  }, "%")), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: done ? 'var(--success)' : 'var(--text-subtle)'
    }
  }, status)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4,
      borderRadius: 2,
      background: 'var(--surface-3)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${done ? 100 : value}%`,
      height: '100%',
      background: done ? 'var(--success)' : 'var(--accent)',
      transition: 'width 280ms var(--ease-out, ease)'
    }
  })), (spec || eta) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)',
      color: 'var(--text-subtle)',
      letterSpacing: 'var(--ls-wide)'
    }
  }, spec && /*#__PURE__*/React.createElement("span", null, spec), spec && eta && /*#__PURE__*/React.createElement("span", null, "\xB7"), eta && /*#__PURE__*/React.createElement("span", null, eta)));
}
Object.assign(__ds_scope, { ExportProgress });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/ExportProgress.jsx", error: String((e && e.message) || e) }); }

// components/editor/IntensitySlider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IntensitySlider — the editor's parameter control: mono label + tabular value
 * above a thin track. Supports a centred origin for bipolar params (-100..100).
 */
function IntensitySlider({
  label,
  value = 50,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  bipolar = false,
  onChange,
  style,
  ...rest
}) {
  const pct = (value - min) / (max - min) * 100;
  const zeroPct = (0 - min) / (max - min) * 100;
  const fillLeft = bipolar ? Math.min(pct, zeroPct) : 0;
  const fillWidth = bipolar ? Math.abs(pct - zeroPct) : pct;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      ...style
    }
  }, rest), (label || label === '') && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-mono)',
      color: 'var(--text)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, value, unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 24,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: 3,
      borderRadius: 2,
      background: 'var(--surface-3)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: `${fillLeft}%`,
      width: `${fillWidth}%`,
      height: 3,
      borderRadius: 2,
      background: 'var(--accent)'
    }
  }), bipolar && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: `${zeroPct}%`,
      width: 1,
      height: 9,
      background: 'var(--border-strong)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: `${pct}%`,
      transform: 'translateX(-50%)',
      width: 16,
      height: 16,
      borderRadius: '50%',
      background: 'var(--text)',
      boxShadow: 'var(--shadow-sm, 0 1px 3px rgba(0,0,0,.5))'
    }
  }), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange && onChange(Number(e.target.value)),
    "aria-label": label,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      opacity: 0,
      cursor: 'pointer',
      margin: 0
    }
  })));
}
Object.assign(__ds_scope, { IntensitySlider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/IntensitySlider.jsx", error: String((e && e.message) || e) }); }

// components/editor/ColorGrade.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DEFAULTS = [{
  id: 'exposure',
  label: 'Exposure',
  value: 0,
  bipolar: true
}, {
  id: 'contrast',
  label: 'Contrast',
  value: 12,
  bipolar: true
}, {
  id: 'saturation',
  label: 'Saturation',
  value: -8,
  bipolar: true
}, {
  id: 'temp',
  label: 'Temperature',
  value: 0,
  bipolar: true
}];

/**
 * ColorGrade — the colour adjustment panel: a row of parameter chips and the
 * slider for the selected parameter. Params are {id,label,value,bipolar}.
 */
function ColorGrade({
  params = DEFAULTS,
  active,
  onSelect,
  onChange,
  onReset,
  style,
  ...rest
}) {
  const [localActive, setLocalActive] = React.useState(active || params[0]?.id);
  const cur = params.find(p => p.id === (active || localActive)) || params[0];
  const pick = id => {
    setLocalActive(id);
    onSelect && onSelect(id);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      overflowX: 'auto',
      scrollbarWidth: 'none'
    }
  }, params.map(p => {
    const on = p.id === cur.id;
    return /*#__PURE__*/React.createElement("button", {
      key: p.id,
      onClick: () => pick(p.id),
      style: {
        flex: '0 0 auto',
        padding: '7px 12px',
        borderRadius: 'var(--radius-pill)',
        border: on ? '1px solid var(--accent)' : '1px solid var(--border)',
        background: on ? 'var(--accent-soft)' : 'transparent',
        color: on ? 'var(--text)' : 'var(--text-muted)',
        font: 'var(--fw-medium) var(--fs-xs)/1 var(--font-sans)',
        cursor: 'pointer'
      }
    }, p.label);
  })), /*#__PURE__*/React.createElement(__ds_scope.IntensitySlider, {
    label: cur.label,
    value: cur.value,
    bipolar: cur.bipolar,
    min: cur.bipolar ? -100 : 0,
    max: 100,
    onChange: v => onChange && onChange(cur.id, v)
  }), onReset && /*#__PURE__*/React.createElement("button", {
    onClick: onReset,
    style: {
      alignSelf: 'flex-start',
      border: 'none',
      background: 'transparent',
      padding: 0,
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)',
      cursor: 'pointer'
    }
  }, "Reset all"));
}
Object.assign(__ds_scope, { ColorGrade });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/ColorGrade.jsx", error: String((e && e.message) || e) }); }

// components/editor/MarkerStrip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * MarkerStrip — the long-form → highlights primitive. A scrub bar you tap
 * while watching; each tap drops a marker, and the marked spans become the
 * highlight cut. `markers` are {at, len} in seconds.
 */
function MarkerStrip({
  duration = 600,
  time = 0,
  markers = [],
  height = 44,
  onMark,
  markLabel = 'MARK',
  style,
  ...rest
}) {
  const pct = v => `${v / duration * 100}%`;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      height,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-inset)',
      boxShadow: 'inset 0 0 0 1px var(--border)',
      overflow: 'hidden'
    }
  }, markers.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: pct(m.at),
      width: pct(m.len || 6),
      background: 'var(--marker-soft)',
      borderLeft: '2px solid var(--marker)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: pct(time),
      width: 2,
      background: 'var(--playhead)'
    }
  })), onMark && /*#__PURE__*/React.createElement("button", {
    onClick: onMark,
    style: {
      flex: '0 0 auto',
      height,
      minWidth: 72,
      padding: '0 14px',
      border: 'none',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--accent)',
      color: 'var(--on-accent)',
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "flag",
    size: 13
  }), markLabel));
}
Object.assign(__ds_scope, { MarkerStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/MarkerStrip.jsx", error: String((e && e.message) || e) }); }

// components/editor/MediaTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * MediaTile — a thumbnail cell for the media picker / album grid. Shows
 * duration, an optional selection index, and a selected state.
 */
function MediaTile({
  src,
  duration,
  selected = false,
  index,
  kind = 'video',
  ratio = '1 / 1',
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    onClick: onClick,
    style: {
      position: 'relative',
      aspectRatio: ratio,
      width: '100%',
      padding: 0,
      border: 'none',
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden',
      background: src ? `center/cover url(${src})` : 'var(--surface-2)',
      boxShadow: selected ? 'inset 0 0 0 2px var(--accent)' : 'inset 0 0 0 1px var(--border)',
      cursor: 'pointer',
      display: 'block',
      ...style
    }
  }, rest), !src && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: kind === 'audio' ? 'music' : 'image',
    size: 18,
    color: "var(--text-subtle)"
  })), index != null && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: 'var(--accent)',
      color: 'var(--on-accent)',
      font: 'var(--fw-bold) 11px/20px var(--font-mono)',
      textAlign: 'center'
    }
  }, index), duration && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 6,
      bottom: 6,
      padding: '1px 5px',
      borderRadius: 'var(--radius-xs)',
      background: 'rgba(8,8,7,.7)',
      font: 'var(--fw-medium) 10px/1.4 var(--font-mono)',
      color: 'var(--text)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, duration));
}
Object.assign(__ds_scope, { MediaTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/MediaTile.jsx", error: String((e && e.message) || e) }); }

// components/editor/Playhead.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Playhead — the crimson current-time indicator. Absolutely positioned inside
 * a relatively-positioned timeline body. The only crimson on the timeline.
 */
function Playhead({
  left = '50%',
  label,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left,
      width: 2,
      background: 'var(--playhead)',
      pointerEvents: 'none',
      zIndex: 4,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -5,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 10,
      height: 10,
      borderRadius: 2,
      background: 'var(--playhead)'
    }
  }), label && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -26,
      left: '50%',
      transform: 'translateX(-50%)',
      padding: '2px 6px',
      borderRadius: 'var(--radius-xs)',
      background: 'var(--playhead)',
      color: 'var(--on-accent)',
      font: 'var(--fw-bold) 10px/1 var(--font-mono)',
      letterSpacing: 'var(--ls-wide)',
      whiteSpace: 'nowrap',
      fontVariantNumeric: 'tabular-nums'
    }
  }, label));
}
Object.assign(__ds_scope, { Playhead });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/Playhead.jsx", error: String((e && e.message) || e) }); }

// components/editor/PropertyPanel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PropertyPanel — the bottom sheet that rises over the timeline when a clip
 * tool is chosen. Title row + optional back/close + content.
 */
function PropertyPanel({
  title,
  eyebrow,
  onBack,
  onClose,
  onConfirm,
  height,
  children,
  style,
  ...rest
}) {
  const ghost = {
    width: 32,
    height: 32,
    borderRadius: 'var(--radius-sm)',
    border: 'none',
    background: 'transparent',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--bg-elevated)',
      borderTop: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
      boxShadow: 'var(--shadow-lg, 0 -12px 32px rgba(0,0,0,.45))',
      height,
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 12px 8px'
    }
  }, onBack && /*#__PURE__*/React.createElement("button", {
    style: ghost,
    onClick: onBack,
    "aria-label": "Back"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-left",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      minWidth: 0
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) 9px/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-sm)/1.2 var(--font-sans)',
      color: 'var(--text)'
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 4
    }
  }, onConfirm && /*#__PURE__*/React.createElement("button", {
    onClick: onConfirm,
    "aria-label": "Confirm",
    style: {
      ...ghost,
      color: 'var(--accent)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 19
  })), onClose && /*#__PURE__*/React.createElement("button", {
    style: ghost,
    onClick: onClose,
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 18
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 16px 16px',
      overflowY: 'auto',
      flex: 1
    }
  }, children));
}
Object.assign(__ds_scope, { PropertyPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/PropertyPanel.jsx", error: String((e && e.message) || e) }); }

// components/editor/TimeRuler.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function fmt(s) {
  const m = Math.floor(s / 60),
    r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, '0')}`;
}

/**
 * TimeRuler — the tick strip above the tracks. Major tick + mono timecode
 * every `majorEvery` seconds, minor ticks between.
 */
function TimeRuler({
  duration = 30,
  pxPerSec = 24,
  majorEvery = 5,
  minorPerMajor = 5,
  style,
  ...rest
}) {
  const majors = Math.floor(duration / majorEvery) + 1;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      height: 'var(--ruler-h)',
      width: duration * pxPerSec,
      flex: '0 0 auto',
      ...style
    }
  }, rest), Array.from({
    length: majors
  }).map((_, i) => {
    const t = i * majorEvery;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: t * pxPerSec,
        top: 0,
        bottom: 6,
        width: 1,
        background: 'var(--timeline-ruler)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: t * pxPerSec + 4,
        top: 1,
        font: 'var(--fw-medium) 9px/1 var(--font-mono)',
        color: 'var(--text-subtle)',
        letterSpacing: 'var(--ls-wide)',
        fontVariantNumeric: 'tabular-nums'
      }
    }, fmt(t)), i < majors - 1 && Array.from({
      length: minorPerMajor - 1
    }).map((__, j) => /*#__PURE__*/React.createElement("div", {
      key: j,
      style: {
        position: 'absolute',
        left: (t + (j + 1) * (majorEvery / minorPerMajor)) * pxPerSec,
        bottom: 6,
        height: 4,
        width: 1,
        background: 'var(--timeline-ruler-minor)'
      }
    })));
  }));
}
Object.assign(__ds_scope, { TimeRuler });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/TimeRuler.jsx", error: String((e && e.message) || e) }); }

// components/editor/Timeline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Timeline — the scrollable timeline body: ruler on top, Track lanes below,
 * one Playhead pinned over everything. Pass Track children.
 */
function Timeline({
  duration = 30,
  pxPerSec = 24,
  time = 0,
  timeLabel,
  ruler = true,
  padStart = 40,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      background: 'var(--timeline-bg)',
      overflowX: 'auto',
      overflowY: 'hidden',
      padding: '10px 0 12px',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      paddingLeft: padStart,
      paddingRight: padStart,
      width: 'max-content',
      minWidth: '100%'
    }
  }, ruler && /*#__PURE__*/React.createElement(__ds_scope.TimeRuler, {
    duration: duration,
    pxPerSec: pxPerSec,
    style: {
      marginBottom: 6,
      marginLeft: 26
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--timeline-gap)'
    }
  }, children), /*#__PURE__*/React.createElement(__ds_scope.Playhead, {
    left: padStart + 26 + time * pxPerSec,
    label: timeLabel,
    style: {
      top: 4,
      bottom: 0
    }
  })));
}
Object.assign(__ds_scope, { Timeline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/Timeline.jsx", error: String((e && e.message) || e) }); }

// components/editor/ToolRail.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ToolRail — the horizontally scrolling bottom tool row of the editor.
 * Items: { id, icon, label }. Sparse icons + a small label, one active item.
 */
function ToolRail({
  items = [],
  active,
  onSelect,
  compact = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: compact ? 4 : 2,
      overflowX: 'auto',
      padding: '10px 12px calc(10px + env(safe-area-inset-bottom, 0px))',
      background: 'var(--bg-elevated)',
      borderTop: '1px solid var(--border)',
      scrollbarWidth: 'none',
      ...style
    }
  }, rest), items.map(it => {
    const on = it.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      onClick: () => onSelect && onSelect(it.id),
      style: {
        flex: '0 0 auto',
        minWidth: compact ? 56 : 64,
        border: 'none',
        background: 'transparent',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        padding: '6px 4px',
        cursor: 'pointer',
        color: on ? 'var(--text)' : 'var(--text-subtle)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 38,
        height: 38,
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: on ? 'var(--surface-3)' : 'transparent',
        boxShadow: on ? 'inset 0 0 0 1px var(--border-strong)' : 'none'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon,
      size: 18
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--fw-medium) 10px/1 var(--font-sans)',
        whiteSpace: 'nowrap'
      }
    }, it.label));
  }));
}
Object.assign(__ds_scope, { ToolRail });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/ToolRail.jsx", error: String((e && e.message) || e) }); }

// components/editor/Track.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Track — one horizontal lane of the timeline. Holds Clips, with an optional
 * lane glyph on the left and an "add" affordance at the end.
 */
function Track({
  kind = 'video',
  icon,
  height,
  children,
  onAdd,
  addLabel = 'Add',
  style,
  ...rest
}) {
  const h = height || (kind === 'video' ? 'var(--track-h-video)' : kind === 'audio' ? 'var(--track-h-audio)' : 'var(--track-h-text)');
  const glyph = icon || {
    video: 'film',
    audio: 'music',
    text: 'type',
    sticker: 'sparkles',
    effect: 'wand-2'
  }[kind];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'stretch',
      gap: 6,
      height: h,
      ...style
    }
  }, rest), glyph && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 20,
      flex: '0 0 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: glyph,
    size: 13,
    color: "var(--text-subtle)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'stretch',
      gap: 3,
      minWidth: 0
    }
  }, children, onAdd && /*#__PURE__*/React.createElement("button", {
    onClick: onAdd,
    style: {
      flex: '0 0 auto',
      width: 34,
      border: '1px dashed var(--border-strong)',
      background: 'transparent',
      borderRadius: 'var(--clip-radius)',
      color: 'var(--text-subtle)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0
    },
    "aria-label": addLabel
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "plus",
    size: 14
  }))));
}
Object.assign(__ds_scope, { Track });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/Track.jsx", error: String((e && e.message) || e) }); }

// components/editor/Transport.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Transport — play/pause, frame step, undo/redo and the mono timecode readout
 * that sits between the preview and the timeline.
 */
function Transport({
  playing = false,
  current = '00:00',
  total = '00:00',
  onPlay,
  onStepBack,
  onStepForward,
  onUndo,
  onRedo,
  onFullscreen,
  style,
  ...rest
}) {
  const ghost = {
    width: 32,
    height: 32,
    borderRadius: 'var(--radius-sm)',
    border: 'none',
    background: 'transparent',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      ...style
    }
  }, rest), onUndo && /*#__PURE__*/React.createElement("button", {
    style: ghost,
    onClick: onUndo,
    "aria-label": "Undo"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "undo-2",
    size: 16
  })), onRedo && /*#__PURE__*/React.createElement("button", {
    style: ghost,
    onClick: onRedo,
    "aria-label": "Redo"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "redo-2",
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      margin: '0 auto'
    }
  }, onStepBack && /*#__PURE__*/React.createElement("button", {
    style: ghost,
    onClick: onStepBack,
    "aria-label": "Previous frame"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-first",
    size: 16
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onPlay,
    "aria-label": playing ? 'Pause' : 'Play',
    style: {
      width: 38,
      height: 38,
      borderRadius: 'var(--radius-pill)',
      border: 'none',
      background: 'var(--surface-3)',
      color: 'var(--text)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: playing ? 'pause' : 'play',
    size: 17
  })), onStepForward && /*#__PURE__*/React.createElement("button", {
    style: ghost,
    onClick: onStepForward,
    "aria-label": "Next frame"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-last",
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 8,
      font: 'var(--fw-medium) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-wide)',
      color: 'var(--text-muted)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text)'
    }
  }, current), " / ", total)), onFullscreen && /*#__PURE__*/React.createElement("button", {
    style: ghost,
    onClick: onFullscreen,
    "aria-label": "Fullscreen"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "maximize-2",
    size: 15
  })));
}
Object.assign(__ds_scope, { Transport });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/Transport.jsx", error: String((e && e.message) || e) }); }

// components/editor/Waveform.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Waveform — deterministic audio waveform bars. No canvas; pure divs so it
 * scales inside clips and audio panels alike.
 */
function Waveform({
  peaks,
  bars = 48,
  height = 20,
  color = 'var(--track-audio-edge)',
  seed = 7,
  gap = 1,
  style,
  ...rest
}) {
  const data = React.useMemo(() => {
    if (peaks && peaks.length) return peaks;
    const out = [];
    let s = seed * 9301;
    for (let i = 0; i < bars; i++) {
      s = (s * 9301 + 49297) % 233280;
      const r = s / 233280;
      const env = 0.45 + 0.55 * Math.abs(Math.sin(i / (bars / 6)));
      out.push(Math.max(0.12, Math.min(1, r * 0.7 + env * 0.5)));
    }
    return out;
  }, [peaks, bars, seed]);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap,
      height,
      width: '100%',
      ...style
    }
  }, rest), data.map((v, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      height: `${Math.round(v * 100)}%`,
      minWidth: 1,
      background: color,
      borderRadius: 1
    }
  })));
}
Object.assign(__ds_scope, { Waveform });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/Waveform.jsx", error: String((e && e.message) || e) }); }

// components/editor/Clip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const KIND = {
  video: {
    fill: 'var(--track-video)',
    edge: 'var(--track-video-edge)',
    icon: null
  },
  audio: {
    fill: 'var(--track-audio)',
    edge: 'var(--track-audio-edge)',
    icon: 'music'
  },
  text: {
    fill: 'var(--track-text)',
    edge: 'var(--track-text-edge)',
    icon: 'type'
  },
  sticker: {
    fill: 'var(--track-sticker)',
    edge: 'var(--track-sticker-edge)',
    icon: 'sparkles'
  },
  effect: {
    fill: 'var(--track-effect)',
    edge: 'var(--track-effect-edge)',
    icon: 'wand-2'
  }
};

/**
 * Clip — one segment on the timeline. Video clips show a filmstrip of
 * thumbnails; audio clips a waveform; text/sticker/effect a labelled bar.
 * Selected clips get crimson trim handles.
 */
function Clip({
  kind = 'video',
  label,
  duration,
  thumb,
  thumbs,
  selected = false,
  height,
  width = 160,
  onClick,
  style,
  ...rest
}) {
  const k = KIND[kind] || KIND.video;
  const h = height || (kind === 'video' ? 'var(--track-h-video)' : kind === 'audio' ? 'var(--track-h-audio)' : 'var(--track-h-text)');
  const strip = thumbs && thumbs.length ? thumbs : thumb ? [thumb, thumb, thumb, thumb] : null;
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    style: {
      position: 'relative',
      width,
      height: h,
      flex: '0 0 auto',
      borderRadius: 'var(--clip-radius)',
      background: k.fill,
      boxShadow: selected ? 'inset 0 0 0 2px var(--clip-selected)' : `inset 0 0 0 1px ${k.edge}`,
      overflow: 'hidden',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'box-shadow var(--dur-fast, 120ms) var(--ease-out, ease)',
      ...style
    }
  }, rest), strip && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex'
    }
  }, strip.map((src, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      backgroundImage: `url(${src})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRight: i < strip.length - 1 ? '1px solid rgba(0,0,0,.35)' : 'none'
    }
  }))), kind === 'audio' && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '4px 6px'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Waveform, {
    height: "100%",
    bars: Math.max(12, Math.round(width / 5))
  })), (label || duration) && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '2px 6px',
      background: strip ? 'linear-gradient(to top, rgba(8,8,7,.82), rgba(8,8,7,0))' : 'transparent'
    }
  }, k.icon && !strip && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: k.icon,
    size: 11,
    color: "var(--text-muted)"
  }), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) 10px/1 var(--font-sans)',
      color: 'var(--text)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, label), duration && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      font: 'var(--fw-medium) 9px/1 var(--font-mono)',
      color: 'var(--text-muted)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, duration)), selected && ['left', 'right'].map(side => /*#__PURE__*/React.createElement("div", {
    key: side,
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      [side]: 0,
      width: 10,
      background: 'var(--clip-selected)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: side === 'left' ? 'var(--clip-radius) 0 0 var(--clip-radius)' : '0 var(--clip-radius) var(--clip-radius) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 2,
      height: '38%',
      background: 'var(--on-accent)',
      borderRadius: 1
    }
  }))));
}
Object.assign(__ds_scope, { Clip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editor/Clip.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Dialog — centered modal over a scrim. Controlled via `open`.
 */
function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  width = 440,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      background: 'var(--overlay)',
      backdropFilter: 'blur(3px)',
      animation: 'fade-in var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    onClick: e => e.stopPropagation(),
    role: "dialog",
    "aria-modal": "true",
    style: {
      width,
      maxWidth: '100%',
      background: 'var(--bg-elevated)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-xl)',
      overflow: 'hidden',
      animation: 'pop-in var(--dur-base) var(--ease-out)',
      ...style
    }
  }, rest), title && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '18px 20px',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--fw-semibold) var(--fs-lg)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      display: 'inline-flex',
      border: 'none',
      background: 'transparent',
      color: 'var(--text-subtle)',
      cursor: 'pointer',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      color: 'var(--text)',
      font: 'var(--text-body)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10,
      padding: '14px 20px',
      borderTop: '1px solid var(--border)',
      background: 'var(--surface)'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Checkbox — square, crimson when checked. */
function Checkbox({
  checked = false,
  onChange,
  label,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      font: 'var(--fw-medium) var(--fs-sm)/1 var(--font-sans)',
      color: 'var(--text)',
      userSelect: 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 20,
      height: 20,
      flex: '0 0 auto',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-xs)',
      border: '1px solid',
      borderColor: checked ? 'var(--accent)' : 'var(--border-strong)',
      background: checked ? 'var(--accent)' : 'var(--surface-inset)',
      transition: 'all var(--dur-fast) var(--ease-standard)'
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    color: "#fff",
    strokeWidth: 3
  })), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Field — label + hint/error wrapper for any control. */
function Field({
  label,
  hint,
  error,
  required,
  htmlFor,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7,
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      font: `var(--fw-bold) var(--fs-2xs)/1 var(--font-mono)`,
      letterSpacing: 'var(--ls-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)',
      marginLeft: 4
    }
  }, "*")), children, (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: `var(--fw-regular) var(--fs-xs)/1.3 var(--font-sans)`,
      color: error ? 'var(--danger)' : 'var(--text-subtle)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** Input — text field. Optional leading icon + label/hint via Field. */
function Input({
  iconLeft,
  size = 'md',
  // sm | md | lg
  invalid = false,
  disabled = false,
  style,
  onFocus,
  onBlur,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const h = {
    sm: 'var(--control-sm)',
    md: 'var(--control-md)',
    lg: 'var(--control-lg)'
  }[size];
  const fs = {
    sm: 'var(--fs-xs)',
    md: 'var(--fs-sm)',
    lg: 'var(--fs-md)'
  }[size];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: h,
      padding: `0 14px`,
      background: 'var(--surface-inset)',
      border: '1px solid',
      borderColor: invalid ? 'var(--danger)' : focus ? 'var(--accent)' : 'var(--border)',
      borderRadius: 'var(--radius-md)',
      boxShadow: focus ? `0 0 0 3px var(--focus-ring)` : 'none',
      opacity: disabled ? 0.5 : 1,
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)'
    }
  }, iconLeft && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: 16,
    color: "var(--text-subtle)"
  }), /*#__PURE__*/React.createElement("input", _extends({
    disabled: disabled,
    onFocus: e => {
      setFocus(true);
      onFocus && onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      onBlur && onBlur(e);
    },
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      color: 'var(--text)',
      font: `var(--fw-medium) ${fs}/1 var(--font-sans)`,
      ...style
    }
  }, rest)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Radio — single-select dot; crimson ring + fill when active. */
function Radio({
  checked = false,
  onChange,
  label,
  name,
  value,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      font: 'var(--fw-medium) var(--fs-sm)/1 var(--font-sans)',
      color: 'var(--text)',
      userSelect: 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: () => !disabled && onChange && onChange(value ?? true),
    style: {
      width: 20,
      height: 20,
      flex: '0 0 auto',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-pill)',
      border: '2px solid',
      borderColor: checked ? 'var(--accent)' : 'var(--border-strong)',
      background: 'var(--surface-inset)',
      transition: 'all var(--dur-fast) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--accent)',
      transform: checked ? 'scale(1)' : 'scale(0)',
      transition: 'transform var(--dur-fast) var(--ease-out)'
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/** Select — native-backed dropdown styled to match Input. */
function Select({
  options = [],
  // [{value,label}] or string[]
  size = 'md',
  invalid = false,
  disabled = false,
  placeholder,
  style,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const h = {
    sm: 'var(--control-sm)',
    md: 'var(--control-md)',
    lg: 'var(--control-lg)'
  }[size];
  const fs = {
    sm: 'var(--fs-xs)',
    md: 'var(--fs-sm)',
    lg: 'var(--fs-md)'
  }[size];
  const opts = options.map(o => typeof o === 'string' ? {
    value: o,
    label: o
  } : o);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      height: h,
      padding: '0 12px 0 14px',
      background: 'var(--surface-inset)',
      border: '1px solid',
      borderColor: invalid ? 'var(--danger)' : focus ? 'var(--accent)' : 'var(--border)',
      borderRadius: 'var(--radius-md)',
      boxShadow: focus ? '0 0 0 3px var(--focus-ring)' : 'none',
      opacity: disabled ? 0.5 : 1,
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      appearance: 'none',
      border: 'none',
      outline: 'none',
      background: 'transparent',
      color: 'var(--text)',
      font: `var(--fw-medium) ${fs}/1 var(--font-sans)`,
      paddingRight: 20,
      cursor: 'pointer',
      ...style
    }
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder), opts.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 12,
      pointerEvents: 'none',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 16,
    color: "var(--text-subtle)"
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Switch — on/off toggle; crimson track when on. */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  size = 'md',
  style,
  ...rest
}) {
  const dims = size === 'sm' ? {
    w: 36,
    h: 20,
    knob: 14
  } : {
    w: 46,
    h: 26,
    knob: 20
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      position: 'relative',
      width: dims.w,
      height: dims.h,
      flex: '0 0 auto',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid',
      borderColor: checked ? 'var(--accent)' : 'var(--border-strong)',
      background: checked ? 'var(--accent)' : 'var(--surface-2)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      padding: 0,
      transition: 'background var(--dur-base) var(--ease-standard), border-color var(--dur-base)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: '50%',
      left: 3,
      width: dims.knob,
      height: dims.knob,
      borderRadius: '50%',
      background: '#fff',
      transform: `translate(${checked ? dims.w - dims.knob - 7 : 0}px, -50%)`,
      transition: 'transform var(--dur-base) var(--ease-out)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.4)'
    }
  }));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SegmentedControl — 2–4 exclusive options in a track (the
 * BADGES / HISTORY / STATS switcher). Active pill uses crimson.
 */
function SegmentedControl({
  options = [],
  // string[] or [{value,label}]
  value,
  onChange,
  size = 'md',
  // sm | md
  style,
  ...rest
}) {
  const opts = options.map(o => typeof o === 'string' ? {
    value: o,
    label: o
  } : o);
  const h = size === 'sm' ? 30 : 38;
  const fs = size === 'sm' ? 'var(--fs-2xs)' : 'var(--fs-xs)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'inline-flex',
      gap: 4,
      padding: 4,
      background: 'var(--surface-inset)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      ...style
    }
  }, rest), opts.map(o => {
    const active = o.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: o.value,
      onClick: () => onChange && onChange(o.value),
      style: {
        height: h,
        padding: '0 16px',
        border: 'none',
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        background: active ? 'var(--accent)' : 'transparent',
        color: active ? 'var(--on-accent)' : 'var(--text-muted)',
        font: `var(--fw-bold) ${fs}/1 var(--font-sans)`,
        letterSpacing: 'var(--ls-wide)',
        textTransform: 'uppercase',
        transition: 'background var(--dur-fast) var(--ease-standard), color var(--dur-fast)'
      }
    }, o.label);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tabs — underline tab bar. Active tab gets crimson label + indicator.
 * items: [{value,label,icon?}]
 */
function Tabs({
  items = [],
  value,
  onChange,
  style,
  ...rest
}) {
  const list = items.map(t => typeof t === 'string' ? {
    value: t,
    label: t
  } : t);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      gap: 4,
      borderBottom: '1px solid var(--border)',
      ...style
    }
  }, rest), list.map(t => {
    const active = t.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: t.value,
      onClick: () => onChange && onChange(t.value),
      style: {
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: '12px 14px',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        color: active ? 'var(--text)' : 'var(--text-subtle)',
        font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)',
        transition: 'color var(--dur-fast) var(--ease-standard)'
      }
    }, t.icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: t.icon,
      size: 16,
      color: active ? 'var(--accent)' : 'currentColor'
    }), t.label, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 8,
        right: 8,
        bottom: -1,
        height: 2,
        background: 'var(--accent)',
        borderRadius: 2,
        transform: active ? 'scaleX(1)' : 'scaleX(0)',
        transition: 'transform var(--dur-base) var(--ease-out)'
      }
    }));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SideNav.jsx
try { (() => {
function SideNav({
  items = [],
  value,
  onChange,
  header,
  // node — usually Logo
  footer,
  // node — pinned to the bottom
  width = 240,
  label = "Main",
  // accessible name of the navigation
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(null);
  const groups = [];
  items.forEach((it) => {
    if (it && it.items) groups.push(it);
    else {
      const last = groups[groups.length - 1];
      if (last && last.loose) last.items.push(it);
      else groups.push({ loose: true, items: [it] });
    }
  });
  const row = (raw) => {
    const it = typeof raw === "string" ? { value: raw, label: raw } : raw;
    const active = it.value === value;
    const El = it.href ? "a" : "button";
    return /* @__PURE__ */ React.createElement("li", { key: it.value, style: { position: "relative" } }, /* @__PURE__ */ React.createElement(
      El,
      {
        href: it.href,
        type: it.href ? void 0 : "button",
        "aria-current": active ? "page" : void 0,
        onClick: () => onChange && onChange(it.value),
        onMouseEnter: () => setHover(it.value),
        onMouseLeave: () => setHover(null),
        style: {
          display: "flex",
          alignItems: "center",
          gap: 10,
          width: "100%",
          minHeight: "var(--tap-min)",
          padding: "0 12px",
          border: "none",
          borderRadius: "var(--radius-md)",
          background: hover === it.value ? "var(--surface-2)" : "transparent",
          color: active ? "var(--text)" : "var(--text-muted)",
          font: "var(--fw-semibold) var(--fs-sm)/1.2 var(--font-sans)",
          textAlign: "left",
          textDecoration: "none",
          cursor: "pointer",
          transition: "background var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard)"
        }
      },
      it.icon && /* @__PURE__ */ React.createElement(__ds_scope.Icon, { name: it.icon, size: 18, color: active ? "var(--accent)" : "currentColor" }),
      /* @__PURE__ */ React.createElement("span", { style: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, it.label)
    ), /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: {
      position: "absolute",
      right: -12,
      top: 8,
      bottom: 8,
      width: 2,
      background: "var(--accent)",
      borderRadius: 2,
      transform: active ? "scaleY(1)" : "scaleY(0)",
      transition: "transform var(--dur-base) var(--ease-out)"
    } }));
  };
  return /* @__PURE__ */ React.createElement("div", { style: {
    display: "flex",
    flexDirection: "column",
    width,
    height: "100%",
    background: "var(--bg)",
    borderRight: "1px solid var(--border)",
    ...style
  }, ...rest }, header && /* @__PURE__ */ React.createElement("div", { style: { padding: "24px 24px 20px" } }, header), /* @__PURE__ */ React.createElement("nav", { "aria-label": label, style: { flex: 1, minHeight: 0, overflowY: "auto", padding: header ? "0 12px 16px" : "16px 12px" } }, groups.map((g, i) => /* @__PURE__ */ React.createElement("div", { key: g.label || i, style: { marginTop: i ? 20 : 0 } }, g.label && /* @__PURE__ */ React.createElement("div", { style: {
    padding: "8px 12px",
    font: "var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)",
    letterSpacing: "var(--ls-widest)",
    textTransform: "uppercase",
    color: "var(--text-subtle)"
  } }, g.label), /* @__PURE__ */ React.createElement("ul", { style: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 2 } }, g.items.map(row))))), footer && /* @__PURE__ */ React.createElement("div", { style: { padding: "16px 12px", borderTop: "1px solid var(--border)" } }, footer));
}
Object.assign(__ds_scope, { SideNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SideNav.jsx", error: String((e && e.message) || e) }); }

// doc-page.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).
/* BEGIN USAGE */
/**
 * <doc-page> — paged-document shell for printable HTML.
 *
 * FIRST, decide how the document paginates — up front, before building:
 *
 * - FLOWING document (the default): write the whole document as one
 *   normal HTML flow inside <doc-page>; the browser's print engine
 *   splits it onto pages at export. Use for long-form documents with a
 *   single text flow: reports, memos, letters, essays.
 * - EXPLICIT pagination: a fixed set of pre-paginated pages, one
 *   <section class="page"> child per page. Use when the user asks for a
 *   specific page count, or the design implies one: a one-page resume, a
 *   two-sided flier, a poster, a certificate, a brochure — any richly
 *   laid-out document without a single text flow.
 * - If in doubt, ask the user as part of the build.
 *
 * PAGE SIZING — paper differs by country (letter vs A4), so the printed
 * sheet is not one fixed truth:
 * - FLOWING documents pin NO paper size: the print engine paginates
 *   onto the user's real paper, and the content reflows to it.
 * - EXPLICITLY PAGINATED documents print each page at a FIXED page box
 *   with overflow hidden — letter by default, size="a4" for a clearly
 *   metric user, the user's chosen paper when they export. Design each
 *   page to FILL that box, fitting letter and A4 alike without overlap.
 * - width/height pin an explicit fixed size, ONLY when the user gives
 *   one.
 * Never write your own @page rule or hard-code paper dimensions in the
 * content.
 *
 * Sizing modes (attributes):
 *   (none)                      — portrait: flowing docs use the user's
 *           paper; explicitly paginated pages use the named size box
 *           (letter unless size="a4")
 *   orientation="landscape"     — the same, landscape
 *   width / height              — explicit fixed size, ONLY when the user
 *           gives one (e.g. width="22in" height="30in" for a 22×30
 *           poster): the page IS the design's size, printed at true
 *           dimensions (or scaled onto the user's paper at print time).
 *           Any absolute CSS length: px/in/mm/cm/pt/pc.
 * The component announces the chosen mode to the host app at runtime (a
 * meta tag it injects), so the print path can inject the user's true
 * paper size.
 *
 * On screen the document renders on a desk background: a flowing
 * document as one tall scrolling sheet (Google Docs' pageless view);
 * explicitly paginated documents as one card per page.
 *
 * EXPLICIT pagination usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page>
 *     <section class="page" id="p1">…one page's design…</section>
 *     <section class="page" id="p2">…</section>
 *   </doc-page>
 *   <script src="doc-page.js"></script>
 * How the page box works, concretely: each .page prints as ONE full-bleed
 * sheet at a FIXED physical size — letter by default (set size="a4" for
 * a clearly metric user), the user's chosen paper when they export —
 * with overflow hidden. Nothing scrolls and nothing reflows onto a next
 * sheet: content that misses the box is CLIPPED. Design each page to
 * FILL that page box, and to fit it — letter and A4 alike — without
 * overlap. Each page is a size container; don't size anything in
 * viewport units (they track the window, not the page), and never set
 * width or height on the .page section itself (the component sizes the
 * page box; an authored height like 100% is meaningless at print and is
 * overridden). The component owns the page box, the screen card chrome,
 * and the page breaks (never add your own break-before/after). Don't mix
 * .page sections with flowing content or header/footer slots in the same
 * document.
 *
 * FLOWING usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page margin="0.75in">
 *     <h1>Title</h1>
 *     <p>…body…</p>
 *   </doc-page>
 *   <script src="doc-page.js"></script>
 * There is no manual page-splitting — the browser's print engine
 * paginates at export. Standard break-hygiene rules (`break-inside:
 * avoid` on figures, code blocks, images and table rows; `orphans/
 * widows: 3`) are applied so paragraphs and groups split cleanly. On
 * screen and at print, headings default to `text-wrap: balance` and
 * body text to `text-wrap: pretty`; the defaults have zero specificity,
 * so any text-wrap you declare wins.
 *
 * Other attributes:
 *   size    — letter | a4 | legal (default letter). Flowing documents:
 *           preview proportion only — it does NOT pin their printed
 *           paper (the print dialog's paper governs); leave it alone
 *           there. Explicitly paginated documents: it sets the page box
 *           the cards and the pinned @page share (the export dialog's
 *           choice overrides both at print) — set size="a4" for a
 *           clearly metric user. Scaled-fit: names the sheet the fit is
 *           computed against, same a4-for-metric-users advice.
 *   content-width / content-height — the design's own fixed dimensions
 *           (CSS lengths), for scaling a fixed-size design ONTO the
 *           named sheet: content lays out at exactly this size, and the
 *           component scales it to fit that sheet's printable area
 *           (centered horizontally, top-aligned; the export dialog
 *           re-fits to the user's actual paper choice where available).
 *           Both must be set; they do not change the page box. For pages
 *           WITHOUT running header/footer slots.
 *   margin  — printable inset on every page of a FLOWING document
 *           (default 0.75in); margin="0" makes pages full-bleed.
 *           Explicitly paginated pages are always full-bleed.
 *
 * Running header/footer (flowing documents only): give an element
 * `slot="header"` or `slot="footer"` and it repeats on every printed
 * page via `position: fixed`. To keep body text from sliding under it,
 * the component prints inside a single-cell table whose <thead>/<tfoot>
 * are spacers sized to the header/footer height — browsers repeat
 * thead/tfoot on every page, so each sheet's content starts below the
 * header and ends above the footer. On screen the header/footer render
 * once at the top/bottom of the sheet.
 *
 * At print the component injects `@page { margin: 0 }` (which leaves
 * Chrome no margin box to draw its date/URL/page-count header in) and
 * moves the visual margin onto the sheet's own padding. It also marks
 * the document as owning its print CSS (a
 * `meta[name="omelette-owns-print"]` it injects at runtime), so the
 * PDF export never injects page-geometry CSS of its own on top.
 *
 * Print best practices for the content you author:
 * - Multi-column text: use CSS columns (`column-count` +
 *   `column-gap`), never side-by-side flex/grid columns — only real
 *   CSS columns flow and break across pages. `column-span: all` lets
 *   a heading span the columns; `hyphens: auto` (needs `lang` on
 *   the html element) keeps narrow columns readable.
 * - Page breaks in flowing documents: `break-before: page` on an
 *   element that must start a new page (a chapter, an appendix). Add
 *   your own kept-together blocks (callouts, stat tiles, cards) to a
 *   `break-inside: avoid` rule, and keep each one shorter than a page.
 * - Extend `orphans: 3; widows: 3` to any custom text blocks you add
 *   (p and li are covered by default).
 * - Give long tables a <thead> — browsers repeat it on every printed
 *   page.
 * - No `position: fixed`/`sticky` and no viewport units in content:
 *   fixed elements stamp every printed page (running headers/footers go
 *   in the component's slots) and `100vh` mis-sizes at print.
 *
 * Author content as static HTML so the user can click-to-edit any text
 * directly. Do not set width/padding/background on the document body —
 * the component owns the sheet box.
 */
/* END USAGE */

(() => {
  const PAPER = {
    letter: ['8.5in', '11in'],
    a4: ['210mm', '297mm'],
    legal: ['8.5in', '14in']
  };
  const CSS_LENGTH = /^\d+(\.\d+)?(px|in|mm|cm|pt|pc)$/;
  // Unitless "0" is a valid CSS length and the natural way to write
  // margin="0"; normalise it to 0px so max()/calc() (which reject a bare
  // number) keep working.
  const safeLen = (v, fb) => {
    v = (v || '').trim();
    return v === '0' ? '0px' : CSS_LENGTH.test(v) ? v : fb;
  };
  // WebKit (Safari and every iOS browser shell) never repeats a table's
  // thead/tfoot on printed pages (WebKit bug 17205), so the spacer-borne
  // vertical margins of a FLOWING document reach only the first page
  // there. Engine check, not browser check: vendor is 'Apple Computer,
  // Inc.' exactly for WebKit and 'Google Inc.' for Blink.
  const WK_PRINT = /apple/i.test(navigator.vendor || '');
  // CSS length → px number (CSS absolute units are exact: 1in = 96px).
  // Returns NaN for anything safeLen would reject — callers gate on it.
  const PX_PER = {
    px: 1,
    in: 96,
    mm: 96 / 25.4,
    cm: 96 / 2.54,
    pt: 96 / 72,
    pc: 16
  };
  const toPx = v => {
    const m = /^(\d+(?:\.\d+)?)(px|in|mm|cm|pt|pc)$/.exec((v || '').trim());
    return m ? parseFloat(m[1]) * PX_PER[m[2]] : NaN;
  };
  const stylesheet = `
    :host {
      position: relative;
      display: block;
      /* When the viewport is narrower than the page, grow to wrap the
       * sheet (plus this padding) instead of staying viewport-width, so
       * the desk background and right margin reach the sheet's far edge
       * in the horizontal scroll. */
      min-width: max-content;
      min-height: 100vh;
      background: #f5f5f4;
      padding: 48px 24px;
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      --doc-page-w: 8.5in;
      --doc-page-h: 11in;
      --doc-page-margin: 0.75in;
      --doc-hdr-h: 0px;
      --doc-ftr-h: 0px;
      --doc-hdr-pad: 0px;
      --doc-ftr-pad: 0px;
    }
    .sheet {
      width: var(--doc-page-w);
      margin: 0 auto;
      background: #fff;
      box-shadow: 0 2px 10px rgba(20, 20, 19, 0.12);
      border-radius: 7px;
      box-sizing: border-box;
      padding: var(--doc-page-margin);
    }
    .frame { width: 100%; border-collapse: collapse; }
    /* Scaled-fit mode (content-width/content-height): the inner .fit box
     * lays the content out at its authored fixed size and scales it onto
     * the printable area; .fit-box reserves the scaled footprint in flow
     * (transforms don't affect layout) and centers it. Without the mode,
     * both divs are unstyled block pass-throughs. */
    /* Explicit pagination: direct .page children are the pages. The sheet
     * becomes a transparent stack and each page carries the card look on
     * screen; at print each page is exactly one full-bleed sheet. The
     * ::slotted defaults are deliberately weak (document CSS wins), so
     * authored page styling can override any of this. */
    .sheet.paginated {
      background: transparent;
      box-shadow: none;
      border-radius: 0;
      padding: 0;
    }
    .paginated ::slotted(.page) {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: var(--doc-page-ar);
      container-type: size;
      overflow: hidden;
      box-sizing: border-box;
      background: #fff;
      border-radius: 7px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
      break-inside: avoid;
    }
    .paginated ::slotted(.page:not(:first-child)) { margin-top: 1rem; }
    @media print {
      .sheet.paginated { padding: 0; }
      /* The flowing-document vertical inset lives on the repeating
       * thead/tfoot spacers, not the sheet padding — they must go too,
       * or each full-sheet .page is pushed ~margin down and spills onto
       * a second sheet. Paginated pages are full-bleed by definition
       * (content owns its insets). */
      .sheet.paginated .hdr-space,
      .sheet.paginated .ftr-space { height: 0; }
      .paginated ::slotted(.page) {
        border-radius: 0 !important;
        box-shadow: none !important;
        margin: 0 !important;
        /* Physical page-box sizing, no viewport units: Safari resolves
         * 100vh against the window, not the page box, so a vh-sized card
         * paginates wrong there. --doc-page-w/h are the named size by
         * default and are overridden to the user's chosen paper by the
         * export path, so every card is exactly one sheet either way.
         * Width + height (same source values as @page size) rather than
         * width + aspect-ratio: the ratio is a 6-decimal rounding of the
         * same division, and a few millionths of overflow would spill a
         * blank sheet after every page. The screen-only aspect-ratio
         * (preview proportions) must not leak into print. cqh typography
         * tracks the same box.
         *
         * Every declaration is !important: per CSS Scoping, unimportant
         * shadow ::slotted rules LOSE to the document context, so a page
         * section's authored inline style would silently beat this print
         * geometry. A model-authored height:100% did exactly that — the
         * percentage resolves as auto in the all-auto print ancestry, the
         * base rule's size containment turns auto into ZERO, and
         * overflow:hidden then paints nothing: a blank PDF with perfect
         * page boxes. At print the component's geometry is the design's
         * whole contract, so it must win over any authored sizing. */
        aspect-ratio: auto !important;
        width: var(--doc-page-w) !important;
        height: var(--doc-page-h) !important;
        overflow: hidden !important;
      }
      .paginated ::slotted(.page:not(:first-child)) {
        break-before: page !important;
        margin-top: 0 !important;
      }
    }
    .fit-mode .fit-box {
      width: calc(var(--doc-fit-w) * var(--doc-fit-scale));
      height: calc(var(--doc-fit-h) * var(--doc-fit-scale));
      margin: 0 auto;
      break-inside: avoid;
    }
    /* Monolithic at print: Blink slices a transform-scaled child at
     * fragmentainer boundaries mapped in UNSCALED layout coordinates
     * (transforms are paint-time), so the .fit box (authored size, e.g.
     * 1400x990) gets cut at the page's free block space and spills onto
     * a second sheet even though its SCALED footprint fits the page by
     * construction. overflow:hidden makes .fit-box a scroll container —
     * monolithic under fragmentation (css-break-3) — so the scaled
     * content prints atomically on one sheet. No clipping for content
     * within the authored box: .fit-box is calc-sized to exactly the
     * scaled footprint. (Content that bleeds past content-width/height
     * is clipped at the footprint — fit mode's contract; it previously
     * painted beyond it at print.) Print-only, so the screen rendering
     * keeps visible overflow for editor affordances.
     * The export path injects the same rule into frozen copies
     * (print-eval.ts om-print-fit-contain). The .fit-mode scope is
     * load-bearing: .fit-box wraps slotted content in EVERY mode, and an
     * unscoped overflow:hidden would make whole flowing documents
     * monolithic (one truncated sheet). overflow:hidden, never clip —
     * clip is not a scroll container, so not monolithic. */
    @media print {
      .fit-mode .fit-box { overflow: hidden; }
    }
    .fit-mode .fit {
      width: var(--doc-fit-w);
      height: var(--doc-fit-h);
      transform: scale(var(--doc-fit-scale));
      transform-origin: top left;
    }
    .frame td, .frame th { padding: 0; text-align: left; font-weight: inherit; }
    .hdr-space { height: var(--doc-hdr-h); }
    .ftr-space { height: var(--doc-ftr-h); }
    ::slotted([slot="header"]),
    ::slotted([slot="footer"]) { display: block; box-sizing: border-box; }
    @media print {
      :host { background: none; padding: 0; min-width: 0; min-height: 0; }
      .sheet {
        width: auto; margin: 0; box-shadow: none; border-radius: 0;
        padding: 0 var(--doc-page-margin);
      }
      /* The thead/tfoot spacers repeat on every page, so they carry the
       * vertical page margin (which the sheet's own padding cannot, since
       * that padding is consumed once on the first/last page). The running
       * header/footer are fixed inside that band. */
      /* The 0.35in is breathing room between a running header/footer and
       * the body; without one the spacer is exactly the page margin, so a
       * margin="0" full-bleed document gets truly full-bleed pages. */
      .hdr-space { height: max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))); }
      .ftr-space { height: max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))); }
      /* WebKit flowing documents: @page carries the vertical margin (see
       * _syncPrintPageRule), so the spacers keep only whatever a running
       * header/footer needs BEYOND it — page 1 would otherwise double its
       * top inset. Paginated sheets already zero their spacers above. */
      .sheet.wk-print:not(.paginated) .hdr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))) - var(--doc-page-margin))); }
      .sheet.wk-print:not(.paginated) .ftr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))) - var(--doc-page-margin))); }
      ::slotted([slot="header"]) {
        position: fixed; top: 0; left: 0; right: 0; margin: 0;
        padding: calc(var(--doc-page-margin) * 0.45) var(--doc-page-margin) 0;
      }
      ::slotted([slot="footer"]) {
        position: fixed; bottom: 0; left: 0; right: 0; margin: 0;
        padding: 0 var(--doc-page-margin) calc(var(--doc-page-margin) * 0.45);
      }
    }
  `;
  class DocPage extends HTMLElement {
    static get observedAttributes() {
      return ['size', 'width', 'height', 'margin', 'orientation', 'content-width', 'content-height'];
    }
    constructor() {
      super();
      this._root = this.attachShadow({
        mode: 'open'
      });
      this._mo = typeof MutationObserver === 'function' ? new MutationObserver(() => this._scheduleMeasure()) : null;
    }

    /** The named paper's [w, h], swapped when orientation="landscape".
     *  Only the named size swaps — explicit width/height are exact values
     *  the author already oriented. */
    _paperSize() {
      const named = PAPER[(this.getAttribute('size') || '').toLowerCase()] || PAPER.letter;
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? [named[1], named[0]] : named;
    }
    get pageWidth() {
      return safeLen(this.getAttribute('width'), this._paperSize()[0]);
    }
    get pageHeight() {
      return safeLen(this.getAttribute('height'), this._paperSize()[1]);
    }
    get pageMargin() {
      return safeLen(this.getAttribute('margin'), '0.75in');
    }

    /** Scaled-fit mode's content box [w, h] as CSS lengths, or null when
     *  the mode is off (either attribute missing/invalid/zero — a partial
     *  declaration falls back to normal flow rather than guessing). */
    _contentFit() {
      const w = safeLen(this.getAttribute('content-width'), null);
      const h = safeLen(this.getAttribute('content-height'), null);
      if (!w || !h) return null;
      const wPx = toPx(w),
        hPx = toPx(h);
      return wPx > 0 && hPx > 0 ? [w, h, wPx, hPx] : null;
    }
    connectedCallback() {
      if (!this._sheet) this._render();
      this._syncSize();
      this._syncPrintPageRule();
      this._ensureTextWrapDefaults();
      this._ensureOwnsPrintMeta();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      if (this._mo) this._mo.observe(this, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true
      });
      this._onResize = () => this._scheduleMeasure();
      window.addEventListener('resize', this._onResize);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this._scheduleMeasure());
      }
      this._scheduleMeasure();
    }
    disconnectedCallback() {
      window.removeEventListener('resize', this._onResize);
      if (this._mo) this._mo.disconnect();
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
      // Drop the head rules when the last doc-page leaves, so a deleted
      // document's @page geometry and text-wrap defaults can't apply to
      // whatever replaces it.
      const survivor = document.querySelector('doc-page');
      if (!survivor) {
        ['doc-page-print', 'doc-page-text-wrap', 'doc-page-owns-print', 'doc-page-fixed-size', 'doc-page-print-sizing'].forEach(id => {
          const tag = document.getElementById(id);
          if (tag) tag.remove();
        });
        // A live deck-stage deferred its own print-sizing meta to ours —
        // hand the page-global meta over so the deck isn't left unmarked.
        const deck = document.querySelector('deck-stage');
        if (deck && typeof deck._ensurePrintSizingMeta === 'function') {
          deck._ensurePrintSizingMeta();
        }
      } else {
        // A departed owner hands each page-global meta to whatever
        // doc-page remains (or it's removed).
        if (typeof survivor._syncFixedSizeMeta === 'function') {
          survivor._syncFixedSizeMeta();
        }
        if (typeof survivor._syncPrintSizingMeta === 'function') {
          survivor._syncPrintSizingMeta();
        }
      }
    }
    attributeChangedCallback() {
      if (!this._sheet) return;
      this._syncSize();
      this._syncPrintPageRule();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      this._scheduleMeasure();
    }
    _render() {
      this._root.innerHTML = `
        <style>${stylesheet}</style>
        <style id="vars"></style>
        <div class="sheet" data-screen-label="Document">
          <table class="frame" role="presentation">
            <thead><tr><th><div class="hdr-space"><slot name="header"></slot></div></th></tr></thead>
            <tbody><tr><td class="body"><div class="fit-box"><div class="fit"><slot></slot></div></div></td></tr></tbody>
            <tfoot><tr><td><div class="ftr-space"><slot name="footer"></slot></div></td></tr></tfoot>
          </table>
        </div>`;
      this._sheet = this._root.querySelector('.sheet');
      this._vars = this._root.getElementById('vars');
    }

    /** Runtime sizing lives in a shadow <style> :host rule, never on the
     *  light-DOM host element, so serialize-persist can't write it back. */
    _syncSize(hdrH, ftrH) {
      // Scaled-fit mode: content at its authored size, scaled onto the
      // printable area (page minus margins on both axes). The factor is a
      // plain number var so calc(length * number) stays valid; 4 decimals
      // keeps the shadow style stable across re-measures. Upscaling is
      // allowed — print transforms are vector, so text and CSS stay crisp
      // (raster images soften, which the catalog bullet warns about).
      const fit = this._contentFit();
      let fitVars = '';
      if (fit) {
        const marginPx = toPx(this.pageMargin) || 0;
        const availW = toPx(this.pageWidth) - 2 * marginPx;
        const availH = toPx(this.pageHeight) - 2 * marginPx;
        const scale = Math.min(availW / fit[2], availH / fit[3]);
        if (scale > 0 && Number.isFinite(scale)) {
          fitVars = '--doc-fit-w:' + fit[0] + ';' + '--doc-fit-h:' + fit[1] + ';' + '--doc-fit-scale:' + scale.toFixed(4) + ';';
        }
      }
      this._sheet.classList.toggle('fit-mode', !!fitVars);
      // Numeric w/h ratio for the paginated page cards' aspect-ratio —
      // aspect-ratio takes a number, not a length ratio, so compute it
      // here (CSS length division isn't portable). 6 decimals keeps the
      // shadow style stable across re-syncs.
      const arW = toPx(this.pageWidth);
      const arH = toPx(this.pageHeight);
      const ar = arW > 0 && arH > 0 ? (arW / arH).toFixed(6) : '0.772727';
      this._vars.textContent = ':host{' + fitVars + '--doc-page-ar:' + ar + ';' + '--doc-page-w:' + this.pageWidth + ';' + '--doc-page-h:' + this.pageHeight + ';' + '--doc-page-margin:' + this.pageMargin + ';' + '--doc-hdr-h:' + (hdrH || 0) + 'px;' + '--doc-ftr-h:' + (ftrH || 0) + 'px;' + '--doc-hdr-pad:' + (hdrH ? '0.35in' : '0px') + ';' + '--doc-ftr-pad:' + (ftrH ? '0.35in' : '0px') + '}';
    }

    /** @page is a no-op inside shadow DOM, so the rule lives in <head>.
     *  Re-appended on every sync so it stays last in source order — the
     *  @page cascade is source-order per descriptor, so this rule wins
     *  over any other @page rule in the document.
     *
     *  The @page SIZE is pinned where the page box IS part of the design:
     *  explicit-fixed-size mode (width + height authored), scaled-fit
     *  mode (the named sheet the fit targets), and explicit pagination
     *  (the named size the cards share — so card and sheet agree on
     *  every print path, and the export path's chosen paper overrides
     *  BOTH with one later rule). For FLOWING documents no paper size is
     *  emitted at all — the true size comes from the user's preference,
     *  injected by the export path or chosen in the print dialog — so a
     *  flowing document never fights the paper it lands on.
     *  margin: 0 is emitted in every mode: it leaves Chrome no margin box
     *  to draw its date/URL/page-count header in, and the visual margin
     *  lives on the sheet's own padding. */
    _syncPrintPageRule() {
      const id = 'doc-page-print';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
      }
      document.head.appendChild(tag);
      // Three print-geometry regimes:
      // - true-size: the page IS the design — pin its exact size.
      // - scaled-fit (content-width/height): the fit factor is computed
      //   against the NAMED paper's printable area, so that paper must
      //   stay pinned or the scaled content overflows a smaller sheet
      //   (the export path re-fits and re-pins at print time on top).
      // - default modes: no paper size — but landscape still needs the
      //   paper-agnostic 'size: landscape' keyword, because the size
      //   descriptor is what carries orientation; without it a landscape
      //   document prints portrait whenever nothing injects a size.
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      // Explicit pagination pins the page box to the SAME values that
      // size the cards (the named size by default, the export path's
      // chosen paper when its later rule overrides both) — card and
      // sheet agree on every print path, and a mismatched real paper
      // shrinks-to-fit in the dialog instead of clipping a Letter card
      // on A4. Declared before the paginated read below so both derive
      // from one check.
      const paginatedNow = this.querySelector(':scope > .page') !== null;
      const sizeDescriptor = this._trueSizePx() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : this._contentFit() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : paginatedNow ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : landscape ? 'size: landscape; ' : '';
      // WebKit never repeats the thead/tfoot spacers that carry a flowing
      // document's vertical page margins (see WK_PRINT above), so pages
      // after the first print edge-to-edge there. Carry the VERTICAL
      // margins on @page for WebKit instead, and the shadow print CSS
      // trims the first-page spacers by the same amount (.sheet.wk-print
      // rules). Horizontal inset stays on the sheet's own padding in
      // every engine. Blink keeps margin: 0 (a nonzero margin there
      // re-opens the box Chrome draws its header furniture in). One cost,
      // learned in testing: Safari's own date/URL headers are a USER
      // dialog setting ("Print headers and footers") that renders in the
      // margin area when room exists — margin: 0 only suppressed it by
      // leaving no room, and no CSS controls it. The export dialog's
      // Safari guide teaches turning the setting off for flowing
      // documents. Explicitly paginated and fixed-size documents keep
      // margin: 0 everywhere: their pages ARE the sheet.
      const wkFlowing = WK_PRINT && !paginatedNow && !this._trueSizePx() && !this._contentFit();
      const marginDescriptor = wkFlowing ? 'margin: ' + this.pageMargin + ' 0; ' : 'margin: 0; ';
      // Shadow-internal marker (never serialized), kept in lockstep with
      // the @page decision above: the print CSS trims the first-page
      // spacers ONLY while @page actually carries the margins — a
      // true-size or scaled-fit sheet keeps margin: 0 and must keep its
      // spacers too. Re-synced here so attribute changes and pagination
      // flips move both together.
      if (this._sheet) this._sheet.classList.toggle('wk-print', wkFlowing);
      tag.textContent = '@page { ' + sizeDescriptor + marginDescriptor + '} ' + '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; height: auto !important; overflow: visible !important; } ' + 'h1,h2,h3,h4,h5,h6 { break-after: avoid; } ' + 'figure,pre,blockquote,img,svg,tr { break-inside: avoid; } ' + 'p,li { orphans: 3; widows: 3; } ' + '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; ' + 'backdrop-filter: none !important; -webkit-backdrop-filter: none !important; } ' + '*, *::before, *::after { animation-delay: -99s !important; animation-duration: .001s !important; ' + 'animation-iteration-count: 1 !important; animation-fill-mode: both !important; ' + 'animation-play-state: running !important; transition-duration: 0s !important; } }';
    }

    /** Typographic defaults for document text: balance headings, avoid
     *  widowed/orphaned words in body copy (browsers without text-wrap
     *  support drop the declarations). Zero-specificity via :where() so
     *  any text-wrap authored on those elements wins; document-level so the
     *  rules reach the slotted (light DOM) content — shadow styles can't.
     *  data-omelette-injected marks the tag for the host editor to strip
     *  at serialize, so it is never written back as authored source. */
    _ensureTextWrapDefaults() {
      if (document.getElementById('doc-page-text-wrap')) return;
      const tag = document.createElement('style');
      tag.id = 'doc-page-text-wrap';
      tag.setAttribute('data-omelette-injected', '');
      tag.textContent = ':where(h1,h2,h3,h4,h5,h6){text-wrap:balance}' + ':where(p,li,blockquote,figcaption){text-wrap:pretty}';
      document.head.appendChild(tag);
    }

    /** Declares that this document owns its print CSS. The instant-PDF
     *  export checks for the meta by NAME PRESENCE alone (content is
     *  ignored) and skips its automatic print-CSS injections, so the
     *  component's @page geometry is never overridden by a heuristic.
     *  data-omelette-injected keeps it out of serialized source. */
    _ensureOwnsPrintMeta() {
      if (document.getElementById('doc-page-owns-print')) return;
      const tag = document.createElement('meta');
      tag.id = 'doc-page-owns-print';
      tag.name = 'omelette-owns-print';
      tag.content = 'true';
      tag.setAttribute('data-omelette-injected', '');
      document.head.appendChild(tag);
    }

    /** This page's valid true-size page box (explicit width AND height)
     *  as [w, h] px ints, or null when the mode is off. */
    _trueSizePx() {
      if (!safeLen(this.getAttribute('width'), null) || !safeLen(this.getAttribute('height'), null)) return null;
      const w = Math.round(toPx(this.pageWidth));
      const h = Math.round(toPx(this.pageHeight));
      return w > 0 && h > 0 ? [w, h] : null;
    }

    /** True-size pages (explicit width AND height) also declare the page
     *  box as the preview size: the in-app preview reads
     *  meta[name="omelette-fixed-size"] (content "W,H" in px ints) and
     *  scales the sheet into view — without it an 18in poster previews at
     *  true size with scrollbars. Never overrides an author-set meta
     *  (only the component's own id is managed). The meta is page-global
     *  while doc-page instances are not, so every sync recomputes the
     *  page-wide owner — the first connected true-size doc-page — and a
     *  non-true-size sibling's sync can never delete the owner's meta.
     *  Removed when no true-size page remains (the owner's disconnect
     *  re-syncs via any survivor) or when an author-set meta exists. */
    _syncFixedSizeMeta() {
      const id = 'doc-page-fixed-size';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-fixed-size"]:not([data-omelette-injected])');
      // The page-wide owner, not this instance: an upgraded true-size page
      // anywhere in the document keeps the meta alive and sized.
      let box = null;
      for (const el of document.querySelectorAll('doc-page')) {
        box = typeof el._trueSizePx === 'function' ? el._trueSizePx() : null;
        if (box) break;
      }
      if (!box || authored) {
        if (own) own.remove();
        return;
      }
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-fixed-size';
      tag.content = box[0] + ',' + box[1];
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }

    /** This page's print-sizing mode: 'fixed' when an explicit width AND
     *  height are authored (the page is the design's own size), else the
     *  default paper in the authored orientation. */
    _printSizingMode() {
      if (this._trueSizePx()) return 'fixed';
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? 'default-landscape' : 'default-portrait';
    }

    /** Announces the print-sizing mode to the host app:
     *  meta[name="omelette-print-sizing"] with content 'default-portrait',
     *  'default-landscape', or 'fixed' (fixed pages also carry the
     *  omelette-fixed-size meta with the page box in px). The export path
     *  probes it to decide what true paper size to inject at print time —
     *  in the default modes the component emits no paper size of its own.
     *  Same page-global ownership rules as the fixed-size meta above:
     *  first connected doc-page owns it, an authored meta is never
     *  overridden, removed when no doc-page remains. */
    _syncPrintSizingMeta() {
      const id = 'doc-page-print-sizing';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-print-sizing"]:not([data-omelette-injected])');
      // A fixed page wins outright (mirroring the fixed-size loop above,
      // so the two metas can never contradict each other in a mixed
      // multi-page document); otherwise the first page's mode holds.
      let mode = null;
      for (const el of document.querySelectorAll('doc-page')) {
        if (typeof el._printSizingMode !== 'function') continue;
        const m = el._printSizingMode();
        if (m === 'fixed') {
          mode = m;
          break;
        }
        if (mode === null) mode = m;
      }
      if (!mode || authored) {
        if (own) own.remove();
        return;
      }
      // A deck-stage that connected first injected its own meta and
      // defers to any existing one — take it over, or the document ends
      // up with two conflicting injected metas (a doc-page page is the
      // document; the deck re-ensures its meta if every doc-page leaves).
      const deckMeta = document.getElementById('deck-stage-print-sizing');
      if (deckMeta) deckMeta.remove();
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-print-sizing';
      tag.content = mode;
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }
    _scheduleMeasure() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this._measure();
      });
    }

    /** Slot heights feed the print spacers (--doc-hdr-h / --doc-ftr-h), so
     *  they re-measure on content mutation, resize, and font load. The
     *  same pass detects explicit pagination (direct .page children) and
     *  toggles the sheet between the flowing-document card and the
     *  page-per-card stack — content edits can add or remove pages at any
     *  time, so this tracks the same mutations the measurement does. */
    _measure() {
      const hdr = this.querySelector(':scope > [slot="header"]');
      const ftr = this.querySelector(':scope > [slot="footer"]');
      const wasPaginated = this._sheet.classList.contains('paginated');
      this._sheet.classList.toggle('paginated', this.querySelector(':scope > .page') !== null);
      // The WebKit @page margin is flowing-only, so a pagination flip
      // must re-emit the rule (content edits can add or remove .page
      // sections at any time).
      if (this._sheet.classList.contains('paginated') !== wasPaginated) {
        this._syncPrintPageRule();
      }
      this._syncSize(hdr ? hdr.offsetHeight : 0, ftr ? ftr.offsetHeight : 0);
    }
  }
  if (!customElements.get('doc-page')) {
    customElements.define('doc-page', DocPage);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "doc-page.js", error: String((e && e.message) || e) }); }

// screens-tools.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Tool screens: Trim, Text, Audio, Filter, Transition, Effects, Keyframe.
   Each is the editor stage with a PropertyPanel raised over the timeline. */
const {
  Icon,
  Button,
  IconButton,
  Badge,
  Tag,
  SegmentedControl,
  Switch,
  Input,
  PropertyPanel,
  ColorGrade,
  IntensitySlider,
  Waveform,
  Clip,
  Track,
  Timeline,
  ToolRail
} = window.Ds5071DesignSystem_2d9879;
function ToolScreen({
  go,
  tool,
  setTool,
  eyebrow,
  title,
  previewLabel = 'Preview',
  previewIndex = 2,
  overlay,
  panelHeight = 216,
  children,
  timeline = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    },
    "data-comment-anchor": "d512844f85-div-10-5"
  }, /*#__PURE__*/React.createElement(Preview, {
    i: previewIndex,
    label: previewLabel,
    height: 252,
    badge: "9:16"
  }, overlay), timeline && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(EditorTimeline, {
    compact: true,
    selected: 1
  })), /*#__PURE__*/React.createElement(PropertyPanel, {
    eyebrow: eyebrow,
    title: title,
    height: panelHeight,
    onBack: () => {
      setTool('edit');
      go('editor');
    },
    onConfirm: () => {
      setTool('edit');
      go('editor');
    }
  }, children));
}
function TrimScreen(p) {
  const [split, setSplit] = React.useState(11.2);
  const actions = [{
    id: 'split',
    icon: 'scissors',
    label: 'Split'
  }, {
    id: 'delete',
    icon: 'trash-2',
    label: 'Delete'
  }, {
    id: 'duplicate',
    icon: 'copy',
    label: 'Duplicate'
  }, {
    id: 'speed',
    icon: 'gauge',
    label: 'Speed'
  }, {
    id: 'reverse',
    icon: 'rotate-ccw',
    label: 'Reverse'
  }, {
    id: 'freeze',
    icon: 'snowflake',
    label: 'Freeze'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Clip 2 of 3 \xB7 0:08",
    title: "Trim & split",
    panelHeight: 230,
    timeline: false,
    previewLabel: "Set 1"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'var(--timeline-bg)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 10px'
    }
  }, /*#__PURE__*/React.createElement(Clip, {
    kind: "video",
    label: "Set 1",
    duration: "0:08",
    width: "100%",
    selected: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 6,
      bottom: 6,
      left: `${split * 6}%`,
      width: 2,
      background: 'var(--playhead)'
    }
  })), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Split at",
    value: Number(split.toFixed(1)),
    unit: "s",
    min: 0,
    max: 16,
    step: 0.1,
    onChange: setSplit
  }), /*#__PURE__*/React.createElement(ToolRail, {
    compact: true,
    items: actions,
    active: "split",
    onSelect: () => {},
    style: {
      background: 'transparent',
      borderTop: 'none',
      padding: 0,
      margin: '0 -4px'
    }
  })));
}
function TextScreen(p) {
  const [style_, setStyle] = React.useState('bold');
  const styles = [{
    id: 'bold',
    label: 'Bold'
  }, {
    id: 'mono',
    label: 'Mono'
  }, {
    id: 'outline',
    label: 'Outline'
  }, {
    id: 'block',
    label: 'Block'
  }, {
    id: 'caption',
    label: 'Caption'
  }];
  const overlay = /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 56,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '6px 12px',
      background: 'rgba(8,8,7,.72)',
      borderRadius: 'var(--radius-xs)',
      font: 'var(--fw-bold) var(--fs-sm)/1 var(--font-display)',
      letterSpacing: 'var(--ls-wide)',
      color: 'var(--text)',
      textTransform: 'uppercase',
      boxShadow: 'inset 0 0 0 1px var(--accent)'
    }
  }, "Set 1 \xB7 8 reps"));
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Text \xB7 0:04 \u2013 0:09",
    title: "Caption",
    overlay: overlay,
    panelHeight: 244
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("input", {
    defaultValue: "Set 1 \xB7 8 reps",
    style: {
      width: '100%',
      boxSizing: 'border-box',
      padding: '10px 12px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-inset)',
      border: '1px solid var(--border)',
      color: 'var(--text)',
      font: 'var(--fw-medium) var(--fs-sm)/1.2 var(--font-sans)',
      outline: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: 8
    }
  }, "Style"), /*#__PURE__*/React.createElement(OptionStrip, {
    options: styles,
    active: style_,
    onSelect: setStyle,
    size: 58
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Auto captions"), /*#__PURE__*/React.createElement(Switch, {
    checked: true,
    style: {
      marginLeft: 'auto'
    },
    onChange: () => {}
  }))));
}
function AudioScreen(p) {
  const [vol, setVol] = React.useState(72);
  const tracks = [{
    name: 'Original audio',
    meta: 'Clip 2 · 0:08'
  }, {
    name: 'Steady State — Bed 04',
    meta: 'Music · 1:12'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Audio",
    title: "Music & levels",
    panelHeight: 252,
    timeline: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, tracks.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: t.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 12px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface)',
      border: i === 1 ? '1px solid var(--accent)' : '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: i ? 'music' : 'mic',
    size: 16,
    color: i ? 'var(--accent)' : 'var(--text-muted)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, t.name), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) 10px/1 var(--font-mono)',
      color: 'var(--text-subtle)'
    }
  }, t.meta)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      width: 72
    }
  }, /*#__PURE__*/React.createElement(Waveform, {
    height: 20,
    bars: 22,
    seed: i + 3
  })))), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Volume",
    value: vol,
    unit: "%",
    onChange: setVol
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    iconLeft: "plus"
  }, "Add music"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    iconLeft: "mic"
  }, "Voiceover"))));
}
function FilterScreen(p) {
  const [look, setLook] = React.useState('gym');
  const [mode, setMode] = React.useState('Looks');
  const looks = [{
    id: 'none',
    label: 'None'
  }, {
    id: 'gym',
    label: 'Gym'
  }, {
    id: 'steel',
    label: 'Steel'
  }, {
    id: 'matte',
    label: 'Matte'
  }, {
    id: 'chalk',
    label: 'Chalk'
  }, {
    id: 'night',
    label: 'Night'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Clip 2 of 3",
    title: "Filter & colour",
    panelHeight: 244
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ['Looks', 'Adjust'],
    value: mode,
    onChange: setMode,
    size: "sm"
  }), mode === 'Looks' ? /*#__PURE__*/React.createElement(OptionStrip, {
    options: looks,
    active: look,
    onSelect: setLook,
    size: 62,
    ratio: "3 / 4"
  }) : /*#__PURE__*/React.createElement(ColorGrade, {
    onChange: () => {},
    onReset: () => {}
  })));
}
function TransitionScreen(p) {
  const [t, setT] = React.useState('dissolve');
  const [dur, setDur] = React.useState(0.4);
  const list = [{
    id: 'none',
    label: 'None',
    icon: 'slash'
  }, {
    id: 'dissolve',
    label: 'Dissolve',
    icon: 'circle-dot'
  }, {
    id: 'cut',
    label: 'Hard cut',
    icon: 'scissors'
  }, {
    id: 'slide',
    label: 'Slide',
    icon: 'move-right'
  }, {
    id: 'zoom',
    label: 'Zoom',
    icon: 'zoom-in'
  }, {
    id: 'flash',
    label: 'Flash',
    icon: 'zap'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Between clip 1 and 2",
    title: "Transition",
    panelHeight: 232
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(OptionStrip, {
    options: list,
    active: t,
    onSelect: setT,
    size: 60
  }), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Duration",
    value: dur,
    unit: "s",
    min: 0.1,
    max: 2,
    step: 0.1,
    onChange: setDur
  })));
}
function EffectsScreen(p) {
  const [tab, setTab] = React.useState('Effects');
  const [fx, setFx] = React.useState('shake');
  const effects = [{
    id: 'shake',
    label: 'Shake'
  }, {
    id: 'glitch',
    label: 'Glitch'
  }, {
    id: 'blur',
    label: 'Blur'
  }, {
    id: 'strobe',
    label: 'Strobe'
  }, {
    id: 'grain',
    label: 'Grain'
  }];
  const stickers = [{
    id: 'timer',
    label: 'Timer',
    icon: 'timer'
  }, {
    id: 'reps',
    label: 'Reps',
    icon: 'hash'
  }, {
    id: 'hr',
    label: 'HR',
    icon: 'heart-pulse'
  }, {
    id: 'pr',
    label: 'PR',
    icon: 'trophy'
  }, {
    id: 'logo',
    label: 'Logo',
    icon: 'square'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Clip 2 of 3",
    title: tab,
    panelHeight: 236
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ['Effects', 'Stickers'],
    value: tab,
    onChange: setTab,
    size: "sm"
  }), /*#__PURE__*/React.createElement(OptionStrip, {
    options: tab === 'Effects' ? effects : stickers,
    active: fx,
    onSelect: setFx,
    size: 60
  }), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Intensity",
    value: 38,
    unit: "%",
    onChange: () => {}
  })));
}
function KeyframeScreen(p) {
  const keys = [{
    at: 12,
    label: 'Scale 100%'
  }, {
    at: 48,
    label: 'Scale 128%'
  }, {
    at: 84,
    label: 'Scale 104%'
  }];
  const [active, setActive] = React.useState(1);
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Clip 2 \xB7 Scale",
    title: "Keyframes",
    panelHeight: 248,
    timeline: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 46,
      background: 'var(--timeline-bg)',
      borderRadius: 'var(--radius-md)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 8,
      right: 8,
      top: 22,
      height: 1,
      background: 'var(--border-strong)'
    }
  }), keys.map((k, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => setActive(i),
    style: {
      position: 'absolute',
      left: `${k.at}%`,
      top: 22,
      transform: 'translate(-50%,-50%) rotate(45deg)',
      width: 12,
      height: 12,
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      borderRadius: 2,
      background: i === active ? 'var(--accent)' : 'var(--text-subtle)'
    },
    "aria-label": k.label
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent",
    variant: "soft"
  }, keys[active].label), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)',
      color: 'var(--text-subtle)'
    }
  }, "00:0", active + 2)), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Scale",
    value: 128,
    unit: "%",
    min: 50,
    max: 200,
    onChange: () => {}
  }), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Rotation",
    value: 0,
    bipolar: true,
    min: -180,
    max: 180,
    unit: "\xB0",
    onChange: () => {}
  })));
}
Object.assign(window, {
  ToolScreen,
  TrimScreen,
  TextScreen,
  AudioScreen,
  FilterScreen,
  TransitionScreen,
  EffectsScreen,
  KeyframeScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "screens-tools.jsx", error: String((e && e.message) || e) }); }

// ui_kits/editor-app/app.jsx
try { (() => {
/* Router + phone chrome for the 5071 editor UI kit. */
const {
  Icon
} = window.Ds5071DesignSystem_2d9879;
const SCREENS = [{
  id: 'projects',
  label: 'Projects',
  C: ProjectsScreen
}, {
  id: 'import',
  label: 'Import',
  C: ImportScreen
}, {
  id: 'highlights',
  label: 'Highlights',
  C: HighlightsScreen
}, {
  id: 'editor',
  label: 'Editor',
  C: EditorScreen
}, {
  id: 'edit',
  label: 'Trim',
  C: TrimScreen
}, {
  id: 'text',
  label: 'Text',
  C: TextScreen
}, {
  id: 'audio',
  label: 'Audio',
  C: AudioScreen
}, {
  id: 'filter',
  label: 'Filter',
  C: FilterScreen
}, {
  id: 'transition',
  label: 'Transition',
  C: TransitionScreen
}, {
  id: 'sticker',
  label: 'Effects',
  C: EffectsScreen
}, {
  id: 'keyframe',
  label: 'Keyframe',
  C: KeyframeScreen
}, {
  id: 'templates',
  label: 'Templates',
  C: TemplatesScreen
}, {
  id: 'export',
  label: 'Export',
  C: ExportScreen
}];
function StatusBar() {
  return /*#__PURE__*/React.createElement("div", {
    className: "statusbar"
  }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "signal",
    size: 13
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "wifi",
    size: 13
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "battery-full",
    size: 15
  })));
}
function App() {
  const [id, setId] = React.useState('projects');
  const [tool, setTool] = React.useState('edit');
  const cur = SCREENS.find(s => s.id === id) || SCREENS[0];
  const C = cur.C;
  return /*#__PURE__*/React.createElement("div", {
    className: "stage"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rail"
  }, SCREENS.map(s => /*#__PURE__*/React.createElement("button", {
    key: s.id,
    className: 'railbtn' + (s.id === id ? ' on' : ''),
    onClick: () => setId(s.id)
  }, s.label))), /*#__PURE__*/React.createElement("div", {
    className: "phone"
  }, /*#__PURE__*/React.createElement("div", {
    className: "notch"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cam"
  })), /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement(StatusBar, null), /*#__PURE__*/React.createElement("div", {
    className: "content"
  }, /*#__PURE__*/React.createElement(C, {
    go: setId,
    tool: tool,
    setTool: setTool
  })), /*#__PURE__*/React.createElement("div", {
    className: "homebar"
  }))));
}
if (document.body.dataset.kit === 'editor') ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/editor-app/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/editor-app/screens-core.jsx
try { (() => {
/* Core screens: Projects, Import, Highlights, Editor. */
const {
  Icon,
  Button,
  IconButton,
  Badge,
  Tag,
  SegmentedControl,
  ListItem,
  Card,
  MediaTile,
  MarkerStrip,
  Transport,
  ToolRail
} = window.Ds5071DesignSystem_2d9879;
function ProjectsScreen({
  go
}) {
  const drafts = [{
    name: 'Leg day — long cut',
    meta: '00:12:40 · edited 2h ago',
    badge: 'Draft'
  }, {
    name: 'Push session highlights',
    meta: '00:00:38 · edited yesterday',
    badge: null
  }, {
    name: 'Client A — week 4',
    meta: '00:01:12 · edited 3 days ago',
    badge: null
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 20px 16px',
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-2xl)/1 var(--font-display)',
      letterSpacing: 'var(--ls-tight)',
      color: 'var(--text)'
    }
  }, "Projects"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "search",
    variant: "ghost",
    "aria-label": "Search"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "settings",
    variant: "ghost",
    "aria-label": "Settings"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '0 20px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    block: true,
    uppercase: true,
    iconLeft: "plus",
    onClick: () => go('import')
  }, "New project"), /*#__PURE__*/React.createElement("button", {
    onClick: () => go('highlights'),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      width: '100%',
      textAlign: 'left',
      padding: '14px 16px',
      borderRadius: 'var(--radius-lg)',
      cursor: 'pointer',
      background: 'var(--surface)',
      border: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flag",
    size: 18,
    color: "var(--accent)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-sm)/1.2 var(--font-sans)',
      color: 'var(--text)'
    }
  }, "Mark highlights"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-regular) var(--fs-xs)/1.3 var(--font-sans)',
      color: 'var(--text-muted)'
    }
  }, "Watch a long take, tap the moments that matter.")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 16,
    color: "var(--text-subtle)",
    style: {
      marginLeft: 'auto'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Recent"), /*#__PURE__*/React.createElement(Card, {
    padding: "0"
  }, drafts.map((d, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: d.name
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border)',
      margin: '0 14px'
    }
  }), /*#__PURE__*/React.createElement(ListItem, {
    onClick: () => go('editor'),
    leading: /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'relative',
        width: 46,
        height: 46,
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        display: 'block'
      }
    }, /*#__PURE__*/React.createElement(MediaFill, {
      i: i
    })),
    title: d.name,
    meta: d.meta,
    trailing: d.badge ? /*#__PURE__*/React.createElement(Badge, null, d.badge) : undefined,
    chevron: !d.badge
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Templates"), /*#__PURE__*/React.createElement("button", {
    onClick: () => go('templates'),
    style: {
      border: 'none',
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 8
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      position: 'relative',
      aspectRatio: '9 / 16',
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden',
      display: 'block',
      boxShadow: 'inset 0 0 0 1px var(--border)'
    }
  }, /*#__PURE__*/React.createElement(MediaFill, {
    i: i + 2,
    label: ['Reel', 'Recap', 'PR'][i]
  })))))));
}
function ImportScreen({
  go
}) {
  const [sel, setSel] = React.useState([2, 5]);
  const [tab, setTab] = React.useState('All');
  const toggle = i => setSel(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Camera roll",
    left: "x",
    right: "folder"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 12px'
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ['All', 'Video', 'Photo'],
    value: tab,
    onChange: setTab,
    size: "sm"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '0 16px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 4
    }
  }, Array.from({
    length: 18
  }).map((_, i) => {
    const at = sel.indexOf(i);
    return /*#__PURE__*/React.createElement(MediaTile, {
      key: i,
      ratio: "1 / 1",
      style: {
        background: shade(i)
      },
      duration: i % 4 === 0 ? '12:40' : `0:${String(6 + i).padStart(2, '0')}`,
      selected: at > -1,
      index: at > -1 ? at + 1 : undefined,
      onClick: () => toggle(i)
    });
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px 20px',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-wide)',
      color: 'var(--text-muted)'
    }
  }, sel.length, " selected"), /*#__PURE__*/React.createElement(Button, {
    style: {
      marginLeft: 'auto'
    },
    iconRight: "arrow-right",
    onClick: () => go('editor')
  }, "Add")));
}
function HighlightsScreen({
  go
}) {
  const [time, setTime] = React.useState(244);
  const [marks, setMarks] = React.useState([{
    at: 62,
    len: 14
  }, {
    at: 210,
    len: 18
  }]);
  const mark = () => setMarks(m => [...m, {
    at: time,
    len: 15
  }].sort((a, b) => a.at - b.at));
  const total = marks.reduce((s, m) => s + (m.len || 0), 0);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Mark highlights",
    rightLabel: "Build",
    onRight: () => go('editor')
  }), /*#__PURE__*/React.createElement(Preview, {
    i: 1,
    label: "Leg day \u2014 long cut",
    height: 280,
    badge: "SOURCE 12:40"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      flex: 1,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement(Transport, {
    playing: true,
    current: fmt(time),
    total: "12:40",
    onPlay: () => {},
    onStepBack: () => setTime(t => Math.max(0, t - 15)),
    onStepForward: () => setTime(t => Math.min(760, t + 15))
  }), /*#__PURE__*/React.createElement(MarkerStrip, {
    duration: 760,
    time: time,
    markers: marks,
    onMark: mark
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, marks.length, " moments"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)',
      color: 'var(--text-muted)'
    }
  }, fmt(total), " total")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      paddingBottom: 16
    }
  }, marks.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 12px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface)',
      border: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-xs)',
      overflow: 'hidden',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement(MediaFill, {
    i: i + 1
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, "Moment ", i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) 10px/1 var(--font-mono)',
      color: 'var(--text-subtle)',
      letterSpacing: 'var(--ls-wide)'
    }
  }, fmt(m.at), " \u2013 ", fmt(m.at + (m.len || 0)))), /*#__PURE__*/React.createElement(IconButton, {
    icon: "trash-2",
    variant: "ghost",
    size: "sm",
    "aria-label": "Remove",
    style: {
      marginLeft: 'auto'
    },
    onClick: () => setMarks(list => list.filter((_, j) => j !== i))
  }))))));
}
function EditorScreen({
  go,
  tool,
  setTool
}) {
  const [playing, setPlaying] = React.useState(false);
  const [sel, setSel] = React.useState(1);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Push session",
    left: "chevron-left",
    rightLabel: "Export",
    onRight: () => go('export')
  }), /*#__PURE__*/React.createElement(Preview, {
    i: 2,
    label: "1080 \xD7 1920",
    height: 300,
    badge: "9:16"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 12px 0'
    }
  }, /*#__PURE__*/React.createElement(Transport, {
    playing: playing,
    current: "00:09",
    total: "00:22",
    onPlay: () => setPlaying(p => !p),
    onStepBack: () => {},
    onStepForward: () => {},
    onUndo: () => {},
    onRedo: () => {},
    onFullscreen: () => {}
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(EditorTimeline, {
    selected: sel,
    onSelect: setSel
  })), /*#__PURE__*/React.createElement(ToolRail, {
    items: TOOLS,
    active: tool,
    onSelect: id => {
      setTool(id);
      go(id);
    }
  }));
}
Object.assign(window, {
  ProjectsScreen,
  ImportScreen,
  HighlightsScreen,
  EditorScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/editor-app/screens-core.jsx", error: String((e && e.message) || e) }); }

// ui_kits/editor-app/screens-out.jsx
try { (() => {
/* Output screens: Templates (one-tap cut) and Export. */
const {
  Icon,
  Button,
  IconButton,
  Badge,
  SegmentedControl,
  Switch,
  Card,
  ListItem,
  ExportProgress,
  IntensitySlider
} = window.Ds5071DesignSystem_2d9879;
function TemplatesScreen({
  go
}) {
  const [cat, setCat] = React.useState('Training');
  const items = [{
    name: 'Session recap',
    meta: '6 clips · 0:30'
  }, {
    name: 'PR moment',
    meta: '3 clips · 0:15'
  }, {
    name: 'Week in review',
    meta: '10 clips · 0:45'
  }, {
    name: 'Form breakdown',
    meta: '4 clips · 0:38'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Templates",
    left: "chevron-left",
    right: "search"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 12px'
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ['Training', 'Social', 'Client'],
    value: cat,
    onChange: setCat,
    size: "sm"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '4px 16px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }
  }, items.map((t, i) => /*#__PURE__*/React.createElement("button", {
    key: t.name,
    onClick: () => go('editor'),
    style: {
      border: 'none',
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      textAlign: 'left',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      aspectRatio: '9 / 16',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      display: 'block',
      boxShadow: 'inset 0 0 0 1px var(--border)'
    }
  }, /*#__PURE__*/React.createElement(MediaFill, {
    i: i + 1
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 8,
      bottom: 8,
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '3px 7px',
      borderRadius: 'var(--radius-pill)',
      background: 'rgba(8,8,7,.72)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "play",
    size: 10,
    color: "var(--text)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) 9px/1 var(--font-mono)',
      color: 'var(--text)'
    }
  }, t.meta.split('· ')[1]))), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-xs)/1.2 var(--font-sans)',
      color: 'var(--text)'
    }
  }, t.name), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) 10px/1 var(--font-mono)',
      color: 'var(--text-subtle)'
    }
  }, t.meta)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px 20px',
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    block: true,
    uppercase: true,
    iconLeft: "wand-2",
    onClick: () => go('editor')
  }, "Auto-cut with template")));
}
function ExportScreen({
  go
}) {
  const [res, setRes] = React.useState('1080p');
  const [fps, setFps] = React.useState('30');
  const [running, setRunning] = React.useState(false);
  const [pct, setPct] = React.useState(0);
  React.useEffect(() => {
    if (!running || pct >= 100) return;
    const t = setTimeout(() => setPct(p => Math.min(100, p + 4)), 90);
    return () => clearTimeout(t);
  }, [running, pct]);
  const done = pct >= 100;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Export",
    left: "x"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '0 20px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      alignSelf: 'center',
      width: 148,
      aspectRatio: '9 / 16',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(MediaFill, {
    i: 2,
    label: "Push session"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Resolution"), /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ['720p', '1080p', '4K'],
    value: res,
    onChange: setRes,
    size: "sm"
  }), /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginTop: 6
    }
  }, "Frame rate"), /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ['24', '30', '60'],
    value: fps,
    onChange: setFps,
    size: "sm"
  })), /*#__PURE__*/React.createElement(Card, {
    padding: "0"
  }, /*#__PURE__*/React.createElement(ListItem, {
    title: "Watermark",
    meta: "5071 mark, bottom right",
    trailing: /*#__PURE__*/React.createElement(Switch, {
      checked: true,
      onChange: () => {}
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border)',
      margin: '0 14px'
    }
  }), /*#__PURE__*/React.createElement(ListItem, {
    title: "Save to camera roll",
    trailing: /*#__PURE__*/React.createElement(Switch, {
      checked: true,
      onChange: () => {}
    })
  })), running && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface)',
      border: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(ExportProgress, {
    value: pct,
    done: done,
    status: done ? 'Saved' : 'Exporting',
    spec: `${res} · ${fps}fps`,
    eta: done ? '24.6 MB' : `about ${Math.max(1, Math.round((100 - pct) / 4))}s left`
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 20px 20px',
      borderTop: '1px solid var(--border)'
    }
  }, done ? /*#__PURE__*/React.createElement(Button, {
    block: true,
    uppercase: true,
    variant: "secondary",
    iconLeft: "share-2",
    onClick: () => go('projects')
  }, "Share") : /*#__PURE__*/React.createElement(Button, {
    block: true,
    uppercase: true,
    iconLeft: "download",
    loading: running && pct < 100,
    onClick: () => setRunning(true)
  }, "Export")));
}
Object.assign(window, {
  TemplatesScreen,
  ExportScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/editor-app/screens-out.jsx", error: String((e && e.message) || e) }); }

// ui_kits/editor-app/screens-tools.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Tool screens: Trim, Text, Audio, Filter, Transition, Effects, Keyframe.
   Each is the editor stage with a PropertyPanel raised over the timeline. */
const {
  Icon,
  Button,
  IconButton,
  Badge,
  Tag,
  SegmentedControl,
  Switch,
  Input,
  PropertyPanel,
  ColorGrade,
  IntensitySlider,
  Waveform,
  Clip,
  Track,
  Timeline,
  ToolRail
} = window.Ds5071DesignSystem_2d9879;
function ToolScreen({
  go,
  tool,
  setTool,
  eyebrow,
  title,
  previewLabel = 'Preview',
  previewIndex = 2,
  overlay,
  panelHeight = 216,
  children,
  timeline = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(Preview, {
    i: previewIndex,
    label: previewLabel,
    height: 252,
    badge: "9:16"
  }, overlay), timeline && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(EditorTimeline, {
    compact: true,
    selected: 1
  })), /*#__PURE__*/React.createElement(PropertyPanel, {
    eyebrow: eyebrow,
    title: title,
    height: timeline ? panelHeight : undefined,
    style: timeline ? undefined : {
      flex: 1,
      minHeight: 0
    },
    onBack: () => {
      setTool('edit');
      go('editor');
    },
    onConfirm: () => {
      setTool('edit');
      go('editor');
    }
  }, children));
}
function TrimScreen(p) {
  const [split, setSplit] = React.useState(11.2);
  const actions = [{
    id: 'split',
    icon: 'scissors',
    label: 'Split'
  }, {
    id: 'delete',
    icon: 'trash-2',
    label: 'Delete'
  }, {
    id: 'duplicate',
    icon: 'copy',
    label: 'Duplicate'
  }, {
    id: 'speed',
    icon: 'gauge',
    label: 'Speed'
  }, {
    id: 'reverse',
    icon: 'rotate-ccw',
    label: 'Reverse'
  }, {
    id: 'freeze',
    icon: 'snowflake',
    label: 'Freeze'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Clip 2 of 3 \xB7 0:08",
    title: "Trim & split",
    panelHeight: 230,
    timeline: false,
    previewLabel: "Set 1"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'var(--timeline-bg)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 10px'
    }
  }, /*#__PURE__*/React.createElement(Clip, {
    kind: "video",
    label: "Set 1",
    duration: "0:08",
    width: "100%",
    selected: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 6,
      bottom: 6,
      left: `${split * 6}%`,
      width: 2,
      background: 'var(--playhead)'
    }
  })), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Split at",
    value: Number(split.toFixed(1)),
    unit: "s",
    min: 0,
    max: 16,
    step: 0.1,
    onChange: setSplit
  }), /*#__PURE__*/React.createElement(ToolRail, {
    compact: true,
    items: actions,
    active: "split",
    onSelect: () => {},
    style: {
      background: 'transparent',
      borderTop: 'none',
      padding: 0,
      margin: '0 -4px'
    }
  })));
}
function TextScreen(p) {
  const [style_, setStyle] = React.useState('bold');
  const styles = [{
    id: 'bold',
    label: 'Bold'
  }, {
    id: 'mono',
    label: 'Mono'
  }, {
    id: 'outline',
    label: 'Outline'
  }, {
    id: 'block',
    label: 'Block'
  }, {
    id: 'caption',
    label: 'Caption'
  }];
  const overlay = /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 56,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '6px 12px',
      background: 'rgba(8,8,7,.72)',
      borderRadius: 'var(--radius-xs)',
      font: 'var(--fw-bold) var(--fs-sm)/1 var(--font-display)',
      letterSpacing: 'var(--ls-wide)',
      color: 'var(--text)',
      textTransform: 'uppercase',
      boxShadow: 'inset 0 0 0 1px var(--accent)'
    }
  }, "Set 1 \xB7 8 reps"));
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Text \xB7 0:04 \u2013 0:09",
    title: "Caption",
    overlay: overlay,
    panelHeight: 244
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("input", {
    defaultValue: "Set 1 \xB7 8 reps",
    style: {
      width: '100%',
      boxSizing: 'border-box',
      padding: '10px 12px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-inset)',
      border: '1px solid var(--border)',
      color: 'var(--text)',
      font: 'var(--fw-medium) var(--fs-sm)/1.2 var(--font-sans)',
      outline: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionLabel, {
    style: {
      marginBottom: 8
    }
  }, "Style"), /*#__PURE__*/React.createElement(OptionStrip, {
    options: styles,
    active: style_,
    onSelect: setStyle,
    size: 58
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Auto captions"), /*#__PURE__*/React.createElement(Switch, {
    checked: true,
    style: {
      marginLeft: 'auto'
    },
    onChange: () => {}
  }))));
}
function AudioScreen(p) {
  const [vol, setVol] = React.useState(72);
  const tracks = [{
    name: 'Original audio',
    meta: 'Clip 2 · 0:08'
  }, {
    name: 'Steady State — Bed 04',
    meta: 'Music · 1:12'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Audio",
    title: "Music & levels",
    panelHeight: 252,
    timeline: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, tracks.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: t.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 12px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface)',
      border: i === 1 ? '1px solid var(--accent)' : '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: i ? 'music' : 'mic',
    size: 16,
    color: i ? 'var(--accent)' : 'var(--text-muted)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, t.name), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) 10px/1 var(--font-mono)',
      color: 'var(--text-subtle)'
    }
  }, t.meta)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      width: 72
    }
  }, /*#__PURE__*/React.createElement(Waveform, {
    height: 20,
    bars: 22,
    seed: i + 3
  })))), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Volume",
    value: vol,
    unit: "%",
    onChange: setVol
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    iconLeft: "plus"
  }, "Add music"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    iconLeft: "mic"
  }, "Voiceover"))));
}
function FilterScreen(p) {
  const [look, setLook] = React.useState('gym');
  const [mode, setMode] = React.useState('Looks');
  const looks = [{
    id: 'none',
    label: 'None'
  }, {
    id: 'gym',
    label: 'Gym'
  }, {
    id: 'steel',
    label: 'Steel'
  }, {
    id: 'matte',
    label: 'Matte'
  }, {
    id: 'chalk',
    label: 'Chalk'
  }, {
    id: 'night',
    label: 'Night'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Clip 2 of 3",
    title: "Filter & colour",
    panelHeight: 244
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ['Looks', 'Adjust'],
    value: mode,
    onChange: setMode,
    size: "sm"
  }), mode === 'Looks' ? /*#__PURE__*/React.createElement(OptionStrip, {
    options: looks,
    active: look,
    onSelect: setLook,
    size: 62,
    ratio: "3 / 4"
  }) : /*#__PURE__*/React.createElement(ColorGrade, {
    onChange: () => {},
    onReset: () => {}
  })));
}
function TransitionScreen(p) {
  const [t, setT] = React.useState('dissolve');
  const [dur, setDur] = React.useState(0.4);
  const list = [{
    id: 'none',
    label: 'None',
    icon: 'slash'
  }, {
    id: 'dissolve',
    label: 'Dissolve',
    icon: 'circle-dot'
  }, {
    id: 'cut',
    label: 'Hard cut',
    icon: 'scissors'
  }, {
    id: 'slide',
    label: 'Slide',
    icon: 'move-right'
  }, {
    id: 'zoom',
    label: 'Zoom',
    icon: 'zoom-in'
  }, {
    id: 'flash',
    label: 'Flash',
    icon: 'zap'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Between clip 1 and 2",
    title: "Transition",
    panelHeight: 232
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(OptionStrip, {
    options: list,
    active: t,
    onSelect: setT,
    size: 60
  }), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Duration",
    value: dur,
    unit: "s",
    min: 0.1,
    max: 2,
    step: 0.1,
    onChange: setDur
  })));
}
function EffectsScreen(p) {
  const [tab, setTab] = React.useState('Effects');
  const [fx, setFx] = React.useState('shake');
  const effects = [{
    id: 'shake',
    label: 'Shake'
  }, {
    id: 'glitch',
    label: 'Glitch'
  }, {
    id: 'blur',
    label: 'Blur'
  }, {
    id: 'strobe',
    label: 'Strobe'
  }, {
    id: 'grain',
    label: 'Grain'
  }];
  const stickers = [{
    id: 'timer',
    label: 'Timer',
    icon: 'timer'
  }, {
    id: 'reps',
    label: 'Reps',
    icon: 'hash'
  }, {
    id: 'hr',
    label: 'HR',
    icon: 'heart-pulse'
  }, {
    id: 'pr',
    label: 'PR',
    icon: 'trophy'
  }, {
    id: 'logo',
    label: 'Logo',
    icon: 'square'
  }];
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Clip 2 of 3",
    title: tab,
    panelHeight: 236
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ['Effects', 'Stickers'],
    value: tab,
    onChange: setTab,
    size: "sm"
  }), /*#__PURE__*/React.createElement(OptionStrip, {
    options: tab === 'Effects' ? effects : stickers,
    active: fx,
    onSelect: setFx,
    size: 60
  }), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Intensity",
    value: 38,
    unit: "%",
    onChange: () => {}
  })));
}
function KeyframeScreen(p) {
  const keys = [{
    at: 12,
    label: 'Scale 100%'
  }, {
    at: 48,
    label: 'Scale 128%'
  }, {
    at: 84,
    label: 'Scale 104%'
  }];
  const [active, setActive] = React.useState(1);
  return /*#__PURE__*/React.createElement(ToolScreen, _extends({}, p, {
    eyebrow: "Clip 2 \xB7 Scale",
    title: "Keyframes",
    panelHeight: 248,
    timeline: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 46,
      background: 'var(--timeline-bg)',
      borderRadius: 'var(--radius-md)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 8,
      right: 8,
      top: 22,
      height: 1,
      background: 'var(--border-strong)'
    }
  }), keys.map((k, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => setActive(i),
    style: {
      position: 'absolute',
      left: `${k.at}%`,
      top: 22,
      transform: 'translate(-50%,-50%) rotate(45deg)',
      width: 12,
      height: 12,
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      borderRadius: 2,
      background: i === active ? 'var(--accent)' : 'var(--text-subtle)'
    },
    "aria-label": k.label
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent",
    variant: "soft"
  }, keys[active].label), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)',
      color: 'var(--text-subtle)'
    }
  }, "00:0", active + 2)), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Scale",
    value: 128,
    unit: "%",
    min: 50,
    max: 200,
    onChange: () => {}
  }), /*#__PURE__*/React.createElement(IntensitySlider, {
    label: "Rotation",
    value: 0,
    bipolar: true,
    min: -180,
    max: 180,
    unit: "\xB0",
    onChange: () => {}
  })));
}
Object.assign(window, {
  ToolScreen,
  TrimScreen,
  TextScreen,
  AudioScreen,
  FilterScreen,
  TransitionScreen,
  EffectsScreen,
  KeyframeScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/editor-app/screens-tools.jsx", error: String((e && e.message) || e) }); }

// ui_kits/editor-app/shell.jsx
try { (() => {
/* Shared shell + primitives for the 5071 editor UI kit. */
const {
  Icon,
  Button,
  IconButton,
  Badge,
  Tag,
  SegmentedControl,
  Switch,
  Timeline,
  Track,
  Clip,
  Transport,
  ToolRail,
  IntensitySlider,
  MediaTile,
  PropertyPanel,
  ColorGrade,
  ExportProgress,
  MarkerStrip,
  Waveform,
  ListItem,
  Card
} = window.Ds5071DesignSystem_2d9879;
const SHADES = ['#2A2A28', '#33332F', '#3C3C38', '#242422', '#2F2F2C', '#383833'];
const shade = i => SHADES[i % SHADES.length];

/* A flat neutral stand-in for footage. Real projects pass photography. */
function MediaFill({
  i = 0,
  label,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: shade(i),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,.22)'
    }
  }, label));
}
function TopBar({
  title,
  left = 'chevron-left',
  right,
  onRight,
  rightLabel
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '6px 12px 10px',
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      width: 36,
      height: 36,
      border: 'none',
      background: 'transparent',
      color: 'var(--text)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: left,
    size: 20
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto'
    }
  }, rightLabel ? /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: onRight
  }, rightLabel) : right && /*#__PURE__*/React.createElement(IconButton, {
    icon: right,
    variant: "ghost",
    onClick: onRight,
    "aria-label": right
  })));
}

/* 9:16 preview stage with optional overlay children. */
function Preview({
  i = 0,
  label = 'Preview',
  children,
  height = 300,
  badge
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height,
      background: '#0A0A09',
      flex: '0 0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%',
      aspectRatio: '9 / 16'
    }
  }, /*#__PURE__*/React.createElement(MediaFill, {
    i: i,
    label: label
  }), children), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 10,
      left: 12,
      padding: '3px 7px',
      borderRadius: 'var(--radius-xs)',
      background: 'rgba(8,8,7,.72)',
      font: 'var(--fw-bold) 9px/1.4 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      color: 'var(--text-muted)'
    }
  }, badge));
}
function SectionLabel({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)',
      ...style
    }
  }, children);
}

/* Horizontal option row used by filter / transition / effect pickers. */
function OptionStrip({
  options,
  active,
  onSelect,
  size = 66,
  ratio = '1 / 1',
  labelKey = 'label'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      scrollbarWidth: 'none',
      padding: '2px 0'
    }
  }, options.map((o, i) => {
    const on = o.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: o.id,
      onClick: () => onSelect && onSelect(o.id),
      style: {
        flex: '0 0 auto',
        width: size,
        border: 'none',
        background: 'transparent',
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        cursor: 'pointer',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'relative',
        width: size,
        aspectRatio: ratio,
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        display: 'block',
        boxShadow: on ? 'inset 0 0 0 2px var(--accent)' : 'inset 0 0 0 1px var(--border)'
      }
    }, /*#__PURE__*/React.createElement(MediaFill, {
      i: i + 1
    }), o.icon && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: o.icon,
      size: 18,
      color: "var(--text-muted)"
    }))), /*#__PURE__*/React.createElement("span", {
      style: {
        font: `${on ? 'var(--fw-semibold)' : 'var(--fw-regular)'} 10px/1 var(--font-sans)`,
        color: on ? 'var(--text)' : 'var(--text-subtle)',
        whiteSpace: 'nowrap'
      }
    }, o[labelKey]));
  }));
}
const TOOLS = [{
  id: 'edit',
  icon: 'scissors',
  label: 'Edit'
}, {
  id: 'audio',
  icon: 'music',
  label: 'Audio'
}, {
  id: 'text',
  icon: 'type',
  label: 'Text'
}, {
  id: 'filter',
  icon: 'contrast',
  label: 'Filter'
}, {
  id: 'transition',
  icon: 'shuffle',
  label: 'Transition'
}, {
  id: 'sticker',
  icon: 'sparkles',
  label: 'Effects'
}, {
  id: 'keyframe',
  icon: 'diamond',
  label: 'Keyframe'
}];

/* The timeline block reused by every editing screen. */
function EditorTimeline({
  time = 9,
  selected = 1,
  onSelect,
  compact = false
}) {
  const clips = [{
    label: 'Warm-up',
    dur: '0:06',
    w: 118
  }, {
    label: 'Set 1',
    dur: '0:08',
    w: 156
  }, {
    label: 'Set 2',
    dur: '0:05',
    w: 96
  }];
  return /*#__PURE__*/React.createElement(Timeline, {
    duration: 22,
    pxPerSec: 20,
    time: time,
    timeLabel: "00:09",
    padStart: 30,
    style: {
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement(Track, {
    kind: "video",
    onAdd: () => {}
  }, clips.map((c, i) => /*#__PURE__*/React.createElement(Clip, {
    key: c.label,
    kind: "video",
    label: c.label,
    duration: c.dur,
    width: c.w,
    selected: i === selected,
    onClick: () => onSelect && onSelect(i)
  }))), !compact && /*#__PURE__*/React.createElement(Track, {
    kind: "audio"
  }, /*#__PURE__*/React.createElement(Clip, {
    kind: "audio",
    width: 260
  })), !compact && /*#__PURE__*/React.createElement(Track, {
    kind: "text"
  }, /*#__PURE__*/React.createElement(Clip, {
    kind: "text",
    label: "Quads & Deltoids",
    width: 132
  })));
}
Object.assign(window, {
  MediaFill,
  TopBar,
  Preview,
  SectionLabel,
  OptionStrip,
  EditorTimeline,
  TOOLS,
  shade
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/editor-app/shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/site.jsx
try { (() => {
/* 5071 Marketing Site — landing page. Composes design-system primitives. */
const MS = window.Ds5071DesignSystem_2d9879;
const {
  Button,
  Badge,
  Tag,
  Card,
  StatTile,
  Icon,
  Logo,
  Avatar
} = MS;
function Header() {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '18px 48px',
      borderBottom: '1px solid var(--border)',
      background: 'rgba(22,15,13,0.82)',
      backdropFilter: 'blur(10px)'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "horizontal",
    tone: "white",
    height: 26,
    base: "../.."
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 30,
      alignItems: 'center'
    }
  }, ['Programs', 'Coaches', 'Pricing', 'Stories'].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)',
      color: 'var(--text-muted)'
    }
  }, l)), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm"
  }, "Log in"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    uppercase: true
  }, "Join")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      padding: '92px 48px 72px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 720
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-2xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--accent)',
      marginBottom: 20
    }
  }, "Sports performance training"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--fw-bold) var(--fs-6xl)/0.92 var(--font-display)',
      letterSpacing: 'var(--ls-tightest)',
      color: 'var(--text)'
    }
  }, "BUILT FOR THE", /*#__PURE__*/React.createElement("br", null), "WORK. ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, "NOT THE HYPE.")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--fw-regular) var(--fs-lg)/1.55 var(--font-sans)',
      color: 'var(--text-muted)',
      marginTop: 24,
      maxWidth: 560
    }
  }, "Structured programs, real coaching, and metrics that hold you accountable. 5071 turns the hours you put in into progress you can see."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    uppercase: true,
    iconRight: "arrow-right"
  }, "Start training"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    iconLeft: "play"
  }, "Watch the film"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -60,
      top: 40,
      width: 520,
      height: 520,
      opacity: 0.05,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/logo-mark-white.png",
    style: {
      width: '100%'
    }
  })));
}
function StatStrip() {
  const stats = [['12,400', '', 'Athletes training'], ['320', '', 'Coached programs'], ['1.2M', '', 'Sessions logged'], ['98', '%', 'Would recommend']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 0,
      padding: '0 48px',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)'
    }
  }, stats.map(([v, u, l], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      padding: '30px 24px',
      borderLeft: i ? '1px solid var(--border)' : 'none'
    }
  }, /*#__PURE__*/React.createElement(StatTile, {
    value: v,
    unit: u,
    label: l
  }))));
}
function Programs() {
  const progs = [['dumbbell', 'Strength', 'Progressive overload built around your 1RM. 4 days/week.', 'Intermediate'], ['heart-pulse', 'Conditioning', 'Engine work — intervals, tempo, and zone-2 base building.', 'All levels'], ['flame', 'Hybrid', 'Strength and endurance in one plan for the competitive athlete.', 'Advanced']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-2xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--accent)',
      marginBottom: 14
    }
  }, "Programs"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--fw-bold) var(--fs-4xl)/1 var(--font-display)',
      letterSpacing: 'var(--ls-tight)',
      color: 'var(--text)'
    }
  }, "PICK YOUR LINE OF WORK")), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    iconRight: "arrow-right"
  }, "All programs")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 20
    }
  }, progs.map(([ic, t, d, lvl]) => /*#__PURE__*/React.createElement(Card, {
    key: t,
    interactive: true,
    padding: "0",
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 180,
      background: 'linear-gradient(135deg,#2B2B29,#0E0E0D)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 64,
    color: "rgba(255,255,255,0.10)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, lvl)), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--fw-semibold) var(--fs-xl)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-muted)',
      marginTop: 10
    }
  }, d))))));
}
function Quote() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 48px',
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 900,
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "quote",
    size: 40,
    color: "var(--accent)"
  }), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      font: 'var(--fw-semibold) var(--fs-3xl)/1.2 var(--font-sans)',
      color: 'var(--text)',
      margin: '24px 0 28px',
      letterSpacing: 'var(--ls-tight)'
    }
  }, "\"Six months in, my numbers stopped being guesses. 5071 made the work measurable \u2014 and that changed everything.\""), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Maria Chen",
    size: 44
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, "Maria Chen"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-regular) var(--fs-xs)/1 var(--font-sans)',
      color: 'var(--text-subtle)',
      marginTop: 4
    }
  }, "National-level rower")))));
}
function CTA() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: 'var(--radius-2xl)',
      border: '1px solid var(--border)',
      background: 'linear-gradient(120deg, #2B2B29, #0E0E0D)',
      padding: '64px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 560
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--fw-bold) var(--fs-5xl)/0.95 var(--font-display)',
      letterSpacing: 'var(--ls-tight)',
      color: 'var(--text)'
    }
  }, "YOUR FIRST WEEK", /*#__PURE__*/React.createElement("br", null), "IS ON US."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--fw-regular) var(--fs-lg)/1.5 var(--font-sans)',
      color: 'var(--text-muted)',
      marginTop: 18
    }
  }, "Full access to every program and your first coaching check-in. No card required."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    uppercase: true,
    iconRight: "arrow-right"
  }, "Claim free week"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -40,
      bottom: -80,
      width: 340,
      opacity: 0.06
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/logo-mark-white.png",
    style: {
      width: '100%'
    }
  }))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: '48px',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 40,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 280
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "horizontal",
    tone: "white",
    height: 24,
    base: "../.."
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--fw-regular) var(--fs-xs)/1.6 var(--font-sans)',
      color: 'var(--text-subtle)',
      marginTop: 16
    }
  }, "Sports performance training. Built for the work, not the hype.")), [['Product', ['Programs', 'Coaches', 'App', 'Pricing']], ['Company', ['About', 'Careers', 'Stories', 'Contact']], ['Legal', ['Terms', 'Privacy', 'Cookies']]].map(([h, links]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)',
      marginBottom: 16
    }
  }, h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      font: 'var(--fw-medium) var(--fs-sm)/1 var(--font-sans)',
      color: 'var(--text-muted)'
    }
  }, l))))));
}
function Site() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%'
    }
  }, /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(StatStrip, null), /*#__PURE__*/React.createElement(Programs, null), /*#__PURE__*/React.createElement(Quote, null), /*#__PURE__*/React.createElement(CTA, null), /*#__PURE__*/React.createElement(Footer, null));
}
if (document.body.dataset.kit === 'marketing') ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(Site, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/site.jsx", error: String((e && e.message) || e) }); }

// ui_kits/training-app/app.jsx
try { (() => {
/* 5071 Training App — interactive shell. Phone frame + bottom nav + router. */
const DSk = window.Ds5071DesignSystem_2d9879;
const {
  Icon: NavIcon
} = DSk;
function BottomNav({
  tab,
  onTab
}) {
  const items = [['home', 'Home'], ['dumbbell', 'Workouts'], ['user', 'Profile']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      padding: '10px 16px 14px',
      borderTop: '1px solid var(--border)',
      background: 'rgba(22,15,13,0.92)',
      backdropFilter: 'blur(8px)'
    }
  }, items.map(([ic, lb]) => {
    const active = tab === lb;
    return /*#__PURE__*/React.createElement("button", {
      key: lb,
      onClick: () => onTab(lb),
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 5,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        padding: '4px 0',
        color: active ? 'var(--accent)' : 'var(--text-subtle)'
      }
    }, /*#__PURE__*/React.createElement(NavIcon, {
      name: ic,
      size: 22,
      color: active ? 'var(--accent)' : 'var(--text-subtle)'
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--fw-bold) 9px/1 var(--font-mono)',
        letterSpacing: 'var(--ls-wide)',
        textTransform: 'uppercase'
      }
    }, lb));
  }));
}
function App() {
  const [authed, setAuthed] = React.useState(false);
  const [tab, setTab] = React.useState('Home');
  const [stack, setStack] = React.useState([]); // overlay screens: 'detail','timer','done'

  const push = s => setStack(st => [...st, s]);
  const pop = () => setStack(st => st.slice(0, -1));
  const reset = () => setStack([]);
  let body;
  const top = stack[stack.length - 1];
  if (!authed) {
    body = /*#__PURE__*/React.createElement(LoginScreen, {
      onLogin: () => setAuthed(true)
    });
  } else if (top === 'detail') {
    body = /*#__PURE__*/React.createElement(WorkoutDetailScreen, {
      onBack: pop,
      onStart: () => push('timer')
    });
  } else if (top === 'timer') {
    body = /*#__PURE__*/React.createElement(TimerScreen, {
      onBack: pop,
      onFinish: () => setStack(['done'])
    });
  } else if (top === 'done') {
    body = /*#__PURE__*/React.createElement(CompletedScreen, {
      onDone: () => {
        reset();
        setTab('Home');
      }
    });
  } else if (tab === 'Home') {
    body = /*#__PURE__*/React.createElement(DashboardScreen, {
      onOpenWorkout: () => push('detail')
    });
  } else if (tab === 'Workouts') {
    body = /*#__PURE__*/React.createElement(WorkoutsScreen, {
      onOpenWorkout: () => push('detail')
    });
  } else {
    body = /*#__PURE__*/React.createElement(SettingsScreen, null);
  }
  const showNav = authed && stack.length === 0;
  const scrollable = !['login', 'timer', 'done'].includes(top) && authed;
  return /*#__PURE__*/React.createElement("div", {
    className: "phone"
  }, /*#__PURE__*/React.createElement("div", {
    className: "notch"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cam"
  })), /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "statusbar"
  }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(NavIcon, {
    name: "signal",
    size: 14
  }), /*#__PURE__*/React.createElement(NavIcon, {
    name: "wifi",
    size: 14
  }), /*#__PURE__*/React.createElement(NavIcon, {
    name: "battery-full",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "content",
    style: {
      overflowY: authed && stack.length === 0 ? 'auto' : 'auto'
    }
  }, body), showNav && /*#__PURE__*/React.createElement(BottomNav, {
    tab: tab,
    onTab: setTab
  })));
}
if (document.body.dataset.kit === 'training') ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/training-app/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/training-app/screens.jsx
try { (() => {
/* 5071 Training App — screens. Composes the design-system primitives.
   Exposes screens on window for app.jsx to consume. */
const DS = window.Ds5071DesignSystem_2d9879;
const {
  Button,
  IconButton,
  Badge,
  Tag,
  Input,
  Field,
  Card,
  StatTile,
  ProgressRing,
  Avatar,
  ListItem,
  Tabs,
  SegmentedControl,
  Icon,
  Logo
} = DS;

/* ---- shared bits ---- */
function ScreenTitle({
  back,
  title,
  action,
  onBack
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '6px 2px 18px'
    }
  }, back && /*#__PURE__*/React.createElement(IconButton, {
    icon: "arrow-left",
    variant: "ghost",
    size: "sm",
    onClick: onBack,
    "aria-label": "Back"
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      flex: 1,
      font: 'var(--fw-semibold) var(--fs-lg)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, title), action);
}

/* photo areas: no client photography supplied — icon-forward placeholder */
function ExerciseMedia({
  icon = 'dumbbell',
  h = 132,
  label
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: h,
      borderRadius: 'var(--radius-lg)',
      background: 'linear-gradient(135deg, #2B2B29, #0E0E0D)',
      border: '1px solid var(--border)',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 54,
    color: "rgba(255,255,255,0.10)"
  }), label && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 14,
      bottom: 12,
      font: 'var(--fw-bold) var(--fs-2xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, label));
}

/* ============================ LOGIN ============================ */
function LoginScreen({
  onLogin
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      padding: '48px 24px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "mark",
    tone: "white",
    height: 56,
    base: "../..",
    style: {
      marginBottom: 20
    }
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--fw-bold) var(--fs-4xl)/0.95 var(--font-display)',
      letterSpacing: 'var(--ls-tight)',
      color: 'var(--text)'
    }
  }, "TRAIN", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, "HARDER.")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-muted)',
      marginTop: 6
    }
  }, "Log your sessions, track every rep, and see the work add up."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Email"
  }, /*#__PURE__*/React.createElement(Input, {
    iconLeft: "mail",
    placeholder: "you@5071.com",
    defaultValue: "jhon@5071.com"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Password"
  }, /*#__PURE__*/React.createElement(Input, {
    iconLeft: "lock",
    type: "password",
    placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
    defaultValue: "trainhard"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    block: true,
    uppercase: true,
    onClick: onLogin
  }, "Sign in"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    block: true
  }, "Create an account")));
}

/* ========================== DASHBOARD ========================= */
function DashboardScreen({
  onOpenWorkout
}) {
  const [tab, setTab] = React.useState('Stats');
  const spark = 'M0,70 C40,72 60,40 100,44 C140,48 150,20 190,26 C230,32 250,58 290,40';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 20px 20px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '4px 0 18px'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, "Welcome back"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) var(--fs-xl)/1.1 var(--font-sans)',
      color: 'var(--text)',
      marginTop: 4
    }
  }, "Jhon Smith")), /*#__PURE__*/React.createElement(Avatar, {
    name: "Jhon Smith",
    size: 48,
    ring: true,
    status: "online"
  })), /*#__PURE__*/React.createElement(Card, {
    padding: "18px",
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(StatTile, {
    value: "178",
    unit: "cm",
    label: "Height"
  }), /*#__PURE__*/React.createElement(StatTile, {
    value: "24",
    unit: "yrs",
    label: "Age"
  }), /*#__PURE__*/React.createElement(StatTile, {
    value: "78",
    unit: "kg",
    label: "Weight",
    delta: "+2%"
  }))), /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ['Badges', 'History', 'Stats'],
    value: tab,
    onChange: setTab,
    style: {
      width: '100%',
      display: 'flex',
      marginBottom: 14
    }
  }), tab === 'Stats' && /*#__PURE__*/React.createElement(Card, {
    elevated: true,
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, "This month"), /*#__PURE__*/React.createElement(StatTile, {
    value: "1,275",
    unit: "min",
    delta: "+12%",
    align: "left"
  })), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 290 90",
    style: {
      width: '100%',
      height: 90
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: spark,
    fill: "none",
    stroke: "var(--accent)",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: spark + ' L290,90 L0,90 Z',
    fill: "url(#g)",
    opacity: "0.25"
  }), /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "g",
    x1: "0",
    x2: "0",
    y1: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#DC1045"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#DC1045",
    stopOpacity: "0"
  }))))), tab === 'History' && /*#__PURE__*/React.createElement(Card, {
    padding: "6px",
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement(Icon, {
      name: "dumbbell",
      size: 20,
      color: "var(--accent)"
    }),
    title: "Quads & Deltoids",
    meta: "27 exercises \xB7 10/08",
    trailing: /*#__PURE__*/React.createElement(Badge, {
      tone: "success"
    }, "Done")
  }), /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement(Icon, {
      name: "flame",
      size: 20,
      color: "var(--accent)"
    }),
    title: "Chest & Abs",
    meta: "10 exercises \xB7 08/08",
    trailing: /*#__PURE__*/React.createElement(Badge, {
      tone: "success"
    }, "Done")
  }), /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement(Icon, {
      name: "activity",
      size: 20,
      color: "var(--accent)"
    }),
    title: "Back & Biceps",
    meta: "5 exercises \xB7 07/08",
    trailing: /*#__PURE__*/React.createElement(Badge, {
      tone: "warning"
    }, "Partial")
  })), tab === 'Badges' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap',
      marginBottom: 14
    }
  }, [['flame', '99-day streak'], ['trophy', 'Personal best'], ['zap', 'Fast starter'], ['medal', 'Consistency']].map(([ic, lb]) => /*#__PURE__*/React.createElement(Card, {
    key: lb,
    padding: "14px",
    style: {
      flex: '1 1 44%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 26,
    color: "var(--accent)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, lb)))), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)',
      margin: '4px 2px 12px'
    }
  }, "Workout of the week"), /*#__PURE__*/React.createElement(Card, {
    interactive: true,
    padding: "0",
    onClick: onOpenWorkout,
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(ExerciseMedia, {
    icon: "dumbbell",
    h: 120,
    label: "7 exercises"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) var(--fs-md)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, "Quads & Deltoids"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "Medium difficulty"))), /*#__PURE__*/React.createElement(IconButton, {
    icon: "chevron-right",
    variant: "secondary",
    round: true
  }))));
}

/* ========================== WORKOUTS ========================= */
function WorkoutsScreen({
  onOpenWorkout
}) {
  const [filter, setFilter] = React.useState('all');
  const items = [['Quads & Deltoids', '7 exercises', 'Medium', 'dumbbell'], ['Push up Routine', '12 exercises', 'Medium', 'activity'], ['Side Planks', '12 exercises', 'Hard', 'flame'], ['Situps', '13 exercises', 'Easy', 'heart-pulse']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 20px 20px'
    }
  }, /*#__PURE__*/React.createElement(ScreenTitle, {
    title: "Workouts",
    action: /*#__PURE__*/React.createElement(IconButton, {
      icon: "search",
      variant: "ghost",
      "aria-label": "Search"
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 16,
      flexWrap: 'wrap'
    }
  }, [['all', 'All'], ['strength', 'Strength'], ['cardio', 'Cardio'], ['core', 'Core']].map(([v, l]) => /*#__PURE__*/React.createElement(Tag, {
    key: v,
    selected: filter === v,
    onClick: () => setFilter(v)
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, items.map(([t, m, d, ic]) => /*#__PURE__*/React.createElement(Card, {
    key: t,
    interactive: true,
    padding: "0",
    onClick: onOpenWorkout,
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(ExerciseMedia, {
    icon: ic,
    h: 116
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 14,
      top: 14
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: d === 'Hard' ? 'danger' : d === 'Easy' ? 'success' : 'accent',
    variant: "solid"
  }, d))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '13px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) var(--fs-md)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-regular) var(--fs-xs)/1 var(--font-sans)',
      color: 'var(--text-subtle)',
      marginTop: 6
    }
  }, m)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 20,
    color: "var(--text-subtle)"
  }))))));
}

/* ======================= WORKOUT DETAIL ====================== */
function WorkoutDetailScreen({
  onBack,
  onStart
}) {
  const ex = [['Pull up', '5 sets · 10–12 reps · 50s rest'], ['Dumbbell rows', '2 sets · 29–35 reps · 70s rest'], ['Squats', '3 sets · 20–25 reps · 30s rest'], ['Single-leg deadlifts', '5 sets · 10–12 reps · 50s rest']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(ExerciseMedia, {
    icon: "dumbbell",
    h: 190
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 14,
      left: 14
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "arrow-left",
    variant: "secondary",
    onClick: onBack,
    "aria-label": "Back"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 20,
      bottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-2xl)/1 var(--font-display)',
      letterSpacing: 'var(--ls-tight)',
      color: '#fff'
    }
  }, "Quads & Deltoids"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent",
    variant: "solid"
  }, "Medium \xB7 7 exercises")))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '18px 20px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, "Exercises"), /*#__PURE__*/React.createElement(IconButton, {
    icon: "plus",
    variant: "ghost",
    size: "sm",
    "aria-label": "Add exercise"
  })), ex.map(([t, m], i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: t
  }, /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement("span", {
      style: {
        width: 30,
        height: 30,
        borderRadius: 'var(--radius-sm)',
        background: 'var(--surface-3)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        font: 'var(--fw-bold) var(--fs-sm)/1 var(--font-display)',
        color: 'var(--accent)'
      }
    }, i + 1),
    title: t,
    meta: m,
    trailing: /*#__PURE__*/React.createElement(Icon, {
      name: "grip-vertical",
      size: 16,
      color: "var(--text-subtle)"
    })
  }), i < ex.length - 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border)',
      margin: '0 14px'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 20px 20px',
      borderTop: '1px solid var(--border)',
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    block: true,
    uppercase: true,
    iconLeft: "play",
    onClick: onStart
  }, "Start workout")));
}

/* =========================== TIMER =========================== */
function TimerScreen({
  onBack,
  onFinish
}) {
  const [sec, setSec] = React.useState(449); // 07:29
  const total = 480;
  React.useEffect(() => {
    const id = setInterval(() => setSec(s => s > 0 ? s - 1 : 0), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  const pct = sec / total * 100;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      padding: '4px 20px 20px'
    }
  }, /*#__PURE__*/React.createElement(ScreenTitle, {
    back: true,
    title: "Dumbbell rows",
    onBack: onBack,
    action: /*#__PURE__*/React.createElement(Badge, {
      tone: "accent"
    }, "2 / 8")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 26
    }
  }, /*#__PURE__*/React.createElement(ProgressRing, {
    value: pct,
    size: 230,
    thickness: 12,
    label: `${mm}:${ss}`,
    sublabel: "Set 2 of 2"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(StatTile, {
    value: "29",
    unit: "reps",
    label: "Target",
    align: "center"
  }), /*#__PURE__*/React.createElement(StatTile, {
    value: "70",
    unit: "sec",
    label: "Rest",
    align: "center"
  }))), /*#__PURE__*/React.createElement(Card, {
    padding: "14px",
    interactive: true,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, "Up next"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)',
      color: 'var(--text)',
      marginTop: 5
    }
  }, "Squats")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 18,
    color: "var(--text-subtle)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    style: {
      flex: 1
    }
  }, "Pause"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    style: {
      flex: 1
    },
    uppercase: true,
    onClick: onFinish
  }, "Next")));
}

/* ========================== COMPLETED ======================== */
function CompletedScreen({
  onDone
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      padding: '48px 24px 28px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 96,
      height: 96,
      borderRadius: '50%',
      background: 'var(--accent-soft)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 48,
    color: "var(--accent)",
    strokeWidth: 2.5
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xl)/0.95 var(--font-display)',
      letterSpacing: 'var(--ls-tight)',
      color: 'var(--text)'
    }
  }, "WORKOUT", /*#__PURE__*/React.createElement("br", null), "COMPLETED"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-muted)',
      marginTop: 10
    }
  }, "Quads & Deltoids \xB7 7 exercises")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 34,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(StatTile, {
    value: "42",
    unit: "min",
    label: "Duration",
    align: "center"
  }), /*#__PURE__*/React.createElement(StatTile, {
    value: "312",
    unit: "kcal",
    label: "Burned",
    align: "center"
  }), /*#__PURE__*/React.createElement(StatTile, {
    value: "8",
    unit: "/8",
    label: "Exercises",
    align: "center"
  }))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    block: true,
    uppercase: true,
    onClick: onDone
  }, "Back to dashboard"));
}

/* ========================== SETTINGS ========================= */
function SettingsScreen() {
  const [notif, setNotif] = React.useState(true);
  const [sound, setSound] = React.useState(false);
  const [metric, setMetric] = React.useState(true);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 20px 20px'
    }
  }, /*#__PURE__*/React.createElement(ScreenTitle, {
    title: "Account settings"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 12,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Jhon Smith",
    size: 76,
    ring: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) var(--fs-lg)/1 var(--font-sans)',
      color: 'var(--text)'
    }
  }, "Jhon Smith"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-regular) var(--fs-xs)/1 var(--font-sans)',
      color: 'var(--text-subtle)',
      marginTop: 5
    }
  }, "Member since June 2020"))), /*#__PURE__*/React.createElement(Card, {
    padding: "6px",
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 18,
      color: "var(--text-muted)"
    }),
    title: "Email",
    meta: "jhon@5071.com",
    chevron: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border)',
      margin: '0 14px'
    }
  }), /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 18,
      color: "var(--text-muted)"
    }),
    title: "Phone",
    meta: "Add a valid phone number",
    chevron: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border)',
      margin: '0 14px'
    }
  }), /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement(Icon, {
      name: "lock",
      size: 18,
      color: "var(--text-muted)"
    }),
    title: "Password",
    meta: "Change password",
    chevron: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)',
      letterSpacing: 'var(--ls-widest)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)',
      margin: '4px 2px 10px'
    }
  }, "Preferences"), /*#__PURE__*/React.createElement(Card, {
    padding: "6px",
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement(Icon, {
      name: "bell",
      size: 18,
      color: "var(--text-muted)"
    }),
    title: "Notifications",
    trailing: /*#__PURE__*/React.createElement(DS.Switch, {
      checked: notif,
      onChange: setNotif
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border)',
      margin: '0 14px'
    }
  }), /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement(Icon, {
      name: "volume-2",
      size: 18,
      color: "var(--text-muted)"
    }),
    title: "Timer sounds",
    trailing: /*#__PURE__*/React.createElement(DS.Switch, {
      checked: sound,
      onChange: setSound
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border)',
      margin: '0 14px'
    }
  }), /*#__PURE__*/React.createElement(ListItem, {
    leading: /*#__PURE__*/React.createElement(Icon, {
      name: "ruler",
      size: 18,
      color: "var(--text-muted)"
    }),
    title: "Metric units",
    trailing: /*#__PURE__*/React.createElement(DS.Switch, {
      checked: metric,
      onChange: setMetric
    })
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "danger",
    block: true,
    iconLeft: "log-out"
  }, "Deactivate account"));
}
Object.assign(window, {
  LoginScreen,
  DashboardScreen,
  WorkoutsScreen,
  WorkoutDetailScreen,
  TimerScreen,
  CompletedScreen,
  SettingsScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/training-app/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.AppBar = __ds_scope.AppBar;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Sheet = __ds_scope.Sheet;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.TabBar = __ds_scope.TabBar;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ListItem = __ds_scope.ListItem;

__ds_ns.ProgressRing = __ds_scope.ProgressRing;

__ds_ns.StatTile = __ds_scope.StatTile;

__ds_ns.Clip = __ds_scope.Clip;

__ds_ns.ColorGrade = __ds_scope.ColorGrade;

__ds_ns.ExportProgress = __ds_scope.ExportProgress;

__ds_ns.IntensitySlider = __ds_scope.IntensitySlider;

__ds_ns.MarkerStrip = __ds_scope.MarkerStrip;

__ds_ns.MediaTile = __ds_scope.MediaTile;

__ds_ns.Playhead = __ds_scope.Playhead;

__ds_ns.PropertyPanel = __ds_scope.PropertyPanel;

__ds_ns.TimeRuler = __ds_scope.TimeRuler;

__ds_ns.Timeline = __ds_scope.Timeline;

__ds_ns.ToolRail = __ds_scope.ToolRail;

__ds_ns.Track = __ds_scope.Track;

__ds_ns.Transport = __ds_scope.Transport;

__ds_ns.Waveform = __ds_scope.Waveform;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.SideNav = __ds_scope.SideNav;

})();
