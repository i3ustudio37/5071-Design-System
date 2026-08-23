/* Router + phone chrome for the 5071 editor UI kit. */
const { Icon } = window.Ds5071DesignSystem_2d9879;

const SCREENS = [
  { id: 'projects', label: 'Projects', C: ProjectsScreen },
  { id: 'import', label: 'Import', C: ImportScreen },
  { id: 'highlights', label: 'Highlights', C: HighlightsScreen },
  { id: 'editor', label: 'Editor', C: EditorScreen },
  { id: 'edit', label: 'Trim', C: TrimScreen },
  { id: 'text', label: 'Text', C: TextScreen },
  { id: 'audio', label: 'Audio', C: AudioScreen },
  { id: 'filter', label: 'Filter', C: FilterScreen },
  { id: 'transition', label: 'Transition', C: TransitionScreen },
  { id: 'sticker', label: 'Effects', C: EffectsScreen },
  { id: 'keyframe', label: 'Keyframe', C: KeyframeScreen },
  { id: 'templates', label: 'Templates', C: TemplatesScreen },
  { id: 'export', label: 'Export', C: ExportScreen },
];

function StatusBar() {
  return (
    <div className="statusbar">
      <span>9:41</span>
      <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <Icon name="signal" size={13} /><Icon name="wifi" size={13} /><Icon name="battery-full" size={15} />
      </span>
    </div>
  );
}

function App() {
  const [id, setId] = React.useState('projects');
  const [tool, setTool] = React.useState('edit');
  const cur = SCREENS.find(s => s.id === id) || SCREENS[0];
  const C = cur.C;
  return (
    <div className="stage">
      <div className="rail">
        {SCREENS.map(s => (
          <button key={s.id} className={'railbtn' + (s.id === id ? ' on' : '')} onClick={() => setId(s.id)}>{s.label}</button>
        ))}
      </div>
      <div className="phone">
        <div className="notch"><span className="cam" /></div>
        <div className="screen">
          <StatusBar />
          <div className="content"><C go={setId} tool={tool} setTool={setTool} /></div>
          <div className="homebar" />
        </div>
      </div>
    </div>
  );
}

if (document.body.dataset.kit === 'editor') ReactDOM.createRoot(document.getElementById('root')).render(<App />);
