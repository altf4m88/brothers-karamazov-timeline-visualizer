/* Book X, room by room: Kolya's house, the market-place, the fence, the dog's yard, the school, the captain's one room and its passage.
   Drawn when the book was checked step by step against the text. See sets.js for the drawing helpers, sets-6.js for the front rooms. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect, seeded } = KT;
  const { open, leaf, branch, boards, logs, folds, icon, chair, paper, window_, door, table, stove, picture, beamTop, skyFlat, tree, fence, house, wheel, horse, flip, FL, put, FULL, frontFloor, wayIn, dark, dome, armchair, pillow, cover, hangingLamp, bookcase, earth } = KT.KIT;
  const FRONT = KT.FRONT, BRONZE = '#d9a441';

  /* a clock on the wall; the hands show hour and minute */
  function clock(p, x, y, hour, min = 0, s = 1) {
    p.piece(rect(x - 0.62 * s, y - 2.0 * s, 1.24 * s, 2.9 * s), { tone: 0.32, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(poly([[x - 0.8 * s, y + 0.86 * s], [x + 0.8 * s, y + 0.86 * s], [x, y + 1.44 * s]]), { tone: 0.6, dir: 0, edge: 0.05 });
    p.piece(oval(x, y + 0.12 * s, 0.52 * s), { tone: 1, dir: 0, edge: 0.06 }); for (let i = 0; i < 12; i++) { const a = i * 0.5236; p.line(open([[x + Math.cos(a) * 0.4 * s, y + 0.12 * s + Math.sin(a) * 0.4 * s], [x + Math.cos(a) * 0.48 * s, y + 0.12 * s + Math.sin(a) * 0.48 * s]]), 0.04, 0); }
    const hand = (t, l, w) => { const a = 1.5708 - t * 6.2832; p.line(open([[x, y + 0.12 * s], [x + Math.cos(a) * l * s, y + 0.12 * s + Math.sin(a) * l * s]]), w, 0); }; hand((hour + min / 60) / 12, 0.26, 0.08); hand(min / 60, 0.38, 0.05);
    p.line(open([[x, y - 0.56 * s], [x + 0.08 * s, y - 1.5 * s]]), 0.05, 1, 90); p.piece(oval(x + 0.08 * s, y - 1.56 * s, 0.18 * s), { tone: 1, dir: 30, puff: 0.06, edge: 0.04 });
  }
  /* "a little bronze cannon ... Look, it's on wheels" (X.2) */
  const gun = (p, x, y, s = 1, m = 1) => { const q = (u, v) => [x + u * s * m, y + v * s]; p.piece(poly([q(-0.7, 0.1), q(0.12, 0.44), q(0.1, 0.6), q(-0.74, 0.24)]), { tone: 0.6, dir: 20, edge: 0.04 }); p.piece(poly([q(-0.36, 0.42), q(0.8, 0.62), q(0.8, 0.84), q(-0.36, 0.78)]), { tone: 1, dir: 10, puff: 0.12 * s, edge: 0.05 }); p.piece(oval(...q(-0.4, 0.6), 0.12 * s, 0.17 * s), { tone: 1, edge: 0.04 }); p.piece(poly([q(0.74, 0.56), q(0.88, 0.58), q(0.88, 0.9), q(0.74, 0.88)]), { tone: 0.8, dir: 90, edge: 0.04 }); p.piece(oval(...q(0.02, 0.34), 0.34 * s), { tone: 0.75, dir: 0, edge: 0.05 }); for (let i = 0; i < 4; i++) { const a = i * 0.785; p.line(open([q(0.02 + Math.cos(a) * 0.3, 0.34 + Math.sin(a) * 0.3), q(0.02 - Math.cos(a) * 0.3, 0.34 - Math.sin(a) * 0.3)]), 0.045, 0.1); } };

  /* ---------- X.2: Kolya's house ---------- */
  function kolyaFront() {
    const f = [];
    f.push(put(-3.6, FULL, p => {
      paper(p, -13, 0, 26, 12.4, { tone: 0.42, motif: 'stripe', dado: 1.3, step: 1.2, r: seeded(6) });
      window_(p, -7.4, 3.4, 1.9, 3.0, { night: false, panes: [2, 3], drapes: 0.95 });
      for (const [x, y, k] of [[-7.2, 3.6, 1], [-6.0, 3.7, -1], [-7.1, 5.4, 1]]) for (let i = 0; i < 4; i++) p.line(open([[x + i * 0.12 * k, y], [x + (i * 0.16 + 0.1) * k, y + 0.5 - i * 0.08]]), 0.03, 0.1); // frost
      clock(p, -3.5, 6.5, 11, 1); picture(p, -1.6, 5.0, 1.3, 1.7, 1); bookcase(p, 0.5, 3.0, 2.9, 3.9, seeded(12)); p.piece(rect(0.3, 6.84, 3.3, 0.28), { tone: 0.8, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(rect(0.3, 2.86, 3.3, 0.2), { tone: 0.8, dir: 0, puff: 0.06, edge: 0.05 }); // his father's book-case
      stove(p, 3.9, 0, 1.8, 6.4); wayIn(p);
    }, { id: 'kowall' }), dark('kodark', 5.6, 4.4));
    f.push(put(-3.2, [0.5, 0, 3.6, 1.7], p => { for (const x of [0.8, 3.3]) p.piece(rect(x, 0, 0.24, 1.2), { tone: 0.6, dir: 90, puff: 0.06, edge: 0.05 }); p.piece(rect(0.6, 1.16, 3.2, 0.24), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 }); }, { id: 'kobench' }));
    f.push(put(-2.6, [-6.6, 0, 5.4, 2.9], p => { table(p, -4.0, 0, 4.6, 1.62, { tone: 0.6 }); // the picture-book
      p.piece(poly([[-4.75, 1.7], [-3.95, 1.62], [-3.95, 2.42], [-4.78, 2.52]]), { tone: 1, dir: 4, edge: 0.04 }); p.piece(poly([[-3.95, 1.62], [-3.15, 1.7], [-3.12, 2.52], [-3.95, 2.42]]), { tone: 1, dir: -4, edge: 0.04 }); p.cut(oval(-4.36, 2.14, 0.2, 0.16), { tone: 0.3, dir: 45 }); for (const y of [1.88, 2.0, 2.12, 2.26]) p.line(open([[-3.78, y - 0.02], [-3.32, y + 0.03]]), 0.03, 0.1); }, { id: 'kotable' }));
    f.push(put(-2.5, [-1.2, 0, 2.4, 1.3], p => gun(p, 0, 0.02, 0.74, -1), { id: 'kogun', self: 0.3, spot: BRONZE, spotK: 0.8 }));
    f.push(frontFloor('kofloor', 23, 0.5));
    return f;
  }
  FRONT.kolya = ['kowall', 'kodark', 'kobench', 'kotable'];

  /* ---------- X.4: "Kolya leaned against the fence", and the house of the captain: "a decrepit little house, sunk on one side, with three windows looking into the street" (IV.6) ---------- */
  function fenceFront() {
    const f = [{ ...skyFlat('grey', { seed: 71 }), z: -3.76, id: 'fesky' }];
    f.push(put(-3.7, [-14, 0, 28, 8], p => { // Lake Street, further along
      house(p, -12.6, 4.6, 3.6, { cols: 2, rows: 1, roof: 1.5, tone: 0.35, r: seeded(5) }); house(p, -6.4, 4.0, 3.2, { cols: 2, rows: 1, roof: 1.4, tone: 0.3, r: seeded(6) });
      for (const [a, b, y] of [[-13, -7.7, 3.7], [-6.8, -2.0, 3.3]]) p.piece(blob([[a, y, 1], [a + 0.4, y + 0.34], [(a + b) / 2, y + 0.4], [b - 0.4, y + 0.3], [b, y, 1]]), { tone: 1, dir: 0, puff: 0.12, edge: 0.05 });
      tree(p, -1.2, 6.6, { lean: 0.4, r: seeded(3), tone: 0.4 });
    }, { id: 'fefar' }));
    f.push(put(-3.68, [5.0, 0, 2.6, 4.4], p => p.piece(rect(5.0, 0, 2.6, 4.4), { tone: 0.04, dir: 90 }), { id: 'fedark' }));
    f.push(put(-3.46, [2.6, 0, 10.4, 8.6], p => { // the left end has sunk
      const Y = (x, y) => y - (9.8 - x) * 0.055;
      p.piece(poly([[3.4, 0], [12.6, 0], [12.6, Y(12.6, 5.1)], [3.4, Y(3.4, 5.1)]]), { tone: 0.42, dir: 0, edge: 0.06 }); for (let i = 1; i < 9; i++) p.line(open([[3.4, Y(3.4, i * 0.6)], [12.6, Y(12.6, i * 0.6)]]), 0.05, 0.06, 0); for (let i = 0; i < 9; i++) p.piece(oval(3.42, Y(3.4, 0.3 + i * 0.6), 0.24, 0.26), { tone: 0.75, dir: 20, puff: 0.08, edge: 0.04 });
      p.piece(poly([[2.9, Y(2.9, 5.0)], [13, Y(13, 5.0)], [12.4, Y(12.4, 7.3)], [4.2, Y(4.2, 7.2)]]), { tone: 0.95, dir: 6, puff: 0.3, edge: 0.06 }); p.piece(blob([[2.8, Y(2.8, 4.9), 1], [2.9, Y(2.9, 5.35)], [7, Y(7, 5.3)], [13, Y(13, 5.3), 1], [13, Y(13, 4.95), 1], [8, Y(8, 4.8)]]), { tone: 1, dir: 0, puff: 0.12, edge: 0.05 }); p.piece(rect(9.6, 6.6, 0.9, 1.6), { tone: 0.6, dir: 0, edge: 0.05 });
      p.piece(rect(5.0, 0, 1.9, 4.3), { tone: 0.7, dir: 90, puff: 0.1, edge: 0.06 }); p.hole(rect(5.3, 0, 1.3, 4.0));
      for (const x of [7.4, 9.1, 10.8]) { const y = Y(x, 2.2); p.piece(poly([[x - 0.16, y - 0.16], [x + 1.16, y - 0.1], [x + 1.16, y + 1.5], [x - 0.16, y + 1.44]]), { tone: 0.9, dir: 90, edge: 0.05 }); p.piece(poly([[x, y], [x + 1, y + 0.05], [x + 1, y + 1.34], [x, y + 1.28]]), { tone: 0.16, dir: 45, edge: 0.03 }); p.line(open([[x + 0.5, y], [x + 0.5, y + 1.3]]), 0.06, 0.8, 90); p.line(open([[x, y + 0.66], [x + 1, y + 0.7]]), 0.06, 0.8, 0); }
    }, { id: 'fehouse' }));
    f.push(put(-3.3, [-14, 0, 28, 3.6], p => { fence(p, -13.6, 1.0, 2.75, { tone: 0.5, r: seeded(21) }); fence(p, 3.6, 13.6, 1.7, { tone: 0.5, r: seeded(22) }); for (const x of [0.9, 3.4]) { p.piece(rect(x, 0, 0.32, 3.2), { tone: 0.7, dir: 90, puff: 0.1, edge: 0.06 }); p.piece(blob([[x - 0.1, 3.16], [x + 0.02, 3.42], [x + 0.3, 3.42], [x + 0.44, 3.16]]), { tone: 1, dir: 0, puff: 0.08, edge: 0.04 }); } for (const [a, b, y] of [[-13.6, 0.8, 2.78], [3.8, 13.6, 1.72]]) for (let x = a; x < b; x += 0.56) p.piece(blob([[x, y - 0.06, 1], [x + 0.06, y + 0.12], [x + 0.28, y + 0.22], [x + 0.5, y + 0.12], [x + 0.55, y - 0.06, 1]]), { tone: 1, dir: 0, puff: 0.05, edge: 0.03 }); }, { id: 'fefence' }));
    return f;
  }
  FRONT.fence = ['fesky', 'fefar', 'fedark', 'fehouse', 'fefence'];

  /* ---------- X.3: the market-place on a Sunday: "many loaded wagons from the country and a great number of live fowls. The market women were selling rolls, cottons and threads, etc., in their booths" ---------- */
  function market() {
    const f = [{ ...skyFlat('day', { seed: 43 }), id: 'mksky' }];
    f.push(put(-9.8, [-15, 0, 30, 11.4], p => {
      p.piece(rect(-3.4, 0, 3.0, 7.0), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.06 }); dome(p, -1.9, 6.9, 2.6, 3.0, 0.75); p.line(open([[-1.9, 9.8], [-1.9, 10.8]]), 0.1, 1, 90); p.line(open([[-2.25, 10.4], [-1.55, 10.4]]), 0.09, 1, 0);
      p.piece(oval(-1.9, 5.6, 0.85), { tone: 1, dir: 0, edge: 0.09 }); for (let i = 0; i < 12; i++) { const a = i * 0.5236; p.line(open([[-1.9 + Math.cos(a) * 0.62, 5.6 + Math.sin(a) * 0.62], [-1.9 + Math.cos(a) * 0.76, 5.6 + Math.sin(a) * 0.76]]), 0.06, 0); } p.line(open([[-1.9, 5.6], [-2.1, 6.02]]), 0.12, 0); p.line(open([[-1.9, 5.6], [-1.3, 5.44]]), 0.08, 0); // a quarter past eleven
      house(p, -14.4, 5.4, 4.0, { cols: 3, rows: 1, roof: 1.4, r: seeded(2) }); house(p, -8.6, 4.8, 3.8, { cols: 3, rows: 1, stone: true, roof: 1.2, tone: 0.65, r: seeded(3) }); house(p, 0.4, 5.4, 4.6, { cols: 3, rows: 2, roof: 1.5, r: seeded(7) }); house(p, 6.4, 5.2, 3.7, { cols: 3, rows: 1, stone: true, roof: 1.3, tone: 0.8, r: seeded(17) });
      for (const [a, b, y] of [[-14.7, -8.7, 4.15], [-8.9, -3.5, 3.95], [0.1, 6.1, 6.1], [6.1, 11.9, 3.85]]) p.piece(blob([[a, y - 0.05, 1], [a + 0.3, y + 0.3], [(a + b) / 2, y + 0.42], [b - 0.3, y + 0.3], [b, y - 0.05, 1], [(a + b) / 2, y - 0.14]]), { tone: 1, dir: 0, puff: 0.16, edge: 0.05 });
    }, { from: 'left', self: 0.14, id: 'mkfar' }));
    f.push(put(-8.2, [9.2, 0, 7.4, 7.4], p => { // "the arcade of shops close by"
      p.piece(rect(9.6, 0, 6.8, 5.4), { tone: 0.55, dir: 0, edge: 0.06 }); p.piece(poly([[9.3, 5.3], [16.4, 5.3], [16.4, 6.5], [10.2, 6.5]]), { tone: 0.95, dir: 6, puff: 0.2, edge: 0.06 });
      for (let i = 0; i < 2; i++) { const x = 10.2 + i * 2.5; p.piece(blob([[x - 0.14, 0, 1], [x - 0.14, 2.9], [x + 0.9, 4.3], [x + 1.94, 2.9], [x + 1.94, 0, 1]]), { tone: 0.85, dir: 90, edge: 0.05 }); p.piece(blob([[x, 0, 1], [x, 2.8], [x + 0.9, 4.0], [x + 1.8, 2.8], [x + 1.8, 0, 1]]), { tone: 0.05, dir: 90, edge: 0.05 }); }
    }, { from: 'right', id: 'mkarcade' }));
    f.push(put(-6.0, [-14.4, 0, 7.4, 7.2], p => { // "the last house but one before the market-place": the gate where Smurov waits
      house(p, -14.2, 4.0, 4.4, { cols: 2, rows: 1, stone: true, roof: 1.3, tone: 0.6, r: seeded(13) }); p.piece(blob([[-14.4, 4.4, 1], [-14.2, 4.8], [-12, 4.9], [-10.1, 4.75], [-9.8, 4.4, 1]]), { tone: 1, dir: 0, puff: 0.14, edge: 0.05 });
      boards(p, -10.1, 0, 2.6, 4.2, { n: 5, vertical: true, dir: 90, tone: 0.5, r: seeded(4) }); for (const x of [-10.3, -7.7]) p.piece(rect(x, 0, 0.32, 4.9), { tone: 0.8, dir: 90, puff: 0.1, edge: 0.06 }); p.piece(poly([[-10.7, 4.8], [-7.0, 4.8], [-7.5, 5.4], [-10.2, 5.4]]), { tone: 1, dir: 0, puff: 0.12, edge: 0.05 }); p.hole(rect(-9.5, 0, 1.4, 3.8));
    }, { from: 'left', id: 'mkgate' }), put(-6.3, [-10.0, 0, 2.4, 4.2], p => p.piece(rect(-10.0, 0, 2.4, 4.2), { tone: 0.06, dir: 90 }), { id: 'mkgatedark' }));
    f.push(put(-5.2, [-8.2, 0, 10.2, 5.6], p => { // a loaded wagon
      flip(p, -5.3, () => horse(p, -5.3, 0.06, 1.12, { m: 1, tone: 0.6, bow: true, walks: false })); p.line(open([[-4.6, 1.6], [-2.6, 1.5]]), 0.14, 0.9, 5);
      p.piece(blob([[-2.9, 1.35, 1], [-3.1, 2.5, 1], [-1.0, 2.35], [1.3, 2.5, 1], [1.1, 1.3, 1]]), { tone: 0.75, dir: 6, puff: 0.25, edge: 0.07 }); for (let i = 0; i < 8; i++) p.line(open([[-2.7 + i * 0.5, 1.4], [-2.75 + i * 0.52, 2.4]]), 0.06);
      for (const [x, y, w] of [[-2.2, 2.35, 1.4], [-0.9, 2.4, 1.5], [0.4, 2.35, 1.3], [-1.5, 3.2, 1.4], [-0.2, 3.2, 1.3]]) p.piece(blob([[x - w / 2, y], [x - w * 0.4, y + 0.8], [x, y + 1.02], [x + w * 0.4, y + 0.8], [x + w / 2, y]]), { tone: 0.9, dir: 70, puff: 0.35, edge: 0.06 });
      wheel(p, -2.1, 0.88, 0.88); wheel(p, 0.4, 0.88, 0.88);
    }, { from: 'left', id: 'mkcart' }));
    for (const [id, x, k] of [['mkstallA', 3.0, 1], ['mkstallB', 6.7, 0]]) f.push(put(-5.4, [x - 0.5, 0, 4.2, 6.2], p => {
      for (const d of [0, 2.9]) p.piece(rect(x + d, 0, 0.16, 4.5), { tone: 0.8, dir: 90, edge: 0.05 }); for (let i = 0; i < 6; i++) p.piece(poly([[x - 0.36 + i * 0.62, 4.4], [x + 0.26 + i * 0.62, 4.4], [x + 0.3 + i * 0.52, 5.5], [x - 0.14 + i * 0.52, 5.5]]), { tone: (i + k) % 2 ? 0.95 : 0.35, dir: 90, edge: 0.05 });
      p.piece(rect(x, 0, 3.06, 1.5), { tone: 0.42, dir: 90, puff: 0.1, edge: 0.05 }); p.piece(rect(x - 0.12, 1.45, 3.3, 0.22), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 }); const r = seeded(5 + k);
      if (k) for (let i = 0; i < 12; i++) p.piece(oval(x + 0.3 + i * 0.22, 1.78 + (i % 2) * 0.15, 0.17, 0.12), { tone: 0.6 + r() * 0.4, dir: r() * 90, puff: 0.08, edge: 0.04 }); // rolls
      else for (let i = 0; i < 9; i++) p.piece(rect(x + 0.2 + i * 0.3, 1.66, 0.22, 0.3 + (i % 3) * 0.1), { tone: 0.35 + r() * 0.6, dir: 0, puff: 0.06, edge: 0.04 }); // cottons and threads
    }, { from: 'right', id }));
    f.push(put(-4.6, [2.2, 0, 3.6, 2.1], p => { // live fowls in a crate
      p.piece(rect(2.5, 0, 2.9, 0.2), { tone: 0.8, dir: 0, edge: 0.04 }); for (const [x, y, s] of [[3.0, 0.3, 1], [3.9, 0.28, -1], [4.8, 0.3, 1]]) { p.piece(blob([[x - 0.42 * s, y + 0.2], [x - 0.5 * s, y + 0.62, 1], [x - 0.1 * s, y + 0.44], [x + 0.2 * s, y + 0.66], [x + 0.4 * s, y + 0.3], [x + 0.1 * s, y - 0.05]]), { tone: 0.95, dir: 20, puff: 0.18, edge: 0.05 }); p.piece(blob([[x + 0.12 * s, y + 0.5], [x + 0.26 * s, y + 1.12], [x + 0.46 * s, y + 1.16], [x + 0.44 * s, y + 0.8], [x + 0.4 * s, y + 0.4]]), { tone: 0.95, dir: 80, puff: 0.1, edge: 0.05 }); p.piece(poly([[x + 0.46 * s, y + 1.08], [x + 0.64 * s, y + 1.0], [x + 0.46 * s, y + 0.96]]), { tone: 0.4, edge: 0.03 }); p.cut(oval(x + 0.38 * s, y + 1.06, 0.03), { tone: 0 }); }
      for (let i = 0; i < 8; i++) p.piece(rect(2.5 + i * 0.4, 0, 0.08, 0.95), { tone: 0.8, dir: 90, edge: 0.03 }); p.piece(rect(2.5, 0.88, 2.9, 0.12), { tone: 0.95, dir: 0, edge: 0.04 });
    }, { from: 'right', id: 'mkfowl', jog: { rate: 2.4, up: 0.03, tip: 0.006 } }));
    f.push(put(-1.0, [-13, -0.2, 26, 1.8], p => { for (const [x, w] of [[-10.4, 5], [10.2, 5.2]]) p.piece(blob([[x - w / 2, 0, 1], [x - w * 0.3, 0.7], [x, 1.1], [x + w * 0.3, 0.6], [x + w / 2, 0, 1]]), { tone: 1, dir: 8, puff: 0.4, edge: 0.06 }); }, { from: 'down', id: 'mkheap' }));
    return { flats: f, floor: FL.snow(14) };
  }
  const MARKET = ['mkfar', 'mkarcade', 'mkgate', 'mkgatedark', 'mkcart', 'mkstallA', 'mkstallB', 'mkfowl'];

  /* ---------- X.4, told by Kolya: the yard where Zhutchka barked all day, and outside the school. It is still autumn there ---------- */
  function toldFlats() {
    const f = [{ ...skyFlat('dusk', { seed: 19 }), z: -11.9, id: 'tdsky' }];
    f.push(put(-9.0, [-15, 0, 30, 10], p => { const r = seeded(31); house(p, -13.6, 7.0, 4.2, { cols: 3, rows: 1, roof: 1.8, tone: 0.45, r: seeded(8) }); house(p, 3.4, 7.4, 3.8, { cols: 3, rows: 1, roof: 1.6, tone: 0.4, r: seeded(9) }); for (const [x, h, l] of [[-4.6, 7.4, 0.4], [-1.2, 6.6, -0.3], [12.4, 8, -0.4]]) tree(p, x, h, { lean: l, r, tone: 0.4 }); }, { id: 'tdfar', self: 0.1 }));
    f.push(put(-6.8, [-15, 0, 30, 3.8], p => fence(p, -14.6, 14.6, 3.0, { tone: 0.42, r: seeded(41) }), { id: 'tdfence' }));
    f.push(put(-5.8, [3.2, 0, 7.4, 6.4], p => { boards(p, 3.8, 0, 6.2, 4.4, { n: 11, vertical: true, dir: 90, tone: 0.46, r: seeded(17) }); p.piece(poly([[3.2, 4.2], [10.4, 4.7], [10.2, 5.5], [3.5, 5.0]]), { tone: 0.75, dir: 5, puff: 0.16, edge: 0.06 }); p.piece(blob([[5.6, 0, 1], [5.6, 1.2], [6.5, 1.75], [7.4, 1.2], [7.4, 0, 1]]), { tone: 0.03, edge: 0.07 }); for (const x of [4.2, 9.4]) p.piece(rect(x, 0, 0.24, 4.6), { tone: 0.8, dir: 90, puff: 0.08, edge: 0.05 }); }, { id: 'tdshed' })); // a dog's hole under a shed
    f.push(put(-3.95, [-0.6, 0, 1.2, 0.8], p => { p.piece(blob([[-0.3, 0.04, 1], [-0.32, 0.3], [0, 0.44], [0.32, 0.3], [0.3, 0.04, 1]]), { tone: 1, dir: 20, puff: 0.12, edge: 0.05 }); p.line(open([[0.02, 0.36], [0.1, 0.72]]), 0.05, 1, 90); }, { id: 'tdbread', self: 0.3 }));
    f.push(put(-6.2, [-15, 0, 30, 9.6], p => { // the school, with its bell
      house(p, 1.8, 11.8, 5.4, { cols: 4, rows: 1, stone: true, roof: 1.6, tone: 0.72, r: seeded(23) }); p.piece(rect(4.4, 0, 2.2, 4.5), { tone: 0.95, dir: 90, puff: 0.1, edge: 0.06 }); p.hole(rect(4.7, 0, 1.6, 4.2)); p.piece(poly([[3.9, 4.6], [7.1, 4.6], [5.5, 5.7]]), { tone: 1, dir: 0, puff: 0.12, edge: 0.06 });
      p.piece(rect(7.6, 3.9, 0.9, 0.1), { tone: 0.9, dir: 0, edge: 0.04 }); p.piece(blob([[8.1, 3.3, 1], [8.2, 3.7], [8.4, 3.86], [8.6, 3.7], [8.72, 3.3, 1]]), { tone: 1, dir: 60, puff: 0.1, edge: 0.05 }); p.piece(oval(8.4, 3.24, 0.08), { tone: 1 });
      fence(p, -14.6, 1.6, 2.6, { tone: 0.5, r: seeded(44) }); tree(p, -9.0, 8.8, { lean: 0.6, r: seeded(5), tone: 0.45 });
    }, { id: 'tdschool' }), put(-6.45, [4.2, 0, 2.6, 4.6], p => p.piece(rect(4.2, 0, 2.6, 4.6), { tone: 0.05, dir: 90 }), { id: 'tdschdark' }));
    f.push(put(-5.5, [3.8, 0, 3.6, 0.7], p => { for (const [y, w] of [[0, 3.2], [0.28, 2.6]]) p.piece(rect(5.5 - w / 2, y, w, 0.3), { tone: 0.95, dir: 0, puff: 0.06, edge: 0.05 }); }, { id: 'tdsteps' }));
    f.push(put(-3.9, [-0.7, 0, 1.4, 0.6], p => { p.piece(poly([[-0.5, 0.06], [0, 0.06], [0, 0.22], [-0.5, 0.22]]), { tone: 0.6, dir: 0, edge: 0.04 }); p.piece(blob([[0, 0.06, 1], [0, 0.22, 1], [0.44, 0.24], [0.58, 0.12, 1]]), { tone: 1, dir: 0, edge: 0.04 }); }, { id: 'tdknife', self: 0.35 }));
    f.push(earth('tdfloor', 47, 0.36, -11.6, 11.5));
    return f;
  }
  const YARD = ['tdfence', 'tdshed'], SCHOOL = ['tdschool', 'tdschdark', 'tdsteps'];
  function november() { const s = market(); s.flats.push(...toldFlats(), ...kolyaFront(), ...fenceFront()); return s; }

  /* ---------- X.5: the captain's one room (IV.6): stove, rags on a string, the bed under the ikons in the corner; the door to the passage at the left ---------- */
  function captainroom({ empty = false } = {}) {
    const f = [];
    f.push(put(-6.4, FULL, p => {
      logs(p, -13, 0, 26, 12.4, { size: 0.88, tone: empty ? 0.5 : 0.84, r: seeded(83) });
      for (const x of [-3.3, -0.3]) { window_(p, x, 3.5, 1.7, 2.3, { night: false, panes: [2, 2] }); const r = seeded(20 + x); for (let i = 0; i < 7; i++) p.cut(oval(x + 0.2 + r() * 1.3, 3.7 + r() * 1.9, 0.12 + r() * 0.12, 0.08), { tone: 0.55, dir: 120 }); } // "tiny greenish mildewy panes"
      icon(p, 5.4, 5.5, 1.7, 2.3); icon(p, 4.1, 5.8, 1.05, 1.4, { child: false }); icon(p, 7.4, 5.8, 1.05, 1.4, { child: false }); p.piece(rect(3.8, 5.26, 5.0, 0.2), { tone: 0.95, dir: 0, edge: 0.05 });
      p.piece(rect(-13, 8.5, 26, 0.5), { tone: 0.6, dir: 0, puff: 0.18, edge: 0.06 }); wayIn(p, -9.3, 2.2, 5.1);
    }, { id: 'cpwall' }), put(-8.2, [-10.9, 0, 5.4, 6.6], p => { boards(p, -10.9, 0, 5.4, 6.6, { n: 6, tone: 1, r: seeded(31), vertical: true }); p.piece(rect(-10.9, 3.7, 5.4, 0.24), { tone: 0.9, dir: 0, puff: 0.08, edge: 0.05 }); }, { id: 'cpdark' }));
    f.push(put(-6.36, [-9.3, 0, 2.2, 5.1], p => door(p, -9.3, 0, 2.2, 5.1, { tone: 0.55 }), { id: 'cpdoor', hinge: -9.3 }));
    f.push(put(-6.0, [5.1, 3.5, 2.4, 5.2], p => hangingLamp(p, 6.3, 4.95, 8.6), { self: 0.5, spot: '#ffc766', spotK: 0.8, id: 'cplamp' }));
    f.push(put(-5.9, [-7.0, 0, 3.4, 10], p => { p.piece(rect(-6.7, 0, 2.7, 4.6), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.06 }); p.piece(rect(-6.9, 4.5, 3.1, 0.3), { tone: 1, dir: 0, puff: 0.1, edge: 0.06 }); p.piece(rect(-6.3, 4.8, 1.4, 5.0), { tone: 0.95, dir: 0, puff: 0.3, edge: 0.06 }); p.piece(blob([[-6.2, 1.4, 1], [-6.2, 2.6], [-5.35, 3.3], [-4.5, 2.6], [-4.5, 1.4, 1]]), { tone: 0.03, edge: 0.07 }); for (const [x, y] of [[-6.4, 3.9], [-4.4, 4.0], [-4.5, 0.6]]) p.line(open([[x, y], [x + 0.3, y - 0.3]]), 0.04); }, { from: 'left', id: 'cpstove' }));
    f.push(put(-5.3, [-4.4, 4.6, 6.6, 3.8], p => { const X0 = -4.1, X1 = 1.9, Y = x => 7.5 - Math.sin((x - X0) / (X1 - X0) * 3.14) * 0.42, at = [0, 0.2, 0.4, 0.6, 0.8, 1].map(u => X0 + u * (X1 - X0)); p.line(open(at.map(x => [x, Y(x)])), 0.06, 1, 0); for (const [x, w, h, t] of [[-3.4, 0.8, 1.3, 0.9], [-2.2, 0.6, 1.0, 0.5], [-1.2, 0.9, 1.4, 1], [0.1, 0.6, 0.9, 0.7], [1.1, 0.7, 1.2, 0.9]]) p.piece(blob([[x - w / 2, Y(x), 1], [x + w / 2, Y(x), 1], [x + w * 0.55, Y(x) - h * 0.7], [x + w * 0.2, Y(x) - h, 1], [x, Y(x) - h * 0.8, 1], [x - w * 0.4, Y(x) - h * 0.95, 1]]), { tone: t, dir: 88, puff: 0.12, edge: 0.05 }); }, { from: 'up', id: 'cprags', jog: { rate: 0.7, up: 0.03, tip: 0.006 } }));
    f.push(put(-5.7, [-3.4, 0, 3.6, 2.6], p => { p.piece(rect(-3.1, 1.32, 2.9, 0.2), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-2.9, -0.6]) p.piece(rect(x, 0, 0.2, 1.32), { tone: 0.6, dir: 90, edge: 0.05 }); if (!empty) { p.piece(blob([[-2.5, 1.54, 1], [-2.56, 1.9], [-2.1, 1.96], [-2.05, 1.54, 1]]), { tone: 0.95, dir: 0, edge: 0.04 }); p.piece(blob([[-1.6, 1.54, 1], [-1.5, 1.78], [-0.9, 1.8], [-0.8, 1.54, 1]]), { tone: 0.8, dir: 20, puff: 0.1, edge: 0.04 }); } }, { from: 'left', id: 'cptable' }));
    f.push(put(-5.6, [0.7, 0, 2.2, 1.5], p => { p.piece(rect(0.9, 0, 1.8, 1.06), { tone: 0.5, dir: 0, puff: 0.12, edge: 0.05 }); p.piece(rect(0.8, 1.0, 2.0, 0.22), { tone: 0.85, dir: 0, puff: 0.08, edge: 0.05 }); for (const x of [1.15, 2.3]) p.piece(rect(x, 0, 0.14, 1.04), { tone: 0.95, dir: 90, edge: 0.03 }); }, { id: 'cpchest' })); // "the chest by the wall"
    f.push(put(-5.2, [2.2, 0, 7.2, 3.2], p => { for (const [x, h] of [[2.6, 1.9], [8.4, 2.7]]) p.piece(rect(x, 0, 0.26, h), { tone: 0.8, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(2.7, 0.45, 5.8, 0.6), { tone: 0.6, dir: 0, puff: 0.12, edge: 0.05 }); if (empty) { p.piece(blob([[2.9, 0.95, 1], [2.9, 1.35], [5.4, 1.42], [8.3, 1.35], [8.3, 0.95, 1]]), { tone: 1, dir: 4, puff: 0.16, edge: 0.06 }); p.piece(blob([[6.95, 1.3], [6.9, 1.8], [7.6, 1.95], [8.25, 1.8], [8.25, 1.3]]), { tone: 1, dir: 30, puff: 0.24, edge: 0.06 }); p.line(open([[7.3, 1.78], [7.6, 1.6], [7.94, 1.78]]), 0.05); } else pillow(p, 6.9, 1.0, 1.4, 1.5); }, { from: 'right', id: 'cpbed' }));
    if (!empty) {
      f.push(put(-4.3, [2.5, 0, 5.6, 2.2], p => cover(p, 3.0, 7.1, 0.4, 1.25, 0.9), { from: 'right', id: 'cpcover' }));
      f.push(put(-4.26, [5.2, 1.4, 1.9, 1.3], p => { // "a tiny mastiff pup ... with a black nose"
        p.piece(blob([[5.42, 1.62], [5.4, 1.94], [5.86, 2.1], [6.5, 2.02], [6.72, 1.74], [6.5, 1.58]]), { tone: 0.8, dir: 10, puff: 0.2, edge: 0.05 }); p.piece(blob([[5.42, 1.86], [5.36, 2.2], [5.62, 2.42], [5.94, 2.32], [6.0, 2.02], [5.76, 1.84]]), { tone: 0.9, dir: 30, puff: 0.16, edge: 0.05 }); p.piece(blob([[5.92, 2.34], [6.12, 2.16], [6.06, 1.9], [5.9, 2.06]]), { tone: 0.35, dir: 80, puff: 0.06, edge: 0.04 }); p.piece(oval(5.38, 2.06, 0.1, 0.08), { tone: 0.02, edge: 0.03 }); p.cut(oval(5.62, 2.2, 0.04), { tone: 0 }); p.line(open([[6.68, 1.84], [6.9, 1.98]]), 0.07, 0.9, 40);
      }, { id: 'cppup', self: 0.2, jog: { rate: 1.6, up: 0.025, tip: 0.012 } }));
      f.push(put(-4.95, [-3.7, 0, 2.6, 3.6], p => armchair(p, -2.3, 0, 1.06, 1, 0.5), { id: 'cpchairM' }));
      f.push(put(-5.0, [-6.0, 0, 1.6, 4.4], p => { chair(p, -5.2, 0, 1.0); }, { id: 'cpchairN' }), put(-5.6, [-4.4, 0, 1.0, 4.2], p => { for (const [x, d] of [[-4.0, 0.24], [-3.7, 0.18]]) { p.line(open([[x, 0], [x - d, 3.5]]), 0.12, 0.9, 88); p.piece(rect(x - d - 0.32, 3.46, 0.64, 0.16), { tone: 1, dir: 0, edge: 0.04 }); p.piece(rect(x - d * 0.6 - 0.18, 2.3, 0.36, 0.1), { tone: 0.9, dir: 0, edge: 0.03 }); } }, { id: 'cpcrutch' })); // "Her crutches stood in the corner close by"
      f.push(put(-3.5, [-1.4, -1.2, 2.8, 2.6], p => { p.piece(blob([[-0.3, 1.0], [0.3, 1.05], [0.95, 0.5], [1.15, -0.4], [0.8, -1.0, 1], [0.1, -0.7], [-0.6, -1.0, 1], [-1.1, -0.3], [-0.85, 0.6]]), { tone: 0.32, dir: 80, puff: 0.35, edge: 0.06 }); const r = seeded(4); for (let i = 0; i < 26; i++) { const x = -0.8 + r() * 1.6, y = -0.7 + r() * 1.5; p.piece(blob([[x - 0.07, y + 0.06], [x + 0.07, y + 0.05], [x, y - 0.16, 1]]), { tone: 0.2 + r() * 0.5, dir: 80, edge: 0.02 }); } }, { id: 'cpcoat' }));
      f.push(put(-2.7, [-1.2, 0, 2.4, 1.3], p => gun(p, 0, 0.02, 0.78, -1), { id: 'cpgun', self: 0.3, spot: BRONZE, spotK: 0.8 }));
      f.push(put(-2.66, [-3.4, 0, 3.4, 2.4], p => { p.piece(blob([[-0.9, 0.72], [-1.5, 1.2], [-2.0, 0.98], [-3.1, 1.3], [-2.3, 0.78], [-3.2, 0.5], [-2.0, 0.54], [-1.5, 0.3]]), { tone: 1, dir: 0, edge: 0.04 }); }, { id: 'cpflash', self: 1, spot: '#ffc766' }));
      f.push(put(-2.68, [-4.6, 0, 4.4, 3.4], p => { const r = seeded(9), B = [[-1.0, 0.75, 0.34], [-1.5, 1.05, 0.46], [-2.1, 0.85, 0.44], [-2.1, 1.5, 0.56], [-2.8, 1.15, 0.52], [-2.75, 1.9, 0.6], [-3.45, 1.55, 0.5], [-3.4, 2.3, 0.46], [-2.0, 2.15, 0.44]]; for (const [x, y, s] of B) p.piece(oval(x, y, s, s * 0.86), { tone: 1, dir: 20, edge: 0.07 }); for (const [x, y, s] of B) p.piece(oval(x, y, s * 0.94, s * 0.8), { tone: 1, dir: 20 }); for (const [x, y, s] of B) { const a = 0.6 + r() * 1.2, q = u => [x + Math.cos(a + u * 4.4) * s * (0.62 - u * 0.4), y + Math.sin(a + u * 4.4) * s * (0.52 - u * 0.34)]; p.line(open([0, 0.2, 0.4, 0.6, 0.8, 1].map(q)), 0.045, 0.05, 20); } }, { id: 'cpsmoke', self: 0.35 }));
    } else { // "Ilusha's little boots, which the landlady had put tidily side by side"
      f.push(put(-3.4, [2.6, 0, 3.0, 2.0], p => { for (const x of [3.35, 4.35]) { p.piece(blob([[x - 0.3, 1.42, 1], [x + 0.3, 1.42, 1], [x + 0.26, 0.75], [x + 0.62, 0.5], [x + 0.72, 0.12, 1], [x - 0.32, 0.12, 1], [x - 0.26, 0.7]]), { tone: 0.75, dir: 88, puff: 0.2, edge: 0.07 }); p.piece(rect(x - 0.36, 0, 1.12, 0.15), { tone: 0.95, dir: 0, edge: 0.05 }); p.piece(poly([[x - 0.12, 0.66], [x + 0.2, 0.62], [x + 0.22, 0.32], [x - 0.1, 0.34]]), { tone: 1, dir: 45, edge: 0.05 }); p.line(oval(x, 1.42, 0.27, 0.08), 0.06, 1, 0); } }, { from: 'down', self: 0.4, id: 'boots' }));
      f.push(put(-2.6, [-3.4, 0, 3.6, 1.8], p => { p.piece(rect(-3.0, 0.95, 2.9, 0.22), { tone: 0.9, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-2.7, -0.7]) p.piece(rect(x, 0, 0.22, 0.95), { tone: 0.6, dir: 90, edge: 0.05 }); }, { from: 'left', id: 'cpbench' }));
    }
    f.push({ ...beamTop(8.9, 0.4), id: 'cpbeam' });
    return { flats: f, floor: FL.wood(85, empty ? 0.36 : 0.52) };
  }

  /* ---------- X.6-7: the passage: "He threw up his hands ... pointing to the bare wooden walls"; a wooden bench; the street door at the left, the room's door at the right ---------- */
  function passageFront() {
    const f = [{ ...skyFlat('grey', { seed: 77 }), z: -4.3, id: 'pssky' }];
    f.push(put(-4.26, [-12, 0, 6.6, 6.6], p => { p.piece(rect(-12, 0, 6.6, 0.5), { tone: 1, dir: 0, edge: 0.03 }); house(p, -11.6, 5.6, 3.0, { cols: 3, rows: 1, stone: true, roof: 1.2, tone: 0.75, r: seeded(27) }); p.piece(poly([[-12, 4.0], [-5.8, 4.0], [-6.3, 4.5], [-11.4, 4.5]]), { tone: 1, dir: 0, edge: 0.05 }); }, { id: 'psyard' }));
    f.push(put(-4.1, [-11, 0, 7, 6.6], p => { // Madame Khokhlakova's carriage at the gate
      p.piece(blob([[-10.8, 1.5, 1], [-10.8, 4.9], [-10.0, 5.5], [-7.0, 5.5], [-6.2, 4.9], [-6.2, 2.4], [-6.8, 1.5, 1]]), { tone: 0.3, dir: 90, puff: 0.3, edge: 0.07 }); p.piece(rect(-9.1, 1.6, 1.7, 3.5), { tone: 0.42, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(-8.86, 3.2, 1.22, 1.5), { tone: 0.95, dir: 118, edge: 0.05 }); p.piece(rect(-8.7, 0.7, 0.9, 0.12), { tone: 1, dir: 0, edge: 0.04 }); p.line(open([[-8.6, 1.5], [-8.6, 0.76]]), 0.07, 0.9, 90); wheel(p, -6.6, 1.0, 1.0, true); wheel(p, -10.4, 1.0, 1.0, true);
    }, { id: 'pscoach' }));
    f.push(put(-3.6, FULL, p => { boards(p, -13, 0, 26, 12.4, { n: 24, vertical: true, dir: 90, tone: 0.86, r: seeded(63) }); for (const y of [2.6, 7.2]) p.piece(rect(-13, y, 26, 0.34), { tone: 0.5, dir: 0, puff: 0.12, edge: 0.05 }); wayIn(p, -9.3, 2.3, 5.4); wayIn(p, 5.2, 2.2, 5.1); for (const x of [1.6, 2.5, 3.4]) { p.piece(rect(x, 5.2, 0.14, 0.34), { tone: 1, dir: 90, edge: 0.03 }); } p.piece(rect(1.3, 5.1, 2.6, 0.2), { tone: 0.8, dir: 0, edge: 0.04 }); }, { id: 'pswall' }));
    f.push(dark('psdark', 4.4, 4.0, 6.2, -3.98));
    f.push(put(-3.56, [5.2, 0, 2.2, 5.1], p => door(p, 5.2, 0, 2.2, 5.1, { tone: 0.55 }), { id: 'psdoor', hinge: 7.4 }));
    f.push(put(-3.1, [-3.8, 0, 5.4, 1.9], p => { p.piece(rect(-3.5, 1.1, 4.8, 0.26), { tone: 0.95, dir: 0, puff: 0.09, edge: 0.05 }); for (const x of [-3.1, 0.6]) { p.piece(rect(x, 0, 0.26, 1.12), { tone: 0.65, dir: 90, puff: 0.06, edge: 0.05 }); } }, { id: 'psbench' }));
    f.push(put(-3.4, [9.0, 0, 2.2, 2.6], p => { p.piece(blob([[9.3, 0, 1], [9.14, 1.0], [9.3, 2.0, 1], [10.7, 2.0, 1], [10.86, 1.0], [10.7, 0, 1]]), { tone: 0.6, dir: 90, puff: 0.4, edge: 0.06 }); for (const y of [0.4, 1.5]) p.piece(rect(9.16, y, 1.68, 0.14), { tone: 1, dir: 0, edge: 0.04 }); }, { id: 'pstub' })); // a water-butt
    f.push(frontFloor('psfloor', 31, 0.42));
    return f;
  }
  FRONT.passage = ['pssky', 'psyard', 'pscoach', 'pswall', 'psdark', 'psdoor', 'psbench', 'pstub'];
  function sentence() { const s = captainroom(); s.flats.push(...passageFront()); return s; }

  Object.assign(KT.SETS, { november, captainroom, sentence });
  Object.assign(KT.KIT, { clock, gun, kolyaFront, fenceFront, passageFront, MARKET, YARD, SCHOOL });
})();
