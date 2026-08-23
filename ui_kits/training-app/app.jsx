/* 5071 Training App — interactive shell. Phone frame + bottom nav + router. */
const DSk = window.Ds5071DesignSystem_2d9879;
const { Icon: NavIcon } = DSk;

function BottomNav({ tab, onTab }) {
  const items = [['home', 'Home'], ['dumbbell', 'Workouts'], ['user', 'Profile']];
  return (
    <div style={{
      display: 'flex', gap: 4, padding: '10px 16px 14px',
      borderTop: '1px solid var(--border)', background: 'rgba(22,15,13,0.92)',
      backdropFilter: 'blur(8px)',
    }}>
      {items.map(([ic, lb]) => {
        const active = tab === lb;
        return (
          <button key={lb} onClick={() => onTab(lb)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
            border: 'none', background: 'transparent', cursor: 'pointer', padding: '4px 0',
            color: active ? 'var(--accent)' : 'var(--text-subtle)',
          }}>
            <NavIcon name={ic} size={22} color={active ? 'var(--accent)' : 'var(--text-subtle)'} />
            <span style={{ font: 'var(--fw-bold) 9px/1 var(--font-mono)', letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase' }}>{lb}</span>
          </button>
        );
      })}
    </div>
  );
}

function App() {
  const [authed, setAuthed] = React.useState(false);
  const [tab, setTab] = React.useState('Home');
  const [stack, setStack] = React.useState([]); // overlay screens: 'detail','timer','done'

  const push = (s) => setStack((st) => [...st, s]);
  const pop = () => setStack((st) => st.slice(0, -1));
  const reset = () => setStack([]);

  let body;
  const top = stack[stack.length - 1];

  if (!authed) {
    body = <LoginScreen onLogin={() => setAuthed(true)} />;
  } else if (top === 'detail') {
    body = <WorkoutDetailScreen onBack={pop} onStart={() => push('timer')} />;
  } else if (top === 'timer') {
    body = <TimerScreen onBack={pop} onFinish={() => setStack(['done'])} />;
  } else if (top === 'done') {
    body = <CompletedScreen onDone={() => { reset(); setTab('Home'); }} />;
  } else if (tab === 'Home') {
    body = <DashboardScreen onOpenWorkout={() => push('detail')} />;
  } else if (tab === 'Workouts') {
    body = <WorkoutsScreen onOpenWorkout={() => push('detail')} />;
  } else {
    body = <SettingsScreen />;
  }

  const showNav = authed && stack.length === 0;
  const scrollable = !['login', 'timer', 'done'].includes(top) && authed;

  return (
    <div className="phone">
      <div className="notch"><span className="cam" /></div>
      <div className="screen">
        <div className="statusbar">
          <span>9:41</span>
          <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <NavIcon name="signal" size={14} /><NavIcon name="wifi" size={14} /><NavIcon name="battery-full" size={16} />
          </span>
        </div>
        <div className="content" style={{ overflowY: authed && stack.length === 0 ? 'auto' : 'auto' }}>
          {body}
        </div>
        {showNav && <BottomNav tab={tab} onTab={setTab} />}
      </div>
    </div>
  );
}

if (document.body.dataset.kit === 'training') ReactDOM.createRoot(document.getElementById('root')).render(<App />);
