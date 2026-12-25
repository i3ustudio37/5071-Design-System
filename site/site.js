(async () => {
  const $ = (s) => document.querySelector(s), root = document.documentElement, main = $('#main');
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = async (p) => { const r = await fetch(p); if (!r.ok) throw new Error(p + ' ' + r.status); return r; };
  const text = async (p) => (await get(p)).text();
  let T, C;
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
  const sec = (title, body, cls = '') => `<section class="${cls}"><h2>${title}</h2>${body}</section>`;

  const colorRow = (t) => { const v = raw(t), s = solve(t); return `<div class="row"><div class="sw" style="background:${esc(s)}"></div>${copy(t.name)}<span class="val mono">${esc(v[0] === '{' ? v.slice(1, -1) + ' · ' + s : v)}</span><p>${esc(t.usage)}</p></div>`; };
  const sizeRow = (t) => `<div class="row">${copy(t.name)}<span class="val mono">${esc(t.value)}</span><div class="bar" style="width:${esc(t.value)}"></div><p>${esc(t.usage)}</p></div>`;
  const rows = (a, f) => `<div class="rows">${a.map(f).join('')}</div>`;
  const doc = async (title, lead, path, cut) => { let s = await text(path); if (cut) s = s.slice(s.indexOf('\n---\n') + 5); return `<h1>${title}</h1><p class="lead">${lead}</p><article class="md" lang="en">${md(s)}</article>`; };

  const views = {
    overview: ['品牌手冊', async () => {
      const s = await text('README.md');
      return `<div class="cover"><iframe src="components/Cover/preview.html" title="5071 Design System 封面" tabindex="-1" scrolling="no"></iframe></div><article class="md" lang="en">${md(s.slice(s.indexOf('\n---\n') + 5))}</article>`;
    }],
    color: ['色彩', () => {
      const ramps = {}, brand = [], editor = [], semantic = [], support = [];
      for (const t of colors) { const m = /^(.+)-(\d+)$/.exec(t.name); if (m) (ramps[m[1]] ??= []).push(t); }
      for (const t of colors) {
        const m = /^(.+)-(\d+)$/.exec(t.name);
        if (m && ramps[m[1]].length > 3) continue;
        (/^brand-/.test(t.name) ? brand : /^(track|timeline|playhead|clip|marker)/.test(t.name) ? editor : m && !/^surface/.test(t.name) ? support : semantic).push(t);
      }
      const label = { n: '中性灰', crimson: '緋紅', slate: '藍灰' };
      const ramp = ([k, a]) => sec(`${label[k] ?? esc(k)}色階`, `<div class="ramp">${a.map((t) => { const v = solve(t); return `<button type="button" data-copy="var(--${esc(t.name)})" title="複製 var(--${esc(t.name)})" style="background:${esc(v)};color:${ink(v)}"><b>${esc(t.name)}</b><span>${esc(v)}</span></button>`; }).join('')}</div>`);
      return `<h1>色彩</h1><p class="lead">點選名稱或色塊可以複製 CSS 變數。目前顯示${theme() === 'dark' ? '深色' : '淺色'}主題的值。</p>`
        + sec('品牌色', rows(brand, colorRow)) + sec('用途色', rows(semantic, colorRow))
        + Object.entries(ramps).filter(([, a]) => a.length > 3).map(ramp).join('')
        + sec('輔助色', rows(support, colorRow)) + sec('影片編輯器', rows(editor, colorRow));
    }],
    type: ['字體', () => `<h1>字體</h1><p class="lead">Saira Condensed 用於標題與大數字，Saira 用於內文與介面，JetBrains Mono 用於數據與標籤。</p>`
      + T.type.groups.map((g) => sec(esc(g.name), rows(g.styles, (s) => `<div class="row"><div><span class="mono">${esc(s.name)}</span><p>${esc([s.fontSize, s.lineHeight, s.fontWeight].join(' / '))}</p><p>${esc(s.usage)}</p></div><div class="sample ${/^(eyebrow|metric-unit)$/.test(s.name) ? 'up' : ''}" style="font-family:var(--font-${esc(s.family || g.family)});font-size:min(${esc(s.fontSize)},14vw);line-height:${esc(s.lineHeight)};font-weight:${esc(s.fontWeight)};letter-spacing:${esc(s.letterSpacing || 'normal')}">${esc(s.sample || 'Start workout. Complete all 8 to finish.')}</div></div>`), 'type')).join('')],
    space: ['間距與形狀', () => `<h1>間距與形狀</h1><p class="lead">以 4px 為基準。點選名稱可以複製 CSS 變數。</p>`
      + sec('間距與尺寸', rows(T.spacing.tokens, sizeRow), 'size')
      + sec('圓角', `<div class="tiles">${T.radius.tokens.map((t) => `<div class="tile"><div class="box" style="border-radius:${esc(t.value)}"></div>${copy(t.name)} <span class="mono">${esc(t.value)}</span><p>${esc(t.usage)}</p></div>`).join('')}</div>`)
      + (T.shadow ? sec('陰影', `<div class="tiles">${T.shadow.tokens.map((t) => `<div class="tile"><div class="box" style="border-radius:var(--radius-lg);box-shadow:var(--${esc(t.name)})"></div>${copy(t.name)}<p>${esc(t.usage)}</p></div>`).join('')}</div>`) : '')],
    components: ['元件', () => {
      const label = { Brand: '品牌', Actions: '操作', Forms: '表單', Data: '資料', Navigation: '導覽', Feedback: '回饋', 'App shell': 'App 外框', Editor: '影片編輯器' };
      const groups = {}; for (const c of C) (groups[c.group] ??= []).push(c);
      const names = [...Object.keys(label).filter((g) => groups[g]), ...Object.keys(groups).filter((g) => !label[g])];
      return `<h1>元件</h1><p class="lead">${C.length} 個元件，都是可以操作的即時預覽。</p><div class="jump">${names.map((g, i) => `<button type="button" data-jump="g${i}">${esc(label[g] ?? g)}</button>`).join('')}</div>`
        + names.map((g, i) => `<section id="g${i}"><h2>${esc(label[g] ?? g)}</h2>${groups[g].map((c) => `<div class="comp"><h3>${esc(c.name)}</h3><div class="frame"><iframe loading="lazy" title="${esc(c.name)} 預覽" src="components/${esc(c.name)}/preview.html" style="height:${+c.height}px"></iframe></div>${c.guide ? `<details data-guide="${esc(c.name)}"><summary>使用說明</summary><div class="md" lang="en"></div></details>` : ''}</div>`).join('')}</section>`).join('');
    }],
    logo: ['Logo', () => `<h1>Logo</h1><p class="lead">深色背景用白色或緋紅，淺色背景用深色。請直接使用原檔，不要重畫或改色。點選圖片可以開啟原檔。</p><section><div class="logos">${['horizontal', 'mark'].flatMap((k) => ['white', 'crimson', 'ink'].map((c) => `<figure><a class="${c === 'ink' ? 'on-light' : 'on-dark'}" href="assets/logo/logo-${k}-${c}.png"><img src="assets/logo/logo-${k}-${c}.png" alt="5071 ${k === 'mark' ? '方形' : '橫式'} Logo，${{ white: '白色', crimson: '緋紅', ink: '深色' }[c]}"></a><figcaption class="mono">logo-${k}-${c}.png</figcaption></figure>`)).join('')}</div></section>`],
    spec: ['完整規格', () => doc('完整規格', '設計系統的詳細規格（英文）。', 'design.md')],
    guide: ['設計指南', () => doc('設計指南', '原始設計指南（英文）。部分檔案路徑是舊版的位置。', 'guide.md')],
  };

  $('#nav').innerHTML = Object.entries(views).map(([k, [n]]) => `<a href="#${k}">${n}</a>`).join('');
  const cover = () => { const c = $('.cover'); if (!c) return; const k = c.clientWidth / 960; c.firstChild.style.transform = `scale(${k})`; c.style.height = 288 * k + 'px'; };
  const paint = (f) => { try { f.contentDocument.documentElement.dataset.theme = f.title.startsWith('Logo ') ? 'dark' : theme(); } catch (e) {} };
  const fit = (f) => { try { const r = f.contentDocument.getElementById('root'); if (r) f.style.height = Math.max(parseInt(f.style.height), r.scrollHeight + 40) + 'px'; } catch (e) {} };
  let run = 0;
  async function show(keep) {
    const k = location.hash.slice(1), id = views[k] ? k : 'overview', me = ++run, y = scrollY;
    document.querySelectorAll('#nav a').forEach((a) => a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    document.title = (id === 'overview' ? '' : views[id][0] + ' · ') + '5071 Design System';
    let html; try { html = await views[id][1](); } catch (e) { html = '<h1>內容沒有載入</h1><p class="lead">請重新整理頁面再試一次。</p>'; }
    if (me !== run) return;
    main.innerHTML = html; cover();
    main.querySelectorAll('iframe').forEach((f) => f.addEventListener('load', () => { paint(f); setTimeout(() => fit(f), 250); }));
    scrollTo(0, keep ? y : 0);
    $('#nav [aria-current]').scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  const chrome = () => { const d = theme() === 'dark'; $('#theme').textContent = d ? '切換為淺色' : '切換為深色'; $('#logo').src = `assets/logo/logo-horizontal-${d ? 'white' : 'ink'}.png`; };
  $('#theme').onclick = () => {
    root.dataset.theme = theme() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('5071-theme', theme()); } catch (e) {}
    chrome(); main.querySelectorAll('iframe').forEach(paint); if (location.hash === '#color') show(true);
  };
  let timer;
  document.addEventListener('click', async (e) => {
    const j = e.target.closest('[data-jump]'); if (j) return document.getElementById(j.dataset.jump).scrollIntoView();
    const b = e.target.closest('[data-copy]'); if (!b) return;
    let ok = true; try { await navigator.clipboard.writeText(b.dataset.copy); } catch (x) { ok = false; }
    $('#toast').textContent = ok ? '已複製 ' + b.dataset.copy : '無法複製，請手動選取：' + b.dataset.copy;
    $('#toast').classList.add('on'); clearTimeout(timer); timer = setTimeout(() => $('#toast').classList.remove('on'), 1800);
  });
  main.addEventListener('toggle', async (e) => {
    const d = e.target, box = d.querySelector?.('.md'); if (!d.open || !d.dataset.guide || box.innerHTML) return;
    try { box.innerHTML = md(await text(`components/${d.dataset.guide}/README.md`)); } catch (x) { box.textContent = '說明沒有載入，請重新整理頁面。'; }
  }, true);
  addEventListener('hashchange', () => { if (views[location.hash.slice(1)]) show(); }); addEventListener('resize', cover);
  chrome(); show();
})();
