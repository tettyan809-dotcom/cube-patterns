(function () {
  'use strict';
  const C = window.Cube, DATA = window.PATTERN_DATA, TEXT = window.PATTERN_TEXT;
  const $ = (s, r = document) => r.querySelector(s);
  const h = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(k));
    return e;
  };
  const svg = (cls) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); if (cls) s.setAttribute('class', cls); return s; };
  const KAN = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const kan = n => n <= 10 ? KAN[n] : n < 20 ? '十' + KAN[n - 10] : KAN[Math.floor(n / 10)] + '十' + (n % 10 ? KAN[n % 10] : '');
  const FRONT = { yaw: -0.62, pitch: 0.52 }, BACK = { yaw: Math.PI - 0.62, pitch: -0.52 };

  /* 全体回転を同一視した比較 */
  const ROTS = [];
  { const seen = new Set();
    for (const a of ['', 'x', 'x2', "x'", 'z', "z'"]) for (const b of ['', 'y', 'y2', "y'"]) {
      const r = [a, b].filter(Boolean).join(' ');
      const k = C.apply(C.SOLVED, r);
      const c = [4, 13, 22, 31, 40, 49].map(i => k[i]).join('');
      if (!seen.has(c)) { seen.add(c); ROTS.push(r); }
    } }
  function normalize(state) {
    for (const r of ROTS) {
      const s = r ? C.apply(state, r) : state;
      if ([4, 13, 22, 31, 40, 49].map(i => s[i]).join('') === 'URFDLB') return s;
    }
    return state;
  }
  const byJa = Object.fromEntries(DATA.map(d => [d.ja, d.alg]));
  /* 記述的表記（×反復、·、→、型名）を機械可読の手順へ展開する */
  function expand(text) {
    let s = text.replace(/′/g, "'").replace(/·/g, ' ').replace(/→/g, ' ');
    for (const ja of Object.keys(byJa).sort((a, b) => b.length - a.length)) s = s.split(ja).join(' ' + byJa[ja] + ' ');
    let prev;
    do {
      prev = s;
      s = s.replace(/[\(\[]([^\(\)\[\]]*)[\)\]]\s*×\s*(\d+)/g, (_, body, n) => (' ' + body + ' ').repeat(+n));
      s = s.replace(/[\(\)]/g, ' ');
    } while (s !== prev);
    return s.replace(/\s+/g, ' ').trim();
  }

  function cycleText(cycles, mod, unit) {
    const counts = {}; const lone = []; let fixed = 0;
    for (const [len, tw] of cycles) {
      if (len === 1) { if (tw) lone.push(tw); else fixed++; continue; }
      counts[len] = (counts[len] || 0) + 1;
    }
    const total = mod === 3 ? 8 : 12;
    fixed += total - cycles.reduce((a, [l]) => a + l, 0);
    const parts = Object.keys(counts).sort((a, b) => b - a).map(l => `${l}-巡回×${counts[l]}`);
    if (lone.length) parts.push(mod === 3 ? `その場の捻り×${lone.length}（${lone.map(t => '+' + t).join('、')}）` : `その場の反転×${lone.length}`);
    if (fixed) parts.push(`不動×${fixed}`);
    return parts.join('、');
  }
  const sign = cycles => cycles.reduce((a, [l]) => a * ((l - 1) % 2 ? -1 : 1), 1);
  const lcm = (a, b) => { const g = (x, y) => y ? g(y, x % y) : x; return a / g(a, b) * b; };

  /* ---------- 記法の図 ---------- */
  function buildNotation() {
    const grid = $('#notation-grid');
    const groups = [
      ['面回転', ['U', 'D', 'R', 'L', 'F', 'B']],
      ['中層回転', ['M', 'E', 'S']],
      ['全体回転', ['x', 'y', 'z']]
    ];
    const desc = {
      U: '上面を上方から見て時計回りに90°', D: '下面を下方から見て時計回りに90°', R: '右面を右方から見て時計回りに90°', L: '左面を左方から見て時計回りに90°', F: '前面を前方から見て時計回りに90°', B: '後面を後方から見て時計回りに90°',
      M: 'L と R の間の層を L の向きに90°', E: 'U と D の間の層を D の向きに90°', S: 'F と B の間の層を F の向きに90°',
      x: '立体全体を R の向きに90°', y: '立体全体を U の向きに90°', z: '立体全体を F の向きに90°'
    };
    for (const [title, ms] of groups) {
      const sec = h('div', { class: 'notation-group' }, h('h4', {}, title));
      const row = h('div', { class: 'notation-row' });
      for (const m of ms) {
        const s = svg('mini');
        C.drawCube(s, C.apply(C.SOLVED, m), m === 'D' || m === 'L' || m === 'B' ? { yaw: Math.PI - 0.62, pitch: -0.52 } : FRONT);
        row.append(h('figure', { class: 'notation-item' }, s, h('figcaption', {}, h('b', {}, m), h('span', {}, desc[m]))));
      }
      sec.append(row);
      grid.append(sec);
    }
  }

  /* ---------- 総覧表 ---------- */
  function statusOf(d) {
    if (d.key === 'superflip') return { best: 20, label: '最適（文献）', cls: 'opt' };
    if (d.opt_htm) return { best: d.opt_htm, label: '最適（本稿で証明）', cls: 'opt' };
    return { best: d.best_htm, label: `${d.lb_htm} ≤ 最短 ≤ ${d.best_htm}`, cls: 'bound' };
  }
  function buildTable() {
    const tb = $('#summary tbody');
    DATA.forEach((d, i) => {
      const st = statusOf(d);
      const ord = d.order;
      tb.append(h('tr', {},
        h('td', { class: 'num' }, kan(i + 1)),
        h('td', {}, h('a', { href: '#p-' + d.key }, d.ja), h('span', { class: 'en' }, d.en)),
        h('td', { class: 'r' }, String(d.htm)),
        h('td', { class: 'r strong' }, String(st.best)),
        h('td', { class: st.cls }, st.label),
        h('td', { class: 'r' }, d.stm_opt ? String(d.stm_opt) : `≥ ${d.stm_lb}`),
        h('td', { class: 'r' }, String(ord))
      ));
    });
  }

  /* ---------- 逐次再生器 ---------- */
  function player(seqs, target) {
    const wrap = h('div', { class: 'player' });
    const sel = h('select', { 'aria-label': '手順の選択' });
    seqs.forEach((s, i) => sel.append(h('option', { value: i }, s.label)));
    const cube = svg('cube play');
    const tokens = h('div', { class: 'tokens' });
    const range = h('input', { type: 'range', min: 0, max: 1, value: 0, step: 1, 'aria-label': '手数' });
    const count = h('span', { class: 'count' });
    const btnPrev = h('button', { type: 'button', title: '一手戻す' }, '◀');
    const btnPlay = h('button', { type: 'button', title: '再生' }, '▶︎ 再生');
    const btnNext = h('button', { type: 'button', title: '一手進める' }, '▶');
    const verdict = h('div', { class: 'verdict' });
    wrap.append(h('div', { class: 'player-head' }, h('span', { class: 'label' }, '逐次再生'), sel),
      h('div', { class: 'player-body' }, cube, h('div', { class: 'player-side' }, tokens, h('div', { class: 'controls' }, btnPrev, btnPlay, btnNext, range, count), verdict)));
    let moves = [], states = [], k = 0, timer = null, viewSt = { ...FRONT };
    const draw = () => C.drawCube(cube, states[k], viewSt);
    C.makeDraggable(cube, st => { viewSt = st; if (states.length) draw(); }, FRONT);
    function load(i) {
      stop();
      const text = seqs[i].alg;
      moves = C.parse(text);
      states = [C.SOLVED];
      for (const m of moves) states.push(C.applyMoves(states[states.length - 1], [m]));
      tokens.innerHTML = '';
      moves.forEach((m, j) => {
        const t = h('span', { class: 'tok' + (/[xyz]/.test(m.f) ? ' rot' : '') }, m.token);
        t.addEventListener('click', () => set(j + 1));
        tokens.append(t);
      });
      range.max = moves.length;
      const ok = normalize(states[states.length - 1]) === normalize(target);
      const met = moves.filter(m => !/[xyz]/.test(m.f)).length;
      verdict.innerHTML = '';
      verdict.append(h('span', { class: ok ? 'ok' : 'ng' }, ok ? '終局は本型に一致（全体回転を同一視）' : '不一致'), h('span', { class: 'muted' }, `　回転操作 ${met} 手`));
      set(0);
    }
    function set(j) {
      k = Math.max(0, Math.min(moves.length, j));
      range.value = k;
      count.textContent = `${k} / ${moves.length}`;
      [...tokens.children].forEach((t, i) => { t.classList.toggle('done', i < k); t.classList.toggle('cur', i === k - 1); });
      draw();
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; btnPlay.textContent = '▶︎ 再生'; } }
    btnPlay.addEventListener('click', () => {
      if (timer) return stop();
      if (k >= moves.length) set(0);
      btnPlay.textContent = '■ 停止';
      timer = setInterval(() => { if (k >= moves.length) return stop(); set(k + 1); }, 520);
    });
    btnPrev.addEventListener('click', () => { stop(); set(k - 1); });
    btnNext.addEventListener('click', () => { stop(); set(k + 1); });
    range.addEventListener('input', () => { stop(); set(+range.value); });
    sel.addEventListener('change', () => load(+sel.value));
    load(0);
    return wrap;
  }

  /* ---------- 各型 ---------- */
  function buildPatterns() {
    const root = $('#patterns');
    DATA.forEach((d, i) => {
      const t = TEXT[d.key];
      const st = statusOf(d);
      const sec = h('section', { class: 'pattern', id: 'p-' + d.key });
      sec.append(h('header', { class: 'p-head' },
        h('span', { class: 'p-num' }, '第' + kan(i + 1) + '型'),
        h('h3', {}, d.ja), h('span', { class: 'p-en' }, d.en)));

      // 図版
      const front = svg('cube'), back = svg('cube'), net = svg('net'), mv = svg('moves');
      C.makeDraggable(front, v => C.drawCube(front, d.state, v), FRONT);
      C.drawCube(back, d.state, BACK);
      C.drawNet(net, d.state);
      C.makeDraggable(mv, v => C.drawMoves(mv, d.moves, { ...v, uid: d.key, labels: true }), { yaw: -0.62, pitch: 0.45 });
      sec.append(h('div', { class: 'plates' },
        h('figure', { class: 'plate' }, front, h('figcaption', {}, '図一　正面上方（U・F・R）', h('small', {}, '牽引で回転、二度押しで復帰'))),
        h('figure', { class: 'plate' }, back, h('figcaption', {}, '図二　背面下方（D・B・L）')),
        h('figure', { class: 'plate wide' }, net, h('figcaption', {}, '図三　展開図')),
        h('figure', { class: 'plate moves-plate' }, mv, h('figcaption', {}, '図四　部品移動', h('small', {}, '金：隅　青灰：辺　弧は移動の向き')))
      ));

      // 諸元
      const cc = d.corner_cycles, ec = d.edge_cycles;
      const csign = sign(cc), esign = sign(ec);
      const dl = h('dl', { class: 'specs' });
      const row = (k, v) => dl.append(h('dt', {}, k), h('dd', {}, v));
      row('古典手順', h('code', {}, d.alg));
      row('手数', `HTM ${d.htm}　QTM ${d.qtm}`);
      row('最短（HTM）', h('span', {}, h('b', {}, String(st.best)), '　', h('span', { class: st.cls }, st.label)));
      row('最短（STM）', d.stm_opt ? h('span', {}, h('b', {}, String(d.stm_opt)), '　最適（全体回転を同一視）') : `${d.stm_lb} 以上`);
      row('周期', `${d.order}（同一手順を ${d.order} 回施して恒等）`);
      row('隅片', cycleText(cc, 3));
      row('辺片', cycleText(ec, 2));
      row('置換の偶奇', `隅 ${csign > 0 ? '偶' : '奇'}・辺 ${esign > 0 ? '偶' : '奇'}（一致）`);
      sec.append(dl);

      // 論述
      const body = h('div', { class: 'prose' });
      body.append(h('h4', {}, '外観'), h('p', {}, t.view));
      body.append(h('h4', {}, '立体的考察'));
      t.solid.forEach(p => body.append(h('p', {}, p)));

      body.append(h('h4', {}, '最短経路'));
      let sp;
      if (d.key === 'superflip') {
        sp = `面回転計量における最短は20手（Reid, 1995）。本稿の双方向全探索は12手以下の解の不在を確認するに留まる（下界13）。二段階法による探索も20手を返した。`;
      } else if (d.opt_htm) {
        sp = `面回転計量における最短は ${d.opt_htm} 手。12手以下のすべての手順を網羅する双方向全探索により、これより短い手順が存在しないことを確認した。最適解の一例：`;
      } else {
        sp = `12手以下の全手順を網羅する双方向全探索により、本型には12手以下の手順が存在しないことを確認した（下界13）。既知の最良は ${d.best_htm} 手であり、最短はこの間にある。最良手順：`;
      }
      const pp = h('p', {}, sp);
      if (d.key !== 'superflip') pp.append(h('code', {}, d.opt_seq || d.best_seq));
      body.append(pp);
      if (d.two_phase && d.two_phase_htm !== d.htm) body.append(h('p', {}, `二段階法による探索では ${d.two_phase_htm} 手の解 `, h('code', {}, d.two_phase), ` を得た（古典手順 ${d.htm} 手）。`));
      body.append(h('p', {}, d.stm_opt
        ? h('span', {}, `スライス回転計量（中層回転を一手と数え、全体回転を同一視）では ${d.stm_opt} 手が最短（8手以下を網羅）：`, h('code', {}, d.stm_seq))
        : `スライス回転計量では8手以下の解は存在しない（下界9）。`));

      body.append(h('h4', {}, '簡易経路'));
      const ol = h('ol', { class: 'easy' });
      const seqs = [];
      t.easy.forEach(([label, note]) => {
        ol.append(h('li', {}, h('code', {}, label), h('p', {}, note)));
        seqs.push({ label: '簡易：' + label.replace(/\s+/g, ' ').slice(0, 40), alg: expand(label) });
      });
      body.append(ol);
      sec.append(body);

      // 再生器
      const list = [{ label: '古典手順（' + d.htm + '手）', alg: d.alg }];
      const bestSeq = d.opt_seq || d.best_seq;
      if (bestSeq && bestSeq !== d.alg) list.push({ label: '最良手順（' + C.parse(bestSeq).length + '手）', alg: bestSeq });
      if (d.stm_seq) list.push({ label: 'STM 最短（' + d.stm_opt + '手）', alg: d.stm_seq });
      for (const s of seqs) if (!list.some(x => x.alg === s.alg)) list.push(s);
      sec.append(player(list, d.state));
      root.append(sec);
    });
  }

  function buildToc() {
    const toc = $('#toc-patterns');
    DATA.forEach((d, i) => toc.append(h('li', {}, h('a', { href: '#p-' + d.key }, h('span', {}, kan(i + 1)), d.ja))));
  }

  /* 自己検証：data.js の状態と本模型の計算が一致すること */
  function selfCheck() {
    const bad = DATA.filter(d => C.apply(C.SOLVED, d.alg) !== d.state);
    const el = $('#selfcheck');
    if (el) el.textContent = bad.length ? `検証失敗：${bad.map(d => d.ja).join('、')}` : `全${DATA.length}型について、頁内模型の計算結果が生成データと一致することを読み込み時に確認済み。`;
  }

  buildNotation();
  buildTable();
  buildToc();
  buildPatterns();
  selfCheck();
  window.__expand = expand; window.__normalize = normalize;
})();
