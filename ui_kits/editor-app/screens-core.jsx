/* Core screens: Projects, Import, Highlights, Editor. */
const { Icon, Button, IconButton, Badge, Tag, SegmentedControl, ListItem, Card,
  MediaTile, MarkerStrip, Transport, ToolRail } = window.Ds5071DesignSystem_2d9879;

function ProjectsScreen({ go }) {
  const drafts = [
    { name: 'Leg day — long cut', meta: '00:12:40 · edited 2h ago', badge: 'Draft' },
    { name: 'Push session highlights', meta: '00:00:38 · edited yesterday', badge: null },
    { name: 'Client A — week 4', meta: '00:01:12 · edited 3 days ago', badge: null },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '4px 20px 16px', display: 'flex', alignItems: 'center' }}>
        <span style={{ font: 'var(--fw-bold) var(--fs-2xl)/1 var(--font-display)', letterSpacing: 'var(--ls-tight)', color: 'var(--text)' }}>Projects</span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          <IconButton icon="search" variant="ghost" aria-label="Search" />
          <IconButton icon="settings" variant="ghost" aria-label="Settings" />
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Button block uppercase iconLeft="plus" onClick={() => go('import')}>New project</Button>
          <button onClick={() => go('highlights')} style={{
            display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left',
            padding: '14px 16px', borderRadius: 'var(--radius-lg)', cursor: 'pointer',
            background: 'var(--surface)', border: '1px solid var(--border)',
          }}>
            <Icon name="flag" size={18} color="var(--accent)" />
            <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ font: 'var(--fw-semibold) var(--fs-sm)/1.2 var(--font-sans)', color: 'var(--text)' }}>Mark highlights</span>
              <span style={{ font: 'var(--fw-regular) var(--fs-xs)/1.3 var(--font-sans)', color: 'var(--text-muted)' }}>Watch a long take, tap the moments that matter.</span>
            </span>
            <Icon name="chevron-right" size={16} color="var(--text-subtle)" style={{ marginLeft: 'auto' }} />
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SectionLabel>Recent</SectionLabel>
          <Card padding="0">
            {drafts.map((d, i) => (
              <React.Fragment key={d.name}>
                {i > 0 && <div style={{ height: 1, background: 'var(--border)', margin: '0 14px' }} />}
                <ListItem onClick={() => go('editor')}
                  leading={<span style={{ position: 'relative', width: 46, height: 46, borderRadius: 'var(--radius-sm)', overflow: 'hidden', display: 'block' }}><MediaFill i={i} /></span>}
                  title={d.name} meta={d.meta}
                  trailing={d.badge ? <Badge>{d.badge}</Badge> : undefined} chevron={!d.badge} />
              </React.Fragment>
            ))}
          </Card>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SectionLabel>Templates</SectionLabel>
          <button onClick={() => go('templates')} style={{ border: 'none', background: 'transparent', padding: 0, cursor: 'pointer', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{ position: 'relative', aspectRatio: '9 / 16', borderRadius: 'var(--radius-sm)', overflow: 'hidden', display: 'block', boxShadow: 'inset 0 0 0 1px var(--border)' }}>
                <MediaFill i={i + 2} label={['Reel', 'Recap', 'PR'][i]} />
              </span>
            ))}
          </button>
        </div>
      </div>
    </div>
  );
}

function ImportScreen({ go }) {
  const [sel, setSel] = React.useState([2, 5]);
  const [tab, setTab] = React.useState('All');
  const toggle = i => setSel(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title="Camera roll" left="x" right="folder" />
      <div style={{ padding: '0 16px 12px' }}>
        <SegmentedControl options={['All', 'Video', 'Photo']} value={tab} onChange={setTab} size="sm" />
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px 12px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 4 }}>
          {Array.from({ length: 18 }).map((_, i) => {
            const at = sel.indexOf(i);
            return (
              <MediaTile key={i} ratio="1 / 1" style={{ background: shade(i) }}
                duration={i % 4 === 0 ? '12:40' : `0:${String(6 + i).padStart(2, '0')}`}
                selected={at > -1} index={at > -1 ? at + 1 : undefined} onClick={() => toggle(i)} />
            );
          })}
        </div>
      </div>
      <div style={{ padding: '12px 16px 20px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-wide)', color: 'var(--text-muted)' }}>{sel.length} selected</span>
        <Button style={{ marginLeft: 'auto' }} iconRight="arrow-right" onClick={() => go('editor')}>Add</Button>
      </div>
    </div>
  );
}

function HighlightsScreen({ go }) {
  const [time, setTime] = React.useState(244);
  const [marks, setMarks] = React.useState([{ at: 62, len: 14 }, { at: 210, len: 18 }]);
  const mark = () => setMarks(m => [...m, { at: time, len: 15 }].sort((a, b) => a.at - b.at));
  const total = marks.reduce((s, m) => s + (m.len || 0), 0);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title="Mark highlights" rightLabel="Build" onRight={() => go('editor')} />
      <Preview i={1} label="Leg day — long cut" height={280} badge="SOURCE 12:40" />
      <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 16, flex: 1, overflowY: 'auto' }}>
        <Transport playing current={fmt(time)} total="12:40" onPlay={() => {}}
          onStepBack={() => setTime(t => Math.max(0, t - 15))} onStepForward={() => setTime(t => Math.min(760, t + 15))} />
        <MarkerStrip duration={760} time={time} markers={marks} onMark={mark} />
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <SectionLabel>{marks.length} moments</SectionLabel>
          <span style={{ marginLeft: 'auto', font: 'var(--fw-medium) var(--fs-2xs)/1 var(--font-mono)', color: 'var(--text-muted)' }}>{fmt(total)} total</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingBottom: 16 }}>
          {marks.map((m, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
              borderRadius: 'var(--radius-md)', background: 'var(--surface)', border: '1px solid var(--border)',
            }}>
              <span style={{ position: 'relative', width: 40, height: 40, borderRadius: 'var(--radius-xs)', overflow: 'hidden', display: 'block' }}><MediaFill i={i + 1} /></span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)', color: 'var(--text)' }}>Moment {i + 1}</span>
                <span style={{ font: 'var(--fw-medium) 10px/1 var(--font-mono)', color: 'var(--text-subtle)', letterSpacing: 'var(--ls-wide)' }}>{fmt(m.at)} – {fmt(m.at + (m.len || 0))}</span>
              </span>
              <IconButton icon="trash-2" variant="ghost" size="sm" aria-label="Remove"
                style={{ marginLeft: 'auto' }} onClick={() => setMarks(list => list.filter((_, j) => j !== i))} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EditorScreen({ go, tool, setTool }) {
  const [playing, setPlaying] = React.useState(false);
  const [sel, setSel] = React.useState(1);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title="Push session" left="chevron-left" rightLabel="Export" onRight={() => go('export')} />
      <Preview i={2} label="1080 × 1920" height={300} badge="9:16" />
      <div style={{ padding: '8px 12px 0' }}>
        <Transport playing={playing} current="00:09" total="00:22" onPlay={() => setPlaying(p => !p)}
          onStepBack={() => {}} onStepForward={() => {}} onUndo={() => {}} onRedo={() => {}} onFullscreen={() => {}} />
      </div>
      <div style={{ flex: 1, minHeight: 0, display: 'flex', alignItems: 'flex-end' }}>
        <EditorTimeline selected={sel} onSelect={setSel} />
      </div>
      <ToolRail items={TOOLS} active={tool} onSelect={id => { setTool(id); go(id); }} />
    </div>
  );
}

Object.assign(window, { ProjectsScreen, ImportScreen, HighlightsScreen, EditorScreen });
