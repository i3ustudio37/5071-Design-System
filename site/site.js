(async () => {
  const N = window.Ds5071DesignSystem_2d9879, h = React.createElement;
  const $ = (s) => document.querySelector(s), root = document.documentElement, main = $('#main');
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = async (p) => { const r = await fetch(p); if (!r.ok) throw new Error(p + ' ' + r.status); return r; };
  const text = async (p) => (await get(p)).text();
  let T, C, jump = () => [];
  try { [T, C] = await Promise.all(['tokens.json', 'site/components.json'].map(async (p) => (await get(p)).json())); }
  catch (e) { main.innerHTML = '<h1>內容沒有載入</h1><p class="lead">請重新整理頁面。如果是在自己的電腦上開啟，請先執行 <code>python3 -m http.server</code>，再用 http://localhost:8000 開啟。</p>'; return; }

  const theme = () => root.dataset.theme || 'dark';
  const colors = T.color.tokens, byName = Object.fromEntries(colors.map((t) => [t.name, t]));
  const first = T.color.themes[0].id;
  const raw = (t) => typeof t.value === 'string' ? t.value : (t.value[theme()] ?? t.value[first]);
  const solve = (t, n = 0) => { const v = raw(t), m = /^\{(.+)\}$/.exec(v); return m && byName[m[1]] && n < 16 ? solve(byName[m[1]], n + 1) : v; };
  const ink = (hex) => { const h = hex.slice(1), l = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16) / 255).map((x) => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * l[0] + .7152 * l[1] + .0722 * l[2] > .18 ? '#0E0E0D' : '#FFFFFF'; };
  const copy = (name) => `<button type="button" class="copy" data-copy="var(--${esc(name)})" title="複製 var(--${esc(name)})">${esc(name)}</button>`;
  const md = (s) => marked.parse(s).replace(/<table>/g, '<div class="scroll" tabindex="0"><table>').replace(/<\/table>/g, '</table></div>');
  const head = (en, zh, lead) => `<p class="lbl">${en}</p><h1>${zh}</h1><p class="lead">${lead}</p>`;
  const sec = (title, body, cls = '') => `<section class="${cls}"><h2>${title}</h2>${body}</section>`;

  const colorRow = (t) => { const v = raw(t), s = solve(t); return `<div class="row"><div class="sw" style="background:${esc(s)}"></div>${copy(t.name)}<span class="val mono">${esc(v[0] === '{' ? v.slice(1, -1) + ' · ' + s : v)}</span><p>${esc(t.usage)}</p></div>`; };
  const sizeRow = (t) => `<div class="row">${copy(t.name)}<span class="val mono">${esc(t.value)}</span><div class="bar" style="width:${esc(t.value)}"></div><p>${esc(t.usage)}</p></div>`;
  const rows = (a, f) => `<div class="rows">${a.map(f).join('')}</div>`;
  const doc = async (title, lead, path, cut) => { let s = await text(path); if (cut) s = s.slice(s.indexOf('\n---\n') + 5); return `${head('Documentation', title, lead)}<article class="md" lang="en">${md(s)}</article>`; };

  const views = {
    overview: ['品牌手冊', 'book-open', async () => {
      const s = await text('README.md');
      return `<div class="cover"><iframe src="components/Cover/preview.html" title="5071 Design System 封面" tabindex="-1" scrolling="no"></iframe></div><article class="md" lang="en">${md(s.slice(s.indexOf('\n---\n') + 5))}</article>`;
    }],
    color: ['色彩', 'palette', () => {
      const ramps = {}, brand = [], editor = [], semantic = [], support = [];
      for (const t of colors) { const m = /^(.+)-(\d+)$/.exec(t.name); if (m) (ramps[m[1]] ??= []).push(t); }
      for (const t of colors) {
        const m = /^(.+)-(\d+)$/.exec(t.name);
        if (m && ramps[m[1]].length > 3) continue;
        (/^brand-/.test(t.name) ? brand : /^(track|timeline|playhead|clip|marker)/.test(t.name) ? editor : m && !/^surface/.test(t.name) ? support : semantic).push(t);
      }
      const label = { n: '中性灰', crimson: '緋紅', slate: '藍灰' };
      const ramp = ([k, a]) => sec(`${label[k] ?? esc(k)}色階`, `<div class="ramp">${a.map((t) => { const v = solve(t); return `<button type="button" data-copy="var(--${esc(t.name)})" title="複製 var(--${esc(t.name)})" style="background:${esc(v)};color:${ink(v)}"><b>${esc(t.name)}</b><span>${esc(v)}</span></button>`; }).join('')}</div>`);
      return `${head('Color', '色彩', `點選名稱或色塊可以複製 CSS 變數。目前顯示${theme() === 'dark' ? '深色' : '淺色'}主題的值。`)}`
        + sec('品牌色', rows(brand, colorRow)) + sec('用途色', rows(semantic, colorRow))
        + Object.entries(ramps).filter(([, a]) => a.length > 3).map(ramp).join('')
        + sec('輔助色', rows(support, colorRow)) + sec('影片編輯器', rows(editor, colorRow));
    }],
    type: ['字體', 'type', () => `${head('Typography', '字體', `Saira Condensed 用於標題與大數字，Saira 用於內文與介面，JetBrains Mono 用於數據與標籤。`)}`
      + T.type.groups.map((g) => sec(esc(g.name), rows(g.styles, (s) => `<div class="row"><div><span class="mono">${esc(s.name)}</span><p>${esc([s.fontSize, s.lineHeight, s.fontWeight].join(' / '))}</p><p>${esc(s.usage)}</p></div><div class="sample ${/^(eyebrow|metric-unit)$/.test(s.name) ? 'up' : ''}" style="font-family:var(--font-${esc(s.family || g.family)});font-size:min(${esc(s.fontSize)},14vw);line-height:${esc(s.lineHeight)};font-weight:${esc(s.fontWeight)};letter-spacing:${esc(s.letterSpacing || 'normal')}">${esc(s.sample || 'Start workout. Complete all 8 to finish.')}</div></div>`), 'type')).join('')],
    space: ['間距與形狀', 'ruler', () => `${head('Space and shape', '間距與形狀', `以 4px 為基準。點選名稱可以複製 CSS 變數。`)}`
      + sec('間距與尺寸', rows(T.spacing.tokens, sizeRow), 'size')
      + sec('圓角', `<div class="tiles">${T.radius.tokens.map((t) => `<div class="tile"><div class="box" style="border-radius:${esc(t.value)}"></div>${copy(t.name)} <span class="mono">${esc(t.value)}</span><p>${esc(t.usage)}</p></div>`).join('')}</div>`)
      + (T.shadow ? sec('陰影', `<div class="tiles">${T.shadow.tokens.map((t) => `<div class="tile"><div class="box" style="border-radius:var(--radius-lg);box-shadow:var(--${esc(t.name)})"></div>${copy(t.name)}<p>${esc(t.usage)}</p></div>`).join('')}</div>`) : '')],
    components: ['元件', 'layout-grid', () => {
      const label = { Brand: '品牌', Actions: '操作', Forms: '表單', Data: '資料', Navigation: '導覽', Feedback: '回饋', 'App shell': 'App 外框', Editor: '影片編輯器' };
      const groups = {}; for (const c of C) (groups[c.group] ??= []).push(c);
      jump = () => names.map((g, i) => [label[g] ?? g, 'g' + i]);
      const names = [...Object.keys(label).filter((g) => groups[g]), ...Object.keys(groups).filter((g) => !label[g])];
      return `${head('Components', '元件', `${C.length} 個元件，都是可以操作的即時預覽。`)}<div class="jump"></div>`
        + names.map((g, i) => `<section id="g${i}"><h2>${esc(label[g] ?? g)}</h2>${groups[g].map((c) => `<div class="comp"><h3>${esc(c.name)}</h3><div class="frame"><iframe loading="lazy" title="${esc(c.name)} 預覽" src="components/${esc(c.name)}/preview.html" style="height:${+c.height}px"></iframe></div>${c.guide ? `<div class="guide" data-guide="${esc(c.name)}"></div>` : ''}</div>`).join('')}</section>`).join('');
    }],
    logo: ['Logo', 'badge', () => `${head('Brand', 'Logo', `深色背景用白色或緋紅，淺色背景用深色。請直接使用原檔，不要重畫或改色。點選圖片可以開啟原檔。`)}<section><div class="logos">${['horizontal', 'mark'].flatMap((k) => ['white', 'crimson', 'ink'].map((c) => `<div data-logo="${k}-${c}"></div>`)).join('')}</div></section>`],
    spec: ['完整規格', 'file-text', () => doc('完整規格', '設計系統的詳細規格（英文）。', 'design.md')],
    guide: ['設計指南', 'compass', () => doc('設計指南', '原始設計指南（英文）。部分檔案路徑是舊版的位置。', 'guide.md')],
  };

  const cover = () => { const c = $('.cover'); if (!c) return; const k = c.clientWidth / 960; c.firstChild.style.transform = `scale(${k})`; c.style.height = 288 * k + 'px'; };
  const paint = (f) => { try { f.contentDocument.documentElement.dataset.theme = /^(Logo|SideNav) /.test(f.title) ? 'dark' : theme(); } catch (e) {} };
  const fit = (f) => { try { const r = f.contentDocument.getElementById('root'); if (r) f.style.height = Math.max(parseInt(f.style.height), r.scrollHeight + 40) + 'px'; } catch (e) {} };
  let run = 0, current = 'overview', islands = [];
  async function show(keep) {
    const k = location.hash.slice(1), id = views[k] ? k : 'overview', me = ++run, y = scrollY;
    current = id; chrome();
    document.title = (id === 'overview' ? '' : views[id][0] + ' · ') + '5071 Design System';
    let html; try { html = await views[id][2](); } catch (e) { html = '<h1>內容沒有載入</h1><p class="lead">請重新整理頁面再試一次。</p>'; }
    if (me !== run) return;
    islands.forEach((r) => r.unmount()); islands = []; main.innerHTML = html; cover(); mount();
    main.querySelectorAll('iframe').forEach((f) => f.addEventListener('load', () => { paint(f); setTimeout(() => fit(f), 250); }));
    scrollTo(0, keep ? y : 0);
  }
  // Everything interactive around the content is a component from the system itself
  const GROUPS = [['設計系統', ['overview', 'color', 'type', 'space', 'logo', 'components']], ['文件', ['spec', 'guide']]];
  const wide = matchMedia('(min-width: 861px)');
  let drawer = false;
  function setDrawer(v) { drawer = v; chrome(); main.inert = v; if (!v) setTimeout(() => $('#menu')?.focus()); else setTimeout(() => $('#nav [aria-current]')?.focus()); }
  function Shell() {
    const dark = theme() === 'dark', tone = dark ? 'white' : 'ink';
    const logo = h('a', { href: '#overview', 'aria-label': '5071 Design System 首頁', style: { display: 'inline-block' } }, h(N.Logo, { variant: 'horizontal', tone, height: 26 }));
    const side = h(N.SideNav, {
      id: 'nav', label: '章節', value: current, header: wide.matches && logo, style: { width: '100%' },
      onChange: (k) => { if (drawer) setDrawer(false); },
      items: GROUPS.map(([label, ids]) => ({ label, items: ids.map((value) => ({ value, label: views[value][0], icon: views[value][1], href: '#' + value })) })),
      footer: h(N.Button, { key: theme(), variant: 'secondary', size: 'md', block: true, iconLeft: dark ? 'sun' : 'moon', onClick: toggle }, dark ? '切換為淺色' : '切換為深色'),
    });
    if (wide.matches) return h('div', { className: 'side' }, side);
    return h(React.Fragment, null,
      h('header', { className: 'bar' }, logo, h(N.IconButton, { id: 'menu', key: String(drawer), icon: drawer ? 'x' : 'menu', variant: 'ghost', size: 'lg', 'aria-label': drawer ? '關閉選單' : '開啟選單', 'aria-expanded': drawer, onClick: () => setDrawer(!drawer) })),
      drawer && h('div', { className: 'scrim', onClick: () => setDrawer(false) }),
      drawer && h('div', { className: 'drawer' }, side));
  }
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer) setDrawer(false); });
  wide.addEventListener('change', () => { if (drawer) setDrawer(false); chrome(); });
  function Guide({ name }) {
    const [open, setOpen] = React.useState(false), [html, setHtml] = React.useState('');
    React.useEffect(() => { if (open && !html) text(`components/${name}/README.md`).then((s) => setHtml(md(s)), () => setHtml('<p>說明沒有載入，請重新整理頁面。</p>')); }, [open]);
    return h(React.Fragment, null,
      h(N.Button, { variant: 'ghost', size: 'sm', 'aria-expanded': open, iconRight: open ? 'chevron-up' : 'chevron-down', key: String(open), style: { padding: 0 }, onClick: () => setOpen(!open) }, '使用說明'),
      open && html && h(N.Card, { style: { marginTop: 8 } }, h('div', { className: 'md', lang: 'en', dangerouslySetInnerHTML: { __html: html } })));
  }
  function mount() {
    const put = (el, node) => { const r = ReactDOM.createRoot(el); r.render(node); islands.push(r); };
    const j = main.querySelector('.jump');
    if (j) put(j, jump().map(([label, id]) => { const go = () => document.getElementById(id).scrollIntoView(); return h(N.Tag, { key: id, onClick: go, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } } }, label); }));
    main.querySelectorAll('[data-guide]').forEach((el) => put(el, h(Guide, { name: el.dataset.guide })));
    main.querySelectorAll('[data-logo]').forEach((el) => { const [k, c] = el.dataset.logo.split('-'), f = `logo-${k}-${c}.png`;
      put(el, h(N.Card, { padding: '0', style: { overflow: 'hidden' } },
        h('a', { href: 'assets/logo/' + f, className: c === 'ink' ? 'on-light' : 'on-dark' }, h('img', { src: 'assets/logo/' + f, alt: `5071 ${k === 'mark' ? '方形' : '橫式'} Logo，${{ white: '白色', crimson: '緋紅', ink: '深色' }[c]}` })),
        h('p', { className: 'mono' }, f))); });
  }
  const topRoot = ReactDOM.createRoot($('#top')), toastRoot = ReactDOM.createRoot($('#toast'));
  const chrome = () => topRoot.render(h(Shell, { stamp: {} }));
  function toggle() {
    root.dataset.theme = theme() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('5071-theme', theme()); } catch (e) {}
    chrome(); main.querySelectorAll('iframe').forEach(paint); if (current === 'color') show(true);
  }
  let timer;
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    let ok = true; try { await navigator.clipboard.writeText(b.dataset.copy); } catch (x) { ok = false; }
    toastRoot.render(h(N.Toast, { platform: 'ios', tone: ok ? 'success' : 'danger', message: ok ? '已複製 ' + b.dataset.copy : '無法複製，請手動選取' }));
    clearTimeout(timer); timer = setTimeout(() => toastRoot.render(null), 1800);
  });
  addEventListener('hashchange', () => { if (views[location.hash.slice(1)]) show(); }); addEventListener('resize', cover);
  show();
})();
