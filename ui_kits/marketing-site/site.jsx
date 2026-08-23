/* 5071 Marketing Site — landing page. Composes design-system primitives. */
const MS = window.Ds5071DesignSystem_2d9879;
const { Button, Badge, Tag, Card, StatTile, Icon, Logo, Avatar } = MS;

function Header() {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 40,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '18px 48px', borderBottom: '1px solid var(--border)',
      background: 'rgba(22,15,13,0.82)', backdropFilter: 'blur(10px)',
    }}>
      <Logo variant="horizontal" tone="white" height={26} base="../.." />
      <nav style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
        {['Programs', 'Coaches', 'Pricing', 'Stories'].map((l) => (
          <a key={l} href="#" style={{ font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)', color: 'var(--text-muted)' }}>{l}</a>
        ))}
        <Button variant="secondary" size="sm">Log in</Button>
        <Button variant="primary" size="sm" uppercase>Join</Button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section style={{ position: 'relative', padding: '92px 48px 72px', overflow: 'hidden' }}>
      <div style={{ maxWidth: 720 }}>
        <div style={{ font: 'var(--fw-bold) var(--fs-2xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 20 }}>Sports performance training</div>
        <h1 style={{ font: 'var(--fw-bold) var(--fs-6xl)/0.92 var(--font-display)', letterSpacing: 'var(--ls-tightest)', color: 'var(--text)' }}>
          BUILT FOR THE<br />WORK. <span style={{ color: 'var(--accent)' }}>NOT THE HYPE.</span>
        </h1>
        <p style={{ font: 'var(--fw-regular) var(--fs-lg)/1.55 var(--font-sans)', color: 'var(--text-muted)', marginTop: 24, maxWidth: 560 }}>
          Structured programs, real coaching, and metrics that hold you
          accountable. 5071 turns the hours you put in into progress you can see.
        </p>
        <div style={{ display: 'flex', gap: 14, marginTop: 36 }}>
          <Button variant="primary" size="lg" uppercase iconRight="arrow-right">Start training</Button>
          <Button variant="secondary" size="lg" iconLeft="play">Watch the film</Button>
        </div>
      </div>
      <div style={{
        position: 'absolute', right: -60, top: 40, width: 520, height: 520,
        opacity: 0.05, pointerEvents: 'none',
      }}>
        <img src="../../assets/logo/logo-mark-white.png" style={{ width: '100%' }} />
      </div>
    </section>
  );
}

function StatStrip() {
  const stats = [['12,400', '', 'Athletes training'], ['320', '', 'Coached programs'], ['1.2M', '', 'Sessions logged'], ['98', '%', 'Would recommend']];
  return (
    <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0, padding: '0 48px', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      {stats.map(([v, u, l], i) => (
        <div key={l} style={{ padding: '30px 24px', borderLeft: i ? '1px solid var(--border)' : 'none' }}>
          <StatTile value={v} unit={u} label={l} />
        </div>
      ))}
    </section>
  );
}

function Programs() {
  const progs = [
    ['dumbbell', 'Strength', 'Progressive overload built around your 1RM. 4 days/week.', 'Intermediate'],
    ['heart-pulse', 'Conditioning', 'Engine work — intervals, tempo, and zone-2 base building.', 'All levels'],
    ['flame', 'Hybrid', 'Strength and endurance in one plan for the competitive athlete.', 'Advanced'],
  ];
  return (
    <section style={{ padding: '80px 48px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 36 }}>
        <div>
          <div style={{ font: 'var(--fw-bold) var(--fs-2xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 14 }}>Programs</div>
          <h2 style={{ font: 'var(--fw-bold) var(--fs-4xl)/1 var(--font-display)', letterSpacing: 'var(--ls-tight)', color: 'var(--text)' }}>PICK YOUR LINE OF WORK</h2>
        </div>
        <Button variant="ghost" iconRight="arrow-right">All programs</Button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
        {progs.map(([ic, t, d, lvl]) => (
          <Card key={t} interactive padding="0" style={{ overflow: 'hidden' }}>
            <div style={{ height: 180, background: 'linear-gradient(135deg,#2B2B29,#0E0E0D)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border)' }}>
              <Icon name={ic} size={64} color="rgba(255,255,255,0.10)" />
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ marginBottom: 12 }}><Badge tone="accent">{lvl}</Badge></div>
              <h3 style={{ font: 'var(--fw-semibold) var(--fs-xl)/1 var(--font-sans)', color: 'var(--text)' }}>{t}</h3>
              <p style={{ font: 'var(--text-body)', color: 'var(--text-muted)', marginTop: 10 }}>{d}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section style={{ padding: '80px 48px', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <Icon name="quote" size={40} color="var(--accent)" />
        <blockquote style={{ font: 'var(--fw-semibold) var(--fs-3xl)/1.2 var(--font-sans)', color: 'var(--text)', margin: '24px 0 28px', letterSpacing: 'var(--ls-tight)' }}>
          "Six months in, my numbers stopped being guesses. 5071 made the work
          measurable — and that changed everything."
        </blockquote>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <Avatar name="Maria Chen" size={44} />
          <div style={{ textAlign: 'left' }}>
            <div style={{ font: 'var(--fw-semibold) var(--fs-sm)/1 var(--font-sans)', color: 'var(--text)' }}>Maria Chen</div>
            <div style={{ font: 'var(--fw-regular) var(--fs-xs)/1 var(--font-sans)', color: 'var(--text-subtle)', marginTop: 4 }}>National-level rower</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section style={{ padding: '48px' }}>
      <div style={{
        position: 'relative', overflow: 'hidden',
        borderRadius: 'var(--radius-2xl)', border: '1px solid var(--border)',
        background: 'linear-gradient(120deg, #2B2B29, #0E0E0D)',
        padding: '64px 56px',
      }}>
        <div style={{ maxWidth: 560 }}>
          <h2 style={{ font: 'var(--fw-bold) var(--fs-5xl)/0.95 var(--font-display)', letterSpacing: 'var(--ls-tight)', color: 'var(--text)' }}>
            YOUR FIRST WEEK<br />IS ON US.
          </h2>
          <p style={{ font: 'var(--fw-regular) var(--fs-lg)/1.5 var(--font-sans)', color: 'var(--text-muted)', marginTop: 18 }}>
            Full access to every program and your first coaching check-in. No card required.
          </p>
          <div style={{ marginTop: 30 }}>
            <Button variant="primary" size="lg" uppercase iconRight="arrow-right">Claim free week</Button>
          </div>
        </div>
        <div style={{ position: 'absolute', right: -40, bottom: -80, width: 340, opacity: 0.06 }}>
          <img src="../../assets/logo/logo-mark-white.png" style={{ width: '100%' }} />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: '48px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 40, flexWrap: 'wrap' }}>
      <div style={{ maxWidth: 280 }}>
        <Logo variant="horizontal" tone="white" height={24} base="../.." />
        <p style={{ font: 'var(--fw-regular) var(--fs-xs)/1.6 var(--font-sans)', color: 'var(--text-subtle)', marginTop: 16 }}>
          Sports performance training. Built for the work, not the hype.
        </p>
      </div>
      {[['Product', ['Programs', 'Coaches', 'App', 'Pricing']], ['Company', ['About', 'Careers', 'Stories', 'Contact']], ['Legal', ['Terms', 'Privacy', 'Cookies']]].map(([h, links]) => (
        <div key={h}>
          <div style={{ font: 'var(--fw-bold) var(--fs-3xs)/1 var(--font-mono)', letterSpacing: 'var(--ls-widest)', textTransform: 'uppercase', color: 'var(--text-subtle)', marginBottom: 16 }}>{h}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {links.map((l) => <a key={l} href="#" style={{ font: 'var(--fw-medium) var(--fs-sm)/1 var(--font-sans)', color: 'var(--text-muted)' }}>{l}</a>)}
          </div>
        </div>
      ))}
    </footer>
  );
}

function Site() {
  return (
    <div style={{ minHeight: '100%' }}>
      <Header /><Hero /><StatStrip /><Programs /><Quote /><CTA /><Footer />
    </div>
  );
}

if (document.body.dataset.kit === 'marketing') ReactDOM.createRoot(document.getElementById('root')).render(<Site />);
