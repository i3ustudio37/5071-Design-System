/* Tool screens: Trim, Text, Audio, Filter, Transition, Effects, Keyframe.
   Each is the editor stage with a PropertyPanel raised over the timeline. */
const { Icon, Button, IconButton, Badge, Tag, SegmentedControl, Switch, Input,
  PropertyPanel, ColorGrade, IntensitySlider, Waveform, Clip, Track, Timeline,
  ToolRail } = window.Ds5071DesignSystem_2d9879;

function ToolScreen({ go, tool, setTool, eyebrow, title, previewLabel = 'Preview', previewIndex = 2,
  overlay, panelHeight = 216, children, timeline = true }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Preview i={previewIndex} label={previewLabel} height={252} badge="9:16">{overlay}</Preview>
      {timeline && (
        <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'flex-end' }}>
          <EditorTimeline compact selected={1} />
        </div>
      )}
      <PropertyPanel eyebrow={eyebrow} title={title} height={timeline ? panelHeight : undefined}
        style={timeline ? undefined : { flex: 1, minHeight: 0 }}
        onBack={() => { setTool('edit'); go('editor'); }} onConfirm={() => { setTool('edit'); go('editor'); }}>
        {children}
      </PropertyPanel>
    </div>
  );
}

function TrimScreen(p) {
  const [split, setSplit] = React.useState(11.2);
  const actions = [
    { id: 'split', icon: 'scissors', label: 'Split' },
    { id: 'delete', icon: 'trash-2', label: 'Delete' },
    { id: 'duplicate', icon: 'copy', label: 'Duplicate' },
    { id: 'speed', icon: 'gauge', label: 'Speed' },
    { id: 'reverse', icon: 'rotate-ccw', label: 'Reverse' },
    { id: 'freeze', icon: 'snowflake', label: 'Freeze' },
  ];
  return (
    <ToolScreen {...p} eyebrow="Clip 2 of 3 · 0:08" title="Trim & split" panelHeight={230} timeline={false}
      previewLabel="Set 1">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ position: 'relative', background: 'var(--timeline-bg)', borderRadius: 'var(--radius-md)', padding: '12px 10px' }}>
          <Clip kind="video" label="Set 1" duration="0:08" width="100%" selected />
          <div style={{ position: 'absolute', top: 6, bottom: 6, left: `${split * 6}%`, width: 2, background: 'var(--playhead)' }} />
        </div>
        <IntensitySlider label="Split at" value={Number(split.toFixed(1))} unit="s" min={0} max={16} step={0.1} onChange={setSplit} />
        <ToolRail compact items={actions} active="split" onSelect={() => {}}
          style={{ background: 'transparent', borderTop: 'none', padding: 0, margin: '0 -4px' }} />
      </div>
    </ToolScreen>
  );
}

function TextScreen(p) {
  const [style_, setStyle] = React.useState('bold');
  const styles = [
    { id: 'bold', label: 'Bold' }, { id: 'mono', label: 'Mono' }, { id: 'outline', label: 'Outline' },
    { id: 'block', label: 'Block' }, { id: 'caption', label: 'Caption' },
  ];
  const overlay = (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 56, display: 'flex', justifyContent: 'center' }}>
      <span style={{
        padding: '6px 12px', background: 'rgba(8,8,7,.72)', borderRadius: 'var(--radius-xs)',
        font: 'var(--fw-bold) var(--fs-sm)/1 var(--font-display)', letterSpacing: 'var(--ls-wide)',
        color: 'var(--text)', textTransform: 'uppercase', boxShadow: 'inset 0 0 0 1px var(--accent)',
      }}>Set 1 · 8 reps</span>
    </div>
  );
  return (
    <ToolScreen {...p} eyebrow="Text · 0:04 – 0:09" title="Caption" overlay={overlay} panelHeight={244}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <input defaultValue="Set 1 · 8 reps" style={{
          width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 'var(--radius-md)',
          background: 'var(--surface-inset)', border: '1px solid var(--border)', color: 'var(--text)',
          font: 'var(--fw-medium) var(--fs-sm)/1.2 var(--font-sans)', outline: 'none',
        }} />
        <div>
          <SectionLabel style={{ marginBottom: 8 }}>Style</SectionLabel>
          <OptionStrip options={styles} active={style_} onSelect={setStyle} size={58} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <SectionLabel>Auto captions</SectionLabel>
          <Switch checked style={{ marginLeft: 'auto' }} onChange={() => {}} />
        </div>
      </div>
    </ToolScreen>
  );
}

function AudioScreen(p) {
  const [vol, setVol] = React.useState(72);
  const tracks = [
    { name: 'Original audio', meta: 'Clip 2 · 0:08' },
    { name: 'Steady State — Bed 04', meta: 'Music · 1:12' },
  ];
  return (
    <ToolScreen {...p} eyebrow="Audio" title="Music & levels" panelHeight={252} timeline={false}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {tracks.map((t, i) => (
          <div key={t.name} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
            borderRadius: 'var(--radius-md)', background: 'var(--surface)',
            border: i === 1 ? '1px solid var(--accent)' : '1px solid var(--border)',
          }}>
            <Icon name={i ? 'music' : 'mic'} size={16} color={i ? 'var(--accent)' : 'var(--text-muted)'} />
            <span style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
              <span style={{ font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)', color: 'var(--text)' }}>{t.name}</span>
              <span style={{ font: 'var(--fw-medium) 10px/1 var(--font-mono)', color: 'var(--text-subtle)' }}>{t.meta}</span>
            </span>
            <div style={{ marginLeft: 'auto', width: 72 }}><Waveform height={20} bars={22} seed={i + 3} /></div>
          </div>
        ))}
        <IntensitySlider label="Volume" value={vol} unit="%" onChange={setVol} />
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" size="sm" iconLeft="plus">Add music</Button>
          <Button variant="ghost" size="sm" iconLeft="mic">Voiceover</Button>
        </div>
      </div>
    </ToolScreen>
  );
}

