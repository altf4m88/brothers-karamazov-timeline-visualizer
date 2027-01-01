/* Scenery for the two months, November, the trial and the epilogue. Chapter numbers mark what the book describes. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect, seeded } = KT;
  const { open, boards, logs, branch, limb, folds, icon, hangingLamp, chair, pot, paper, window_, door, table, candlestick, flames, sofa, stove, mirror, picture, beamTop, skyFlat, tree, fence, house, glowFlat, wheel, horse, FL, put, FULL, bushAt, dome, samovar, bottle, cup, plate } = KT.KIT;

  /* ---------- pieces ---------- */
  /* One head in a crowd, in profile. m = 1 looks right. */
  function bust(p, x, y, s, m, kind = 'short', tone = 0.5) {
    const q = (u, v, c) => [x + u * s * m, y + v * s, c], B = a => blob(a.map(z => q(...z))), at = (u, v) => q(u, v).slice(0, 2), ln = (a, w, t = 0) => p.line(open(a.map(z => at(...z))), w * s, t, 0);
    p.piece(B([[-0.95, -0.7, 1], [-0.88, 0.02], [-0.42, 0.32], [0.28, 0.34], [0.62, 0.0], [0.72, -0.7, 1]]), { tone, dir: 84, puff: 0.3 * s, edge: 0.07 * s });
    p.piece(B([[-0.24, 0.16], [-0.24, 0.6], [0.2, 0.6], [0.26, 0.2]]), { tone: 0.75, dir: 10, edge: 0.05 * s });
    p.piece(B([[-0.42, 0.95], [-0.38, 1.35], [0.0, 1.52], [0.36, 1.4], [0.42, 1.14], [0.64, 0.94, 1], [0.46, 0.87], [0.47, 0.7], [0.34, 0.5], [0.0, 0.48], [-0.3, 0.62]]), { tone: 1, dir: 12, puff: 0.2 * s, edge: 0.06 * s });
    p.cut(oval(...at(0.27, 1.1), 0.07 * s, 0.05 * s), { tone: 0 }); ln([[0.14, 1.23], [0.42, 1.24]], 0.06); ln([[0.26, 0.69], [0.45, 0.71]], 0.05); ln([[-0.12, 1.08], [-0.02, 1.0], [-0.1, 0.9]], 0.05);
    if (kind === 'kerchief' || kind === 'bonnet') { p.piece(B([[0.34, 1.42], [0.12, 1.2], [0.04, 0.8], [0.2, 0.46], [-0.2, 0.36], [-0.5, 0.6], [-0.56, 1.2], [-0.2, 1.62], [0.2, 1.6]]), { tone: kind === 'bonnet' ? 0.95 : 0.6, dir: 100, puff: 0.16 * s, edge: 0.06 * s }); if (kind === 'bonnet') for (let i = 0; i < 4; i++) p.piece(oval(...at(-0.5 + i * 0.22, 1.62 + (i % 2) * 0.1), 0.15 * s), { tone: 1, dir: i * 50, puff: 0.07 * s, edge: 0.04 * s }); return; }
    if (kind !== 'bald') p.piece(B([[0.38, 1.34], [0.12, 1.28], [-0.06, 1.06], [-0.2, 0.8], [-0.44, 0.76], [-0.5, 1.2], [-0.3, 1.52], [0.06, 1.62], [0.36, 1.52]]), { tone: kind === 'grey' ? 0.9 : 0.28, dir: 130, puff: 0.1 * s, edge: 0.06 * s });
    if (kind === 'bald') p.piece(B([[-0.44, 1.12], [-0.2, 1.1], [-0.16, 0.8], [-0.44, 0.76]]), { tone: 0.8, dir: 100, edge: 0.05 * s });
    if (kind === 'beard' || kind === 'grey') p.piece(B([[-0.08, 0.92], [0.18, 0.78], [0.5, 0.78], [0.54, 0.5], [0.3, 0.08], [0.08, 0.3]]), { tone: kind === 'grey' ? 0.9 : 0.35, dir: 80, puff: 0.1 * s, edge: 0.06 * s });
  }
  /* One head from behind: the public, sitting between you and the court. */
  function nape(p, x, y, s, kind, tone = 0.25) {
    const q = (u, v, c) => [x + u * s, y + v * s, c], B = a => blob(a.map(z => q(...z)));
    p.piece(B([[-1.0, -0.9, 1], [-0.95, 0.0], [-0.42, 0.34], [0.42, 0.34], [0.95, 0.0], [1.0, -0.9, 1]]), { tone, dir: 90, puff: 0.3 * s, edge: 0.08 * s });
    p.piece(oval(x, y + 0.86 * s, 0.42 * s, 0.54 * s), { tone: kind === 'bald' ? 0.8 : kind === 'grey' ? 0.7 : 0.3, dir: 95, puff: 0.24 * s, edge: 0.08 * s });
    for (const a of [-0.24, -0.08, 0.08, 0.24]) p.line(open([[x + a * s, y + 1.3 * s], [x + a * 1.3 * s, y + 0.5 * s]]), 0.03 * s, kind === 'bald' ? 0 : 0.8, 90);
    if (kind === 'bun') { p.piece(oval(x, y + 1.32 * s, 0.26 * s, 0.22 * s), { tone: 0.45, dir: 30, puff: 0.12 * s, edge: 0.07 * s }); p.piece(oval(x + 0.2 * s, y + 1.2 * s, 0.1 * s), { tone: 1, puff: 0.05 * s, edge: 0.05 * s }); }
    if (kind === 'hat') { p.piece(B([[-0.62, 1.1], [-0.2, 1.0], [0.3, 1.02], [0.66, 1.16], [0.46, 1.5], [0, 1.62], [-0.44, 1.48]]), { tone: 0.6, dir: 10, puff: 0.18 * s, edge: 0.08 * s }); p.piece(B([[-0.5, 1.2], [-0.3, 1.36], [0.3, 1.36], [0.54, 1.22], [0.3, 1.2], [-0.3, 1.18]]), { tone: 1, dir: 0, puff: 0.06 * s, edge: 0.05 * s }); }
    if (kind === 'bonnet') p.piece(B([[-0.5, 0.5], [-0.6, 1.0], [-0.34, 1.5], [0.34, 1.5], [0.6, 1.0], [0.5, 0.5], [0, 0.4]]), { tone: 0.75, dir: 92, puff: 0.24 * s, edge: 0.08 * s });
  }
  function eagle(p, x, y, s, tone = 1) {
    const q = (u, v, c) => [x + u * s, y + v * s, c], B = a => blob(a.map(z => q(...z))), o = (dir, puff = 0.1) => ({ tone, dir, puff: puff * s, edge: 0.05 * s });
    for (const m of [-1, 1]) {
      for (let i = 0; i < 6; i++) { // long flight feathers, spread and pointing down, the outermost highest
        const a = 1.02 - i * 0.43, x0 = 0.62 - i * 0.07, y0 = 0.98 - i * 0.13, l = 0.86 - i * 0.07, c = Math.cos(a), n = Math.sin(a), w = 0.115;
        p.piece(B([[(x0 - n * w) * m, y0 + c * w], [(x0 + c * l * 0.6 - n * w * 1.2) * m, y0 + n * l * 0.6 + c * w * 1.2], [(x0 + c * l) * m, y0 + n * l, 1], [(x0 + c * l * 0.6 + n * w * 1.2) * m, y0 + n * l * 0.6 - c * w * 1.2], [(x0 + n * w) * m, y0 - c * w]]), o(a * 57 * m, 0.05));
      }
      p.piece(B([[0.06 * m, 0.72], [0.34 * m, 1.06], [0.7 * m, 1.2], [0.82 * m, 1.02], [0.6 * m, 0.66], [0.36 * m, 0.22], [0.1 * m, 0.16]]), o(50 * m)); // the shoulder
      p.piece(B([[0.02 * m, 0.7], [0.06 * m, 1.06], [0.2 * m, 1.34], [0.4 * m, 1.42], [0.54 * m, 1.32], [0.74 * m, 1.18, 1], [0.52 * m, 1.18], [0.4 * m, 1.12], [0.3 * m, 0.94], [0.28 * m, 0.66]]), o(90, 0.08)); p.cut(oval(x + 0.42 * m * s, y + 1.3 * s, 0.045 * s), { tone: 0 });
      p.piece(B([[0.1 * m, -0.18], [0.34 * m, -0.34], [0.52 * m, -0.62, 1], [0.36 * m, -0.56, 1], [0.32 * m, -0.7, 1], [0.22 * m, -0.52], [0.04 * m, -0.36]]), o(60 * m, 0.05));
    }
    p.piece(B([[-0.32, 0.74], [0, 0.88], [0.32, 0.74], [0.3, 0.1], [0, -0.3], [-0.3, 0.1]]), o(90, 0.18)); p.piece(B([[-0.12, -0.2], [-0.26, -0.82, 1], [0, -0.96, 1], [0.26, -0.82, 1], [0.12, -0.2]]), o(90, 0.05));
    p.piece(B([[-0.17, 0.62, 1], [0.17, 0.62, 1], [0.17, 0.26], [0, 0.08, 1], [-0.17, 0.26]]), { tone: 0.1, dir: 0, edge: 0.05 * s });
    p.piece(poly([q(-0.2, 1.5), q(0.2, 1.5), q(0.3, 1.8), q(0.12, 1.66), q(0, 1.88), q(-0.12, 1.66), q(-0.3, 1.8)].map(z => z.slice(0, 2))), { tone, dir: 0, edge: 0.05 * s });
  }
  /* A horse at full stretch, cut as one dark shape with the light caught along its back. */
  function steed(p, x, y, s, { tone = 0.1, phase = 0, dip = 0, bow = false } = {}) {
    const h = (u, v) => v - dip * Math.max(0, u - 0.4) * 0.55, q = (u, v, c) => [x + u * s, y + h(u, v) * s, c], B = a => blob(a.map(z => q(...z))), o = { tone, dir: 12, edge: 0.05 }, w = Math.sin(phase) * 0.22;
    const leg = (pts, far) => { const e = pts[2], d = pts[1], a = Math.atan2(e[1] - d[1], e[0] - d[0]), fore = pts[0][0] > 0; limb(p, pts.map(a => [x + a[0] * s, y + a[1] * s]), 0.15 * s, 0.05 * s, { ...o, far, knee: fore ? 1 : -1, runs: { at: [x + (fore ? 1.15 : -1.15) * s, y + (fore ? 0.65 - dip * 0.3 : 0.6) * s], r: [(fore ? 0.55 : 0.62) * s, 0.34 * s], from: (fore ? 0 : Math.PI) + phase + (far ? 0 : 0.5) }, foot: g => g.piece(blob([[-0.03, 0.07], [0.14, 0.1, 1], [0.14, -0.1, 1], [-0.03, -0.07]].map(([u, v, c]) => [x + (e[0] + u * Math.cos(a) - v * Math.sin(a)) * s, y + (e[1] + u * Math.sin(a) + v * Math.cos(a)) * s, c])), o) }); };
    leg([[0.75, 1.25], [1.3 + w, 1.0], [1.72 + w, 1.12]], true); leg([[-0.85, 1.35], [-1.25 - w, 0.95], [-1.95 - w, 0.86]], true);
    p.piece(B([[-1.05, 1.62], [-1.5, 1.86], [-2.1, 1.7], [-2.75, 1.86, 1], [-2.3, 1.5], [-2.55, 1.36, 1], [-1.9, 1.38], [-1.4, 1.46], [-1.05, 1.36]]), { ...o, dir: 170 });
    p.piece(B([[-1.16, 1.5], [-0.98, 1.8], [-0.4, 1.74], [0.2, 1.72], [0.62, 1.92], [0.98, 2.34], [1.28, 2.66], [1.34, 2.94, 1], [1.46, 2.68], [1.74, 2.46], [2.06, 2.16], [2.04, 2.0], [1.84, 1.97], [1.56, 2.16], [1.36, 2.12], [1.18, 1.72], [1.1, 1.32], [0.8, 1.04], [0.2, 1.06], [-0.44, 1.2], [-0.84, 1.14]]), { ...o, puff: 0.3 * s });
    p.piece(B([[1.34, 2.74], [1.02, 2.72], [0.6, 2.98, 1], [0.78, 2.6], [0.3, 2.72, 1], [0.56, 2.36], [0.02, 2.36, 1], [0.42, 2.02], [0.72, 1.98], [1.04, 2.36]]), { ...o, tone: tone * 0.6, dir: 165 });
    leg([[0.92, 1.3], [1.46 - w, 1.36], [1.78 - w, 0.86]]); leg([[-0.74, 1.35], [-0.96 + w, 0.8], [-1.6 + w, 0.5]]);
    const hi = (a, k = 0.045) => p.line(open(a.map(z => q(...z).slice(0, 2))), k * s, 1, 0); hi([[-1.12, 1.6], [-0.96, 1.78], [-0.4, 1.72], [0.2, 1.7], [0.5, 1.82]]); hi([[1.46, 2.66], [1.74, 2.44], [2.04, 2.15]]); hi([[1.1, 1.4], [1.2, 1.76], [1.36, 2.1]], 0.035); p.cut(oval(...q(1.52, 2.44).slice(0, 2), 0.05 * s), { tone: 1 });
    hi([[1.66, 2.5], [1.58, 2.16]], 0.03); hi([[0.62, 1.88], [0.7, 1.4], [0.62, 1.06]], 0.05); hi([[2.0, 2.08], [1.2, 1.9], [0.2, 1.62], [-1.0, 1.5], [-2.6, 1.7]], 0.025);
    if (bow) { const c = [[0.62, 1.5], [0.42, 2.5], [0.62, 3.3], [1.05, 3.62], [1.5, 3.3], [1.68, 2.5], [1.4, 1.5]].map(z => q(...z).slice(0, 2)); p.line(open(c), 0.17 * s, 0); p.line(open(c), 0.1 * s, 1, 30); const b = q(1.05, 3.4); p.piece(blob([[b[0], b[1] + 0.14, 1], [b[0] + 0.14 * s, b[1] - 0.1], [b[0] + 0.17 * s, b[1] - 0.3, 1], [b[0] - 0.17 * s, b[1] - 0.3, 1], [b[0] - 0.14 * s, b[1] - 0.1]]), { tone: 1, dir: 0, edge: 0.04 }); }
  }
  const paned = (p, x, y, w, h, night) => { p.piece(blob([[x - 0.25, y - 0.2, 1], [x - 0.25, y + h * 0.86], [x + w / 2, y + h + 0.3], [x + w + 0.25, y + h * 0.86], [x + w + 0.25, y - 0.2, 1]]), { tone: 0.9, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(blob([[x, y, 1], [x, y + h * 0.84], [x + w / 2, y + h], [x + w, y + h * 0.84], [x + w, y, 1]]), { tone: night ? 0.06 : 1, dir: 118, edge: 0.05 }); for (let i = 1; i < 3; i++) p.piece(rect(x + w * i / 3 - 0.05, y, 0.1, h * 0.93), { tone: 0.5, dir: 90 }); for (let i = 1; i < 5; i++) p.piece(rect(x, y + h * i / 5 - 0.05, w, 0.1), { tone: 0.5, dir: 0 }); };
  const balusters = (p, x0, x1, y, h, tone = 0.8, step = 0.62) => { for (let x = x0 + step / 2; x < x1; x += step) p.piece(blob([[x - 0.09, y, 1], [x - 0.07, y + h * 0.14], [x - 0.17, y + h * 0.38], [x - 0.06, y + h * 0.66], [x - 0.09, y + h * 0.86, 1], [x + 0.09, y + h * 0.86, 1], [x + 0.06, y + h * 0.66], [x + 0.17, y + h * 0.38], [x + 0.07, y + h * 0.14], [x + 0.09, y, 1]]), { tone, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(rect(x0, y + h * 0.84, x1 - x0, h * 0.18), { tone: 1, dir: 0, puff: 0.08, edge: 0.06 }); p.piece(rect(x0, y, x1 - x0, h * 0.1), { tone: 0.8, dir: 0, edge: 0.05 }); };
  /* wind made visible: long white cuts that blow across */
  const gusts = (z, sd, v, k = 1, every = 30) => put(z, [-34, 0.4, 64, 10.6], p => { const r = seeded(sd); for (let i = 0; i < 26 * k; i++) { const x0 = r() * 26, y = 0.9 + r() * 9.2, w = 1.6 + r() * 3.4, c = r() * 0.6 - 0.1; for (const o of [-34, -4]) p.line(open([[x0 + o, y], [x0 + o + w * 0.5, y + c], [x0 + o + w, y + c * 0.4]]), 0.05 + r() * 0.05, 1, 0); } }, { self: 0.55, drift: { v, every }, ppu: 34, from: 'left' });
  const cover = (p, x0, x1, y, h, tone = 0.95, r = seeded(5)) => { p.piece(blob([[x0, y, 1], [x0 + 0.05, y + h * 0.9], [x0 + (x1 - x0) * 0.3, y + h * 1.04], [x0 + (x1 - x0) * 0.66, y + h], [x1 - 0.1, y + h * 1.08], [x1 + 0.1, y + h * 0.7], [x1, y, 1]]), { tone, dir: 84, puff: 0.35, edge: 0.06, folds: g => { g.lineWidth = 0.1; g.strokeStyle = '#000'; for (let i = 0; i < 7; i++) { const a = x0 + (x1 - x0) * (i + 0.5) / 7; g.stroke(open([[a, y + h], [a + 0.15, y + h * 0.5], [a - 0.05, y]])); } } }); for (let i = 0; i < Math.floor((x1 - x0) / 0.62); i++) for (let j = 0; j < Math.floor(h / 0.4); j++) if ((i + j) % 2) p.cut(blob([[x0 + 0.35 + i * 0.62, y + 0.35 + j * 0.4, 1], [x0 + 0.47 + i * 0.62, y + 0.22 + j * 0.4], [x0 + 0.35 + i * 0.62, y + 0.09 + j * 0.4, 1], [x0 + 0.23 + i * 0.62, y + 0.22 + j * 0.4]]), { tone: 0.03 }); };
  const pillow = (p, x, y, w, h) => { p.piece(blob([[x, y + 0.05], [x - 0.08, y + h * 0.6], [x + w * 0.2, y + h], [x + w * 0.8, y + h * 0.95], [x + w + 0.08, y + h * 0.55], [x + w * 0.95, y]]), { tone: 1, dir: 30, puff: 0.22, edge: 0.06 }); };
  const crow = (p, x, y, s, m = 1) => { p.piece(blob([[x - 0.5 * s * m, y + 0.05 * s, 1], [x - 0.1 * s * m, y + 0.34 * s], [x + 0.2 * s * m, y + 0.5 * s], [x + 0.36 * s * m, y + 0.44 * s], [x + 0.56 * s * m, y + 0.34 * s, 1], [x + 0.32 * s * m, y + 0.26 * s], [x + 0.14 * s * m, y + 0.02 * s]]), { tone: 0.06, dir: 0, edge: 0.05 }); p.line(open([[x - 0.3 * s * m, y + 0.14 * s], [x + 0.06 * s * m, y + 0.28 * s]]), 0.035 * s, 0.9, 0); };

  /* ===================================================================== The two months ===================================================================== */
  /* Grushenka's bedroom in the sleet: Maximov "sat down on the sofa, drenched and scared" (XI.1). */
  /* The burial has half a sentence in the book (XI.6): "the funeral took place the day before he came back". The wire is what the chapter talks about. */
  function burial() {
    const f = [skyFlat('grey', { seed: 41 })];
    f.push(put(-10.4, [-15, 0, 30, 9.4], p => { p.piece(blob([[-15, 0, 1], [-15, 2.6, 1], [-9, 3.3], [-3, 2.4], [4, 2.9], [10, 2.2], [15, 2.9, 1], [15, 0, 1]]), { tone: 0.5, dir: 6, puff: 0.7, edge: 0.05 }); p.piece(rect(4.4, 2.4, 3.2, 2.4), { tone: 0.95, dir: 0, puff: 0.2, edge: 0.05 }); p.piece(rect(4.2, 4.66, 3.6, 0.24), { tone: 1, dir: 0, edge: 0.05 }); for (const x of [4.9, 6.0, 7.1]) p.piece(blob([[x - 0.22, 3.1, 1], [x - 0.22, 3.9], [x, 4.2], [x + 0.22, 3.9], [x + 0.22, 3.1, 1]]), { tone: 0.03, edge: 0.05 }); dome(p, 4.8, 4.8, 0.8, 1.2, 0.7); dome(p, 7.2, 4.8, 0.8, 1.2, 0.7); dome(p, 6.0, 4.7, 1.7, 2.4, 0.7); p.line(open([[6.0, 7.0], [6.0, 7.9]]), 0.09, 1, 90); p.line(open([[5.7, 7.6], [6.3, 7.6]]), 0.08, 1, 0); const r = seeded(6); for (let i = 0; i < 15; i++) { const x = -13 + i * 1.15 + r() * 0.5, h = 0.8 + r() * 0.7, y = 2.5 + Math.sin(i) * 0.2; p.line(open([[x, y], [x + 0.05, y + h]]), 0.1, 0.9, 90); p.line(open([[x - 0.26, y + h * 0.72], [x + 0.3, y + h * 0.74]]), 0.08, 0.9, 0); } }, { from: 'left' }));
    const poles = [[-11.5, 9.4], [-5.2, 9.1], [1.4, 8.9], [8.2, 9.2]], sag = (a, b, u, y) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(u * 3.14) * 0.75 + y];
    f.push(put(-7.2, [-14, 0, 28, 10.6], p => {
      for (const [x, h] of poles) { p.piece(rect(x - 0.13, 0, 0.26, h + 0.5), { tone: 0.85, dir: 90, puff: 0.1, edge: 0.06 }); for (const y of [0.1, -0.5]) { p.piece(rect(x - 0.75, h + y, 1.5, 0.15), { tone: 0.85, dir: 0, edge: 0.05 }); for (const d of [-0.6, 0.6]) p.piece(blob([[x + d - 0.1, h + y + 0.15, 1], [x + d - 0.1, h + y + 0.4], [x + d + 0.1, h + y + 0.4], [x + d + 0.1, h + y + 0.15, 1]]), { tone: 1, dir: 0, edge: 0.04 }); } }
      const E = [[-18, 9.4], ...poles, [15, 9.2]]; for (const y of [0.32, -0.28]) for (let i = 0; i < E.length - 1; i++) p.line(open([0, 0.2, 0.4, 0.6, 0.8, 1].map(u => sag(E[i], E[i + 1], u, y))), 0.07, 0.02);
      for (const [i, u, m] of [[1, 0.3, 1], [1, 0.42, -1], [2, 0.55, 1], [2, 0.66, 1], [2, 0.76, -1], [3, 0.4, -1]]) crow(p, ...sag(E[i], E[i + 1], u, 0.34), 1.1, m);
    }, { from: 'right', self: 0.1 }));
    f.push(put(-7.1, [-16.4, 8.0, 3, 1.6], p => p.piece(oval(-15, 8.75, 0.2, 0.14), { tone: 1 }), { self: 1.3, spot: '#ffd070', spotK: 1, id: 'pulse' }));
    f.push(put(-4.2, [-3.6, 2.6, 7.6, 2.4], p => { p.piece(poly([[-2.9, 3.0], [2.9, 3.0], [3.35, 3.55], [2.8, 4.2], [-2.8, 4.2], [-3.1, 3.5]]), { tone: 0.85, dir: 0, puff: 0.3, edge: 0.07 }); p.piece(poly([[-3.0, 3.86], [3.0, 3.86], [2.6, 4.42], [-2.6, 4.42]]), { tone: 1, dir: 0, puff: 0.16, edge: 0.06 }); p.line(open([[-1.2, 4.2], [0.8, 4.2]]), 0.1); p.line(open([[-0.6, 4.02], [-0.6, 4.38]]), 0.1); for (const x of [-2.2, 0, 2.2]) p.piece(rect(x - 0.1, 3.02, 0.2, 0.8), { tone: 0.3, dir: 90, edge: 0.04 }); }, { from: 'left', id: 'coffin', self: 0.12 }));
    f.push(put(-2.2, [2.6, 0, 6.6, 3.8], p => { p.piece(blob([[2.9, 0, 1], [3.5, 0.8], [4.5, 1.5], [5.8, 1.7], [7.4, 1.2], [8.6, 0.4], [9, 0, 1]]), { tone: 0.42, dir: 30, puff: 0.5, edge: 0.07 }); const r = seeded(18); for (let i = 0; i < 40; i++) { const u = r(), x = 3.4 + u * 4.8; p.piece(oval(x, r() * 1.3 * Math.sin(u * 3), 0.14 + r() * 0.12, 0.1), { tone: 0.3 + r() * 0.5, dir: r() * 180, puff: 0.05, edge: 0.04 }); } p.piece(rect(6.0, 1.1, 0.16, 2.2), { tone: 0.95, dir: 90, edge: 0.05 }); p.piece(rect(5.75, 3.2, 0.66, 0.15), { tone: 0.95, dir: 0, edge: 0.05 }); }, { from: 'right' }));
    f.push(put(-1.7, [1.0, 0, 3.4, 0.9], p => p.piece(blob([[1.2, 0.05, 1], [1.7, 0.5, 1], [3.9, 0.5, 1], [3.5, 0.05, 1]]), { tone: 0.01, edge: 0.09 }), { from: 'down' }));
    return { flats: f, floor: FL.road(73) };
  }
  /* The town hospital (XI.6); and, small, the prison ward with "a grating over the window" (Epilogue, 2) */
  function ward({ small = false } = {}) {
    const f = [], bedEnd = (p, x) => { p.line(open([[x, 0], [x, 2.6], [x + 0.12, 2.86], [x + 0.24, 2.6], [x + 0.24, 0]]), 0.12, 0.95, 90); };
    if (!small) {
      f.push(put(-6.8, FULL, p => { p.piece(rect(-13, 0, 26, 12.4), { tone: 0.86, dir: 0 }); p.piece(rect(-13, 0, 26, 3.0), { tone: 0.5, dir: 90, edge: 0.06 }); p.piece(rect(-13, 2.95, 26, 0.16), { tone: 1, dir: 0, edge: 0.05 }); const r = seeded(4); for (let i = 0; i < 26; i++) { const x = -12 + r() * 24, y = 3.6 + r() * 6; p.line(open([[x, y], [x + 0.6 + r(), y + (r() - 0.5) * 0.4]]), 0.035); } for (const x of [-7.2, -1.2, 4.8]) paned(p, x, 3.8, 2.3, 4.6); }));
      f.push(put(-5.6, [1.8, 0, 7.8, 4.8], p => { // "a tradesman of the town, swollen with dropsy"
        bedEnd(p, 2.3); bedEnd(p, 8.9); p.piece(rect(2.4, 0.6, 6.6, 0.55), { tone: 0.8, dir: 0, edge: 0.05 }); pillow(p, 7.3, 1.1, 1.6, 1.0);
        p.piece(oval(7.45, 2.2, 0.66, 0.6), { tone: 1, dir: 10, puff: 0.35, edge: 0.07 }); p.piece(blob([[7.0, 1.7], [7.1, 1.2], [7.8, 1.1], [7.9, 1.7]]), { tone: 0.55, dir: 80, edge: 0.05 }); p.piece(blob([[7.3, 2.5], [7.26, 2.74], [7.44, 2.84], [7.5, 2.52]]), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 }); p.line(open([[7.0, 2.44], [7.14, 2.38], [7.2, 2.46]]), 0.05); p.line(open([[6.86, 2.18], [7.0, 2.06]]), 0.05);
        p.piece(blob([[2.6, 0.7, 1], [2.7, 1.9], [3.5, 2.6], [4.4, 3.9], [5.7, 4.3], [6.6, 3.4], [7.0, 1.9], [7.1, 0.7, 1]]), { tone: 0.95, dir: 82, puff: 1.1, edge: 0.07, folds: g => { g.lineWidth = 0.12; g.strokeStyle = '#000'; for (const a of [[3.4, 2.2, 3.3], [4.6, 3.8, 4.2], [5.6, 4.0, 5.8], [6.4, 3.0, 6.7]]) g.stroke(open([[a[0], a[1]], [a[2], 0.8]])); } });
      }, { from: 'right' }));
      f.push(put(-4.4, [-7.4, 0, 6.6, 3.4], p => { bedEnd(p, -7.0); bedEnd(p, -1.6); p.piece(rect(-6.9, 0.55, 5.5, 0.6), { tone: 0.8, dir: 0, edge: 0.05 }); pillow(p, -6.8, 1.1, 1.5, 1.2); }, { from: 'left' }));
      f.push(put(-3.4, [-6.0, 0, 5.0, 2.4], p => { p.piece(blob([[-5.4, 0.55, 1], [-5.3, 1.5], [-4.0, 1.75], [-2.6, 1.68], [-1.7, 1.75], [-1.45, 1.3], [-1.6, 0.55, 1]]), { tone: 0.62, dir: 88, puff: 0.35, edge: 0.06 }); for (const y of [0.85, 1.15]) p.line(open([[-5.35, y], [-3.4, y + 0.12], [-1.55, y]]), 0.09, 1, 0); }, { from: 'left' }));
      f.push(put(-3.0, [-0.9, 0, 1.8, 3.2], p => { p.piece(rect(-0.6, 0, 1.1, 1.7), { tone: 0.6, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(rect(-0.75, 1.66, 1.4, 0.16), { tone: 1, dir: 0, edge: 0.05 }); bottle(p, -0.3, 1.82, 0.9, 0.6); cup(p, 0.25, 1.82, 0.9); }, { from: 'down' }));
      return { flats: f, floor: FL.wood(75, 0.8) };
    }
    f.push(put(-6.2, FULL, p => { const r = seeded(14); for (let i = 0; i < 18; i++) for (let j = 0; j < 14; j++) p.piece(rect(-13 + j * 1.9 + (i % 2) * 0.95, i * 0.7, 1.86, 0.66), { tone: 0.3 + r() * 0.14, dir: (r() - 0.5) * 8, puff: 0.1, edge: 0.04 });
      p.piece(rect(-4.6, 4.7, 3.6, 3.3), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(-4.2, 5.05, 2.8, 2.6), { tone: 1, dir: 118, edge: 0.05 }); for (let i = 1; i < 6; i++) p.piece(rect(-4.2 + i * 0.467 - 0.06, 5.05, 0.12, 2.6), { tone: 0.03 }); for (let i = 1; i < 5; i++) p.piece(rect(-4.2, 5.05 + i * 0.52 - 0.06, 2.8, 0.12), { tone: 0.03 });
      p.piece(rect(4.6, 0, 3.0, 6.0), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(4.9, 0, 2.4, 5.7), { tone: 0.02, edge: 0.05 }); }));
    f.push(put(-6.1, [-1.6, 0, 6.6, 7.0], p => { for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const x = -1.0 + i * 0.62 + j * 0.42, y = 4.6 - j * 0.78 + i * 0.02; p.piece(poly([[x, y], [x + 0.46, y - 0.02], [x + 0.82, y - 0.64], [x + 0.36, y - 0.62]]), { tone: 1, dir: 118 }); } }, { self: 0.2, spot: '#ffe9b8', spotK: 0.5 })); // the grating's light, thrown on the wall
    f.push(put(-4.6, [-6.4, 0, 7.6, 3.4], p => { bedEnd(p, -5.9); bedEnd(p, 0.3); p.piece(rect(-5.8, 0.55, 6.2, 0.6), { tone: 0.8, dir: 0, edge: 0.05 }); p.piece(rect(-5.75, 0.98, 6.1, 0.24), { tone: 1, dir: 84, puff: 0.1, edge: 0.05 }); pillow(p, -5.7, 1.15, 1.4, 1.0); }, { from: 'left' }));
    f.push(put(-3.2, [-7.6, 0, 2.6, 3.4], p => { p.piece(rect(-7.2, 1.4, 1.7, 0.18), { tone: 1, dir: 0, edge: 0.05 }); for (const x of [-7.05, -5.8]) p.piece(rect(x, 0, 0.16, 1.4), { tone: 0.7, dir: 90, edge: 0.04 }); p.piece(blob([[-6.8, 1.58, 1], [-7.0, 2.0], [-5.7, 2.0], [-5.9, 1.58, 1]]), { tone: 1, dir: 0, puff: 0.14, edge: 0.05 }); }, { from: 'left' }));
    f.push(beamTop(8.7, 0.35));
    return { flats: f, floor: FL.wood(77, 0.45) };
  }
  /* Marya Kondratyevna's cottage: "The walls were gay with blue paper ... and in the cracks under it cockroaches swarmed" (XI.7).
     state: 'visit' (the second time), 'sofa' (the third: table drawn up, a bed made on it), 'after' */
  /* The drunken letter as big as a wall: "a dirty piece of ordinary paper ... figures scrawled on the back of it" (XI.7) */

  /* ===================================================================== November ===================================================================== */
  /* "a keen dry wind ... especially about the market-place" (X.1); wagons, and "that cursed goose" (X.5) */
  /* The captain's room: "On the left was a large Russian stove ... a string running across the room, and on it there were rags hanging" (IV.6); "his little bed under the ikons in the corner" (X.5) */
  function captainroom({ empty = false } = {}) {
    const f = [];
    f.push(put(-6.4, FULL, p => { logs(p, -13, 0, 26, 12.4, { size: 0.6, tone: empty ? 0.34 : 0.5, r: seeded(83) }); window_(p, -3.6, 3.6, 2.4, 3.0, { night: false, panes: [2, 3] }); icon(p, 4.6, 5.6, 1.7, 2.3); icon(p, 3.3, 5.9, 1.05, 1.4, { child: false }); icon(p, 6.6, 5.9, 1.05, 1.4, { child: false }); p.piece(rect(3.0, 5.36, 5.0, 0.2), { tone: 0.95, dir: 0, edge: 0.05 }); }));
    f.push(put(-6.0, [4.3, 3.6, 2.4, 5.2], p => hangingLamp(p, 5.5, 5.1, 8.7), { self: 0.5, spot: '#ffc766', spotK: 0.8 }));
    f.push(put(-5.7, [-10, 0, 5.0, 10], p => { p.piece(rect(-9.6, 0, 4.0, 5.2), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.06 }); p.piece(rect(-9.8, 5.1, 4.4, 0.3), { tone: 1, dir: 0, puff: 0.1, edge: 0.06 }); p.piece(rect(-8.8, 5.4, 1.8, 4.6), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.06 }); p.piece(blob([[-8.8, 1.5, 1], [-8.8, 3.0], [-7.6, 3.9], [-6.4, 3.0], [-6.4, 1.5, 1]]), { tone: 0.03, edge: 0.07 }); for (const [x, y] of [[-9.2, 4.4], [-6.0, 4.4], [-6.0, 0.6]]) p.line(open([[x, y], [x + 0.4, y - 0.3]]), 0.04); }, { from: 'left' }));
    f.push(put(-5.0, [-6.4, 5.0, 5.4, 3.4], p => { const Y = x => 7.7 - Math.sin((x + 6.2) / 5 * 3.14) * 0.4; p.line(open([-6.2, -4.9, -3.7, -2.4, -1.2].map(x => [x, Y(x)])), 0.06, 1, 0); for (const [x, w, h, t] of [[-5.6, 0.8, 1.5, 0.9], [-4.5, 0.6, 1.1, 0.5], [-3.5, 0.9, 1.7, 1], [-2.3, 0.6, 1.0, 0.7]]) p.piece(blob([[x - w / 2, Y(x), 1], [x + w / 2, Y(x), 1], [x + w * 0.55, Y(x) - h * 0.7], [x + w * 0.2, Y(x) - h, 1], [x, Y(x) - h * 0.8, 1], [x - w * 0.4, Y(x) - h * 0.95, 1]]), { tone: t, dir: 88, puff: 0.12, edge: 0.05 }); }, { from: 'up', jog: { rate: 0.7, up: 0.03, tip: 0.006 } }));
    f.push(put(-5.1, [1.2, 0, 7.0, 3.2], p => { for (const [x, h] of [[1.6, 1.9], [7.2, 2.7]]) p.piece(rect(x, 0, 0.26, h), { tone: 0.8, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(1.7, 0.45, 5.6, 0.6), { tone: 0.6, dir: 0, puff: 0.12, edge: 0.05 }); if (empty) { p.piece(blob([[1.9, 0.95, 1], [1.9, 1.35], [4.4, 1.42], [7.1, 1.35], [7.1, 0.95, 1]]), { tone: 1, dir: 4, puff: 0.16, edge: 0.06 }); p.piece(blob([[5.75, 1.3], [5.7, 1.8], [6.4, 1.95], [7.05, 1.8], [7.05, 1.3]]), { tone: 1, dir: 30, puff: 0.24, edge: 0.06 }); p.line(open([[6.1, 1.78], [6.4, 1.6], [6.74, 1.78]]), 0.05); } else pillow(p, 5.7, 1.0, 1.4, 1.4); }, { from: 'right' }));
    if (!empty) f.push(put(-4.0, [1.4, 0, 5.6, 2.2], p => cover(p, 1.9, 6.0, 0.4, 1.25, 0.9), { from: 'right' }));
    if (empty) { // "Ilusha's little boots, which the landlady had put tidily side by side"
      f.push(put(-3.4, [2.0, 0, 3.0, 2.0], p => { for (const x of [2.75, 3.75]) { p.piece(blob([[x - 0.3, 1.42, 1], [x + 0.3, 1.42, 1], [x + 0.26, 0.75], [x + 0.62, 0.5], [x + 0.72, 0.12, 1], [x - 0.32, 0.12, 1], [x - 0.26, 0.7]]), { tone: 0.75, dir: 88, puff: 0.2, edge: 0.07 }); p.piece(rect(x - 0.36, 0, 1.12, 0.15), { tone: 0.95, dir: 0, edge: 0.05 }); p.piece(poly([[x - 0.12, 0.66], [x + 0.2, 0.62], [x + 0.22, 0.32], [x - 0.1, 0.34]]), { tone: 1, dir: 45, edge: 0.05 }); p.line(oval(x, 1.42, 0.27, 0.08), 0.06, 1, 0); } }, { from: 'down', self: 0.4, id: 'boots' }));
      f.push(put(-2.6, [-3.4, 0, 3.6, 1.8], p => { p.piece(rect(-3.0, 0.95, 2.9, 0.22), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-2.7, -0.7]) p.piece(rect(x, 0, 0.22, 0.95), { tone: 0.6, dir: 90, edge: 0.05 }); }, { from: 'left' }));
    } else f.push(put(-3.0, [-5.4, 0, 3.6, 3.0], p => { p.piece(rect(-5.0, 1.0, 2.7, 0.24), { tone: 0.95, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-4.7, -2.8]) p.piece(rect(x, 0, 0.22, 1.0), { tone: 0.6, dir: 90, edge: 0.05 }); }, { from: 'left' }));
    f.push(beamTop(8.7, 0.4));
    return { flats: f, floor: FL.wood(85, empty ? 0.36 : 0.52) };
  }
  /* Grushenka's parlour in November: "A pack of cards dealt for a game of 'fools' lay on the table" (XI.1) */
  /* Above, the prison; below, the place he sings about: "from the bowels of the earth a glorious hymn to God" (XI.4) */
  /* "They were just under a lamp-post ... The bits were scattered by the wind." (XI.5) */
  /* Smerdyakov's room again, seen from the same side: cottage({ state: 'sofa' }) and ({ state: 'after' }).
     The road there and back: "fine dry snow began falling thickly ... There were scarcely any lamp-posts" (XI.8) */
  /* Ivan's lodging, the sofa "against the opposite wall", two candles nearly burnt out, and the window (XI.9-10) */

  /* ===================================================================== The trial ===================================================================== */
  /* One court, six ways of looking at it. "Our court is the best hall in the town" (XII.1). */

  /* Katerina's drawing-room by day: "In the next room Ivan Fyodorovitch lay unconscious in a high fever" (Epilogue, 1) */
  function nextroom() {
    const s = KT.SETS.katroom({ night: false, candle: false, drawn: true });
    s.flats.push(put(-6.75, [-2.6, 0, 4.4, 8], p => { p.piece(rect(-2.6, 0, 4.4, 8), { tone: 0.36, dir: 90 }); p.piece(rect(-2.3, 0, 0.24, 3.0), { tone: 0.8, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(-2.2, 0.9, 4, 0.5), { tone: 0.7, dir: 0, edge: 0.05 }); pillow(p, -2.05, 1.35, 1.4, 1.0); }));
    s.flats.push(put(-6.55, [-1.4, 0, 3.0, 2.8], p => cover(p, -0.7, 1.5, 0.9, 1.45, 1), {}));
    return s;
  }
  Object.assign(KT.SETS, { burial, ward, captainroom, nextroom });
  Object.assign(KT.KIT, { steed, bust, nape, eagle, paned, balusters, gusts, cover, pillow, crow });
})();
