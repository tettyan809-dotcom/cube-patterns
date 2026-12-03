/* 数学的対応のための計算器。
 * 手順を cubie 表現（隅・辺の置換と向き）に写し、単項行列・行列式・特性多項式・周期・回転対称を求める。
 * 向きは Kociemba の定義（U/D の色を基準、なければ F/B）に従う。tools/analyze.py と同一の規則。 */
(function () {
  'use strict';
  const C = window.Cube;
  const S = C.SLOTS;
  const ORDER = 'UDFBRL';
  const nameOf = slots => [...new Set(slots.map(i => C.FACES[Math.floor(i / 9)]))].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).join('');
  // 位置ごとに片を束ねる
  const groups = new Map();
  S.forEach((s, i) => { const k = s.p.join(','); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(i); });
  const CORNER_NAMES = ['UBL', 'UBR', 'UFL', 'UFR', 'DBL', 'DBR', 'DFL', 'DFR'];
  const EDGE_NAMES = ['UB', 'UL', 'UR', 'UF', 'FL', 'FR', 'BL', 'BR', 'DB', 'DL', 'DR', 'DF'];
  const all = [...groups.values()];
  const byName = Object.fromEntries(all.map(g => [nameOf(g), g]));
  const CORNERS = CORNER_NAMES.map(n => byName[n]);
  const EDGES = EDGE_NAMES.map(n => byName[n]);
  const ref = slots => slots.find(i => S[i].n[1] !== 0) ?? slots.find(i => S[i].n[2] !== 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

  /* 標識付きの立体に手順を施し、各位置に来た片（src）と向き（o）を読む */
  const LABELS = Array.from({ length: 54 }, (_, i) => String.fromCharCode(0x4e00 + i)).join('');
  function analyze(alg) {
    let st = C.apply(LABELS, alg);
    // 中層回転・全体回転で中心が動いた場合は、全体回転により中心を定位置へ戻してから読む
    const CEN = [4, 13, 22, 31, 40, 49];
    for (const r of ROTS) {
      const t = r ? C.apply(st, r) : st;
      if (CEN.every(i => t.charCodeAt(i) - 0x4e00 === i)) { st = t; break; }
    }
    const lab = [...st].map(ch => ch.charCodeAt(0) - 0x4e00);
    const read = (pieces, mod) => {
      const p = [], o = [];
      pieces.forEach((d, di) => {
        const srcs = new Set(d.map(i => lab[i]));
        const si = pieces.findIndex(q => q.length === srcs.size && q.every(x => srcs.has(x)));
        p.push(si);
        const rs = ref(pieces[si]);
        const dstSlot = d.find(i => lab[i] === rs);
        const rd = ref(d);
        let v = 0;
        if (dstSlot !== rd) {
          if (mod === 2) v = 1;
          else {
            const pos = S[d[0]].p, cx = cross(S[rd].n, S[dstSlot].n);
            v = (cx[0] * pos[0] + cx[1] * pos[1] + cx[2] * pos[2]) < 0 ? 1 : 2;
          }
        }
        o.push(v);
      });
      return { p, o };
    };
    return { c: read(CORNERS, 3), e: read(EDGES, 2) };
  }

  /* 巡回分解：各巡回の長さと正味の向き */
  function cycles({ p, o }, mod) {
    const seen = new Set(), res = [];
    for (let s = 0; s < p.length; s++) {
      if (seen.has(s)) continue;
      const cyc = [s]; seen.add(s);
      let n = p[s];
      while (n !== s) { cyc.push(n); seen.add(n); n = p[n]; }
      res.push({ len: cyc.length, tw: cyc.reduce((a, i) => a + o[i], 0) % mod, members: cyc });
    }
    return res;
  }
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const lcm = (a, b) => a / gcd(a, b) * b;
  const sgn = cyc => cyc.reduce((a, c) => a * ((c.len - 1) % 2 ? -1 : 1), 1);

  /* 単項行列 M（M[dst][src] = ω^o または (−1)^o）の冪を直接計算して周期を求める */
  function matrixOrder(A) {
    const mats = [[A.c, 3], [A.e, 2]];
    let k = 0;
    const cur = mats.map(([m]) => ({ p: m.p.slice(), o: m.o.slice() }));
    for (k = 1; k <= 2000; k++) {
      const id = cur.every(m => m.p.every((v, i) => v === i) && m.o.every(v => v === 0));
      if (id) return k;
      cur.forEach((m, j) => {
        const [base, mod] = mats[j];
        // M^(k+1) = M^k · M ： 成分 [d][src] の指数 = e_k[d] + e[mid]
        const np = [], no = [];
        for (let d = 0; d < m.p.length; d++) { const mid = m.p[d]; np.push(base.p[mid]); no.push((m.o[d] + base.o[mid]) % mod); }
        m.p = np; m.o = no;
      });
    }
    return Infinity;
  }
  // 単位元から一回目の積を始めるための補正：k=1 で M そのもの
  function order(A) {
    // matrixOrder は M^1 から検査するため、恒等なら 1 を返す。それ以外は M^k = I となる最小の k。
    const k = matrixOrder(A);
    return k;
  }

  /* 特性多項式 ∏(λ^k − ζ) を文字列化 */
  function charPoly(cyc, kind) {
    const f = {};
    for (const c of cyc) {
      let z;
      if (kind === 'c') z = c.tw === 0 ? '1' : c.tw === 1 ? 'ω' : 'ω²';
      else z = c.tw === 0 ? '1' : '−1';
      const lam = c.len === 1 ? 'λ' : `λ<sup>${c.len}</sup>`;
      const term = z === '−1' ? `(${lam} + 1)` : `(${lam} − ${z})`;
      f[term] = (f[term] || 0) + 1;
    }
    return Object.entries(f).sort((a, b) => b[0].length - a[0].length).map(([t, n]) => n > 1 ? `${t}<sup>${n}</sup>` : t).join(' ');
  }
  /* 隅行列の跡：n0 + n1 ω + n2 ω² = (n0 − n2) + (n1 − n2) ω */
  function traceC(A) {
    let n0 = 0, n1 = 0, n2 = 0;
    A.c.p.forEach((s, d) => { if (s === d) { if (A.c.o[d] === 0) n0++; else if (A.c.o[d] === 1) n1++; else n2++; } });
    const a = n0 - n2, b = n1 - n2;
    if (!b) return String(a).replace('-', '−');
    const bs = (b === 1 ? '' : b === -1 ? '−' : String(b).replace('-', '−')) + 'ω';
    if (!a) return bs;
    return `${String(a).replace('-', '−')} ${b > 0 ? '+' : '−'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}ω`;
  }
  function traceE(A) {
    let t = 0;
    A.e.p.forEach((s, d) => { if (s === d) t += A.e.o[d] ? -1 : 1; });
    return String(t).replace('-', '−');
  }

  function invariants(A) {
    const cc = cycles(A.c, 3), ec = cycles(A.e, 2);
    const sumC = A.c.o.reduce((a, b) => a + b, 0), sumE = A.e.o.reduce((a, b) => a + b, 0);
    const sc = sgn(cc), se = sgn(ec);
    return {
      cc, ec, sumC, sumE, sc, se,
      detC: sc, // sgn(π)·ω^(Σo)、Σo ≡ 0 (mod 3) のとき実数 sgn(π)
      detE: se * (sumE % 2 ? -1 : 1),
      order: [...cc.map(c => c.len * (c.tw ? 3 : 1)), ...ec.map(c => c.len * (c.tw ? 2 : 1))].reduce(lcm, 1),
      matOrder: order(A),
      polyC: charPoly(cc, 'c'), polyE: charPoly(ec, 'e'),
      trC: traceC(A), trE: traceE(A)
    };
  }

  /* 全体回転（位数24の回転群 O）のうち、色の付け替えを許して模様を保つものの数 */
  const ROTS = [];
  { const seen = new Set();
    for (const a of ['', 'x', 'x2', "x'", 'z', "z'"]) for (const b of ['', 'y', 'y2', "y'"]) {
      const r = [a, b].filter(Boolean).join(' ');
      const k = r ? C.apply(C.SOLVED, r) : C.SOLVED;
      const c = [4, 13, 22, 31, 40, 49].map(i => k[i]).join('');
      if (!seen.has(c)) { seen.add(c); ROTS.push(r); }
    } }
  function stabilizer(state) {
    const keep = [];
    for (const r of ROTS) {
      const t = r ? C.apply(state, r) : state;
      const f = new Map(), g = new Map();
      let ok = true;
      for (let i = 0; i < 54 && ok; i++) {
        const a = t[i], b = state[i];
        if ((f.has(a) && f.get(a) !== b) || (g.has(b) && g.get(b) !== a)) ok = false;
        f.set(a, b); g.set(b, a);
      }
      if (ok) keep.push(r || '恒等');
    }
    return keep;
  }

  /* 二つの手順の交換子 [A,B] = A B A⁻¹ B⁻¹ */
  function commutator(a, b) { return [a, b, C.invert(a), C.invert(b)].filter(Boolean).join(' '); }

  window.CubeMath = { CORNER_NAMES, EDGE_NAMES, analyze, cycles, invariants, stabilizer, commutator, ROTS };
})();
