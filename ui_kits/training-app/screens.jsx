/* 5071 Training App — screens. Composes the design-system primitives.
   Exposes screens on window for app.jsx to consume. */
const DS = window.Ds5071DesignSystem_2d9879;
const { Button, IconButton, Badge, Tag, Input, Field, Card, StatTile,
        ProgressRing, Avatar, ListItem, Tabs, SegmentedControl, Icon, Logo } = DS;

/* ---- shared bits ---- */
function ScreenTitle({ back, title, action, onBack }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 2px 18px' }}>
      {back && <IconButton icon="arrow-left" variant="ghost" size="sm" onClick={onBack} aria-label="Back" />}
      <h2 style={{ flex: 1, font: 'var(--fw-semibold) var(--fs-lg)/1 var(--font-sans)', color: 'var(--text)' }}>{title}</h2>
      {action}
    </div>
  );
}

/* photo areas: no client photography supplied — icon-forward placeholder */
function ExerciseMedia({ icon = 'dumbbell', h = 132, label }) {
  return (
    <div style={{
      position: 'relative', height: h, borderRadius: 'var(--radius-lg)',
      background: 'linear-gradient(135deg, #2B2B29, #0E0E0D)',
      border: '1px solid var(--border)', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon name={icon} size={54} color="rgba(255,255,255,0.10)" />
      {label && <span style={{
        position: 'absolute', left: 14, bottom: 12,
        font: 'var(--fw-bold) var(--fs-2xs)/1 var(--font-mono)',
        letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase', color: 'var(--text-subtle)',
      }}>{label}</span>}
    </div>
  );
}

/* ============================ LOGIN ============================ */
function LoginScreen({ onLogin }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '48px 24px 28px' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8 }}>
        <Logo variant="mark" tone="white" height={56} base="../.." style={{ marginBottom: 20 }} />
        <h1 style={{ font: 'var(--fw-bold) var(--fs-4xl)/0.95 var(--font-display)', letterSpacing: 'var(--ls-tight)', color: 'var(--text)' }}>
          TRAIN<br /><span style={{ color: 'var(--accent)' }}>HARDER.</span>
        </h1>
        <p style={{ font: 'var(--text-body)', color: 'var(--text-muted)', marginTop: 6 }}>
          Log your sessions, track every rep, and see the work add up.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 28 }}>
          <Field label="Email"><Input iconLeft="mail" placeholder="you@5071.com" defaultValue="jhon@5071.com" /></Field>
          <Field label="Password"><Input iconLeft="lock" type="password" placeholder="••••••••" defaultValue="trainhard" /></Field>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Button variant="primary" size="lg" block uppercase onClick={onLogin}>Sign in</Button>
        <Button variant="ghost" size="sm" block>Create an account</Button>
      </div>
    </div>
  );
}

