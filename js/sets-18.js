/* Dmitri's confession in the garden (III.3 and III.4): the pit, the order of creation and the mud, the heart, the ladder. The end of the summer-house (js/sets-2.js) stands at the left, where the two of them sit. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, seeded } = KT;
  const { open, branch, leaf, folds, icon, FL, put, limb, skyFlat, armchair, flying, imp, night, hill, horse, tree, chandelier } = KT.KIT;
  const L = (p, pts, w = 0.06, tone = 1, dir = 0) => p.line(open(pts), w, tone, dir);
  const tongue = (p, x, y, s, lean = 0) => { const B = (k, dy) => blob([[x - 0.34 * s * k, y, 1], [x - 0.38 * s * k, y + (0.42 * k + dy) * s], [x - 0.08 * s * k + lean * 0.4, y + (0.66 * k + dy) * s], [x - 0.16 * s * k + lean, y + (1.06 * k + dy) * s, 1], [x + 0.24 * s * k + lean * 0.5, y + (0.6 * k + dy) * s], [x + 0.36 * s * k, y + (0.26 * k + dy) * s], [x + 0.32 * s * k, y, 1]]); p.piece(B(1, 0), { tone: 0.5, dir: 90, puff: 0.1 * s, edge: 0.05 }); p.piece(B(0.62, 0.03), { tone: 1, dir: 90, edge: 0.05 }); };

  /* an insect that does not move: black, cut out with white lines. a: which way it looks, 0 is up */
  function bug(p, x, y, s, a = 0) {
    const c = Math.cos(a), n = Math.sin(a), q = (u, v, k) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s, k], B = l => blob(l.map(z => q(...z))), O = l => open(l.map(z => q(...z)));
    for (const m of [-1, 1]) for (const l of [[[0.14, 0.28], [0.4, 0.42, 1], [0.46, 0.74], [0.56, 0.86]], [[0.17, 0.1], [0.5, 0.18, 1], [0.74, -0.06], [0.86, -0.1]], [[0.15, -0.04], [0.44, -0.18, 1], [0.58, -0.6], [0.72, -0.74]], [[0.06, 0.52], [0.18, 0.8], [0.46, 1.04], [0.7, 0.96]]]) { const o = O(l.map(([u, v, k]) => [u * m, v, k])); p.line(o, 0.105 * s, 1); p.line(o, 0.05 * s, 0.03); }
    for (const [o, d] of [[B([[0, -0.66, 1], [0.19, -0.54], [0.28, -0.3], [0.27, -0.06], [0.17, 0.12], [0, 0.15], [-0.17, 0.12], [-0.27, -0.06], [-0.28, -0.3], [-0.19, -0.54]]), 90], [B([[-0.2, 0.1], [-0.24, 0.24], [-0.14, 0.38], [0.14, 0.38], [0.24, 0.24], [0.2, 0.1]]), 0], [B([[-0.13, 0.36], [-0.14, 0.48], [0, 0.56], [0.14, 0.48], [0.13, 0.36]]), 0]]) { p.piece(o, { tone: 0.03, dir: d, edge: 0 }); p.line(o, 0.05 * s, 1); }
    p.line(O([[0, 0.12], [0, -0.62]]), 0.035 * s, 1); for (const m of [-1, 1]) { p.line(O([[0.13 * m, 0.04], [0.16 * m, -0.24], [0.1 * m, -0.46]]), 0.025 * s, 0.8); p.piece(oval(...q(0.09 * m, 0.46).slice(0, 2), 0.04 * s), { tone: 1, edge: 0 }); }
  }

  /* ---------- the ground cut open ---------- */
  /* a wall of earth from the grass down to y1: the edge towards the hole is the list, the rest is off the stage. m: 1 the hole is to its right */
  const soil = (p, edge, m, y1, sd, { tone = 0.3, stones = 26, roots = 9 } = {}) => {
    const r = seeded(sd), X = -14.4 * m, o = poly([[X, 0.03], ...edge, [X, y1]]), at = y => { for (let i = 1; i < edge.length; i++) if (y <= edge[i - 1][1] && y >= edge[i][1]) { const k = (edge[i - 1][1] - y) / (edge[i - 1][1] - edge[i][1] || 1); return edge[i - 1][0] + (edge[i][0] - edge[i - 1][0]) * k; } return edge[edge.length - 1][0]; };
    p.piece(o, { tone: [0, 0, tone * 1.25, 0, y1, tone * 0.42], dir: 0, puff: 0.3, edge: 0.1 });
    for (let y = -0.55, i = 0; y > y1; y -= 0.42 + r() * 0.3, i++) { const e = at(y) - m * (0.2 + r() * 0.3); L(p, Array.from({ length: 8 }, (_, k) => [X + (e - X) * k / 7, y + (r() - 0.5) * 0.2]), 0.05 + r() * 0.03, 0.02); } // the layers
    for (let i = 0; i < stones; i++) { const y = -0.8 + (y1 + 1.2) * r(), x = X + (at(y) - m * 0.8 - X) * Math.sqrt(r()), s = 0.12 + r() * 0.34; p.piece(blob([[x - s, y], [x - s * 0.5, y + s * 0.6], [x + s * 0.5, y + s * 0.66], [x + s, y + 0.05], [x + s * 0.4, y - s * 0.6], [x - s * 0.5, y - s * 0.5]]), { tone: 0.5 + r() * 0.4, dir: r() * 180, puff: s * 0.5, edge: 0.06 }); }
    for (let i = 0; i < roots; i++) { const x = X + (at(-1) - m * 0.4 - X) * (0.1 + 0.9 * r()), l = 0.9 + r() * 1.7, d = (r() - 0.5) * 1.2; branch(p, [[x, 0], [x + d * 0.3, -l * 0.4], [x + d, -l]], 0.07, 0.015, { tone: 0.95, dir: 90 }); L(p, [[x + d * 0.2, -l * 0.3], [x + d * 0.2 + 0.4 * (i % 2 ? 1 : -1), -l * 0.62]], 0.035, 0.95); }
    L(p, edge, 0.13, 1, 90); for (let i = 0; i < 90; i++) { const x = X + (edge[0][0] - X) * r(); L(p, [[x, -0.02], [x + (r() - 0.5) * 0.14, -0.2 - r() * 0.2]], 0.035, 0.8, 90); }
    return at;
  };
  const hollow = (p, pts) => { const o = blob(pts); p.piece(o, { tone: 0, dir: 0, edge: 0 }); p.line(o, 0.05, 0.75); };

  /* "Have you ever felt, have you ever dreamt of falling down a precipice into a pit?" */
  const DEPTH = -11.4;
  function precipice() {
    const { flats: f, floor } = KT.SETS.summerhouse(), r = seeded(61);
    f.push(put(-1.5, [-6.6, -13.8, 15, 13.9], p => { // the far wall of the shaft: the light reaches only the top of it
      p.piece(rect(-6.6, -13.8, 15, 13.9), { tone: [0, 0, 0.62, 0, -4, 0.2, 0, -13.8, 0.03], dir: 90, edge: 0 });
      for (let i = 0; i < 26; i++) { const x = -2 + r() * 7, y = -r() * 11.6; L(p, [[x, y], [x + (r() - 0.5) * 0.6, y - 0.7], [x + (r() - 0.5) * 0.9, y - 1.3 - r()]], 0.07, 0.02, 90); L(p, [[x + 0.09, y - 0.1], [x + 0.1 + (r() - 0.5) * 0.5, y - 0.9]], 0.03, 0.8 - r() * 0.5, 90); }
    }, { from: 'down', self: 0.12, id: 'shaft' }));
    f.push(put(-0.42, [-1.0, -10.6, 6.2, 15], p => { // "the hem of the veil in which my God is shrouded"
      folds(p, -0.7, 4.9, -9.9, 4.2, 9, { tone: 1, r: seeded(9), hem: 0.16, sway: 0.1 });
      p.piece(blob([[-0.8, -9.3, 1], [2, -9.5], [5.0, -9.3, 1], [5.0, -9.86, 1], [2, -10.1], [-0.8, -9.9, 1]]), { tone: 1, dir: 0, edge: 0.08 }); for (let i = 0; i < 12; i++) { const x = -0.5 + i * 0.48; p.piece(poly([[x, -9.48], [x + 0.13, -9.66], [x, -9.84], [x - 0.13, -9.66]]), { tone: 0.02, edge: 0 }); L(p, [[x + 0.24, -9.92], [x + 0.24, -10.26]], 0.05, 1, 90); }
      const s = seeded(31); for (let i = 0; i < 34; i++) { const x = -0.4 + s() * 5, y = -9 + s() * 12.6, k = 0.12 + s() * 0.2; p.piece(blob(Array.from({ length: 8 }, (_, j) => { const a = j * 0.7854 + 0.39, q = j % 2 ? k * 0.36 : k; return [x + Math.sin(a - 0.39) * q, y + Math.cos(a - 0.39) * q, 1]; })), { tone: 0.02, edge: 0 }); }
    }, { from: 'up', id: 'godveil', self: 0.6, spot: '#ffe2a0', spotK: 0.55 }));
    f.push(put(0.2, [-2.9, -12.2, 3.4, 3.2], p => imp(p, -1.0, DEPTH - 0.45, 1.04, 1), { from: 'down', id: 'pitimp', self: 0.3, jog: { rate: 7, up: 0.05, tip: 0.02 } }));
    f.push(put(0.25, [-14.4, -13.8, 14.6, 13.9], p => { const at = soil(p, [[-1.1, 0.03], [-0.7, -1.3], [-1.6, -2.5], [-0.5, -3.7], [-1.1, -4.9], [-0.5, -6.1], [-1.7, -7.0], [-3.1, -8.0], [-4.3, -9.6], [-4.6, -11.0], [-4.2, -13.8]], 1, -13.8, 23); for (const [x, y, s, a] of [[-4.2, -3.2, 0.5, -1.2], [-8.6, -5.0, 0.6, 0.6], [-6.4, -8.2, 0.56, -2.2]]) { hollow(p, [[x - s * 1.7, y - 0.1], [x - s * 0.8, y + s * 1.1], [x + s * 0.9, y + s], [x + s * 1.7, y + 0.1], [x + s * 0.7, y - s * 1.1], [x - s * 0.8, y - s]]); bug(p, x, y, s, a); } }, { from: 'down', id: 'earthL' }));
    f.push(put(0.26, [2.4, -13.8, 12.0, 13.9], p => { soil(p, [[4.1, 0.03], [3.5, -1.1], [4.3, -2.3], [3.2, -3.5], [3.9, -4.7], [3.1, -6.0], [4.2, -7.2], [5.8, -8.2], [7.0, -9.7], [7.3, -11.2], [6.8, -13.8]], -1, -13.8, 37); for (const [x, y, s, a] of [[7.4, -2.6, 0.56, 1.3], [9.2, -6.2, 0.6, 2.6]]) { hollow(p, [[x - s * 1.7, y - 0.1], [x - s * 0.8, y + s * 1.1], [x + s * 0.9, y + s], [x + s * 1.7, y + 0.1], [x + s * 0.7, y - s * 1.1], [x - s * 0.8, y - s]]); bug(p, x, y, s, a); } }, { from: 'down', id: 'earthR' }));
    f.push(put(0.3, [-5.4, -14.2, 13.4, 3.6], p => slime(p, -5.2, 7.8, DEPTH, -14.2, 11), { from: 'down', id: 'pitmud' }));
    f.push(put(0.31, [-1.6, -11.6, 6, 3.4], p => { for (const [a, l, s] of [[2.5, 1.1, 0.16], [2.1, 1.7, 0.13], [1.75, 2.1, 0.17], [1.4, 2.3, 0.12], [1.05, 1.9, 0.16], [0.7, 1.3, 0.14], [2.8, 0.7, 0.1], [0.4, 0.8, 0.1]]) { const x = 1.3 + Math.cos(a) * l * 1.2, y = DEPTH + Math.sin(a) * l * 1.2; const o = blob([[x + Math.cos(a) * s * 1.6, y + Math.sin(a) * s * 1.6], [x - Math.sin(a) * s, y + Math.cos(a) * s], [x - Math.cos(a) * s * 2.6, y - Math.sin(a) * s * 2.6, 1], [x + Math.sin(a) * s, y - Math.cos(a) * s]]); p.piece(o, { tone: 0.1, dir: 0, edge: 0 }); p.line(o, 0.06, 1); } }, { from: 'down', id: 'pitsplash' }));
    return { flats: f, floor };
  }
  /* wet mud: black, with a skin that shines, and bubbles */
  function slime(p, x0, x1, y, y0, sd) {
    const r = seeded(sd), n = Math.round((x1 - x0) / 0.9), top = Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y + (i % 2 ? 0.09 : -0.05) + (r() - 0.5) * 0.1]);
    p.piece(blob([[x0, y0, 1], ...top, [x1, y0, 1]]), { tone: 0.12, dir: 0, puff: 0.2, edge: 0.06 }); L(p, top, 0.09, 1);
    for (let i = 0; i < (x1 - x0) * 3.4; i++) { const x = x0 + 0.3 + r() * (x1 - x0 - 1), v = y - 0.2 - r() * r() * (y - y0 - 0.3), w = 0.3 + r() * 1.1; L(p, [[x, v], [x + w * 0.5, v + 0.05], [x + w, v]], 0.04 + r() * 0.05, 0.6 + r() * 0.4); }
    for (let i = 0; i < (x1 - x0) * 0.8; i++) { const x = x0 + 0.6 + r() * (x1 - x0 - 1.2), v = y + 0.04 - r() * 0.8, s = 0.09 + r() * 0.13; p.piece(oval(x, v, s * 1.2, s), { tone: 0.06, dir: 0, edge: 0 }); p.line(oval(x, v, s * 1.2, s), 0.045, 1); L(p, [[x - s * 0.5, v + s * 0.2], [x - s * 0.1, v + s * 0.56]], 0.04, 1); }
  }

  /* ---------- "To angels—vision of God’s throne, To insects—sensual lust": all that lives, from top to bottom ---------- */
  function creation() {
    const { flats: f, floor } = KT.SETS.summerhouse({ at: -8.1, table: -3.3, lane: false }), CX = 1.0;
    f.push(put(-11.9, [-17, 16.6, 34, 9], p => { p.piece(rect(-17, 16.6, 34, 9), { tone: [0, 17, 0.26, 0, 25, 0.08], dir: 0, edge: 0 }); const r = seeded(88); for (let i = 0; i < 40; i++) { const x = -16 + r() * 32, y = 17.6 + r() * 7, k = 0.05 + r() * 0.08; p.piece(poly([[x, y + k], [x + k * 0.4, y], [x, y - k], [x - k * 0.4, y]]), { tone: 1, edge: 0 }); } }, { from: 'up', id: 'highsky' }));
    f.push(put(-9.5, [-10, 9.0, 22, 13.4], p => { // the prepared throne, as the ikon painters show Him who cannot be shown: a seat, a book, a cross
      const r = seeded(17), Y = 15.0;
      for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283, q = i % 2 ? 4.3 : 6.4 + (i % 3) * 0.7; L(p, [[CX + Math.cos(a) * 2.5, Y + Math.sin(a) * 2.5], [CX + Math.cos(a) * q, Y + Math.sin(a) * q * 0.86]], i % 2 ? 0.05 : 0.085, 1, a * 57.3); }
      p.piece(oval(CX, Y, 2.5), { tone: 1, dir: 20, edge: 0.08 }); p.line(oval(CX, Y, 2.2), 0.06); p.line(oval(CX, Y, 2.05), 0.035);
      p.piece(rect(CX - 0.1, Y - 0.2, 0.2, 2.0), { tone: 0.4, dir: 90, edge: 0.06 }); p.piece(rect(CX - 0.62, Y + 1.0, 1.24, 0.19), { tone: 0.4, dir: 0, edge: 0.06 });
      for (const m of [-1, 1]) { p.piece(rect(CX + m * 1.02 - 0.13, Y - 1.72, 0.26, 2.3), { tone: 0.55, dir: 90, puff: 0.08, edge: 0.07 }); p.piece(oval(CX + m * 1.02, Y + 0.7, 0.2), { tone: 0.7, puff: 0.1, edge: 0.07 }); }
      p.piece(rect(CX - 1.2, Y - 0.72, 2.4, 0.42), { tone: 0.5, dir: 0, puff: 0.1, edge: 0.07 }); p.piece(blob([[CX - 1.0, Y - 0.32], [CX, Y - 0.02], [CX + 1.0, Y - 0.32], [CX, Y - 0.5]]), { tone: 0.9, dir: 0, puff: 0.16, edge: 0.07 }); p.piece(poly([[CX - 0.62, Y - 0.12], [CX + 0.62, Y - 0.12], [CX + 0.5, Y + 0.24], [CX - 0.5, Y + 0.24]]), { tone: 1, dir: 0, edge: 0.08 }); L(p, [[CX, Y - 0.1], [CX, Y + 0.22]], 0.05, 0);
      p.piece(rect(CX - 1.2, Y - 1.86, 2.4, 0.24), { tone: 0.6, dir: 0, edge: 0.07 });
      for (const [y, n, s, t] of [[12.2, 11, 1.25, 0.95], [11.2, 12, 1.3, 0.8], [10.2, 11, 1.4, 0.62]]) for (let i = 0; i < n; i++) { const x = -9.6 + (i + (y < 12 ? 0.5 : 0)) * 21 / n + (r() - 0.5) * 0.4, h = y + Math.abs(x - CX) * 0.1; p.piece(blob([[x - s * 1.1, h - s * 0.62, 1], [x - s * 1.05, h + s * 0.1], [x - s * 0.4, h + s * 0.56], [x + s * 0.4, h + s * 0.5], [x + s * 1.05, h + s * 0.06], [x + s * 1.1, h - s * 0.62, 1]]), { tone: t, dir: 0, puff: 0.3, edge: 0.07 }); L(p, [[x - s * 0.5, h - s * 0.1], [x - s * 0.1, h + s * 0.18], [x + s * 0.3, h], [x + s * 0.06, h - s * 0.18]], 0.055, 0); }
    }, { from: 'up', self: 0.62, id: 'throne', spot: '#ffe2a0', spotK: 0.45 }));
    f.push(put(-8.8, [-8.6, 10.6, 19.4, 6.2], p => { for (const [x, y, s, m] of [[-6.8, 12.0, 0.86, 1], [-4.5, 11.7, 1.04, 1], [-2.0, 11.4, 1.2, 1], [4.1, 11.4, 1.2, -1], [6.6, 11.7, 1.04, -1], [8.8, 12.0, 0.86, -1]]) adoring(p, x, y, s, m); }, { from: 'up', self: 0.5, id: 'choir', jog: { rate: 1.1, up: 0.05 } }));
    f.push(put(-8.2, [-7.4, 7.8, 16, 3.6], p => { for (const [x, y, s, m] of [[-5.6, 9.6, 1.0, 1], [-2.6, 8.6, 1.2, 1], [0.8, 9.7, 1.0, 1], [4.0, 8.8, 1.24, 1], [7.0, 9.9, 0.9, 1]]) flying(p, x, y, s, m); }, { from: 'up', id: 'flock', drift: { v: 0.35, every: 22 }, self: 0.3 }));
    /* below: the insects, and what they are after */
    const GAL = [[[-6.2, -1.5], [-4.6, -1.9], [-3.2, -2.9], [-2.0, -4.2], [-0.8, -5.2]], [[8.0, -1.9], [6.4, -2.6], [5.2, -3.9], [3.8, -4.9], [2.7, -5.5]], [[-7.0, -6.9], [-4.8, -6.4], [-3.0, -6.6], [-1.2, -6.4]], [[7.6, -7.4], [5.4, -6.9], [3.4, -6.6]], [[0.6, 0.02], [0.9, -1.2], [0.3, -2.4], [0.9, -3.6]]];
    f.push(put(0.25, [-14.4, -9.9, 28.8, 9.94], p => {
      soil(p, [[14.4, 0.03], [14.4, -9.9]], 1, -9.9, 43, { tone: 0.26, stones: 46, roots: 22 });
      for (const g of GAL) { p.line(open(g), 1.5, 0.7); p.line(open(g), 1.4, 0); }
      hollow(p, [[-2.2, -5.4], [-1.4, -4.2], [0.8, -3.5], [3.0, -4.3], [3.9, -5.6], [3.0, -7.2], [0.8, -7.7], [-1.5, -7.1]]); for (const g of GAL) p.line(open(g.slice(-2)), 1.36, 0);
      // a fallen apple, overripe and split
      p.piece(blob([[-0.6, -6.1], [-0.55, -5.0], [0.1, -4.5], [0.9, -4.72, 1], [1.7, -4.5], [2.35, -5.0], [2.4, -6.1], [1.7, -6.95], [0.9, -7.0], [0.1, -6.95]]), { tone: 0.72, dir: 78, puff: 0.7, edge: 0.09 }); p.piece(blob([[0.95, -4.8, 1], [1.5, -5.2], [1.6, -5.9], [1.1, -6.6, 1], [0.7, -6.0], [0.72, -5.3]]), { tone: 1, dir: 20, edge: 0.07 }); for (const [x, y] of [[1.0, -5.6], [1.2, -5.9]]) p.piece(blob([[x, y + 0.16, 1], [x + 0.08, y], [x, y - 0.1], [x - 0.08, y]]), { tone: 0.03, edge: 0 });
      branch(p, [[0.92, -4.75], [1.0, -4.4], [1.24, -4.16]], 0.07, 0.05, { tone: 0.6 }); for (const [x, y] of [[0.5, -7.12], [1.3, -7.2], [2.0, -7.06]]) p.piece(blob([[x, y + 0.24, 1], [x + 0.1, y], [x, y - 0.12], [x - 0.1, y]]), { tone: 1, edge: 0.04 });
      for (const [x, y, s, a] of [[-0.3, -5.5, 0.52, -1.9], [2.2, -5.4, 0.5, 2.0], [0.2, -6.7, 0.46, 0.5], [1.9, -6.6, 0.48, -0.6], [-5.6, -6.6, 0.5, -1.4], [6.2, -7.1, 0.5, 1.5]]) bug(p, x, y, s, a);
    }, { from: 'down', id: 'ground', self: 0.05 }));
    /* the lighted sheet for his shadow */
    f.push(put(-4.95, [-2.9, 0.3, 9.4, 8.7], p => { p.piece(blob([[-2.6, 0.7, 1], [2, 0.5], [6.2, 0.72, 1], [6.24, 8.4, 1], [2, 8.5], [-2.62, 8.4, 1]]), { tone: 1, dir: 0, edge: 0.09 }); for (const x of [-1.9, 0.3, 2.9, 5.4]) L(p, [[x, 8.3], [x + 0.12, 5], [x - 0.05, 0.8]], 0.03, 0.55, 90); for (let i = 0; i < 9; i++) { const x = -2.4 + i * 1.06; L(p, [[x, 8.36], [x, 8.9]], 0.05, 1, 90); } }, { from: 'up', id: 'sheet', self: 0.62, spot: '#ffd9a0', spotK: 0.5 }));
    /* where their father lies */
    f.push(put(-4.3, [-1.6, -0.2, 9.4, 1.7], p => { hill(p, [[-1.5, 0.5], [-0.4, 0.95], [1.4, 0.74], [3.2, 1.0], [5.0, 0.76], [6.6, 0.98], [7.7, 0.4]], -0.2, { tone: 0.2, puff: 0.3 }); const r = seeded(8); for (let i = 0; i < 30; i++) { const x = -1.2 + r() * 8.4, y = 0.1 + r() * 0.6; L(p, [[x, y], [x + 0.5, y + 0.05]], 0.05, 0.7); } }, { from: 'down', id: 'bank' }));
    f.push(put(-1.7, [-1.7, -0.9, 9.6, 2.6], p => { slime(p, -1.6, 7.8, 0.98, -0.9, 13); }, { from: 'down', id: 'mire' }));
    f.push(put(-1.66, [1.4, 0.3, 2.2, 1.7], p => { for (const [x, y, k] of [[1.95, 0.82, 0], [2.55, 0.7, 0.1]]) { const B = l => blob(l.map(([u, v, c]) => [x + u, y + v + k * u, c])); p.piece(B([[-0.2, -0.1, 1], [-0.22, 0.34], [-0.12, 0.62], [0.12, 0.86], [0.3, 0.8], [0.28, 0.5], [0.2, 0.3], [0.24, -0.1, 1]]), { tone: 0.3, dir: 80, puff: 0.14, edge: 0.07 }); L(p, [[x + 0.02, y + 0.5], [x + 0.2, y + 0.66]], 0.06, 1); p.piece(B([[-0.34, -0.3, 1], [-0.3, 0.06], [-0.06, 0.16], [0.24, 0.06], [0.38, -0.3, 1]]), { tone: 0.05, dir: 0, edge: 0 }); L(p, [[x - 0.32, y - 0.02], [x - 0.04, y + 0.15 + k * 0.1], [x + 0.32, y - 0.02]], 0.06, 1); } }, { from: 'down', id: 'toes', jog: { rate: 2.4, up: 0.07, tip: 0.05 } }));
    f.push(put(-3.45, [4.9, -0.2, 3.6, 2.2], p => { p.piece(blob([[5.0, -0.2, 1], [5.1, 0.9], [5.6, 1.6], [6.6, 1.76], [7.7, 1.62], [8.2, 0.8], [8.3, -0.2, 1]]), { tone: 0.62, dir: 24, puff: 0.5, edge: 0.08 }); for (const q of [[[5.4, 0.9], [6.0, 1.2]], [[6.4, 0.5], [7.0, 0.9], [7.5, 0.7]], [[5.8, 0.3], [6.2, 0.6]]]) L(p, q, 0.05, 0); }, { from: 'down', id: 'rock' }));
    /* "and will stir up a tempest in your blood" */
    f.push(put(-4.15, [-9.4, -0.3, 9.4, 8.6], p => { const r = seeded(29); for (const [x, y, k] of [[-9.0, 1.0, 1], [-8.2, 2.5, 0.86], [-9.2, 4.0, 1.04], [-8.0, 5.4, 0.8], [-9.0, 6.7, 0.94]]) for (const [w, t] of [[0.15, 0], [0.065, 1]]) L(p, [[x, y], [x + 2.4 * k, y + 0.26], [x + 5.0 * k, y + 0.12], [x + 6.8 * k, y + 0.44], [x + 7.3 * k, y + 0.94], [x + 6.8 * k, y + 1.2], [x + 6.45 * k, y + 0.9]], w, t); for (let i = 0; i < 34; i++) { const x = -9 + r() * 8.4, y = 0.5 + r() * 7, s = 0.42 + r() * 0.3, a = -0.5 + r(); leaf(p, x, y, s, a, { tone: 0.55 + r() * 0.45 }); } }, { from: 'left', id: 'gust', jog: { rate: 9, up: 0.1, tip: 0.02 } }));
    return { flats: f, floor };
  }
  /* an angel on its knees, seen from the side */
  function adoring(p, x, y, s, m) {
    const B = l => blob(l.map(([u, v, k]) => [x + u * s * m, y + v * s, k])), O = l => open(l.map(([u, v]) => [x + u * s * m, y + v * s]));
    p.piece(B([[-0.5, 1.7], [-1.3, 2.7], [-1.5, 3.9, 1], [-0.9, 3.5], [-0.3, 2.6], [-0.1, 1.9]]), { tone: 0.8, dir: 100, puff: 0.16, edge: 0.07 }); for (const [a, b] of [[-0.7, 0], [-0.95, 0.26], [-1.16, 0.5]]) p.line(O([[a + 0.2, 2.2 + b], [a - 0.06, 3.1 + b * 0.8]]), 0.045);
    p.piece(B([[-0.55, 0, 1], [-0.72, 0.5], [-0.5, 1.2], [-0.34, 1.95], [0, 2.2], [0.3, 1.94], [0.34, 1.2], [0.62, 0.62], [0.74, 0, 1]]), { tone: 1, dir: 84, puff: 0.24, edge: 0.08 }); for (const l of [[[-0.2, 1.7], [-0.26, 0.9], [-0.4, 0.1]], [[0.08, 1.4], [0.12, 0.7], [0.2, 0.1]]]) p.line(O(l), 0.05);
    p.piece(B([[0.02, 1.86], [0.5, 1.76], [0.86, 2.1], [0.92, 2.36], [0.74, 2.34], [0.5, 2.04], [0.1, 2.1]]), { tone: 1, dir: 20, puff: 0.08, edge: 0.07 });
    p.line(oval(x + 0.1 * s * m, y + 2.62 * s, 0.5 * s), 0.07 * s, 1); p.piece(oval(x + 0.1 * s * m, y + 2.58 * s, 0.31 * s, 0.35 * s), { tone: 1, dir: 20, puff: 0.12, edge: 0.07 }); p.piece(B([[-0.24, 2.4], [-0.28, 2.76], [0.0, 2.98], [0.3, 2.9], [0.14, 2.74], [-0.02, 2.5]]), { tone: 0.5, dir: 60, puff: 0.06, edge: 0.05 });
  }

  /* ---------- "God and the devil are fighting there and the battlefield is the heart of man" ---------- */
  const HEART = { x: 1.6, y: 4.95, w: 4.7, h: 4.5 };
  function heartfield() {
    const base = KT.SETS.summerhouse({ at: -8.1, table: -3.9, lane: false }), f = base.flats.slice(4, 6), H = HEART, NL = H.x - 2.2, NR = H.x + 2.35, // only a bench and the table stay; NL, NR: the middle of the two niches
      X = u => H.x + u * H.w, Y = v => H.y + v * H.h, q = (u, v, k) => [X(u), Y(v), k];
    f.unshift(night(-10.6, 57, 60, 0.03, { id: 'hnight' }));
    f.push(put(-9.4, [-13, -1.6, 34, 14.8], p => { for (let i = 0; i < 25; i++) { const a = 0.02 - i * 0.07, q0 = 1.2, q1 = 34; p.piece(poly([[-8.4 + Math.cos(a) * q0, 12 + Math.sin(a) * q0], [-8.4 + Math.cos(a - 0.012) * q1, 12 + Math.sin(a - 0.012) * q1], [-8.4 + Math.cos(a + 0.014) * q1, 12 + Math.sin(a + 0.014) * q1]]), { tone: i % 2 ? 0.8 : 0.5, dir: a * 57.3, edge: 0 }); } }, { from: 'up', id: 'hrays', self: 0.6, spot: '#ffe2a0', spotK: 0.4 }));
    for (const [id, z, sd, t] of [['hfireA', -9.0, 5, 0], ['hfireB', -8.7, 9, 0.8]]) f.push(put(z, [1.4, -0.4, 13, 7.4], p => { const r = seeded(sd); for (let i = 0; i < 12; i++) { const x = 3.0 + t + i * 0.98; tongue(p, x, -0.3, 2.0 + i * 0.32 + r() * 0.9, (r() - 0.5) * 0.7); } }, { from: 'down', id, self: 0.7, spot: '#ff8a4a', spotK: 0.7, jog: { rate: 5 + t, up: 0.16, tip: 0.012, phase: t } }));
    /* the two halves, each a stage of its own */
    const CRACK = [[0, 0.52, 1], [-0.07, 0.34, 1], [0.05, 0.16, 1], [-0.06, -0.06, 1], [0.07, -0.3, 1], [-0.03, -0.56, 1], [0, -1, 1]];
    const half = m => [...CRACK.map(z => q(...z)), ...[[0.62, -0.32], [1.02, 0.3], [0.76, 0.86], [0.3, 0.88]].map(([u, v]) => q(u * m, v))];
    const veins = (p, m, tone) => { for (const l of [[[0.96, 0.36], [0.8, 0.5], [0.62, 0.48], [0.5, 0.66]], [[0.9, 0.1], [0.72, 0.0], [0.62, -0.16], [0.36, -0.3]], [[0.5, -0.4], [0.34, -0.5], [0.24, -0.72]], [[0.8, 0.5], [0.76, 0.68], [0.6, 0.78]]]) { L(p, l.map(([u, v]) => q(u * m, v)), 0.13, tone, 60); L(p, l.map(([u, v]) => q(u * m, v)), 0.045, 1 - tone, 60); } };
    const niche = (x, w, y, h) => blob([[x - w, y, 1], [x - w, y + h * 0.62], [x - w * 0.7, y + h * 0.88], [x, y + h], [x + w * 0.7, y + h * 0.88], [x + w, y + h * 0.62], [x + w, y, 1]]);
    f.push(put(-6.3, [-3.6, 0.2, 6.0, 9.2], p => { p.piece(blob(half(-1)), { tone: 0.95, dir: 62, puff: 0.7, edge: 0.14 }); veins(p, -1, 0.2); p.piece(niche(NL, 1.66, 2.75, 5.0), { tone: 0.1, dir: 0, edge: 0.1 }); p.line(niche(NL, 1.66, 2.75, 5.0), 0.12, 1); for (let i = 0; i < 30; i++) { const a = 0.05 + i / 29 * 3.04; L(p, [[NL + Math.cos(a) * 1.0, 4.9 + Math.sin(a) * 1.0], [NL + Math.cos(a) * (i % 2 ? 1.5 : 1.9), 4.9 + Math.sin(a) * (i % 2 ? 1.6 : 2.4)]], 0.05, 1, a * 57); } }, { from: 'up', id: 'hl', spot: '#e34948', spotK: 0.35 }));
    f.push(put(-6.2, [1.0, 0.2, 5.8, 9.2], p => { p.piece(blob(half(1)), { tone: 0.6, dir: 118, puff: 0.7, edge: 0.14 }); veins(p, 1, 0.02); p.piece(niche(NR, 1.66, 2.75, 5.0), { tone: 0.02, dir: 0, edge: 0.1 }); p.line(niche(NR, 1.66, 2.75, 5.0), 0.12, 0.8); }, { from: 'up', id: 'hr', spot: '#e34948', spotK: 0.35 }));
    f.push(put(-6.1, [NL - 1.4, 2.8, 2.9, 4.0], p => icon(p, NL - 1.13, 2.9, 2.26, 3.3), { from: 'up', id: 'madonna', self: 0.3, spot: '#ffe2a0', spotK: 0.4 }));
    f.push(put(-6.05, [NR - 1.75, 2.7, 3.5, 4.2], p => { // Sodom, "in the day that Lot went out"
      const r = seeded(71); for (const [x, w, h, t] of [[-1.45, 0.7, 2.0, 0], [-0.75, 0.62, 2.9, 0.06], [-0.1, 0.86, 2.2, -0.05], [0.75, 0.6, 3.1, 0.1], [1.19, 0.46, 1.7, 0]].map(([x, ...q]) => [NR + x, ...q])) { p.piece(poly([[x, 2.8], [x + w, 2.8], [x + w + t, 2.8 + h], [x + t, 2.8 + h]]), { tone: 0.5, dir: 90, puff: 0.1, edge: 0.07 }); for (let i = 0; i < 4; i++) p.piece(poly([[x + t + i * w / 4, 2.8 + h], [x + t + (i + 0.55) * w / 4, 2.8 + h], [x + t + (i + 0.55) * w / 4, 3.0 + h], [x + t + i * w / 4, 3.0 + h]]), { tone: 0.6, edge: 0.04 }); for (let y = 3.3; y < 2.5 + h; y += 0.62) p.piece(rect(x + w * 0.3 + r() * 0.1, y, w * 0.32, 0.32), { tone: 1, edge: 0.05 }); }
    }, { from: 'down', id: 'sodom' }));
    for (const [id, z, sd] of [['sodomA', -6.0, 3], ['sodomB', -5.96, 8]]) f.push(put(z, [NR - 1.85, 2.6, 3.7, 4.4], p => { const r = seeded(sd); for (let i = 0; i < 6; i++) tongue(p, NR - 1.35 + i * 0.54 + r() * 0.14, 2.7, 1.1 + r() * 1.5 + (i > 1 && i < 5 ? 0.8 : 0), (r() - 0.5) * 0.4); }, { from: 'down', id, self: 0.85, spot: '#ff8a4a', spotK: 0.8, jog: { rate: sd + 3, up: 0.12, tip: 0.014, phase: sd } }));
    /* the ropes */
    const rope = (p, a, b, s = 0.3) => { const n = 9, pts = Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n - Math.sin(i / n * 3.1416) * s]); p.line(open(pts), 0.24, 0); p.line(open(pts), 0.16, 1, 60); for (let i = 0; i < 26; i++) { const k = i / 26 * n, j = Math.floor(k), u = k - j, x = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u, y = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u; L(p, [[x - 0.06, y - 0.07], [x + 0.06, y + 0.07]], 0.03, 0); } };
    f.push(put(-5.7, [-5.0, 6.8, 4.2, 2.4], p => rope(p, [-1.5, 7.9], [-4.4, 8.2], 0.12), { from: 'up', id: 'ropeL' }));
    f.push(put(-5.66, [3.6, 0.4, 4.4, 4.4], p => rope(p, [4.2, 3.5], [6.0, 1.75], 0.12), { from: 'down', id: 'ropeR' }));
    f.push(put(-3.4, [4.5, -0.2, 3.6, 3.2], p => imp(p, 6.3, 0, 1.06, -1), { from: 'down', id: 'himpA', self: 0.34, jog: { rate: 7, up: 0.05, tip: 0.03 } }), put(-3.2, [5.6, -0.2, 3.6, 3.2], p => imp(p, 7.4, 0, 0.98, -1), { from: 'down', id: 'himpB', self: 0.34, jog: { rate: 6, up: 0.05, tip: 0.03, phase: 1.4 } }));
    return { flats: f, floor: FL.grass(31) };
  }

  /* ---------- "The ladder’s the same. I’m at the bottom step, and you’re above, somewhere about the thirteenth." ---------- */
  const RUNG = i => 0.62 * i, LADDER = { x: 1.5, n: 22 }; // the height of the i-th step; the foot of the ladder
  const railX = (y, m) => LADDER.x + m * (1.28 - y * 0.026) + y * 0.05;
  function ladder() {
    const base = KT.SETS.summerhouse({ at: -8.1, table: -3.3, lane: false }), f = base.flats.slice(3, 6);
    f.unshift(night(-10.6, 91, 240, 0.03, { id: 'lnight' }));
    /* the picnic: "we went off for a picnic, all of us, in seven sledges. It was dark, it was winter" */
    const land = (every, n, x0, pts) => Array.from({ length: n }, (_, i) => pts.map(([x, y]) => [x0 + x + i * every, y])).flat().concat([[x0 + n * every, pts[0][1]]]); // the snow goes by under them, so every piece begins again
    f.push(put(-9.6, [-16, -0.4, 56, 4.6], p => { hill(p, land(28, 2, -16, [[0, 1.8], [4, 1.5], [10, 2.2], [16, 1.6], [22, 2.6]]), -0.4, { tone: 0.8 }); for (const o of [0, 28]) { const r = seeded(6); for (let i = 0; i < 14; i++) { const x = -15 + o + i * 2.0 + r(), y = 1.9 + r() * 0.5, h = 0.9 + r() * 1.0; for (let j = 0; j < 3; j++) p.piece(poly([[x - h * (0.34 - j * 0.09), y + h * j * 0.28], [x, y + h * (0.5 + j * 0.25)], [x + h * (0.34 - j * 0.09), y + h * j * 0.28]]), { tone: 0.03, dir: 80, edge: 0 }); } } }, { from: 'down', id: 'snowhill', self: 0.34, drift: { v: -1.1, every: 28 }, ppu: 36 }));
    f.push(put(-7.6, [-13, 0.3, 26, 3.2], p => { for (const [x, s] of [[-11.4, 0.84], [-7.4, 0.9], [-3.2, 0.96], [1.2, 1.02], [5.8, 1.08], [10.6, 1.14]]) far(p, x, 1.0, s); }, { from: 'right', id: 'sledges', self: 0.12, jog: { rate: 6, up: 0.04 } }));
    f.push(put(-7.0, [-15, -0.4, 45, 2.0], p => { hill(p, land(15, 3, -15, [[0, 1.0], [3, 1.4], [7, 0.8], [11, 1.45]]), -0.4, { tone: 1, puff: 0.4 }); }, { from: 'down', id: 'snowbank', self: 0.4, drift: { v: -2.6, every: 15 }, ppu: 42 }));
    f.push(put(-4.5, [2.8, -0.2, 9.4, 6.4], p => horse(p, 7.5, 0.1, 1.36, { m: 1, tone: 0.62, bow: true }), { from: 'right', id: 'nearhorse', on: 'drift', jog: { rate: 6, up: 0.03, tip: 0.008 } }));
    f.push(put(-4.2, [-1.6, 0, 6.6, 3.9], p => { p.piece(blob([[-1.2, 0.7, 1], [-1.44, 2.4], [-1.2, 3.5], [-0.8, 3.6], [-0.4, 2.4], [0.2, 1.5], [3.4, 1.4], [3.7, 0.7, 1]]), { tone: 0.24, dir: 80, puff: 0.3, edge: 0.08 }); p.line(blob([[-1.2, 0.7, 1], [-1.44, 2.4], [-1.2, 3.5], [-0.8, 3.6], [-0.4, 2.4], [0.2, 1.5], [3.4, 1.4], [3.7, 0.7, 1]], true), 0.07, 1); }, { from: 'left', id: 'sledgeback', jog: { rate: 6, up: 0.05 } }));
    f.push(put(-3.1, [-1.9, -0.1, 8.0, 2.7], p => { // the side, the fur rug over their knees, and the runner
      const o = blob([[-1.16, 0.7, 1], [-1.2, 1.5], [-0.4, 1.36], [1.2, 1.3], [2.9, 1.4], [3.7, 2.2], [4.2, 2.3], [3.9, 1.4], [3.5, 0.7, 1]]); p.piece(o, { tone: 0.42, dir: 0, puff: 0.2, edge: 0.08 }); L(p, [[-0.9, 1.1], [1.2, 1.0], [3.2, 1.12]], 0.06, 1); L(p, [[-0.9, 0.9], [1.2, 0.84], [3.3, 0.92]], 0.045, 1);
      p.piece(blob([[-0.2, 1.3], [0.2, 2.1], [1.6, 2.26], [3.0, 2.1], [3.3, 1.5], [2.6, 1.0], [1.0, 1.06]]), { tone: 0.78, dir: 74, puff: 0.3, edge: 0.07 }); const r = seeded(4); for (let i = 0; i < 46; i++) { const x = 0 + r() * 3.0, y = 1.24 + r() * 0.78; L(p, [[x, y], [x + 0.05, y - 0.16]], 0.04, i % 3 ? 0 : 1, 90); }
      p.line(open([[-1.6, 0.16], [0, 0.1], [3.4, 0.1], [4.4, 0.4], [4.6, 1.1], [4.2, 1.3]]), 0.2, 0); p.line(open([[-1.6, 0.16], [0, 0.1], [3.4, 0.1], [4.4, 0.4], [4.6, 1.1], [4.2, 1.3]]), 0.13, 1); for (const x of [-0.8, 1.2, 3.1]) p.piece(rect(x, 0.1, 0.13, 0.66), { tone: 0.8, dir: 90, edge: 0.05 }); L(p, [[3.6, 1.1], [6.0, 1.9]], 0.14, 0); L(p, [[3.6, 1.1], [6.0, 1.9]], 0.085, 0.8);
    }, { from: 'left', id: 'sledge', jog: { rate: 6, up: 0.05 } }));
    f.push(put(-1.5, [-14, -0.5, 42, 1.6], p => { hill(p, land(14, 3, -14, [[0, 0.18], [3, 0.36], [6, 0.12], [10, 0.5]]), -0.5, { tone: 1, puff: 0.3 }); for (const o of [0, 14, 28]) { const r = seeded(9); for (let i = 0; i < 24; i++) { const x = -14 + o + r() * 13.2, y = -0.3 + r() * 0.5; L(p, [[x, y], [x + 0.7, y + 0.04]], 0.04, 0); } } }, { from: 'down', id: 'drift', drift: { v: -3.6, every: 14 }, ppu: 46 }));
    /* the dances: "her eyes used to watch me from a corner of the drawing-room" */
    f.push(put(-6.9, [-4.0, 0, 15, 11], p => { p.piece(rect(-4, 0, 15, 11), { tone: 0.62, dir: 90, edge: 0 }); for (let i = 0; i < 6; i++) { const x = -3.0 + i * 2.6; p.piece(rect(x, 0.9, 0.5, 9.4), { tone: 0.95, dir: 90, puff: 0.16, edge: 0.07 }); for (const u of [0.14, 0.34]) L(p, [[x + u, 1.0], [x + u, 10.1]], 0.035, 0, 90); p.piece(rect(x - 0.16, 0, 0.82, 0.92), { tone: 0.8, dir: 0, edge: 0.07 }); } for (const x of [-1.75, 3.45, 8.65]) { p.piece(blob([[x - 0.75, 2.4, 1], [x - 0.75, 6.6], [x, 7.7], [x + 0.75, 6.6], [x + 0.75, 2.4, 1]]), { tone: 1, dir: 50, edge: 0.1 }); for (const d of [-0.3, 0, 0.3]) L(p, [[x + d - 0.3, 3.4], [x + d + 0.3, 4.6]], 0.035, 0); } p.piece(rect(-4, 10.2, 15, 0.7), { tone: 0.9, dir: 0, puff: 0.2, edge: 0.08 }); }, { from: 'up', id: 'ballroom' }));
    f.push(put(-6.4, [0.4, 6.0, 6.2, 6.6], p => chandelier(p, 3.5, 8.0, 1), { from: 'up', id: 'lustre', self: 0.55, spot: '#ffc766', spotK: 0.5 }));
    f.push(put(-6.2, [-5, 0, 14, 5.4], p => { for (const [x, s, m] of [[-3.0, 0.94, 1], [1.7, 1.0, -1], [6.4, 0.94, 1]]) couple(p, x, s, m); }, { from: 'up', id: 'dancers', stride: 0.5, jog: { rate: 3.4, up: 0.12, tip: 0.008 } }));
    /* the ladder */
    const TOP = RUNG(LADDER.n) + 0.9;
    f.push(put(-4.35, [-0.6, -0.4, 5.4, TOP + 0.8], p => {
      for (let i = 1; i <= LADDER.n; i++) { const y = RUNG(i), a = railX(y, -1), b = railX(y, 1); p.piece(poly([[a, y - 0.13], [b, y - 0.13], [b, y + 0.05], [a, y + 0.05]]), { tone: i === 1 || i === 13 ? 1 : 0.8, dir: 0, puff: 0.07, edge: 0.07 }); L(p, [[a + 0.2, y - 0.06], [b - 0.3, y - 0.05]], 0.025, 0); }
      for (const m of [-1, 1]) { const at = y => railX(y, m); p.piece(poly([[at(0) - 0.13, -0.2], [at(0) + 0.13, -0.2], [at(TOP) + 0.11, TOP], [at(TOP) - 0.11, TOP]]), { tone: 0.62, dir: 88, puff: 0.12, edge: 0.08 }); for (let i = 1; i <= LADDER.n; i++) p.piece(oval(at(RUNG(i)), RUNG(i) - 0.04, 0.055), { tone: 1, edge: 0.03 }); }
    }, { from: 'down', id: 'ladder' }));
    f.push(put(-4.5, [0.4, RUNG(LADDER.n) - 0.7, 4.8, 5.2], p => { const y = RUNG(LADDER.n); p.piece(rect(0.7, y - 0.36, 4.0, 0.34), { tone: 0.8, dir: 0, puff: 0.1, edge: 0.08 }); armchair(p, 2.5, y - 0.02, 1.36, -1, 0.5); }, { from: 'up', id: 'attop' }));
    f.push(put(-3.2, [0.6, RUNG(LADDER.n) - 0.4, 4.4, 2.2], p => { const y = RUNG(LADDER.n) - 0.04; slime(p, 0.8, 4.6, y + 0.62, y - 0.2, 5); }, { from: 'up', id: 'topmud' }));
    return { flats: f, floor: FL.grass(31) };
  }
  /* a sledge a long way off, with its lantern */
  function far(p, x, y, s) {
    const B = l => blob(l.map(([u, v, k]) => [x + u * s, y + v * s, k])), O = l => open(l.map(([u, v]) => [x + u * s, y + v * s]));
    p.piece(B([[1.3, 0.2, 1], [1.24, 0.8], [1.0, 1.16], [1.5, 1.2], [2.3, 1.16], [2.7, 1.7], [3.05, 1.66], [2.8, 1.1], [2.7, 0.7], [2.74, 0, 1], [2.56, 0, 1], [2.4, 0.66], [1.6, 0.64], [1.5, 0, 1], [1.34, 0, 1]]), { tone: 0.04, dir: 0, edge: 0 });
    p.piece(B([[-1.1, 0.24, 1], [-1.24, 1.1], [-0.9, 1.1], [-0.6, 0.62], [0.6, 0.6], [0.8, 0.24, 1]]), { tone: 0.04, dir: 0, edge: 0 }); p.line(O([[-1.3, 0.08], [0.7, 0.06], [1.0, 0.36]]), 0.08 * s, 0.03); p.line(O([[0.7, 0.5], [1.5, 0.8]]), 0.05 * s, 0.03); for (const [u, h] of [[-0.5, 1.5], [0.0, 1.44], [0.5, 1.6]]) { p.piece(B([[u - 0.2, 0.6, 1], [u - 0.2, 1.1], [u, h - 0.2], [u + 0.2, 1.1], [u + 0.2, 0.6, 1]]), { tone: 0.04, dir: 90, edge: 0 }); p.piece(oval(x + u * s, y + h * s, 0.15 * s), { tone: 0.04, edge: 0 }); }
    p.piece(oval(x + 0.94 * s, y + 0.98 * s, 0.14 * s), { tone: 1, edge: 0.04 }); for (let i = 0; i < 6; i++) { const a = i * 1.047; L(p, [[x + (0.94 + Math.cos(a) * 0.2) * s, y + (0.98 + Math.sin(a) * 0.2) * s], [x + (0.94 + Math.cos(a) * 0.36) * s, y + (0.98 + Math.sin(a) * 0.36) * s]], 0.04, 1); }
  }
  /* two who dance, seen from across the room: he in black, his arm round her waist, her glove on his shoulder */
  function couple(p, x, s, m) {
    const Q = l => l.map(([u, v, k]) => [x + (u - 0.4) * s * m, v * s, k]), B = l => blob(Q(l)), N = (l, w, t) => p.line(open(Q(l)), w * s, t);
    p.piece(B([[0.74, 2.7], [0.36, 1.7], [0.02, 0.06, 1], [2.36, 0.06, 1], [1.96, 1.6], [1.24, 2.7]]), { tone: 0.96, dir: 86, puff: 0.3, edge: 0.07 }); for (const l of [[[0.86, 2.5], [0.7, 1.5], [0.46, 0.2]], [[1.0, 2.5], [1.06, 1.4], [1.1, 0.2]], [[1.14, 2.5], [1.44, 1.5], [1.74, 0.2]]]) N(l, 0.045, 0); N([[0.2, 0.66], [0.7, 0.5], [1.2, 0.66], [1.7, 0.5], [2.2, 0.66]], 0.05, 0); // her skirt
    for (const [i, a, k, f] of [[0, -0.42, -0.42, -0.48], [1, -0.1, 0.06, 0.26]]) limb(p, Q([[a, 2.5], [k, 1.3], [f, 0.1]]), 0.2 * s, 0.13 * s, { far: true, knee: m, pair: m > 0 ? i : 1 - i, tone: 0.03, dir: 88, foot: q => q.piece(B([[f - 0.14, 0.04, 1], [f - 0.12, 0.2], [f + 0.12, 0.2], [f + 0.34, 0.04, 1]]), { tone: 0.03, edge: 0.03 }) }); // his legs step under him
    p.piece(B([[0.66, 3.3], [0.78, 2.6, 1], [1.22, 2.6, 1], [1.44, 3.3], [1.3, 3.5], [0.84, 3.5]]), { tone: 0.72, dir: 80, puff: 0.12, edge: 0.06 }); p.piece(B([[1.0, 3.86], [0.96, 3.6], [0.7, 3.46], [0.74, 3.28], [1.36, 3.28], [1.42, 3.46], [1.22, 3.62], [1.24, 3.86]]), { tone: 1, dir: 0, edge: 0.05 }); // her bodice, her bare neck
    p.piece(B([[1.24, 3.84], [1.36, 4.1], [1.28, 4.42], [1.0, 4.52], [0.8, 4.4], [0.76, 4.2], [0.66, 4.08], [0.76, 4.0], [0.76, 3.88], [0.96, 3.78]]), { tone: 1, dir: 20, puff: 0.06, edge: 0.05 }); p.piece(B([[0.8, 4.38], [0.96, 4.6], [1.26, 4.56], [1.44, 4.28], [1.36, 3.98], [1.2, 3.96], [1.12, 4.2], [0.98, 4.36]]), { tone: 0.1, dir: 60, edge: 0.03 }); p.piece(oval(x + 1.06 * s * m, 4.2 * s, 0.17 * s, 0.2 * s), { tone: 0.1, dir: 30, edge: 0.05 });
    p.piece(B([[-0.3, 4.0], [-0.72, 3.8], [-0.84, 3.2], [-0.7, 2.5], [-0.96, 1.3, 1], [-0.56, 1.36, 1], [-0.3, 2.2], [0.06, 2.3], [0.2, 3.0], [0.14, 3.7], [-0.02, 3.98]]), { tone: 0.03, dir: 86, puff: 0.1, edge: 0.05 }); p.piece(B([[-0.06, 3.96], [0.14, 3.66], [0.18, 3.1], [0.04, 3.2]]), { tone: 1, edge: 0.03 }); // his coat and shirt front
    p.piece(B([[-0.34, 3.96], [-0.5, 4.3], [-0.4, 4.7], [-0.08, 4.86], [0.16, 4.7], [0.18, 4.52], [0.3, 4.38], [0.18, 4.3], [0.18, 4.14], [0.0, 4.02], [-0.1, 3.9]]), { tone: 0.9, dir: 20, puff: 0.06, edge: 0.05 }); p.piece(B([[-0.42, 4.1], [-0.58, 4.5], [-0.4, 4.9], [0.0, 4.98], [0.2, 4.78], [-0.06, 4.7], [-0.24, 4.5], [-0.28, 4.2]]), { tone: 0.04, dir: 40, edge: 0.03 });
    p.piece(B([[1.2, 3.46], [0.6, 3.5], [0.0, 3.86], [-0.28, 3.96], [-0.26, 3.8], [0.4, 3.32], [1.1, 3.22]]), { tone: 1, dir: 0, edge: 0.05 }); // her glove
    p.piece(B([[-0.62, 3.78], [-0.2, 3.62], [0.3, 3.12], [1.14, 3.04], [1.14, 2.8], [0.2, 2.78], [-0.5, 3.24]]), { tone: 0.03, dir: 0, edge: 0.06 }); p.piece(B([[1.1, 3.06], [1.4, 3.0], [1.42, 2.84], [1.1, 2.8]]), { tone: 1, edge: 0.04 }); // his arm and glove
  }

  Object.assign(KT.SETS, { precipice, creation, heartfield, ladder });
  Object.assign(KT.KIT, { bug, slime });
  KT.CONFESSION = { DEPTH, HEART, RUNG, LADDER, railX };
})();
