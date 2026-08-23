/* Output screens: Templates (one-tap cut) and Export. */
const { Icon, Button, IconButton, Badge, SegmentedControl, Switch, Card, ListItem,
  ExportProgress, IntensitySlider } = window.Ds5071DesignSystem_2d9879;

function TemplatesScreen({ go }) {
  const [cat, setCat] = React.useState('Training');
  const items = [
    { name: 'Session recap', meta: '6 clips · 0:30' },
    { name: 'PR moment', meta: '3 clips · 0:15' },
    { name: 'Week in review', meta: '10 clips · 0:45' },
    { name: 'Form breakdown', meta: '4 clips · 0:38' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title="Templates" left="chevron-left" right="search" />
      <div style={{ padding: '0 16px 12px' }}>
        <SegmentedControl options={['Training', 'Social', 'Client']} value={cat} onChange={setCat} size="sm" />
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 16px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {items.map((t, i) => (
            <button key={t.name} onClick={() => go('editor')} style={{
              border: 'none', background: 'transparent', padding: 0, cursor: 'pointer', textAlign: 'left',
              display: 'flex', flexDirection: 'column', gap: 8,
            }}>
              <span style={{ position: 'relative', aspectRatio: '9 / 16', borderRadius: 'var(--radius-md)', overflow: 'hidden', display: 'block', boxShadow: 'inset 0 0 0 1px var(--border)' }}>
                <MediaFill i={i + 1} />
                <span style={{ position: 'absolute', right: 8, bottom: 8, display: 'flex', alignItems: 'center', gap: 4, padding: '3px 7px', borderRadius: 'var(--radius-pill)', background: 'rgba(8,8,7,.72)' }}>
                  <Icon name="play" size={10} color="var(--text)" />
                  <span style={{ font: 'var(--fw-bold) 9px/1 var(--font-mono)', color: 'var(--text)' }}>{t.meta.split('· ')[1]}</span>
                </span>
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ font: 'var(--fw-semibold) var(--fs-xs)/1.2 var(--font-sans)', color: 'var(--text)' }}>{t.name}</span>
                <span style={{ font: 'var(--fw-medium) 10px/1 var(--font-mono)', color: 'var(--text-subtle)' }}>{t.meta}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding: '12px 16px 20px', borderTop: '1px solid var(--border)' }}>
        <Button block uppercase iconLeft="wand-2" onClick={() => go('editor')}>Auto-cut with template</Button>
      </div>
    </div>
  );
}

function ExportScreen({ go }) {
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
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopBar title="Export" left="x" />
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 16px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ position: 'relative', alignSelf: 'center', width: 148, aspectRatio: '9 / 16', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          <MediaFill i={2} label="Push session" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SectionLabel>Resolution</SectionLabel>
          <SegmentedControl options={['720p', '1080p', '4K']} value={res} onChange={setRes} size="sm" />
          <SectionLabel style={{ marginTop: 6 }}>Frame rate</SectionLabel>
          <SegmentedControl options={['24', '30', '60']} value={fps} onChange={setFps} size="sm" />
        </div>
        <Card padding="0">
          <ListItem title="Watermark" meta="5071 mark, bottom right" trailing={<Switch checked onChange={() => {}} />} />
          <div style={{ height: 1, background: 'var(--border)', margin: '0 14px' }} />
          <ListItem title="Save to camera roll" trailing={<Switch checked onChange={() => {}} />} />
        </Card>
        {running && (
          <div style={{ padding: '14px 16px', borderRadius: 'var(--radius-lg)', background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <ExportProgress value={pct} done={done} status={done ? 'Saved' : 'Exporting'}
              spec={`${res} · ${fps}fps`} eta={done ? '24.6 MB' : `about ${Math.max(1, Math.round((100 - pct) / 4))}s left`} />
          </div>
        )}
      </div>
      <div style={{ padding: '12px 20px 20px', borderTop: '1px solid var(--border)' }}>
        {done
          ? <Button block uppercase variant="secondary" iconLeft="share-2" onClick={() => go('projects')}>Share</Button>
          : <Button block uppercase iconLeft="download" loading={running && pct < 100} onClick={() => setRunning(true)}>Export</Button>}
      </div>
    </div>
  );
}

Object.assign(window, { TemplatesScreen, ExportScreen });
