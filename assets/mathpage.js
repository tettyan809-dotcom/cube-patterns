(function () {
  'use strict';
  const C = window.Cube, M = window.CubeMath, DATA = window.PATTERN_DATA;
  const $ = s => document.querySelector(s);
  const h = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const k in attrs) { if (k === 'html') e.innerHTML = attrs[k]; else e.setAttribute(k, attrs[k]); }
    for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(k));
    return e;
  };
  const html = s => h('span', { html: s });
  const neg = n => String(n).replace('-', '−');
  const cycText = (cyc, mod) => {
    const moved = cyc.filter(c => c.len > 1 || c.tw);
    if (!moved.length) return '恒等';
    const cnt = {};
    for (const c of moved) {
      const k = c.len > 1 ? `${c.len}-巡回${c.tw ? (mod === 3 ? '（捻+' + c.tw + '）' : '（反）') : ''}` : (mod === 3 ? `捻+${c.tw}` : '反転');
      cnt[k] = (cnt[k] || 0) + 1;
    }
    return Object.entries(cnt).map(([k, n]) => n > 1 ? `${k}×${n}` : k).join('、');
  };

  /* ---------- 実験室 一：単項行列 ---------- */
  function drawMatrix(svg, part, names, kind) {
    const n = names.length, cell = 14, pad = 34;
    svg.innerHTML = '';
    svg.setAttribute('viewBox', `0 0 ${pad + n * cell + 4} ${pad + n * cell + 4}`);
    const el = (t, a, txt) => { const e = C.el(t, a, svg); if (txt != null) e.textContent = txt; return e; };
    names.forEach((nm, i) => {
      el('text', { x: pad - 3, y: pad + i * cell + cell * 0.68, 'text-anchor': 'end', class: 'mat-lab' }, nm);
      el('text', { x: pad + i * cell + cell / 2, y: pad - 4, 'text-anchor': 'start', transform: `rotate(-60 ${pad + i * cell + cell / 2} ${pad - 4})`, class: 'mat-lab' }, nm);
    });
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      el('rect', { x: pad + c * cell, y: pad + r * cell, width: cell, height: cell, class: r === c ? 'mat-cell diag' : 'mat-cell' });
    }
    part.p.forEach((src, dst) => {
      const o = part.o[dst];
      const x = pad + src * cell, y = pad + dst * cell;
      const cls = o === 0 ? 'one' : kind === 'c' ? (o === 1 ? 'w1' : 'w2') : 'neg';
      el('rect', { x: x + 1, y: y + 1, width: cell - 2, height: cell - 2, class: 'mat-on ' + cls });
      el('text', { x: x + cell / 2, y: y + cell * 0.7, 'text-anchor': 'middle', class: 'mat-val ' + cls }, o === 0 ? '1' : kind === 'c' ? (o === 1 ? 'ω' : 'ω²') : '−1');
    });
  }
  function lab1() {
    const sel = $('#lab-select');
    DATA.forEach((d, i) => sel.append(h('option', { value: i }, d.ja + '（' + d.en + '）')));
    const run = () => {
      const d = DATA[+sel.value];
      const A = M.analyze(d.alg), inv = M.invariants(A);
      drawMatrix($('#lab-c'), A.c, M.CORNER_NAMES, 'c');
      drawMatrix($('#lab-e'), A.e, M.EDGE_NAMES, 'e');
      const out = $('#lab-out'); out.innerHTML = '';
      const row = (k, v) => out.append(h('dt', {}, k), h('dd', {}, v));
      row('行列式', `det C = ${neg(inv.detC)}　det E = ${neg(inv.detE)}　（${inv.detC === inv.detE ? '一致：偶奇の不変量' : '不一致'}）`);
      row('跡', `tr C = ${inv.trC}　tr E = ${inv.trE}`);
      row('特性多項式 C', html(inv.polyC));
      row('特性多項式 E', html(inv.polyE));
      row('向きの総和', `Σ捻り = ${inv.sumC} ≡ ${inv.sumC % 3} (mod 3)　Σ反転 = ${inv.sumE} ≡ ${inv.sumE % 2} (mod 2)`);
      row('周期', h('span', {}, h('b', {}, String(inv.matOrder)), `　行列の冪 M^k = I による直接計算。巡回構造からの公式 ${inv.order}、生成データ ${d.order}：${inv.matOrder === inv.order && inv.order === d.order ? '三者一致' : '不一致'}`));
    };
    sel.addEventListener('change', run);
    run();
  }

  /* ---------- 実験室 二：交換子と共役 ---------- */
  function lab2() {
    const out = $('#lab2-out');
    const run = () => {
      out.innerHTML = '';
      const row = (k, v) => out.append(h('dt', {}, k), h('dd', {}, v));
      let a = $('#lab-a').value.trim(), b = $('#lab-b').value.trim();
      try { C.parse(a); C.parse(b); } catch (e) { row('誤り', String(e.message)); return; }
      const ab = C.apply(C.SOLVED, a + ' ' + b), ba = C.apply(C.SOLVED, b + ' ' + a);
      const labels = s => { const A = M.analyze(s); return A.c.p.every((v, i) => v === i) && A.e.p.every((v, i) => v === i) && A.c.o.every(v => !v) && A.e.o.every(v => !v); };
      const comm = M.commutator(a, b);
      const commId = labels(comm);
      row('可換性', commId ? 'A B = B A（[A, B] は単位元。全体回転を同一視）' : 'A B ≠ B A（非可換）');
      const desc = (alg) => {
        const A = M.analyze(alg), inv = M.invariants(A);
        const movedC = inv.cc.filter(c => c.len > 1 || c.tw).reduce((s, c) => s + c.len, 0);
        const movedE = inv.ec.filter(c => c.len > 1 || c.tw).reduce((s, c) => s + c.len, 0);
        return `隅：${cycText(inv.cc, 3)}　辺：${cycText(inv.ec, 2)}　｜　影響を受ける片 隅${movedC}・辺${movedE}　｜　周期 ${inv.matOrder}`;
      };
      row('[A, B]', h('span', {}, h('code', {}, comm), h('br'), desc(comm)));
      const match = DATA.find(d => C.apply(C.SOLVED, comm) === d.state || normalize(C.apply(C.SOLVED, comm)) === normalize(d.state));
      if (match) row('一致する型', `${match.ja}（全体回転を同一視）`);
      const conj = [a, b, C.invert(a)].filter(Boolean).join(' ');
      row('A B A⁻¹', h('span', {}, h('code', {}, conj), h('br'), '54 片の置換：' + stickerType(conj)));
      row('B', '54 片の置換：' + stickerType(b) + (stickerType(b) === stickerType(conj) ? '　— 共役 A B A⁻¹ と一致（相似な行列が同じ固有値を持つことに対応）' : '　— 不一致'));
    };
    $('#lab-run').addEventListener('click', run);
    for (const id of ['#lab-a', '#lab-b']) $(id).addEventListener('keydown', e => { if (e.key === 'Enter') run(); });
    run();
  }
  /* 54 次の置換行列としての巡回型（中心を含む。共役で不変） */
  function stickerType(alg) {
    const L = Array.from({ length: 54 }, (_, i) => String.fromCharCode(0x4e00 + i)).join('');
    const st = C.apply(L, alg);
    const p = [...st].map(ch => ch.charCodeAt(0) - 0x4e00);
    const seen = new Set(), cnt = {};
    for (let i = 0; i < 54; i++) {
      if (seen.has(i)) continue;
      let n = 0, j = i;
      do { seen.add(j); j = p[j]; n++; } while (j !== i);
      cnt[n] = (cnt[n] || 0) + 1;
    }
    return Object.keys(cnt).sort((x, y) => y - x).map(k => k === '1' ? `不動×${cnt[k]}` : `${k}-巡回×${cnt[k]}`).join('、');
  }
  function normalize(state) {
    for (const r of M.ROTS) {
      const s = r ? C.apply(state, r) : state;
      if ([4, 13, 22, 31, 40, 49].map(i => s[i]).join('') === 'URFDLB') return s;
    }
    return state;
  }

  /* ---------- 対称表 ---------- */
  function symTable() {
    const tb = $('#sym-table tbody');
    DATA.forEach(d => {
      const st = M.stabilizer(d.state);
      tb.append(h('tr', {}, h('td', {}, h('a', { href: '#p-' + d.key }, d.ja)), h('td', { class: 'r strong' }, String(st.length)), h('td', { class: 'r' }, String(24 / st.length)), h('td', { class: 'small' }, st.join('、'))));
    });
  }

  /* ---------- 各型の諸元へ数理の行を加える ---------- */
  function perPattern() {
    DATA.forEach(d => {
      const dl = document.querySelector('#p-' + d.key + ' .specs');
      if (!dl) return;
      const A = M.analyze(d.alg), inv = M.invariants(A);
      const st = M.stabilizer(d.state);
      const add = (k, v) => dl.append(h('dt', {}, k), h('dd', {}, v));
      add('行列表示', html(`det C = ${neg(inv.detC)}、det E = ${neg(inv.detE)}　tr C = ${inv.trC}、tr E = ${inv.trE}　<a href="#m3">→第三段</a>`));
      add('特性多項式', html(`隅 ${inv.polyC}<br>辺 ${inv.polyE}`));
      add('回転対称', html(`|Stab| = ${st.length}、軌道 ${24 / st.length}　<a href="#m9">→第九段</a>`));
    });
  }

  lab1();
  lab2();
  symTable();
  perPattern();
})();
