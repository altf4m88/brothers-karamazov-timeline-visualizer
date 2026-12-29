/* Book XII: the district court, one room for the whole day of the trial, laid out as XII.1 describes it.
   The three judges sit on a raised platform. On their right, which is our left, is the jury; on their left the prisoner with his counsel. "In the middle of the court, near the judges, was a table with the ‘material proofs.’"
   The ladies are in the gallery, the lawyers stand packed behind a partition, and the public has its back to us.
   Behind the judges hang red drapes with the Emperor's portrait. What a witness tells is played there: the portrait goes up and the drapes open.
   See sets.js for the drawing helpers. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect, seeded } = KT;
  const { open, branch, leaf, boards, logs, folds, chair, paper, door, table, candlestick, bookcase, bed, picture, balusters, paned, put, FULL, FL, bust, nape, eagle, steed, horse, wheel, text, tree, gusts, house, armchair, sofa, pillow, cover, icon, chandelier } = KT.KIT;

  /* the same helpers at another place and size */
  const off = (p, dx, dy, s, draw) => { const q = Object.create(p); Object.assign(q, { x0: (p.x0 - dx) / s, y0: (p.y0 - dy) / s, w: p.w / s, h: p.h / s, ppu: p.ppu * s }); p.g.save(); p.g.translate(dx, dy); p.g.scale(s, s); draw(q); p.g.restore(); };
  const fringe = (p, x0, x1, y, h) => { p.piece(rect(x0, y, x1 - x0, 0.14), { tone: 1, dir: 0, edge: 0.04 }); for (let x = x0 + 0.08; x < x1; x += 0.17) p.line(open([[x, y], [x, y - h]]), 0.07, 1, 90); };
  const star = (x, y, s) => blob([0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * 0.7854, k = i % 2 ? 0.36 : 1; return [x + Math.cos(a) * s * k, y + Math.sin(a) * s * k, 1]; }));

  /* the opening behind the judges */
  const X0 = -3.5, X1 = 4.7, Y0 = 5.1, Y1 = 10.6, MID = 0.6, V = [-5, 4.6, 11.2, 7.2];

  /* the light of the day goes with the hours: wall, window panes */
  const HOUR = { morning: [0.8, 1], noon: [0.76, 1], after: [0.72, 1], gold: [0.66, 0.92], dusk: [0.5, 0.4], lamps: [0.42, 0.05], night: [0.36, 0.04] };

  function backWall(hour) {
    const [tone, pane] = HOUR[hour], f = [];
    const win = (p, x, y, w, h) => { paned(p, x, y, w, h); if (pane < 1) p.cut(blob([[x, y, 1], [x, y + h * 0.84], [x + w / 2, y + h], [x + w, y + h * 0.84], [x + w, y, 1]]), { tone: pane, dir: 118 }); if (pane < 1) { for (let i = 1; i < 3; i++) p.piece(rect(x + w * i / 3 - 0.05, y, 0.1, h * 0.93), { tone: 0.6, dir: 90 }); for (let i = 1; i < 5; i++) p.piece(rect(x, y + h * i / 5 - 0.05, w, 0.1), { tone: 0.6, dir: 0 }); } };
    f.push(put(-9.4, FULL, p => {
      p.piece(rect(-13, 0, 26, 12.4), { tone, dir: 0 }); for (let i = 0; i < 12; i++) p.line(open([[-13, i * 1.05], [13, i * 1.05]]), 0.03);
      p.piece(rect(-13, 0, 26, 3.6), { tone: tone * 0.5, dir: 90, edge: 0.05 }); for (let i = 0; i < 17; i++) p.piece(rect(-12.9 + i * 1.55, 0.4, 1.3, 2.8), { tone: tone * 0.42, dir: 90, puff: 0.12, edge: 0.05 }); p.piece(rect(-13, 3.5, 26, 0.22), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 });
      win(p, 7.35, 4.4, 2.5, 5.9); win(p, -8.4, 4.4, 2.5, 5.9); win(p, -12.2, 4.4, 2.5, 5.9);
      for (const x of [-5.0, 5.55, 10.5]) { p.piece(rect(x, 0, 0.66, 11.4), { tone: Math.min(1, tone * 1.3), dir: 90, puff: 0.25, edge: 0.06 }); p.piece(rect(x - 0.2, 10.9, 1.06, 0.4), { tone: 1, dir: 0, edge: 0.05 }); }
      p.piece(rect(X0 - 0.42, Y0 - 0.42, X1 - X0 + 0.84, Y1 - Y0 + 0.84), { tone: 0.95, dir: 45, puff: 0.2, edge: 0.08 }); p.piece(rect(X0 - 0.14, Y0 - 0.14, X1 - X0 + 0.28, Y1 - Y0 + 0.28), { tone: 0.3, dir: 0, edge: 0.05 });
      p.hole(rect(X0, Y0, X1 - X0, Y1 - Y0));
    }, { id: 'cwall' }));
    for (const [x, id] of [[12.8, 'cwallR'], [-17.8, 'cwallL']]) f.push(put(-9.45, [x, 0, 5, 12.4], p => { p.piece(rect(x, 0, 5, 12.4), { tone, dir: 0 }); for (let i = 0; i < 12; i++) p.line(open([[x, i * 1.05], [x + 5, i * 1.05]]), 0.03); p.piece(rect(x, 0, 5, 3.6), { tone: tone * 0.5, dir: 90, edge: 0.05 }); p.piece(rect(x, 3.5, 5, 0.22), { tone: 1, dir: 0, puff: 0.08, edge: 0.05 }); }, { id })); // seen when the camera is with the prisoner, or with the jury
    return f;
  }
  /* the drapes, and the Emperor in front of them */
  const drapes = () => [
    put(-9.32, [X0 - 0.3, Y0 - 0.3, 4.6, 6.2], p => folds(p, X0 - 0.05, MID + 0.12, Y0 - 0.05, Y1 + 0.2, 7, { tone: 0.62, hem: 0 }), { id: 'cdrapeL', hinge: X0, spot: '#9c3237', spotK: 0.55 }),
    put(-9.3, [MID - 0.4, Y0 - 0.3, 4.8, 6.2], p => folds(p, MID - 0.12, X1 + 0.05, Y0 - 0.05, Y1 + 0.2, 7, { tone: 0.62, hem: 0, r: seeded(8) }), { id: 'cdrapeR', hinge: X1, spot: '#9c3237', spotK: 0.55 }),
    put(-9.2, [MID - 1.7, Y0 - 0.2, 3.4, 6.0], p => picture(p, MID - 1.25, 5.5, 2.5, 4.4, 2), { id: 'ctsar' }),
    put(-9.1, [X0 - 0.7, 10.0, X1 - X0 + 1.4, 1.6], p => { const n = 6, w = (X1 - X0 + 0.8) / n; for (let i = 0; i < n; i++) { const x = X0 - 0.4 + i * w; p.piece(blob([[x, 11.1, 1], [x + w, 11.1, 1], [x + w * 0.94, 10.6], [x + w / 2, 10.36], [x + w * 0.06, 10.6]]), { tone: 0.7, dir: 10, puff: 0.24, edge: 0.05 }); } }, { id: 'cpelmet', spot: '#9c3237', spotK: 0.55 }),
  ];

  /* "Some of the ladies ... made their appearance in the gallery very smartly dressed" */
  const lady = (p, x, y, s, m, kind, tone) => {
    const q = (u, v, c) => [x + u * s * m, y + v * s, c], B = a => blob(a.map(z => q(...z)));
    bust(p, x, y, s, m, kind === 'plume' || kind === 'bun' ? 'short' : kind, tone);
    if (kind === 'plume' || kind === 'bun') { p.piece(B([[-0.46, 1.3], [-0.84, 1.26], [-0.9, 0.92], [-0.62, 0.78], [-0.4, 0.98]]), { tone: 0.3, dir: 60, puff: 0.1 * s, edge: 0.05 * s }); p.piece(B([[-0.32, 0.36], [0.3, 0.38], [0.38, 0.12], [0, 0.02], [-0.4, 0.12]]), { tone: 1, dir: 0, puff: 0.05 * s, edge: 0.04 * s }); }
    if (kind === 'plume') { p.piece(B([[-0.66, 1.42, 1], [0.6, 1.5, 1], [0.3, 1.8], [-0.34, 1.84]]), { tone: 0.55, dir: 0, puff: 0.08 * s, edge: 0.05 * s }); p.piece(B([[0.0, 1.74], [-0.4, 2.2], [-0.96, 2.16], [-1.2, 1.66, 1], [-0.74, 1.84], [-0.3, 1.62]]), { tone: 1, dir: 30, puff: 0.08 * s, edge: 0.05 * s }); }
  };
  const LADIES = [[-11.9, 6.3, 'bonnet'], [-10.95, 6.28, 'plume'], [-10.0, 6.32, 'bun'], [-9.05, 6.3, 'kerchief'], [-8.1, 6.3, 'plume'], [-7.15, 6.34, 'bonnet'], [-6.2, 6.28, 'bun'], [-5.3, 6.3, 'plume']];
  function gallery(hour, { gap = false } = {}) {
    const [tone] = HOUR[hour];
    return [
      put(-8.95, [-13, 5.6, 8.8, 4.2], p => { const r = seeded(41), K = ['kerchief', 'bun', 'bonnet', 'plume', 'bun', 'kerchief', 'plume', 'bonnet']; for (let i = 0; i < 8; i++) { if (gap && i < 2) continue; lady(p, -11.4 + i * 0.95, 7.05 + (i % 2) * 0.08, 0.76, 1, K[i], 0.25 + r() * 0.3); } }, { id: 'cladiesB' }),
      put(-8.75, [-13, 5.0, 8.8, 4.0], p => { const r = seeded(43); LADIES.forEach(([x, y, k], i) => { if (gap && i < 2) return; lady(p, x, y, 0.84, 1, k, 0.35 + r() * 0.45); }); }, { id: 'cladies' }),
      put(-8.72, [-13, 5.0, 8.8, 4.0], p => { LADIES.forEach(([x, y], i) => { if (i % 3 === 0 || (gap && i < 2)) return; const u = x + 0.36, v = y + 0.9; p.line(open([[u - 0.1, y + 0.1], [u + 0.34, y + 0.34], [u + 0.26, v - 0.06]]), 0.17, 0.95, 60); p.line(oval(u + 0.06, v, 0.12, 0.13), 0.06, 1); p.line(oval(u + 0.3, v + 0.01, 0.1, 0.12), 0.06, 1); }); }, { id: 'clorg', self: 0.2 }), // lorgnettes and opera-glasses
      put(-8.7, [-13, 5.0, 8.8, 5.2], p => { const r = seeded(47); for (let i = 0; i < 9; i++) { const x = -12.2 + i * 0.92, y = 7.7 + r() * 0.7; p.line(open([[x, 6.3], [x + 0.14, y]]), 0.17, 0.9, 80); p.piece(blob([[x + 0.05, y - 0.05, 1], [x + 0.62, y + 0.3], [x + 0.95, y + 0.02, 1], [x + 0.6, y - 0.24], [x + 0.72, y - 0.62, 1], [x + 0.26, y - 0.36]]), { tone: 1, dir: 20 + i * 20, puff: 0.08, edge: 0.05 }); } }, { id: 'chank', self: 0.25, jog: { rate: 5.2, up: 0.14, tip: 0.02 } }),
      put(-8.4, [-13.2, 0, 9.4, 7.2], p => { for (const x of [-12.0, -5.0]) { p.piece(rect(x, 0, 0.46, 4.8), { tone: Math.min(1, tone * 1.2), dir: 90, puff: 0.18, edge: 0.06 }); p.piece(rect(x - 0.14, 4.4, 0.74, 0.32), { tone: 1, dir: 0, edge: 0.05 }); } balusters(p, -13.2, -4.4, 5.16, 1.42, 0.85, 0.52); p.piece(rect(-13.2, 4.66, 8.9, 0.6), { tone: 0.85, dir: 0, puff: 0.16, edge: 0.06 }); for (let x = -13; x < -4.6; x += 1.1) p.piece(poly([[x, 4.96], [x + 0.28, 5.16], [x + 0.56, 4.96], [x + 0.28, 4.76]]), { tone: 0.5, dir: 45, edge: 0.04 }); }, { id: 'cgallery' }),
    ];
  }
  /* "the crowd behind the partition stood throughout the case closely packed, shoulder to shoulder" */
  const lawyers = () => [
    put(-8.6, [5.4, 2.0, 8.2, 4.0], p => { const r = seeded(53), K = ['short', 'grey', 'bald', 'beard', 'short', 'bald', 'grey', 'beard', 'short', 'beard']; for (let i = 0; i < 9; i++) bust(p, 6.5 + i * 0.74, 3.62 + (i % 2) * 0.1, 0.72, -1, K[i], 0.2 + r() * 0.2); for (let i = 0; i < 9; i++) bust(p, 6.2 + i * 0.76, 2.92 + (i % 3) * 0.06, 0.78, -1, K[9 - i], 0.24 + r() * 0.2); }, { id: 'clawyers' }),
    put(-8.35, [5.4, 0, 8.4, 3.6], p => { boards(p, 5.6, 0, 8, 3.1, { n: 13, tone: 0.72, r: seeded(4), dir: 90, vertical: true }); p.piece(rect(5.5, 3.0, 8.2, 0.2), { tone: 1, dir: 0, puff: 0.07, edge: 0.05 }); }, { id: 'cpart' }),
  ];
  /* "a row of arm-chairs had been placed there" for "the most distinguished and important of the men visitors" */
  const grandees = () => put(-8.15, [-4.8, 2.4, 10.8, 4.2], p => { for (const [x, k] of [[-3.5, 'grey'], [-0.72, 'bald'], [1.98, 'grey'], [4.7, 'bald']]) { p.piece(blob([[x - 0.72, 2.6, 1], [x - 0.76, 4.5], [x - 0.4, 5.0], [x + 0.4, 5.0], [x + 0.76, 4.5], [x + 0.72, 2.6, 1]]), { tone: 0.55, dir: 90, puff: 0.2, edge: 0.06 }); bust(p, x, 3.66, 0.8, x < MID ? 1 : -1, k, 0.24); p.piece(star(x + (x < MID ? 0.22 : -0.22), 3.42, 0.17), { tone: 1, dir: 45, edge: 0.03 }); } }, { id: 'cgrand' });
  /* the judges' own chairs, empty until they come in */
  const thrones = () => put(-7.86, [-3.4, 2.2, 8.0, 3.8], p => { for (const x of [-2.2, 0.6, 3.4]) { p.piece(blob([[x - 0.7, 2.4, 1], [x - 0.74, 4.7], [x - 0.6, 5.06, 1], [x, 5.36], [x + 0.6, 5.06, 1], [x + 0.74, 4.7], [x + 0.7, 2.4, 1]]), { tone: 0.8, dir: 90, puff: 0.16, edge: 0.07 }); p.piece(blob([[x - 0.48, 2.4, 1], [x - 0.52, 4.6], [x, 4.94], [x + 0.52, 4.6], [x + 0.48, 2.4, 1]]), { tone: 0.3, dir: 45, puff: 0.14, edge: 0.05 }); p.piece(star(x, 5.44, 0.2), { tone: 1, dir: 0, edge: 0.04 }); } }, { id: 'cthrones', spot: '#9c3237', spotK: 0.2 });
  /* the platform, the long table with its red cloth, the mirror of justice, the bell */
  const bench = hour => [
    put(-7.0, [-5.6, 0, 12.6, 5.6], p => {
      p.piece(rect(-5.3, 0, 11.8, 1.5), { tone: 0.62, dir: 0, puff: 0.1, edge: 0.06 }); for (const y of [0.5, 1.0]) p.line(open([[-5.3, y], [6.5, y]]), 0.06);
      p.piece(rect(-4.3, 1.5, 9.8, 1.7), { tone: 0.62, dir: 90, puff: 0.2, edge: 0.06, folds: g => { g.lineWidth = 0.12; g.strokeStyle = '#000'; for (let i = 0; i < 10; i++) g.stroke(open([[-3.9 + i, 3.1], [-3.8 + i, 1.5]])); } }); fringe(p, -4.3, 5.5, 1.82, 0.26); p.piece(rect(-4.5, 3.12, 10.2, 0.18), { tone: 1, dir: 0, edge: 0.05 });
      p.piece(poly([[-1.62, 3.3], [-0.42, 3.3], [-0.56, 4.2], [-1.48, 4.2]]), { tone: 0.95, dir: 45, puff: 0.06, edge: 0.05 }); for (const y of [3.5, 3.7, 3.9]) p.line(open([[-1.36, y], [-0.68, y]]), 0.05); eagle(p, -1.02, 4.52, 0.3);
      for (const [x, w] of [[-3.0, 0.8], [2.6, 0.9], [3.9, 0.7]]) p.piece(poly([[x, 3.3], [x + w, 3.3], [x + w - 0.08, 3.46], [x + 0.06, 3.44]]), { tone: 1, dir: 0, edge: 0.04 });
    }, { id: 'cbench', spot: '#9c3237', spotK: 0.3 }),
    ...(hour === 'lamps' || hour === 'night' ? [put(-6.95, [-3.0, 3.1, 7.4, 1.6], p => { for (const x of [-2.3, 1.7, 3.5]) candlestick(p, x, 3.28, 0.9); }, { id: 'ccand' }), { ...flamesAt([[-2.3, 4.18], [1.7, 4.18], [3.5, 4.18]], -6.93), id: 'cflameA' }] : []),
  ];
  function flamesAt(list, z, s = 1) { const xs = list.map(q => q[0]), ys = list.map(q => q[1]), a = Math.min(...xs) - 0.4, b = Math.min(...ys) - 0.3, p = new Plate(a, b, Math.max(...xs) - a + 0.4, Math.max(...ys) - b + 0.8, 110); for (const [x, y] of list) p.piece(blob([[x, y + 0.42 * s, 1], [x + 0.08 * s, y + 0.2 * s], [x, y + 0.02 * s], [x - 0.08 * s, y + 0.2 * s]]), { tone: 1, dir: 90 }); return { p, z, from: 'up', self: 1.2, spot: '#ffd070', spotK: 1 }; }
  /* the handbell on the judges' table */
  const bell = () => put(-6.9, [1.0, 3.0, 1.2, 1.2], p => { p.piece(rect(1.52, 3.62, 0.12, 0.4), { tone: 0.5, dir: 90, edge: 0.04 }); p.piece(blob([[1.2, 3.3, 1], [1.34, 3.5], [1.42, 3.66], [1.74, 3.66], [1.82, 3.5], [1.96, 3.3, 1]]), { tone: 1, dir: 0, puff: 0.1, edge: 0.05 }); }, { id: 'cbell', spot: '#e2b04c', spotK: 0.8, self: 0.15 });

  /* "four were petty officials of the town, two were merchants, and six peasants and artisans of the town" */
  const jury = ({ foreman = true } = {}) => [
    put(-5.95, [-11.2, 1.4, 7.0, 5.0], p => { const K = ['beard', 'beard', 'grey', 'beard', 'short', 'beard'], T = [0.62, 0.45, 0.7, 0.5, 0.36, 0.58]; K.forEach((k, i) => bust(p, -9.9 + i * 0.98, 3.22 + (i % 2) * 0.08, 0.9, 1, k, T[i])); }, { id: 'cjuryB' }),
    put(-5.75, [-11.2, 0.6, 7.0, 4.6], p => { const K = ['grey', 'bald', 'grey', 'beard', 'short', 'short'], T = [0.34, 0.3, 0.4, 0.42, 0.3, 0.36]; K.forEach((k, i) => { if (i === 2 && !foreman) return; bust(p, -10.2 + i * 0.98, 1.98, 0.92, 1, k, T[i]); }); }, { id: 'cjuryA' }),
    put(-5.72, [-8.0, 1.4, 1.8, 1.8], p => { p.piece(poly([[-7.42, 2.4], [-7.3, 2.44], [-7.04, 1.94], [-7.16, 1.9]]), { tone: 1, dir: 60, edge: 0.03 }); p.piece(poly([[-6.72, 2.36], [-6.84, 2.42], [-7.12, 1.94], [-7.0, 1.9]]), { tone: 1, dir: 120, edge: 0.03 }); p.piece(oval(-7.06, 1.82, 0.15), { tone: 1, dir: 0, edge: 0.04 }); }, { id: 'cmedal', spot: '#c3343a', spotK: 1, self: 0.3 }), // "wore a red ribbon with some sort of a medal upon it on his neck"
    put(-5.6, [-11.6, 0, 7.6, 4.0], p => { p.piece(rect(-11.2, 0, 6.6, 1.7), { tone: 0.66, dir: 90, puff: 0.12, edge: 0.06 }); for (let i = 0; i < 5; i++) p.piece(rect(-11.0 + i * 1.28, 0.3, 1.04, 1.1), { tone: 0.5, dir: 90, puff: 0.1, edge: 0.05 }); p.piece(rect(-11.3, 1.66, 6.8, 0.22), { tone: 1, dir: 0, puff: 0.07, edge: 0.05 }); }, { id: 'cjbox' }),
  ];

  /* "On it lay Fyodor Pavlovitch's white silk dressing-gown, stained with blood; the fatal brass pestle ...; Mitya's shirt, with a blood-stained sleeve; his coat ...; the handkerchief itself, stiff with blood ...; the pistol ...; the envelope ..., the narrow pink ribbon" */
  const proofs = () => { const { spread, run, pestle, DRY } = KT.BLOOD, S = 0.0128, YELLOW = '#dcc486';
    const at = (p, x, y, s, turn, draw) => off(p, x, y, s, q => { q.g.rotate(turn); draw(q); });
    /* the handkerchief: it has dried in the shape in which it was crushed, and stands by itself. [corners], light, direction of the cut */
    const K = [[0.84, 1.68], [0.8, 1.9], [0.98, 2.04], [1.2, 1.94], [1.4, 2.1], [1.66, 1.98], [2.02, 2.2], [1.88, 1.86], [1.92, 1.6], [1.78, 1.2], [1.62, 0.66], [1.4, 1.02], [1.26, 1.24], [1.0, 0.98], [0.86, 1.3]], M = [1.16, 1.72], N = [1.54, 1.76], O = [1.5, 1.4];
    const FOLDS = [[[K[0], K[1], K[2], M], 0.95, 20], [[K[2], K[3], M], 0.6, 120], [[K[3], K[4], N, M], 1, 70], [[K[4], K[5], N], 0.65, 30], [[K[5], K[6], K[7], N], 1, 150], [[K[7], K[8], K[9], O, N], 0.8, 100], [[M, N, O, K[12]], 1, 0], [[K[0], M, K[12], K[13], K[14]], 0.8, 70], [[O, K[9], K[10], K[11], K[12]], 1, 90]];
    return [
    put(-4.2, [-1.9, 0, 6.7, 3.0], p => {
      table(p, 1.5, 0, 5.2, 1.6, { tone: 0.2 });
      /* the dressing-gown, laid over the edge: sleeves, skirts, the quilted collar, the cord */
      for (const m of [-1, 1]) p.piece(blob([[-0.34 + m * 0.5, 1.94], [-0.34 + m * 0.94, 1.6], [-0.34 + m * 1.18, 0.86, 1], [-0.34 + m * 0.78, 0.74, 1], [-0.34 + m * 0.6, 1.24], [-0.34 + m * 0.44, 1.5]]), { tone: 1, dir: 90 - m * 16, puff: 0.14, edge: 0.05 });
      p.piece(blob([[-0.94, 1.78], [-0.66, 2.02], [-0.34, 2.12], [-0.02, 2.02], [0.26, 1.78], [0.28, 1.1], [0.42, 0.12, 1], [-0.34, 0.04], [-1.1, 0.12, 1], [-0.96, 1.1]]), { tone: 1, dir: 87, puff: 0.24, edge: 0.06, folds: g => { g.lineWidth = 0.08; g.strokeStyle = '#000'; for (const x of [-0.84, -0.6, -0.1, 0.12]) g.stroke(open([[x, 0.9], [x + (x + 0.34) * 0.24, 0.1]])); } });
      p.piece(blob([[-0.56, 2.04, 1], [-0.34, 2.1], [-0.12, 2.04, 1], [-0.34, 1.34, 1]]), { tone: 0.06, edge: 0.04 });
      for (const m of [-1, 1]) { p.piece(blob([[-0.34 + m * 0.22, 2.08, 1], [-0.34 + m * 0.42, 2.04, 1], [-0.34 + m * 0.36, 1.6], [-0.34 + m * 0.16, 1.02], [-0.34 + m * 0.04, 0.96, 1], [-0.34 + m * 0.02, 1.34, 1], [-0.34 + m * 0.16, 1.7]]), { tone: 0.82, dir: 0, puff: 0.06, edge: 0.045 }); for (let i = 0; i < 4; i++) p.line(open([[-0.34 + m * (0.2 - i * 0.03), 1.94 - i * 0.2], [-0.34 + m * (0.38 - i * 0.05), 1.84 - i * 0.2]]), 0.022); }
      p.line(open([[-0.34, 0.96], [-0.3, 0.1]]), 0.04); p.line(open([[-0.95, 1.02], [-0.34, 0.92], [0.28, 1.02]]), 0.1, 0); p.line(open([[-0.95, 1.02], [-0.34, 0.92], [0.28, 1.02]]), 0.06, 1, 0); for (const [x, y] of [[-0.2, 0.42], [-0.1, 0.52]]) { p.line(open([[-0.32, 0.92], [x - 0.04, 0.7], [x, y]]), 0.05, 1, 90); p.piece(blob([[x - 0.05, y + 0.02], [x + 0.05, y + 0.02], [x + 0.08, y - 0.18, 1], [x - 0.08, y - 0.18, 1]]), { tone: 0.7, dir: 90, edge: 0.03 }); }
      /* the envelope, torn open */
      p.piece(poly([[2.98, 1.7], [3.7, 1.7], [3.74, 2.26], [3.52, 2.18], [3.36, 2.34], [3.2, 2.2], [2.94, 2.3]]), { tone: 1, dir: 0, edge: 0.05 }); p.line(open([[2.96, 1.74], [3.34, 2.04], [3.7, 1.74]]), 0.04);
      /* the shirt, one sleeve hanging */
      p.piece(blob([[3.42, 1.68, 1], [3.5, 1.86], [3.8, 1.94], [4.16, 1.84], [4.24, 1.66, 1]]), { tone: 1, dir: 10, puff: 0.08, edge: 0.05 }); p.piece(blob([[3.62, 1.7, 1], [4.12, 1.7, 1], [4.16, 1.1], [4.1, 0.62, 1], [3.7, 0.58, 1], [3.66, 1.1]]), { tone: 1, dir: 84, puff: 0.12, edge: 0.05 }); p.line(open([[3.69, 0.8], [4.12, 0.84]]), 0.04); for (const y of [0.9, 1.3]) p.line(open([[3.8, y], [3.84, y + 0.28]]), 0.04);
    }, { id: 'cproof' }),
    put(-4.17, [1.7, 0.1, 1.7, 1.8], p => { p.piece(blob([[2.04, 1.68, 1], [2.96, 1.68, 1], [3.04, 1.0], [3.16, 0.3, 1], [2.62, 0.22], [2.02, 0.3, 1], [2.1, 1.0]]), { tone: 0.8, dir: 88, puff: 0.16, edge: 0.05, folds: g => { g.lineWidth = 0.1; g.strokeStyle = '#000'; for (const x of [2.3, 2.58, 2.86]) g.stroke(open([[x, 1.3], [x, 0.3]])); } }); p.piece(blob([[2.0, 1.68, 1], [2.26, 1.68, 1], [2.2, 1.1], [2.06, 0.6, 1], [1.84, 0.66, 1], [1.92, 1.16]]), { tone: 0.62, dir: 84, puff: 0.08, edge: 0.05 }); for (const y of [1.44, 1.18, 0.92]) p.piece(oval(2.62, y, 0.05), { tone: 1, edge: 0.025 }); }, { id: 'ccoat', spot: '#ff7a3a', spotK: 0.9 }), // the coat in which he was taken
    put(-4.13, [1.7, 1.4, 2.0, 1.0], p => at(p, 2.7, 1.88, S, -1.65, q => KT.PROPS.pestle.draw(q)), { id: 'cbrass', spot: '#e2b04c', spotK: 1, self: 0.3 }), // the pestle
    put(-4.12, [0.6, 0.6, 1.6, 1.9], p => { for (const [f, tone, dir] of FOLDS) p.piece(poly(f), { tone, dir, puff: 0.05, edge: 0 }); p.line(poly(K), 0.05, 0); p.line(open([[1.45, 1.06], [1.61, 0.8], [1.72, 1.18]]), 0.022); p.line(open([[0.92, 1.3], [1.02, 1.08], [1.2, 1.24]]), 0.022); p.line(open([[1.72, 2.0], [1.93, 2.12], [1.83, 1.9]]), 0.022); }, { id: 'ckerch', spot: YELLOW, spotK: 1, self: 0.3 }), // "the handkerchief itself, stiff with blood and by now quite yellow"
    put(-4.1, [2.7, 1.0, 1.3, 1.2], p => { p.line(open([[2.94, 1.94], [3.3, 1.86], [3.52, 1.98], [3.74, 1.9]]), 0.07, 1, 0); for (const l of [[[3.24, 1.88], [3.2, 1.6], [3.3, 1.36], [3.22, 1.12]], [[3.3, 1.88], [3.42, 1.62], [3.38, 1.4], [3.5, 1.24]]]) p.line(open(l), 0.07, 1, 90); }, { id: 'cpink', spot: '#f0688e', spotK: 1, self: 0.5 }),
    /* and the blood on all of it, two months old */
    put(-4.08, [-1.7, 0.2, 6.2, 2.4], p => { const r = seeded(83), patch = (c, d, rough = 1.2, n = 34) => p.piece(blob(spread(r, c, d, { rough, n })), { tone: 0.95, dir: 84, puff: 0.04 });
      patch([-0.66, 1.62], [0.66, 0.74], 1.4); patch([-0.04, 1.74], [0.4, 0.42], 1.3); patch([-0.62, 1.14], [0.34, 0.5], 1.4); run(p, -0.78, 1.2, 0.66, 0.07); run(p, -0.56, 1.0, 0.36, 0.06); run(p, 0.02, 1.62, 0.52, 0.06); for (const [x, y, s] of [[-1.24, 1.3, 0.12], [-0.5, 0.42, 0.09], [0.12, 0.8, 0.1], [-0.9, 0.36, 0.07], [0.5, 1.2, 0.1], [-1.2, 1.06, 0.07]]) patch([x, y], [s, s * 1.3], 0.8, 10); // the gown
      patch([1.36, 1.66], [0.72, 0.5], 1.5); patch([1.56, 1.24], [0.26, 0.5], 1.4); patch([1.02, 1.42], [0.2, 0.42], 1.3, 18); patch([1.72, 1.8], [0.2, 0.2], 1.2, 14); // the handkerchief
      patch([2.76, 0.74], [0.4, 0.58], 1.4); patch([2.94, 1.1], [0.18, 0.2], 1, 14); patch([2.5, 0.46], [0.12, 0.14], 1, 12); // the coat, over the pocket
      patch([3.9, 0.7], [0.42, 0.26], 1.3); patch([3.82, 1.0], [0.14, 0.2], 1, 12); // the cuff
      at(p, 2.7, 1.88, S, -1.65, pestle); }, { id: 'cblood', spot: DRY, spotK: 1, self: 0.55 }),
    put(-4.07, [0.8, 1.2, 1.3, 1.2], p => { for (const l of [[K[3], M, K[12]], [K[5], N, O], [N, K[7]], [K[0], M]]) p.line(poly(l.concat([...l].reverse())), 0.02, 0); }, { id: 'ccrease' }),
  ]; };
  const desk = (z, x, m, id) => put(z, [x - 1.1, 0, 2.2, 2.6], p => { p.piece(rect(x - 0.78, 0, 1.56, 1.6), { tone: 0.7, dir: 90, puff: 0.16, edge: 0.06 }); p.piece(rect(x - 0.56, 0.3, 1.12, 1.0), { tone: 0.5, dir: 90, puff: 0.1, edge: 0.05 }); p.piece(rect(x - 0.9, 1.58, 1.8, 0.17), { tone: 1, dir: 0, edge: 0.05 }); p.piece(poly([[x - 0.5 * m, 1.76], [x + 0.36 * m, 1.76], [x + 0.42 * m, 1.98], [x - 0.42 * m, 1.98]]), { tone: 1, dir: 0, edge: 0.04 }); p.line(open([[x + 0.6 * m, 1.76], [x + 0.72 * m, 2.24]]), 0.05, 1, 80); }, { id });
  /* the dock: a bench behind a rail */
  const dock = () => [put(-3.8, [5.6, 0, 5.0, 2.8], p => { p.piece(rect(5.9, 1.12, 4.4, 0.24), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 }); p.piece(rect(5.9, 1.36, 4.4, 1.1), { tone: 0.6, dir: 90, puff: 0.1, edge: 0.05 }); for (const x of [6.0, 9.9]) p.piece(rect(x, 0, 0.24, 1.2), { tone: 0.7, dir: 90, edge: 0.05 }); }, { id: 'cdbench' }), put(-2.95, [5.3, 0, 5.6, 2.2], p => balusters(p, 5.6, 10.6, 0, 1.55, 0.85, 0.52), { id: 'cdock' })];
  const chairs = list => put(-1.98, [-9.6, 0, 19, 2.8], p => { for (const x of list) chair(p, x, 0, 1.02); }, { id: 'cchairs' });
  /* the public, seen from behind, in two rows; hands and handkerchiefs for the applause */
  const NAPE = ['bun', 'bald', 'hat', 'short', 'bonnet', 'grey', 'bun', 'short', 'hat', 'bald', 'bun', 'bonnet', 'short', 'grey', 'hat'];
  const publicRow = (id, z, y, n, sd, shift = 0) => put(z, [-10.6, -1.4, 21.2, 4.6], p => { const r = seeded(sd); for (let i = 0; i < n; i++) { const x = -9.4 + shift + i * 18.8 / (n - 1) + (r() - 0.5) * 0.26, e = Math.abs(x) / 9; nape(p, x, y - 0.6 + e * 0.8 + r() * 0.12, 1.0, NAPE[(i * 4 + sd) % NAPE.length], 0.16 + r() * 0.12); } }, { id });
  const publicRows = () => [publicRow('cpubA', -1.15, 0.12, 13, 3), publicRow('cpubB', -0.7, -0.42, 12, 11, 0.7),
    put(-0.95, [-10, -0.6, 20, 5.0], p => { const r = seeded(61); for (let i = 0; i < 15; i++) { const x = -9.0 + i * 1.28 + r() * 0.3, y = 1.75 + Math.abs(x) * 0.07 + r() * 0.4; if (i % 3 === 1) { p.line(open([[x, 0.2], [x + 0.12, y + 0.2]]), 0.26, 0.6, 84); p.piece(blob([[x + 0.04, y + 0.1, 1], [x + 0.6, y + 0.55], [x + 1.0, y + 0.2, 1], [x + 0.6, y], [x + 0.74, y - 0.4, 1], [x + 0.26, y - 0.16]]), { tone: 1, dir: 30 + i * 9, puff: 0.09, edge: 0.06 }); } else { for (const m of [-1, 1]) p.line(open([[x + m * 0.52, 0.2], [x + m * 0.42, y - 0.5], [x + m * 0.12, y]]), 0.26, 0.5, 84); p.piece(blob([[x - 0.24, y - 0.16], [x - 0.2, y + 0.26], [x, y + 0.42], [x + 0.2, y + 0.26], [x + 0.24, y - 0.16]]), { tone: 0.95, dir: 90, puff: 0.08, edge: 0.06 }); } } }, { id: 'cclap', jog: { rate: 6.4, up: 0.13, tip: 0.012 } })];
  const lusters = () => { const at = [-7.0, 7.4], f = []; f.push(put(-6.3, [-9, 7.6, 18.6, 5], p => { for (const c of at) { p.line(open([[c, 8.6], [c, 12.4]]), 0.07, 0.9, 90); p.piece(blob([[c - 1.3, 8.6], [c, 8.26], [c + 1.3, 8.6], [c, 8.8]]), { tone: 0.95, dir: 0, puff: 0.1, edge: 0.05 }); for (const d of [-1.2, -0.42, 0.42, 1.2]) p.piece(rect(c + d - 0.06, 8.62, 0.12, 0.42), { tone: 1, dir: 90, edge: 0.03 }); } }, { id: 'clust' })); f.push({ ...flamesAt(at.flatMap(c => [-1.2, -0.42, 0.42, 1.2].map(d => [c + d, 9.06])), -6.28), id: 'cflameB' }); return f; };
  /* the clock on the pillar; its hands are plates of their own, so that they can move */
  const CX = 5.88, CY = 9.4;
  const wallClock = ([h, m]) => { const R = 0.86, hand = (id, z, a, l, w) => put(z, [CX - R, CY - R, R * 2, R * 2], p => p.line(open([[CX - Math.cos(a) * 0.12, CY - Math.sin(a) * 0.12], [CX + Math.cos(a) * l, CY + Math.sin(a) * l]]), w, 0.02), { id });
    return [put(-9.05, [CX - 1.1, CY - 1.1, 2.2, 2.2], p => { p.piece(oval(CX, CY, 0.96), { tone: 0.35, dir: 45, puff: 0.12, edge: 0.07 }); p.piece(oval(CX, CY, 0.78), { tone: 1, dir: 0, edge: 0.06 }); for (let i = 0; i < 12; i++) { const a = i * 0.5236; p.line(open([[CX + Math.cos(a) * 0.6, CY + Math.sin(a) * 0.6], [CX + Math.cos(a) * 0.71, CY + Math.sin(a) * 0.71]]), i % 3 ? 0.05 : 0.09); } }, { id: 'cclock', self: 0.22 }), hand('chour', -9.03, 1.5708 - (h + m / 60) * 0.5236, 0.4, 0.13), hand('cmin', -9.01, 1.5708 - m * 0.10472, 0.62, 0.08)]; };

  /* ---------- what the witnesses tell, one picture at a time in the opening behind the judges ---------- */
  const G = 5.6; // the ground in these pictures
  const nightSky = id => put(-11.3, V, p => { const r = seeded(17); p.piece(rect(-5, 4.6, 11.2, 7.2), { tone: [0, 5, 0.34, 0, 11.4, 0.12], dir: 0 }); for (let i = 0; i < 16; i++) p.cut(star(-4.6 + r() * 10.4, 8.2 + r() * 2.8, 0.06 + r() * 0.05), { tone: 1 }); }, { id, self: 0.4 });
  const PICS = {
    /* the charge, read aloud: the garden, the lit window, the raised pestle */
    deed: () => [nightSky('vdeedA'), put(-10.8, V, p => {
      off(p, -2.5, G, 0.7, q => tree(q, 0, 7, { lean: 0.5, tone: 0.85, r: seeded(7) }));
      logs(p, -0.6, G, 7.0, 4.0, { size: 0.44, tone: 0.62, r: seeded(3) }); p.piece(poly([[-1.1, 9.3], [6.4, 9.3], [6.4, 11.6], [0.2, 11.6]]), { tone: 0.42, dir: 60, puff: 0.2, edge: 0.06 }); p.piece(rect(-1.1, 9.2, 7.4, 0.24), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 });
      p.piece(rect(0.5, 6.3, 2.9, 2.5), { tone: 0.95, dir: 90, edge: 0.06 }); p.piece(rect(0.24, 6.14, 3.4, 0.24), { tone: 1, dir: 0, edge: 0.05 }); p.piece(blob([[-5, 4.6, 1], [-5, G + 0.05, 1], [0, G + 0.14], [6.2, G, 1], [6.2, 4.6, 1]]), { tone: 0.4, dir: 4, edge: 0.05 });
    }, { id: 'vdeedB' }), put(-10.76, [0.7, 6.4, 2.6, 2.4], p => { p.piece(rect(0.74, 6.44, 2.42, 2.24), { tone: 1, dir: 90 }); p.piece(rect(1.92, 6.44, 0.07, 2.24), { tone: 0.03 }); p.piece(rect(0.74, 7.9, 2.42, 0.07), { tone: 0.03 }); }, { id: 'vdeedC', self: 0.95, spot: '#ffc45a', spotK: 0.8 })],
    /* the man at the fence, and what was done with a handkerchief: the prosecutor and the defence show the jury the same picture */
    garden: () => [nightSky('vgardA'), put(-10.9, V, p => { const r = seeded(23); off(p, 4.0, G, 0.72, q => tree(q, 0, 7, { lean: -0.5, tone: 0.8, r: seeded(5) })); off(p, -4.4, G, 0.6, q => tree(q, 0, 7, { lean: 0.4, tone: 0.7, r: seeded(8) }));
      for (let x = -5; x < 6.2; x += 0.62) p.piece(poly([[x, G], [x + 0.56, G], [x + 0.56, G + 2.6 + r() * 0.16], [x + 0.28, G + 2.94], [x, G + 2.6 + r() * 0.16]]), { tone: 0.55 + r() * 0.3, dir: 90, puff: 0.12, edge: 0.05 }); for (const y of [0.8, 2.0]) p.piece(rect(-5, G + y, 11.2, 0.15), { tone: 0.95, dir: 0, edge: 0.04 });
      p.piece(blob([[-5, 4.6, 1], [-5, G + 0.2, 1], [-1, G + 0.12], [3, G + 0.2], [6.2, G + 0.12, 1], [6.2, 4.6, 1]]), { tone: 0.62, dir: 3, edge: 0.05 }); for (let i = 0; i < 16; i++) { const x = -4.6 + i * 0.68 + r() * 0.3; for (const d of [-0.1, 0, 0.1]) p.line(open([[x, G + 0.1], [x + d, G + 0.42 + r() * 0.16]]), 0.035, 0.03); } }, { id: 'vgardB', self: 0.1 }),
      put(-10.5, [-2.4, 5.0, 3.6, 1.0], p => { const r = seeded(12), { spread } = KT.BLOOD; p.piece(blob(spread(r, [-0.5, 5.5], [2.0, 0.34], { rough: 1 })), { tone: 1, dir: 0 }); p.piece(blob(spread(r, [0.8, 5.42], [0.5, 0.14], { rough: 1 })), { tone: 1, dir: 0 }); }, { id: 'vgardC', spot: KT.BLOOD.FRESH, spotK: 1, self: 0.62 })],
    /* the open door that old Grigory saw, or thinks he saw */
    door: () => [nightSky('vdoorA'), put(-10.9, V, p => {
      off(p, 3.7, G, 0.7, q => tree(q, 0, 7, { lean: -0.4, tone: 0.85, r: seeded(5) }));
      logs(p, -5, G, 7.4, 4.0, { size: 0.44, tone: 0.62, r: seeded(5) }); p.piece(poly([[-5, 9.3], [2.9, 9.3], [1.6, 11.6], [-5, 11.6]]), { tone: 0.42, dir: 60, puff: 0.2, edge: 0.06 }); p.piece(rect(-5, 9.2, 7.9, 0.24), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 });
      p.piece(rect(-1.02, G, 2.24, 3.56), { tone: 0.95, dir: 90, edge: 0.06 }); p.piece(blob([[-5, 4.6, 1], [-5, G + 0.05, 1], [0, G + 0.02], [6.2, G + 0.1, 1], [6.2, 4.6, 1]]), { tone: 0.4, dir: 4, edge: 0.05 });
    }, { id: 'vdoorB' }), put(-10.86, [-1.2, 4.6, 3.6, 4.4], p => { p.piece(rect(-0.8, G, 1.8, 3.3), { tone: 1, dir: 90 }); p.piece(poly([[-0.8, G], [1.0, G], [1.9, 4.7], [-0.5, 4.7]]), { tone: 0.9, dir: 10 }); }, { id: 'vdoorC', self: 0.9, spot: '#ffc45a', spotK: 0.8 }),
      put(-10.8, [-1.0, 5.2, 2.2, 3.7], p => { boards(p, -0.8, G, 1.8, 3.3, { n: 5, tone: 0.55, r: seeded(3), dir: 90, vertical: true }); for (const y of [0.7, 2.5]) p.piece(rect(-0.8, G + y, 1.5, 0.12), { tone: 0.95, dir: 0, edge: 0.04 }); p.piece(oval(0.8, G + 1.6, 0.08), { tone: 1, edge: 0.03 }); }, { id: 'vdoorD', hinge: -0.8 })],
    /* "You might see the gates of heaven open, not only the door into the garden?" */
    heaven: () => [put(-10.7, V, p => { p.piece(rect(-5, 4.6, 11.2, 7.2), { tone: 0.5, dir: 0 }); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, w = 0.05; p.piece(poly([[MID, 7.4], [MID + Math.cos(a - w) * 9, 7.4 + Math.sin(a - w) * 9], [MID + Math.cos(a + w) * 9, 7.4 + Math.sin(a + w) * 9]]), { tone: 1, dir: a * 57 }); } p.piece(oval(MID, 7.4, 1.5), { tone: 1, dir: 0 }); }, { id: 'vheavA', self: 0.62, spot: '#f0c25a', spotK: 0.7 }),
      put(-10.4, [-1.6, 5.0, 2.4, 5.2], p => gate(p, -1.4, 0.6, 1), { id: 'vheavL', hinge: -1.4, self: 0.35, spot: '#e2b04c', spotK: 0.9 }), put(-10.38, [0.4, 5.0, 2.4, 5.2], p => gate(p, 0.6, 2.6, -1), { id: 'vheavR', hinge: 2.6, self: 0.35, spot: '#e2b04c', spotK: 0.9 }),
      put(-10.2, V, p => { for (const x of [-1.86, 2.6]) { p.piece(rect(x, 5.2, 0.48, 4.0), { tone: 1, dir: 90, puff: 0.18, edge: 0.06 }); p.piece(rect(x - 0.12, 9.1, 0.72, 0.26), { tone: 1, dir: 0, edge: 0.05 }); p.piece(oval(x + 0.24, 9.62, 0.26), { tone: 1, dir: 30, puff: 0.12, edge: 0.05 }); }
        for (const [x, m] of [[-3.0, 1], [4.2, -1]]) cherub(p, x, 7.7, m); const r = seeded(9); for (let j = 0; j < 2; j++) for (let i = 0; i < 9; i++) p.piece(oval(-4.8 + i * 1.32 + j * 0.6 + r() * 0.3, 5.5 - j * 0.45 + r() * 0.2, 0.95, 0.5), { tone: 1, dir: 10 + r() * 30, puff: 0.3, edge: 0.05 }); }, { id: 'vheavB', self: 0.3 })],
    /* the back yard: "when he ran about without boots on his feet, and his little breeches hanging by one button" */
    yard: () => [put(-11.3, V, p => { p.piece(rect(-5, 4.6, 11.2, 7.2), { tone: [0, 6, 1, 0, 11.4, 0.74], dir: 0 }); for (const [x, y, w] of [[-2.6, 10.0, 1.2], [1.4, 9.5, 1.5]]) p.piece(blob([[x - w, y], [x - w * 0.4, y + 0.4], [x + w * 0.3, y + 0.34], [x + w, y + 0.04], [x, y - 0.14]]), { tone: 1, dir: 4, puff: 0.2, edge: 0.03 }); }, { id: 'vyardA', self: 0.5, spot: '#ffe2a6', spotK: 0.4 }),
      put(-10.9, V, p => { const r = seeded(13); for (let x = -5; x < 2.4; x += 0.66) p.piece(poly([[x, G], [x + 0.6, G], [x + 0.6, G + 1.9 + r() * 0.16], [x + 0.3, G + 2.24], [x, G + 1.9 + r() * 0.16]]), { tone: 0.6 + r() * 0.3, dir: 90, puff: 0.12, edge: 0.05 }); p.piece(rect(-5, G + 1.3, 7.4, 0.16), { tone: 0.8, dir: 0, edge: 0.04 });
        logs(p, 2.5, G, 3.8, 3.3, { size: 0.42, tone: 0.55, r, ends: 2.5 }); p.piece(poly([[1.9, G + 3.2], [6.2, G + 3.2], [6.2, 11.2], [3.8, 10.6]]), { tone: 0.72, dir: 60, puff: 0.2, edge: 0.06 }); p.piece(rect(3.5, G, 1.2, 2.3), { tone: 0.03, edge: 0.07 });
        p.piece(blob([[-5, 4.6, 1], [-5, G + 0.1, 1], [-1, G + 0.02], [3, G + 0.1], [6.2, G + 0.02, 1], [6.2, 4.6, 1]]), { tone: 0.82, dir: 2, edge: 0.05 }); p.piece(blob([[-3.6, 5.16], [-2.4, 5.26], [-1.5, 5.14], [-2.4, 5.0]]), { tone: 0.35, dir: 0, edge: 0.04 }); }, { id: 'vyardB', self: 0.15 })],
    /* "I am sitting one morning in my study, a white-haired old man" */
    study: () => [put(-11.0, V, p => { paper(p, -5, 4.6, 11.2, 7.2, { tone: 0.86, motif: 'stripe', dado: 0, step: 0.8 }); bookcase(p, -3.6, G, 2.3, 4.6, seeded(6)); door(p, 2.35, G, 1.5, 3.4, { tone: 0.5 }); p.piece(rect(-0.62, 7.5, 1.94, 2.3), { tone: 0.5, dir: 90, puff: 0.12, edge: 0.07 }); p.piece(rect(-0.4, 7.72, 1.5, 1.86), { tone: 1, dir: 118, edge: 0.06 }); p.piece(rect(0.3, 7.72, 0.1, 1.86), { tone: 0.3 }); p.piece(rect(-0.4, 8.6, 1.5, 0.1), { tone: 0.3 }); p.piece(rect(-5, 4.6, 11.2, G - 4.6), { tone: 0.6, dir: 0, edge: 0.05 }); }, { id: 'vstudyA', self: 0.12 }),
      put(-10.0, [-2.6, 5.0, 3.0, 2.8], p => { table(p, -1.2, G, 1.8, 1.3, { tone: 0.5 }); p.piece(poly([[-1.8, G + 1.36], [-1.0, G + 1.36], [-1.06, G + 1.54], [-1.74, G + 1.52]]), { tone: 1, dir: 0, edge: 0.04 }); }, { id: 'vstudyB' })],
    /* the road to the monastery by night, and the solitary willow (III.11) */
    road: () => [nightSky('vroadA'), put(-10.9, V, p => { p.piece(blob([[-5, 4.6, 1], [-5, G + 0.7, 1], [-1.6, G + 0.95], [2, G + 0.6], [6.2, G + 0.9, 1], [6.2, 4.6, 1]]), { tone: 0.44, dir: 4, puff: 0.3, edge: 0.05 }); p.piece(blob([[-5, 4.6, 1], [-5, G + 0.04, 1], [0, G + 0.12], [6.2, G + 0.02, 1], [6.2, 4.6, 1]]), { tone: 0.66, dir: 0, edge: 0.05 });
        const r = seeded(29); branch(p, [[-2.2, G], [-2.0, G + 1.4], [-1.6, G + 2.6], [-1.5, G + 3.2]], 0.4, 0.24, { tone: 0.75, dir: 84 }); const limbs = [[[-1.6, G + 2.8], [-2.8, G + 4.2], [-3.9, G + 4.4]], [[-1.5, G + 3.0], [-1.8, G + 4.2], [-2.2, G + 4.9]], [[-1.5, G + 2.8], [-0.2, G + 4.2], [1.0, G + 4.3]]]; for (const l of limbs) branch(p, l, 0.2, 0.05, { tone: 0.7, dir: 60 });
        for (const l of limbs) for (let i = 0; i < 11; i++) { const u = 0.25 + i * 0.07, [a, b, c] = l, x = (1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], y = (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1], L = 1.6 + r() * 1.5; p.line(open([[x, y], [x - 0.12, y - L * 0.4], [x - 0.3 - r() * 0.3, y - L]]), 0.07, 0.85, 90); } }, { id: 'vroadB', self: 0.22 })],
    /* the officer's room in the garrison town (III.4) */
    room: () => [put(-10.9, V, p => { paper(p, -5, 4.6, 11.2, 7.2, { tone: 0.8, motif: 'diamond', dado: 0, step: 0.9 }); p.piece(rect(-5, 4.6, 11.2, G - 4.6), { tone: 0.62, dir: 0, edge: 0.05 }); p.line(open([[-2.7, 10.85], [-1.7, 10.29], [-0.5, 10.35]]), 0.2, 0.1); p.line(open([[-2.6, 10.25], [-1.6, 10.45], [-0.6, 10.91]]), 0.2, 0.1); p.line(open([[-2.7, 10.85], [-1.7, 10.29], [-0.5, 10.35]]), 0.08, 0.95, 20); p.piece(rect(2.02, G, 1.9, 4.22), { tone: 0.95, dir: 90, edge: 0.06 }); p.piece(rect(2.2, G, 1.54, 3.96), { tone: 0.04, edge: 0.05 }); }, { id: 'vroomA', self: 0.12 }),
      put(-10.62, [2.1, 5.2, 1.8, 4.6], p => { p.piece(rect(2.2, G, 1.54, 3.96), { tone: 0.6, dir: 90, edge: 0.05 }); for (const y of [0.3, 2.16]) p.piece(rect(2.4, G + y, 1.14, 1.5), { tone: 0.42, dir: 90, puff: 0.08, edge: 0.04 }); p.piece(oval(2.38, G + 1.7, 0.08), { tone: 1, edge: 0.03 }); }, { id: 'vroomD', hinge: 3.74 }),
      put(-10.3, [-3.4, 5.0, 2.4, 2.9], p => { table(p, -2.3, G, 1.3, 1.35, { tone: 0.55, cloth: false }); p.piece(rect(-2.7, G + 1.42, 0.62, 0.34), { tone: 0.9, dir: 0, edge: 0.05 }); }, { id: 'vroomT' })],
    /* Katerina's drawing-room, three weeks before the murder */
    salon: () => [put(-10.9, V, p => { paper(p, -5, 4.6, 11.2, 7.2, { tone: 0.72, motif: 'flower', dado: 0, step: 1.0 }); p.piece(rect(-5, 4.6, 11.2, G - 4.6), { tone: 0.6, dir: 0, edge: 0.05 }); off(p, 1.7, G, 0.7, q => sofa(q, 0, 0, 3.6, { tone: 0.55, h: 2.2 })); picture(p, 1.9, 8.3, 1.8, 1.4, 1); p.piece(rect(-2.8, G, 1.2, 2.0), { tone: 0.5, dir: 90, puff: 0.12, edge: 0.05 }); p.piece(rect(-2.95, G + 1.96, 1.5, 0.16), { tone: 1, dir: 0, edge: 0.05 }); candlestick(p, -2.2, G + 2.1, 0.9); }, { id: 'vsalonA', self: 0.12 })],
    /* "Look, it is written on some sort of bill!" The one line of it that she points out can be read. */
    bill: () => [put(-10.4, V, p => { p.piece(rect(-5, 4.6, 11.2, 7.2), { tone: 0.1, dir: 0 }); p.g.save(); p.g.translate(0.6, 7.9); p.g.rotate(-0.045); p.piece(blob([[-3.5, -2.5, 1], [-3.62, 0.2], [-3.5, 2.6, 1], [0.4, 2.7], [3.6, 2.56, 1], [3.7, 0.0], [3.56, -2.6, 1], [0, -2.5]]), { tone: 1, dir: 2, edge: 0.07 }); const r = seeded(33);
        for (let i = 0; i < 9; i++) { const y = 2.14 - i * 0.52; if (i === 4 || i === 5) continue; let x = -3.2; while (x < 2.9 - r() * 0.6) { const w = 0.24 + r() * 0.6, pts = []; for (let k = 0; k <= 6; k++) pts.push([x + w * k / 6, y + (k % 2 ? 0.1 : -0.05) + r() * 0.07]); p.line(open(pts), 0.055, 0.02); x += w + 0.17; } } text(p, '“I shall kill him', -0.3, -0.06, 0.74, { face: 'italic bold' }); text(p, 'as soon as Ivan has gone away.”', 0.02, -0.74, 0.49, { face: 'italic bold' }); p.line(open([[-3.0, -0.92], [0, -0.86], [3.0, -0.95]]), 0.05, 0.02); p.line(oval(2.7, -1.9, 0.5), 0.07, 0.5); p.g.restore(); }, { id: 'vbillA', self: 0.42 })],
    /* Fyodor's bedroom: the bed, the screen, the torn envelope */
    bedroom: () => [put(-10.9, V, p => { paper(p, -5, 4.6, 11.2, 7.2, { tone: 0.6, motif: 'flower', dado: 0, step: 1.0 }); p.piece(rect(-5, 4.6, 11.2, G - 4.6), { tone: 0.6, dir: 0, edge: 0.05 }); icon(p, 0.9, 8.5, 0.9, 1.25); off(p, -3.1, G, 0.76, q => bed(q, 0, 0, 4.9, { tone: 0.9, pillows: 1 })); }, { id: 'vbedA', self: 0.12 }), put(-10.7, [1.2, 5.0, 3.4, 4.4], p => { for (let i = 0; i < 3; i++) p.piece(poly([[1.4 + i * 0.85, G], [2.2 + i * 0.85, G + (i % 2 ? 0.16 : -0.1)], [2.2 + i * 0.85, G + 2.7 + (i % 2 ? 0.16 : -0.1)], [1.4 + i * 0.85, G + 2.8]]), { tone: 0.8, dir: 90, puff: 0.1, edge: 0.06 }); }, { id: 'vbedB', spot: '#a8383c', spotK: 0.7 }),
      put(-10.1, [0.1, 5.2, 2.4, 1.3], p => { p.piece(poly([[0.5, 5.62], [1.7, 5.54], [1.76, 6.04], [1.2, 5.94, 1], [0.9, 6.12], [0.54, 6.06]]), { tone: 1, dir: 0, edge: 0.05 }); p.line(open([[0.54, 6.02], [1.1, 5.78], [1.72, 5.96]]), 0.05); }, { id: 'vbedC', self: 0.35 }), put(-10.08, [1.5, 5.2, 1.8, 0.9], p => p.line(open([[1.9, 5.62], [2.2, 5.76], [2.5, 5.58], [2.8, 5.72]]), 0.08, 1, 0), { id: 'vbedE', self: 0.6, spot: '#f0688e', spotK: 1 })],
  };
  function gate(p, x0, x1, m) { for (let x = x0 + 0.14; x < x1; x += 0.3) { p.piece(rect(x, 5.3, 0.1, 3.3 + Math.sin((x - x0) / (x1 - x0) * 1.57 * m + (m < 0 ? 1.57 : 0)) * 0.8), { tone: 1, dir: 90, edge: 0.04 }); } for (const y of [5.6, 7.0, 8.4]) p.piece(rect(x0, y, x1 - x0, 0.13), { tone: 1, dir: 0, edge: 0.04 }); for (const y of [6.3, 7.7]) p.line(oval((x0 + x1) / 2, y, 0.42), 0.1, 1); }
  function cherub(p, x, y, m) { const q = (u, v, c) => [x + u * m, y + v, c], B = a => blob(a.map(z => q(...z))); p.piece(B([[-0.1, 0.1], [-0.9, 0.7], [-1.3, 0.3, 1], [-0.95, 0.1], [-1.1, -0.2, 1], [-0.6, -0.1], [-0.2, -0.3]]), { tone: 1, dir: 30, puff: 0.1, edge: 0.05 }); p.piece(B([[-0.3, 0.2], [0.1, 0.34], [0.36, 0.0], [0.24, -0.6], [-0.3, -0.7], [-0.44, -0.2]]), { tone: 1, dir: 60, puff: 0.16, edge: 0.05 }); p.piece(oval(...q(0.2, 0.62).slice(0, 2), 0.32), { tone: 1, dir: 12, puff: 0.14, edge: 0.05 }); p.piece(B([[-0.16, 0.6], [-0.14, 0.96], [0.2, 1.06], [0.46, 0.86], [0.1, 0.74]]), { tone: 0.5, dir: 40, puff: 0.06, edge: 0.04 }); p.line(open([q(0.2, 0.06).slice(0, 2), q(0.62, 0.12).slice(0, 2), q(1.24, 0.5).slice(0, 2)]), 0.13, 1); p.piece(B([[1.1, 0.34], [1.7, 0.8, 1], [1.9, 0.5, 1]]), { tone: 1, dir: 0, edge: 0.05 }); }

  /* ---------- the two carriages of the two speeches: the whole wall goes up for them ---------- */
  const landscape = () => {
    const f = [];
    f.push(put(-12.0, [-17, -1, 34, 14], p => { p.piece(rect(-17, -1, 34, 14), { tone: [0, 1, 0.95, 0, 5, 0.6, 0, 12, 0.26], dir: 0 }); const r = seeded(19); for (let i = 0; i < 9; i++) { const x = -15 + r() * 30, y = 6 + r() * 5, w = 2 + r() * 3; p.cut(blob([[x - w, y], [x - w * 0.4, y + 0.34], [x + w * 0.3, y + 0.28], [x + w, y + 0.05], [x + w * 0.2, y - 0.12]]), { tone: 0.2, dir: 0 }); } }, { id: 'ldusk', self: 0.7, spot: '#ff9a5c', spotK: 0.5 }));
    f.push(put(-11.95, [-17, -1, 34, 14], p => { p.piece(rect(-17, -1, 34, 14), { tone: [0, 1, 1, 0, 6, 0.95, 0, 12, 0.72], dir: 0 }); for (let i = 0; i < 26; i++) { const a = 0.06 + i * 0.12; p.piece(poly([[4, 2.6], [4 + Math.cos(a) * 26, 2.6 + Math.sin(a) * 26], [4 + Math.cos(a + 0.045) * 26, 2.6 + Math.sin(a + 0.045) * 26]]), { tone: 0.7, dir: a * 57 }); } p.piece(oval(4, 2.6, 1.7), { tone: 1, dir: 0, edge: 0.05 }); }, { id: 'ldawn', self: 0.62, spot: '#ffe2a6', spotK: 0.45 }));
    f.push(put(-11.6, [-16, -2, 32, 7], p => { p.piece(blob([[-16, -2, 1], [-16, 3.0, 1], [-9, 3.5], [-2, 2.9], [5, 3.3], [16, 2.8, 1], [16, -2, 1]]), { tone: 0.34, dir: 4, puff: 0.6, edge: 0.06 }); }, { id: 'lhill' }));
    f.push(put(-10.9, [-16, -2, 32, 7.2], p => { p.piece(blob([[-16, -2, 1], [-16, 3.4, 1], [-4, 3.56], [6.2, 3.4], [7.6, 3.36, 1], [7.9, 2.4], [7.5, 1.2], [8.1, 0], [7.8, -2, 1]]), { tone: 0.3, dir: 4, puff: 0.3, edge: 0.07 }); for (let i = 0; i < 7; i++) p.line(open([[7.7, 3.2 - i * 0.4], [7.2 - i * 0.05, 2.9 - i * 0.4], [6.7, 2.95 - i * 0.4]]), 0.05); }, { id: 'lcliff' })); // the road ends in the air
    f.push(put(-10.6, [-12.6, 2.8, 24, 8.6], p => { steed(p, 5.0, 3.5, 1.5, { tone: 0.34, phase: 0.6 }); steed(p, 2.5, 3.2, 1.7, { tone: 0.2, phase: 2.6, bow: true }); steed(p, -0.2, 3.0, 1.8, { tone: 0.05, phase: 4.4, dip: 0.34 });
      p.piece(blob([[-8.6, 3.9, 1], [-9.2, 6.0, 1], [-8.2, 5.7], [-7.4, 5.0], [-4.6, 4.9], [-3.6, 5.6, 1], [-3.4, 4.2], [-4.6, 3.6]]), { tone: 0.1, dir: 0, edge: 0.08 }); p.line(open([[-9.4, 3.4], [-6, 3.24], [-3.2, 3.3], [-2.4, 3.9]]), 0.18, 0.1); p.line(open([[-3.6, 4.6], [-1.2, 5.3]]), 0.12, 0.05); p.line(open([[-4.8, 5.0], [-2.4, 5.9], [1.2, 6.6]]), 0.07, 0.9); }, { id: 'ltroika', jog: { rate: 6.2, up: 0.2, tip: 0.02 } })); // no one is sitting in it
    f.push(put(-10.6, [-13, 2.8, 24, 8.6], p => { for (const [x, t] of [[4.4, 0.95], [2.0, 0.8]]) off(p, x, 3.3, 1.0, q => horse(q, 0, 0, 1.12, { tone: t })); chariot(p); }, { id: 'lchariot' }));
    f.push(put(-10.58, [-9, 2.6, 3.6, 3.6], p => wheel(p, -7.2, 4.3, 1.22), { id: 'lwheelA' }), put(-10.58, [-4.6, 2.6, 3.2, 3.2], p => wheel(p, -3.0, 4.15, 1.05), { id: 'lwheelB' }));
    f.push(put(-10.4, [6.2, 1.4, 6.6, 6.4], p => { for (const [x, m, h] of [[9.0, 1, 1], [10.3, 1, 1.08], [11.4, 1, 0.94]]) standAside(p, x, 3.2, h, m); }, { id: 'lnations' })); // "other nations stand aside from that troika"
    f.push({ ...gusts(-10.2, 31, 13, 0.8), id: 'ldust' });
    return f;
  };
  function chariot(p) { p.piece(blob([[-8.8, 5.0, 1], [-9.3, 7.0], [-8.7, 8.6, 1], [-6.9, 8.2], [-4.4, 8.4], [-2.2, 8.0, 1], [-1.7, 6.4], [-2.4, 5.0, 1]]), { tone: 0.95, dir: 0, puff: 0.5, edge: 0.08 }); p.line(open([[-8.6, 7.7], [-6.8, 7.4], [-4.4, 7.56], [-2.2, 7.2]]), 0.1); p.line(open([[-8.5, 5.6], [-2.4, 5.6]]), 0.1); eagle(p, -5.5, 6.3, 0.52, 0.5); p.line(open([[-2.0, 5.2], [0.2, 5.0], [4.6, 5.2]]), 0.14, 0.9, 0); p.line(open([[-2.4, 7.6], [0.6, 7.0], [3.4, 6.9]]), 0.06, 0.95); }
  function standAside(p, x, y, s, m) { const q = (u, v, c) => [x + u * s * m, y + v * s, c], B = a => blob(a.map(z => q(...z))), o = { tone: 0.12, dir: 90, edge: 0.06 }; p.piece(B([[-0.34, 0, 1], [-0.3, 1.3], [-0.44, 2.4], [-0.1, 2.72], [0.34, 2.5], [0.4, 1.3], [0.56, 0, 1], [0.24, 0, 1], [0.06, 1.1], [-0.06, 0, 1]]), o); p.piece(oval(...q(0.02, 3.06).slice(0, 2), 0.3 * s, 0.34 * s), { ...o, tone: 0.8 }); p.piece(B([[-0.4, 3.24, 1], [0.44, 3.32, 1], [0.44, 3.42, 1], [0.24, 3.4, 1], [0.2, 4.0, 1], [-0.28, 3.96, 1], [-0.24, 3.34, 1], [-0.4, 3.32, 1]]), o); p.line(open([q(-0.2, 2.3).slice(0, 2), q(-0.8, 2.0).slice(0, 2), q(-1.2, 2.6).slice(0, 2)]), 0.2 * s, 0.12); }

  /* "there are invisible threads binding the counsel for the defense with the jury" (XII.14) */
  const threads = () => put(-3.05, [-10.6, 1.6, 15.4, 4.4], p => { for (let i = 0; i < 12; i++) { const row = i > 5, x = (row ? -8.9 : -9.2) + (i % 6) * 0.88, y = row ? 3.98 : 2.86, a = 3.0, b = 3.1 + i * 0.05; p.line(open([[a, b], [(a + x) / 2, (b + y) / 2 - 0.5 + (i % 4) * 0.1], [x + 0.3, y]]), 0.026, 1, 0); } }, { id: 'cthreads', hinge: 3.0, self: 0.8, spot: '#ffe9b0', spotK: 0.6 });
  /* what Ivan sees under the table: a tail like a Danish dog's */
  const tail = () => put(-4.05, [-2.6, 0, 3.0, 4.0], p => { p.line(open([[-0.8, 0.5], [-1.3, 0.9], [-1.5, 1.7], [-1.16, 2.4], [-1.34, 3.0]]), 0.26, 0.03); p.line(open([[-0.8, 0.5], [-1.3, 0.9], [-1.5, 1.7], [-1.16, 2.4], [-1.34, 3.0]]), 0.16, 0.95, 60); }, { id: 'ctail', self: 0.45, spot: '#b58a5a', spotK: 0.8 });

  KT.COURT = { wall: ['cwall', 'cwallL', 'cwallR', 'cdrapeL', 'cdrapeR', 'ctsar', 'cpelmet', 'cladiesB', 'cladies', 'clorg', 'chank', 'cgallery', 'clawyers', 'cpart', 'cclock', 'chour', 'cmin'],
    pics: { deed: ['vdeedA', 'vdeedB', 'vdeedC'], garden: ['vgardA', 'vgardB', 'vgardC'], door: ['vdoorA', 'vdoorB', 'vdoorC', 'vdoorD'], heaven: ['vheavA', 'vheavL', 'vheavR', 'vheavB'], yard: ['vyardA', 'vyardB'], study: ['vstudyA', 'vstudyB'], road: ['vroadA', 'vroadB'], room: ['vroomA', 'vroomD', 'vroomT'], salon: ['vsalonA'], bill: ['vbillA'], bedroom: ['vbedA', 'vbedB', 'vbedC', 'vbedE'] } };

  function courtroom({ hour = 'morning', time = [10, 0], pics = [], seats = [-8.6, -7.1, -5.6, 1.9], carriages = false, gap = false, foreman = true, binding = false, devil = false } = {}) {
    const f = [];
    if (carriages) f.push(...landscape());
    for (const k of pics) f.push(...PICS[k]());
    f.push(...backWall(hour), ...drapes(), ...wallClock(time), ...gallery(hour, { gap }), ...lawyers(), grandees(), thrones(), ...bench(hour), bell(), ...jury({ foreman }), ...proofs(), ...dock(), desk(-3.55, -5.5, 1, 'cdeskP'), desk(-2.45, 4.7, -1, 'cdeskD'), chairs(seats), ...publicRows());
    if (hour === 'lamps' || hour === 'night') f.push(...lusters());
    if (binding) f.push(threads()); if (devil) f.push(tail());
    if (pics.includes('bill')) f.push(put(-4.06, [0.1, 1.5, 1.3, 1.2], p => { p.piece(poly([[0.36, 1.74], [1.0, 1.7], [1.06, 2.46], [0.42, 2.5]]), { tone: 1, dir: 0, edge: 0.05 }); for (let i = 0; i < 4; i++) p.line(open([[0.5, 2.34 - i * 0.14], [0.94, 2.31 - i * 0.14]]), 0.035); }, { id: 'cletter', self: 0.3 })); // Katerina's letter, put with the other proofs
    return { flats: f, floor: FL.wood(93, { morning: 0.62, noon: 0.62, after: 0.6, gold: 0.62, dusk: 0.46, lamps: 0.42, night: 0.4 }[hour]) };
  }

  Object.assign(KT.SETS, { courtroom });
})();