/* ========================== DASHBOARD ========================= */
function DashboardScreen({ onOpenWorkout }) {
  const [tab, setTab] = React.useState('Stats');
  const spark = 'M0,70 C40,72 60,40 100,44 C140,48 150,20 190,26 C230,32 250,58 290,40';
  return (
    <div style={{ padding: '4px 20px 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 0 18px' }}>
        <div>
          <div style={{ font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>Welcome back</div>
          <div style={{ font: 'var(--fw-semibold) var(--fs-xl)/1.1 var(--font-sans)', color: 'var(--text)', marginTop: 4 }}>Jhon Smith</div>
        </div>
        <Avatar name="Jhon Smith" size={48} ring status="online" />
      </div>

      <Card padding="18px" style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <StatTile value="178" unit="cm" label="Height" />
          <StatTile value="24" unit="yrs" label="Age" />
          <StatTile value="78" unit="kg" label="Weight" delta="+2%" />
        </div>
      </Card>

      <SegmentedControl options={['Badges', 'History', 'Stats']} value={tab} onChange={setTab} style={{ width: '100%', display: 'flex', marginBottom: 14 }} />

      {tab === 'Stats' && (
        <Card elevated style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>This month</span>
            <StatTile value="1,275" unit="min" delta="+12%" align="left" />
          </div>
          <svg viewBox="0 0 290 90" style={{ width: '100%', height: 90 }}>
            <path d={spark} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            <path d={spark + ' L290,90 L0,90 Z'} fill="url(#g)" opacity="0.25" />
            <defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#DC1045" /><stop offset="1" stopColor="#DC1045" stopOpacity="0" /></linearGradient></defs>
          </svg>
        </Card>
      )}
      {tab === 'History' && (
        <Card padding="6px" style={{ marginBottom: 14 }}>
          <ListItem leading={<Icon name="dumbbell" size={20} color="var(--accent)" />} title="Quads & Deltoids" meta="27 exercises · 10/08" trailing={<Badge tone="success">Done</Badge>} />
          <ListItem leading={<Icon name="flame" size={20} color="var(--accent)" />} title="Chest & Abs" meta="10 exercises · 08/08" trailing={<Badge tone="success">Done</Badge>} />
          <ListItem leading={<Icon name="activity" size={20} color="var(--accent)" />} title="Back & Biceps" meta="5 exercises · 07/08" trailing={<Badge tone="warning">Partial</Badge>} />
        </Card>
      )}
      {tab === 'Badges' && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
          {[['flame','99-day streak'],['trophy','Personal best'],['zap','Fast starter'],['medal','Consistency']].map(([ic,lb]) => (
            <Card key={lb} padding="14px" style={{ flex: '1 1 44%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <Icon name={ic} size={26} color="var(--accent)" />
              <span style={{ font: 'var(--fw-semibold) var(--fs-xs)/1 var(--font-sans)', color: 'var(--text)' }}>{lb}</span>
            </Card>
          ))}
        </div>
      )}

      <div style={{ font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase', color: 'var(--text-subtle)', margin: '4px 2px 12px' }}>Workout of the week</div>
      <Card interactive padding="0" onClick={onOpenWorkout} style={{ overflow: 'hidden' }}>
        <ExerciseMedia icon="dumbbell" h={120} label="7 exercises" />
        <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ font: 'var(--fw-semibold) var(--fs-md)/1 var(--font-sans)', color: 'var(--text)' }}>Quads & Deltoids</div>
            <div style={{ marginTop: 6 }}><Badge tone="accent">Medium difficulty</Badge></div>
          </div>
          <IconButton icon="chevron-right" variant="secondary" round />
        </div>
      </Card>
    </div>
  );
}

/* ========================== WORKOUTS ========================= */
function WorkoutsScreen({ onOpenWorkout }) {
  const [filter, setFilter] = React.useState('all');
  const items = [
    ['Quads & Deltoids', '7 exercises', 'Medium', 'dumbbell'],
    ['Push up Routine', '12 exercises', 'Medium', 'activity'],
    ['Side Planks', '12 exercises', 'Hard', 'flame'],
    ['Situps', '13 exercises', 'Easy', 'heart-pulse'],
  ];
  return (
    <div style={{ padding: '4px 20px 20px' }}>
      <ScreenTitle title="Workouts" action={<IconButton icon="search" variant="ghost" aria-label="Search" />} />
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {[['all','All'],['strength','Strength'],['cardio','Cardio'],['core','Core']].map(([v,l]) => (
          <Tag key={v} selected={filter === v} onClick={() => setFilter(v)}>{l}</Tag>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {items.map(([t, m, d, ic]) => (
          <Card key={t} interactive padding="0" onClick={onOpenWorkout} style={{ overflow: 'hidden' }}>
            <div style={{ position: 'relative' }}>
              <ExerciseMedia icon={ic} h={116} />
              <div style={{ position: 'absolute', left: 14, top: 14 }}>
                <Badge tone={d === 'Hard' ? 'danger' : d === 'Easy' ? 'success' : 'accent'} variant="solid">{d}</Badge>
              </div>
            </div>
            <div style={{ padding: '13px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ font: 'var(--fw-semibold) var(--fs-md)/1 var(--font-sans)', color: 'var(--text)' }}>{t}</div>
                <div style={{ font: 'var(--fw-regular) var(--fs-xs)/1 var(--font-sans)', color: 'var(--text-subtle)', marginTop: 6 }}>{m}</div>
              </div>
              <Icon name="chevron-right" size={20} color="var(--text-subtle)" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ======================= WORKOUT DETAIL ====================== */
function WorkoutDetailScreen({ onBack, onStart }) {
  const ex = [
    ['Pull up', '5 sets · 10–12 reps · 50s rest'],
    ['Dumbbell rows', '2 sets · 29–35 reps · 70s rest'],
    ['Squats', '3 sets · 20–25 reps · 30s rest'],
    ['Single-leg deadlifts', '5 sets · 10–12 reps · 50s rest'],
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ position: 'relative' }}>
        <ExerciseMedia icon="dumbbell" h={190} />
        <div style={{ position: 'absolute', top: 14, left: 14 }}>
          <IconButton icon="arrow-left" variant="secondary" onClick={onBack} aria-label="Back" />
        </div>
        <div style={{ position: 'absolute', left: 20, bottom: 16 }}>
          <div style={{ font: 'var(--fw-bold) var(--fs-2xl)/1 var(--font-display)', letterSpacing: 'var(--ls-tight)', color: '#fff' }}>Quads & Deltoids</div>
          <div style={{ marginTop: 8 }}><Badge tone="accent" variant="solid">Medium · 7 exercises</Badge></div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>Exercises</span>
          <IconButton icon="plus" variant="ghost" size="sm" aria-label="Add exercise" />
        </div>
        {ex.map(([t, m], i) => (
          <React.Fragment key={t}>
            <ListItem
              leading={<span style={{ width: 30, height: 30, borderRadius: 'var(--radius-sm)', background: 'var(--surface-3)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', font: 'var(--fw-bold) var(--fs-sm)/1 var(--font-display)', color: 'var(--accent)' }}>{i + 1}</span>}
              title={t} meta={m} trailing={<Icon name="grip-vertical" size={16} color="var(--text-subtle)" />} />
            {i < ex.length - 1 && <div style={{ height: 1, background: 'var(--border)', margin: '0 14px' }} />}
          </React.Fragment>
        ))}
      </div>
      <div style={{ padding: '14px 20px 20px', borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
        <Button variant="primary" size="lg" block uppercase iconLeft="play" onClick={onStart}>Start workout</Button>
      </div>
    </div>
  );
}

/* =========================== TIMER =========================== */
function TimerScreen({ onBack, onFinish }) {
  const [sec, setSec] = React.useState(449); // 07:29
  const total = 480;
  React.useEffect(() => {
    const id = setInterval(() => setSec((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  const pct = (sec / total) * 100;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '4px 20px 20px' }}>
      <ScreenTitle back title="Dumbbell rows" onBack={onBack} action={<Badge tone="accent">2 / 8</Badge>} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
        <ProgressRing value={pct} size={230} thickness={12} label={`${mm}:${ss}`} sublabel="Set 2 of 2" />
        <div style={{ display: 'flex', gap: 40 }}>
          <StatTile value="29" unit="reps" label="Target" align="center" />
          <StatTile value="70" unit="sec" label="Rest" align="center" />
        </div>
      </div>
      <Card padding="14px" interactive style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <div style={{ font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-wide)', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>Up next</div>
          <div style={{ font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)', color: 'var(--text)', marginTop: 5 }}>Squats</div>
        </div>
        <Icon name="chevron-right" size={18} color="var(--text-subtle)" />
      </Card>
      <div style={{ display: 'flex', gap: 12 }}>
        <Button variant="secondary" size="lg" style={{ flex: 1 }}>Pause</Button>
        <Button variant="primary" size="lg" style={{ flex: 1 }} uppercase onClick={onFinish}>Next</Button>
      </div>
    </div>
  );
}

/* ========================== COMPLETED ======================== */
function CompletedScreen({ onDone }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '48px 24px 28px', textAlign: 'center' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
        <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={48} color="var(--accent)" strokeWidth={2.5} />
        </div>
        <div>
          <h1 style={{ font: 'var(--fw-bold) var(--fs-3xl)/0.95 var(--font-display)', letterSpacing: 'var(--ls-tight)', color: 'var(--text)' }}>WORKOUT<br />COMPLETED</h1>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-muted)', marginTop: 10 }}>Quads &amp; Deltoids · 7 exercises</p>
        </div>
        <div style={{ display: 'flex', gap: 34, marginTop: 6 }}>
          <StatTile value="42" unit="min" label="Duration" align="center" />
          <StatTile value="312" unit="kcal" label="Burned" align="center" />
          <StatTile value="8" unit="/8" label="Exercises" align="center" />
        </div>
      </div>
      <Button variant="primary" size="lg" block uppercase onClick={onDone}>Back to dashboard</Button>
    </div>
  );
}

/* ========================== SETTINGS ========================= */
function SettingsScreen() {
  const [notif, setNotif] = React.useState(true);
  const [sound, setSound] = React.useState(false);
  const [metric, setMetric] = React.useState(true);
  return (
    <div style={{ padding: '4px 20px 20px' }}>
      <ScreenTitle title="Account settings" />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, marginBottom: 22 }}>
        <Avatar name="Jhon Smith" size={76} ring />
        <div style={{ textAlign: 'center' }}>
          <div style={{ font: 'var(--fw-semibold) var(--fs-lg)/1 var(--font-sans)', color: 'var(--text)' }}>Jhon Smith</div>
          <div style={{ font: 'var(--fw-regular) var(--fs-xs)/1 var(--font-sans)', color: 'var(--text-subtle)', marginTop: 5 }}>Member since June 2020</div>
        </div>
      </div>
      <Card padding="6px" style={{ marginBottom: 14 }}>
        <ListItem leading={<Icon name="mail" size={18} color="var(--text-muted)" />} title="Email" meta="jhon@5071.com" chevron />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 14px' }} />
        <ListItem leading={<Icon name="phone" size={18} color="var(--text-muted)" />} title="Phone" meta="Add a valid phone number" chevron />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 14px' }} />
        <ListItem leading={<Icon name="lock" size={18} color="var(--text-muted)" />} title="Password" meta="Change password" chevron />
      </Card>
      <div style={{ font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase', color: 'var(--text-subtle)', margin: '4px 2px 10px' }}>Preferences</div>
      <Card padding="6px" style={{ marginBottom: 20 }}>
        <ListItem leading={<Icon name="bell" size={18} color="var(--text-muted)" />} title="Notifications" trailing={<DS.Switch checked={notif} onChange={setNotif} />} />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 14px' }} />
        <ListItem leading={<Icon name="volume-2" size={18} color="var(--text-muted)" />} title="Timer sounds" trailing={<DS.Switch checked={sound} onChange={setSound} />} />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 14px' }} />
        <ListItem leading={<Icon name="ruler" size={18} color="var(--text-muted)" />} title="Metric units" trailing={<DS.Switch checked={metric} onChange={setMetric} />} />
      </Card>
      <Button variant="danger" block iconLeft="log-out">Deactivate account</Button>
    </div>
  );
}

Object.assign(window, {
  LoginScreen, DashboardScreen, WorkoutsScreen, WorkoutDetailScreen,
  TimerScreen, CompletedScreen, SettingsScreen,
});
