/* Shared shell + primitives for the 5071 editor UI kit. */
const { Icon, Button, IconButton, Badge, Tag, SegmentedControl, Switch, Timeline, Track, Clip,
  Transport, ToolRail, IntensitySlider, MediaTile, PropertyPanel, ColorGrade, ExportProgress,
  MarkerStrip, Waveform, ListItem, Card } = window.Ds5071DesignSystem_2d9879;

const SHADES = ['#2A2A28', '#33332F', '#3C3C38', '#242422', '#2F2F2C', '#383833'];
const shade = i => SHADES[i % SHADES.length];

/* A flat neutral stand-in for footage. Real projects pass photography. */
function MediaFill({ i = 0, label, style }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, background: shade(i),
      display: 'flex', alignItems: 'center', justifyContent: 'center', ...style,
    }}>
      {label && <span style={{
        font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)',
        textTransform: 'uppercase', color: 'rgba(255,255,255,.22)',
      }}>{label}</span>}
    </div>
  );
}

function TopBar({ title, left = 'chevron-left', right, onRight, rightLabel }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10, padding: '6px 12px 10px', flex: '0 0 auto',
    }}>
      <button style={{
        width: 36, height: 36, border: 'none', background: 'transparent', color: 'var(--text)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0,
      }}><Icon name={left} size={20} /></button>
      <span style={{ font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)', color: 'var(--text)' }}>{title}</span>
      <div style={{ marginLeft: 'auto' }}>
        {rightLabel
          ? <Button size="sm" onClick={onRight}>{rightLabel}</Button>
          : right && <IconButton icon={right} variant="ghost" onClick={onRight} aria-label={right} />}
      </div>
    </div>
  );
}

/* 9:16 preview stage with optional overlay children. */
function Preview({ i = 0, label = 'Preview', children, height = 300, badge }) {
  return (
    <div style={{
      position: 'relative', height, background: '#0A0A09', flex: '0 0 auto',
      display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
    }}>
      <div style={{ position: 'relative', height: '100%', aspectRatio: '9 / 16' }}>
        <MediaFill i={i} label={label} />
        {children}
      </div>
      {badge && <span style={{
        position: 'absolute', top: 10, left: 12, padding: '3px 7px', borderRadius: 'var(--radius-xs)',
        background: 'rgba(8,8,7,.72)', font: 'var(--fw-bold) 9px/1.4 var(--font-mono)',
        letterSpacing: 'var(--ls-widest)', color: 'var(--text-muted)',
      }}>{badge}</span>}
    </div>
  );
}

function SectionLabel({ children, style }) {
  return <div style={{
    font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)',
    textTransform: 'uppercase', color: 'var(--text-subtle)', ...style,
  }}>{children}</div>;
}

/* Horizontal option row used by filter / transition / effect pickers. */
function OptionStrip({ options, active, onSelect, size = 66, ratio = '1 / 1', labelKey = 'label' }) {
  return (
    <div style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', padding: '2px 0' }}>
      {options.map((o, i) => {
        const on = o.id === active;
        return (
          <button key={o.id} onClick={() => onSelect && onSelect(o.id)} style={{
            flex: '0 0 auto', width: size, border: 'none', background: 'transparent', padding: 0,
            display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer', alignItems: 'center',
          }}>
            <span style={{
              position: 'relative', width: size, aspectRatio: ratio, borderRadius: 'var(--radius-sm)',
              overflow: 'hidden', display: 'block',
              boxShadow: on ? 'inset 0 0 0 2px var(--accent)' : 'inset 0 0 0 1px var(--border)',
            }}>
              <MediaFill i={i + 1} />
              {o.icon && <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={o.icon} size={18} color="var(--text-muted)" />
              </span>}
            </span>
            <span style={{
              font: `${on ? 'var(--fw-semibold)' : 'var(--fw-regular)'} 10px/1 var(--font-sans)`,
              color: on ? 'var(--text)' : 'var(--text-subtle)', whiteSpace: 'nowrap',
            }}>{o[labelKey]}</span>
          </button>
        );
      })}
    </div>
  );
}

const TOOLS = [
  { id: 'edit', icon: 'scissors', label: 'Edit' },
  { id: 'audio', icon: 'music', label: 'Audio' },
  { id: 'text', icon: 'type', label: 'Text' },
  { id: 'filter', icon: 'contrast', label: 'Filter' },
  { id: 'transition', icon: 'shuffle', label: 'Transition' },
  { id: 'sticker', icon: 'sparkles', label: 'Effects' },
  { id: 'keyframe', icon: 'diamond', label: 'Keyframe' },
];

/* The timeline block reused by every editing screen. */
function EditorTimeline({ time = 9, selected = 1, onSelect, compact = false }) {
  const clips = [
    { label: 'Warm-up', dur: '0:06', w: 118 },
    { label: 'Set 1', dur: '0:08', w: 156 },
    { label: 'Set 2', dur: '0:05', w: 96 },
  ];
  return (
    <Timeline duration={22} pxPerSec={20} time={time} timeLabel="00:09" padStart={30}
      style={{ flex: '0 0 auto' }}>
      <Track kind="video" onAdd={() => {}}>
        {clips.map((c, i) => (
          <Clip key={c.label} kind="video" label={c.label} duration={c.dur} width={c.w}
            selected={i === selected} onClick={() => onSelect && onSelect(i)} />
        ))}
      </Track>
      {!compact && <Track kind="audio"><Clip kind="audio" width={260} /></Track>}
      {!compact && <Track kind="text"><Clip kind="text" label="Quads & Deltoids" width={132} /></Track>}
    </Timeline>
  );
}

Object.assign(window, { MediaFill, TopBar, Preview, SectionLabel, OptionStrip, EditorTimeline, TOOLS, shade });