function FilterScreen(p) {
  const [look, setLook] = React.useState('gym');
  const [mode, setMode] = React.useState('Looks');
  const looks = [
    { id: 'none', label: 'None' }, { id: 'gym', label: 'Gym' }, { id: 'steel', label: 'Steel' },
    { id: 'matte', label: 'Matte' }, { id: 'chalk', label: 'Chalk' }, { id: 'night', label: 'Night' },
  ];
  return (
    <ToolScreen {...p} eyebrow="Clip 2 of 3" title="Filter & colour" panelHeight={244}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <SegmentedControl options={['Looks', 'Adjust']} value={mode} onChange={setMode} size="sm" />
        {mode === 'Looks'
          ? <OptionStrip options={looks} active={look} onSelect={setLook} size={62} ratio="3 / 4" />
          : <ColorGrade onChange={() => {}} onReset={() => {}} />}
      </div>
    </ToolScreen>
  );
}

function TransitionScreen(p) {
  const [t, setT] = React.useState('dissolve');
  const [dur, setDur] = React.useState(0.4);
  const list = [
    { id: 'none', label: 'None', icon: 'slash' }, { id: 'dissolve', label: 'Dissolve', icon: 'circle-dot' },
    { id: 'cut', label: 'Hard cut', icon: 'scissors' }, { id: 'slide', label: 'Slide', icon: 'move-right' },
    { id: 'zoom', label: 'Zoom', icon: 'zoom-in' }, { id: 'flash', label: 'Flash', icon: 'zap' },
  ];
  return (
    <ToolScreen {...p} eyebrow="Between clip 1 and 2" title="Transition" panelHeight={232}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <OptionStrip options={list} active={t} onSelect={setT} size={60} />
        <IntensitySlider label="Duration" value={dur} unit="s" min={0.1} max={2} step={0.1} onChange={setDur} />
      </div>
    </ToolScreen>
  );
}

function EffectsScreen(p) {
  const [tab, setTab] = React.useState('Effects');
  const [fx, setFx] = React.useState('shake');
  const effects = [
    { id: 'shake', label: 'Shake' }, { id: 'glitch', label: 'Glitch' }, { id: 'blur', label: 'Blur' },
    { id: 'strobe', label: 'Strobe' }, { id: 'grain', label: 'Grain' },
  ];
  const stickers = [
    { id: 'timer', label: 'Timer', icon: 'timer' }, { id: 'reps', label: 'Reps', icon: 'hash' },
    { id: 'hr', label: 'HR', icon: 'heart-pulse' }, { id: 'pr', label: 'PR', icon: 'trophy' },
    { id: 'logo', label: 'Logo', icon: 'square' },
  ];
  return (
    <ToolScreen {...p} eyebrow="Clip 2 of 3" title={tab} panelHeight={236}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <SegmentedControl options={['Effects', 'Stickers']} value={tab} onChange={setTab} size="sm" />
        <OptionStrip options={tab === 'Effects' ? effects : stickers} active={fx} onSelect={setFx} size={60} />
        <IntensitySlider label="Intensity" value={38} unit="%" onChange={() => {}} />
      </div>
    </ToolScreen>
  );
}

function KeyframeScreen(p) {
  const keys = [{ at: 12, label: 'Scale 100%' }, { at: 48, label: 'Scale 128%' }, { at: 84, label: 'Scale 104%' }];
  const [active, setActive] = React.useState(1);
  return (
    <ToolScreen {...p} eyebrow="Clip 2 · Scale" title="Keyframes" panelHeight={248} timeline={false}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ position: 'relative', height: 46, background: 'var(--timeline-bg)', borderRadius: 'var(--radius-md)' }}>
          <div style={{ position: 'absolute', left: 8, right: 8, top: 22, height: 1, background: 'var(--border-strong)' }} />
          {keys.map((k, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              position: 'absolute', left: `${k.at}%`, top: 22, transform: 'translate(-50%,-50%) rotate(45deg)',
              width: 12, height: 12, border: 'none', padding: 0, cursor: 'pointer', borderRadius: 2,
              background: i === active ? 'var(--accent)' : 'var(--text-subtle)',
            }} aria-label={k.label} />
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge tone="accent" variant="soft">{keys[active].label}</Badge>
          <span style={{ marginLeft: 'auto', font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)', color: 'var(--text-subtle)' }}>00:0{active + 2}</span>
        </div>
        <IntensitySlider label="Scale" value={128} unit="%" min={50} max={200} onChange={() => {}} />
        <IntensitySlider label="Rotation" value={0} bipolar min={-180} max={180} unit="°" onChange={() => {}} />
      </div>
    </ToolScreen>
  );
}

Object.assign(window, { ToolScreen, TrimScreen, TextScreen, AudioScreen, FilterScreen, TransitionScreen, EffectsScreen, KeyframeScreen });
