/* 3×3×3 立方体の小片位置模型と描画器。
 * 状態は Kociemba の facelet 順（U R F D L B、各面 9 片）による 54 文字列。
 * 座標系：x 右、y 上、z 前。tools/cube.py と同一の定義。 */
(function () {
  'use strict';
  const FACES = 'URFDLB';
  const NORMAL = { U: [0, 1, 0], R: [1, 0, 0], F: [0, 0, 1], D: [0, -1, 0], L: [-1, 0, 0], B: [0, 0, -1] };
  function faceletPos(f, r, c) {
    switch (f) {
      case 'U': return [-1 + c, 1, -1 + r];
      case 'R': return [1, 1 - r, 1 - c];
      case 'F': return [-1 + c, 1 - r, 1];
      case 'D': return [-1 + c, -1, 1 - r];
      case 'L': return [-1, 1 - r, -1 + c];
      case 'B': return [1 - c, 1 - r, -1];
    }
  }
  const SLOTS = [];
  for (const f of FACES) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) SLOTS.push({ p: faceletPos(f, r, c), n: NORMAL[f], face: f });
  const key = (p, n) => p.join(',') + '|' + n.join(',');
  const INDEX = new Map(SLOTS.map((s, i) => [key(s.p, s.n), i]));

  function rot(v, axis, q) {
    let [x, y, z] = v;
    q = ((q % 4) + 4) % 4;
    for (let i = 0; i < q; i++) {
      if (axis === 0) [y, z] = [-z, y];
      else if (axis === 1) [z, x] = [-x, z];
      else [x, y] = [-y, x];
    }
    return [x, y, z];
  }
  const ALL = [-1, 0, 1];
  const BASE = {
    R: [0, [1], -1], L: [0, [-1], 1], M: [0, [0], 1],
    U: [1, [1], -1], D: [1, [-1], 1], E: [1, [0], 1],
    F: [2, [1], -1], B: [2, [-1], 1], S: [2, [0], -1],
    x: [0, ALL, -1], y: [1, ALL, -1], z: [2, ALL, -1],
    r: [0, [0, 1], -1], l: [0, [-1, 0], 1], u: [1, [0, 1], -1], d: [1, [-1, 0], 1], f: [2, [0, 1], -1], b: [2, [-1, 0], 1]
  };
  const permCache = new Map();
  function movePerm(name, n) {
    const k = name + n;
    if (permCache.has(k)) return permCache.get(k);
    const [axis, layers, q] = BASE[name];
    const perm = new Array(54);
    SLOTS.forEach((s, i) => {
      let dst = i;
      if (layers.includes(s.p[axis])) dst = INDEX.get(key(rot(s.p, axis, q * n), rot(s.n, axis, q * n)));
      perm[dst] = i;
    });
    permCache.set(k, perm);
    return perm;
  }
  const TOKEN = /^([URFDLBMESxyzrlufdb])(w?)(2|')?$/;
  function parse(alg) {
    if (!alg) return [];
    return alg.replace(/’/g, "'").trim().split(/\s+/).filter(Boolean).map(t => {
      const m = TOKEN.exec(t);
      if (!m) throw new Error('記号不正: ' + t);
      let f = m[1];
      if (m[2]) f = f.toLowerCase();
      return { f, n: m[3] === '2' ? 2 : m[3] === "'" ? 3 : 1, token: t };
    });
  }
  const SOLVED = FACES.split('').map(f => f.repeat(9)).join('');
  function applyMoves(state, moves) {
    let s = state.split('');
    for (const m of moves) {
      const p = movePerm(m.f, m.n);
      s = p.map(i => s[i]);
    }
    return s.join('');
  }
  function apply(state, alg) { return applyMoves(state, parse(alg)); }
  function invert(alg) {
    return parse(alg).reverse().map(m => m.f + (m.n === 1 ? "'" : m.n === 2 ? '2' : '')).join(' ');
  }
  function metrics(alg) {
    const mv = parse(alg);
    return { htm: mv.length, qtm: mv.reduce((a, m) => a + (m.n === 2 ? 2 : 1), 0) };
  }

  /* ---------- 描画 ---------- */
  const COLORS = { U: '#f3efe6', R: '#b0281f', F: '#1d7f49', D: '#e9b92b', L: '#d9661c', B: '#22489b' };
  const SVGNS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    const e = document.createElementNS(SVGNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function view(yaw, pitch) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    return function (v) {
      // 鉛直軸回り yaw、続いて水平軸回り pitch
      const x1 = cy * v[0] + sy * v[2], z1 = -sy * v[0] + cy * v[2], y1 = v[1];
      const y2 = cp * y1 - sp * z1, z2 = sp * y1 + cp * z1;
      return [x1, y2, z2];
    };
  }
  function axesOf(n) {
    if (n[0]) return [[0, 1, 0], [0, 0, 1]];
    if (n[1]) return [[1, 0, 0], [0, 0, 1]];
    return [[1, 0, 0], [0, 1, 0]];
  }
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

  /* 立体図：state を yaw/pitch の視点から描く */
  function drawCube(svg, state, opt) {
    opt = opt || {};
    const yaw = opt.yaw ?? -0.62, pitch = opt.pitch ?? 0.52, scale = opt.scale ?? 30;
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '-105 -105 210 210');
    const T = view(yaw, pitch);
    const polys = [];
    // 本体（黒）
    for (const f of FACES) {
      const n = NORMAL[f];
      const tn = T(n);
      if (tn[2] <= 0.001) continue;
      const [u, v] = axesOf(n);
      const c = n.map(x => x * 1.5);
      const pts = [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]].map(([a, b]) => T(add(add(c, u, a), v, b)));
      polys.push({ z: -10, pts, fill: '#0b0a09', stroke: '#0b0a09' });
    }
    SLOTS.forEach((s, i) => {
      const tn = T(s.n);
      if (tn[2] <= 0.001) return;
      const [u, v] = axesOf(s.n);
      const c = add(s.p, s.n, 0.5);
      const h = 0.43;
      const pts = [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => T(add(add(c, u, a), v, b)));
      const shade = 0.72 + 0.28 * tn[2];
      polys.push({ z: tn[2], pts, fill: COLORS[state[i]], shade, idx: i });
    });
    for (const p of polys) {
      const d = p.pts.map(q => (q[0] * scale).toFixed(2) + ',' + (-q[1] * scale).toFixed(2)).join(' ');
      const e = el('polygon', { points: d, fill: p.fill }, svg);
      if (p.shade !== undefined) {
        e.setAttribute('stroke', '#0b0a09');
        e.setAttribute('stroke-width', '0.6');
        e.setAttribute('stroke-linejoin', 'round');
        if (p.shade < 0.999) el('polygon', { points: d, fill: '#000', opacity: (1 - p.shade).toFixed(3), 'pointer-events': 'none' }, svg);
      }
    }
    return svg;
  }

  /* 展開図：十字型（U の下に L F R B、その下に D） */
  function drawNet(svg, state, opt) {
    opt = opt || {};
    const s = opt.cell ?? 10, g = opt.gap ?? 3;
    svg.innerHTML = '';
    const W = 12 * s + 3 * g + 2, H = 9 * s + 2 * g + 2;
    svg.setAttribute('viewBox', `-1 -1 ${W} ${H}`);
    const origin = { U: [1, 0], L: [0, 1], F: [1, 1], R: [2, 1], B: [3, 1], D: [1, 2] };
    for (const f of FACES) {
      const [ox, oy] = origin[f];
      const fi = FACES.indexOf(f);
      const bx = ox * (3 * s + g), by = oy * (3 * s + g);
      el('rect', { x: bx - 0.6, y: by - 0.6, width: 3 * s + 1.2, height: 3 * s + 1.2, fill: '#0b0a09' }, svg);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        el('rect', { x: bx + c * s + 0.5, y: by + r * s + 0.5, width: s - 1, height: s - 1, rx: 0.8, fill: COLORS[state[fi * 9 + r * 3 + c]] }, svg);
      }
      if (opt.labels !== false) {
        const t = el('text', { x: bx + 1.5 * s, y: by - 1.2, 'text-anchor': 'middle', 'font-size': 3.6, class: 'net-label' }, svg);
        t.textContent = f;
      }
    }
    return svg;
  }

  /* 部品移動図：隅・辺の位置を立体の頂点・辺中点として投影し、移動を弧で示す */
  const NAME_VEC = { U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0] };
  function posOf(name) { return name.split('').reduce((a, ch) => add(a, NAME_VEC[ch]), [0, 0, 0]); }
  const norm3 = v => { const l = Math.hypot(...v); return l ? v.map(x => x / l) : v; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function drawMoves(svg, moves, opt) {
    opt = opt || {};
    const yaw = opt.yaw ?? -0.62, pitch = opt.pitch ?? 0.45, scale = 46;
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '-118 -118 236 236');
    const T = view(yaw, pitch);
    const P = v => { const t = T(v); return [t[0] * scale, -t[1] * scale, t[2]]; };
    const defs = el('defs', {}, svg);
    for (const [id, col] of [['ac', 'var(--corner)'], ['ae', 'var(--edge)']]) {
      const m = el('marker', { id: id + opt.uid, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' }, defs);
      el('path', { d: 'M0,0 L10,5 L0,10 z', fill: col }, m);
    }
    // 枠
    const V = [];
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) V.push([x, y, z]);
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
      const d = V[i].reduce((a, x, k) => a + (x !== V[j][k]), 0);
      if (d !== 1) continue;
      const a = P(V[i]), b = P(V[j]);
      const back = (a[2] + b[2]) / 2 < -0.2;
      el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: back ? 'frame back' : 'frame' }, svg);
    }
    // 位置点
    const cornerNames = ['UBL', 'UBR', 'UFL', 'UFR', 'DBL', 'DBR', 'DFL', 'DFR'];
    const edgeNames = ['UB', 'UL', 'UR', 'UF', 'FL', 'FR', 'BL', 'BR', 'DB', 'DL', 'DR', 'DF'];
    const moved = new Set();
    for (const kind of ['corners', 'edges']) for (const [a, b] of moves[kind]) { moved.add(a); moved.add(b); }
    for (const nm of cornerNames.concat(edgeNames)) {
      const p = P(posOf(nm));
      const isC = nm.length === 3;
      el('circle', { cx: p[0], cy: p[1], r: isC ? 3.2 : 2.6, class: (isC ? 'pt-c' : 'pt-e') + (moved.has(nm) ? ' on' : '') + (p[2] < -0.2 ? ' back' : '') }, svg);
      if (opt.labels && moved.has(nm)) {
        const off = norm3(posOf(nm));
        const q = P(add(posOf(nm), off, 0.32));
        const t = el('text', { x: q[0], y: q[1] + 2.2, 'text-anchor': 'middle', class: 'pt-label' }, svg);
        t.textContent = nm;
      }
    }
    // 弧
    const eye = [0, 0, 1];
    for (const kind of ['corners', 'edges']) {
      const isC = kind === 'corners';
      for (const [src, dst, o] of moves[kind]) {
        const a3 = posOf(src), b3 = posOf(dst);
        if (src === dst) {
          if (!o) continue;
          const p = P(a3);
          el('circle', { cx: p[0], cy: p[1], r: 7.5, class: isC ? 'twist-c' : 'twist-e' }, svg);
          const t = el('text', { x: p[0] + 9, y: p[1] - 7, class: isC ? 'twist-t c' : 'twist-t e' }, svg);
          t.textContent = isC ? (o === 1 ? '+1' : '+2') : '反';
          continue;
        }
        const mid = a3.map((x, k) => (x + b3[k]) / 2);
        const dir = b3.map((x, k) => x - a3[k]);
        let perp = cross(dir, posOf(src).map((x, k) => x + b3[k] * 0.37 + 0.11 * (k + 1)));
        perp = norm3(perp);
        const ml = Math.hypot(...mid);
        let ctrl = ml > 0.3 ? add(mid, norm3(mid), 0.42) : add(mid, perp, 0.55);
        ctrl = add(ctrl, norm3(cross(dir, eye)), 0.12);
        const A = P(a3), B = P(b3), C = P(ctrl);
        // 端点を点の外へ寄せる
        const shrink = (p, q, r) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1; return [p[0] + dx / l * r, p[1] + dy / l * r]; };
        const A2 = shrink(A, C, 5), B2 = shrink(B, C, 6);
        const back = (A[2] + B[2] + C[2]) / 3 < -0.35;
        el('path', { d: `M${A2[0].toFixed(1)},${A2[1].toFixed(1)} Q${C[0].toFixed(1)},${C[1].toFixed(1)} ${B2[0].toFixed(1)},${B2[1].toFixed(1)}`, class: (isC ? 'arc-c' : 'arc-e') + (back ? ' back' : ''), 'marker-end': `url(#${isC ? 'ac' : 'ae'}${opt.uid})` }, svg);
      }
    }
    return svg;
  }

  /* 指で回せる立体図 */
  function makeDraggable(svg, redraw, init) {
    const st = { yaw: init.yaw, pitch: init.pitch };
    let drag = null;
    svg.style.touchAction = 'none';
    svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, yaw: st.yaw, pitch: st.pitch }; svg.setPointerCapture(e.pointerId); svg.classList.add('dragging'); });
    svg.addEventListener('pointermove', e => {
      if (!drag) return;
      st.yaw = drag.yaw + (e.clientX - drag.x) * 0.012;
      st.pitch = Math.max(-1.45, Math.min(1.45, drag.pitch + (e.clientY - drag.y) * 0.012));
      redraw(st);
    });
    const end = () => { drag = null; svg.classList.remove('dragging'); };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
    svg.addEventListener('dblclick', () => { st.yaw = init.yaw; st.pitch = init.pitch; redraw(st); });
    redraw(st);
    return st;
  }

  window.Cube = { SLOTS, FACES, SOLVED, COLORS, parse, apply, applyMoves, invert, metrics, drawCube, drawNet, drawMoves, makeDraggable, el };
})();
