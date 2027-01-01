/* Book IX and what follows, room by room: drawn when the last four books were checked step by step against the text. See sets.js for the drawing helpers, and sets-6.js for the front rooms. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect, seeded } = KT;
  const { open, leaf, branch, boards, logs, folds, icon, chair, pot, paper, window_, door, table, candlestick, flames, sofa, stove, bed, mirror, picture, curtain, beamTop, skyFlat, tree, fence, house, glowFlat, wheel, horse, flip, FL, put, FULL, frontFloor, bottle, wayIn, dark, khokhFront, dome } = KT.KIT;
  const FRONT = KT.FRONT;

  /* bare ground in front of a picture: a road with its ruts */
  const earth = (id, seed, tone = 0.4, z = -3.75, depth = 4.0) => { const p = new Plate(-14, 0, 28, depth, 60), r = seeded(seed); p.piece(rect(-14, 0, 28, depth), { tone, dir: 0, edge: 0.04 }); for (const y of [0.24, 0.42, 0.66]) p.line(open([[-14, depth * y], [-5, depth * (y + 0.03)], [4, depth * (y - 0.02)], [14, depth * (y + 0.02)]]), 0.16, 0.08, 0); for (let i = 0; i < 160; i++) p.cut(oval(-14 + r() * 28, 0.1 + r() * (depth - 0.2), 0.06 + r() * 0.12, 0.03 + r() * 0.03), { tone: r() > 0.5 ? 0.9 : 0.1 }); return { p, z, floor: 0.04, id, from: 'down' }; };

  /* Fyodor's room as it was found: "not only the window, but also the door into the garden was wide open" (IX.2) */
  function bedroom() {
    const f = [skyFlat('night', { seed: 3, stars: 40 })];
    f.push(put(-9.4, [-13, 0, 18, 9.2], p => { const r = seeded(44); for (const [x, h, l] of [[-10.6, 8.6, 0.3], [-6.4, 8.4, 0.5], [-3.2, 7.4, -0.4], [0.6, 8.2, 0.3]]) tree(p, x, h, { lean: l, r, leaves: 1 }); for (let i = 0; i < 90; i++) { const x = -12.6 + r() * 17; leaf(p, x, 0.02 + r() * 0.3, 0.7 + r() * 1.3, 1.57 + (r() - 0.5) * 1.6, { tone: 0.3 + r() * 0.4 }); } }, { self: 0.2, from: 'left' }));
    f.push(put(-6.6, FULL, p => {
      paper(p, -13, 0, 26, 12.4, { tone: 0.55, motif: 'diamond', dado: 1.4 }); window_(p, -6.6, 2.7, 3.6, 4.5, { shut: false });
      for (const s of [-1, 1]) { const a = s < 0 ? -6.6 : -3.0, b = a + s * 1.05; p.piece(poly([[a, 2.7], [b, 2.4], [b, 7.5], [a, 7.2]]), { tone: 0.75, dir: 90, edge: 0.06 }); for (const y of [4.1, 5.6]) p.line(open([[a, y], [b, y]]), 0.09); }
      p.piece(rect(-1.55, 0, 2.9, 5.95), { tone: 0.85, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(-1.25, 0, 2.3, 5.6)); // the garden door
      icon(p, 4.6, 5.4, 1.9, 2.6); icon(p, 6.8, 6.1, 1.0, 1.4, { child: false }); mirror(p, -9.9, 4.1, 1.3, 2.0);
    }));
    f.push(put(-6.7, [-1.25, 0, 2.3, 5.6], p => { door(p, -1.25, 0, 2.3, 5.6, { tone: 0.5 }); p.piece(rect(-1.1, 2.9, 0.12, 0.5), { tone: 1, dir: 90, edge: 0.03 }); }, { id: 'ndoor', hinge: 1.05 }));
    f.push(put(-5.4, [2.4, 0, 8.6, 5.4], p => { const r = seeded(7); for (let i = 0; i < 6; i++) { const x = 2.8 + i * 1.3, o = i % 2 ? 0.2 : 0; p.piece(poly([[x, 0], [x + 1.27, 0], [x + 1.27, 4.7 + 0.2 - o], [x, 4.7 + o]]), { tone: i % 2 ? 0.55 : 0.9, dir: i % 2 ? 70 : 100, puff: 0.1, edge: 0.05 }); for (let k = 0; k < 3; k++) leaf(p, x + 0.3 + r() * 0.4, 1.0 + k * 1.3, 0.6, 0.6 + r() * 1.8, { tone: 0.12 }); } }, { spot: '#8d3029', spotK: 0.9, from: 'right' }));
    f.push(put(-4.5, [3.2, 0, 4.0, 4.0], p => { table(p, 5.1, 0, 2.7, 2.05, { tone: 0.9 }); candlestick(p, 4.6, 2.12, 0.85); p.piece(blob([[5.45, 2.1, 1], [5.4, 2.5], [5.54, 2.75], [5.54, 3.1, 1], [5.72, 3.1, 1], [5.72, 2.75], [5.86, 2.5], [5.8, 2.1, 1]]), { tone: 0.55, dir: 90, puff: 0.12, edge: 0.04 }); }));
    f.push(flames([[4.6, 2.98, 1.1]], -4.45));
    f.push(beamTop(8.6, 0.5));
    return { flats: f, floor: FL.wood(12, 0.6) };
  }

  /* Inside the servants' lodge, cut open: on the right the bedroom, on the left the little room where Smerdyakov lies (IX.2) */
  function lodgeInside() {
    const f = [];
    f.push(put(-3.6, FULL, p => {
      logs(p, -13, 0, 26, 12.4, { size: 0.6, tone: 0.44, r: seeded(28) }); window_(p, -6.6, 3.9, 1.5, 2.0); icon(p, 3.2, 5.9, 1.15, 1.55); p.piece(rect(-13, 8.5, 26, 0.55), { tone: 0.6, dir: 0, puff: 0.18, edge: 0.06 });
      p.line(open([[1.2, 5.6], [5.4, 5.6]]), 0.07, 0.8, 0); for (const [x, w] of [[1.5, 0.5], [4.7, 0.6]]) p.piece(blob([[x, 5.6, 1], [x + w, 5.6, 1], [x + w + 0.06, 4.4], [x + w * 0.5, 4.2], [x - 0.06, 4.45]]), { tone: 0.8, dir: 88, puff: 0.1, edge: 0.04 });
      wayIn(p);
    }, { id: 'iwall' }), dark('idark', 5.6, 4.4));
    f.push(put(-3.56, [6.25, 0, 2.3, 5.4], p => door(p, 6.25, 0, 2.3, 5.4, { tone: 0.55 }), { id: 'idoor', hinge: 8.55 }));
    f.push(put(-3.45, [-3.0, 0, 2.9, 12], p => { stove(p, -2.7, 0, 2.3, 5.2); boards(p, -2.3, 5.4, 1.5, 6.4, { n: 3, vertical: true, dir: 90, tone: 0.55, r: seeded(3) }); }, { id: 'istove' })); // the stove between the two rooms
    f.push(put(-3.3, [-9.6, 0, 6.4, 3.4], p => bed(p, -9.2, 0, 5.6, { pillows: 2, tone: 0.75 }), { id: 'ibedS' }), put(-3.3, [0.2, 0, 6.2, 3.4], p => bed(p, 0.5, 0, 5.2, { pillows: 2, tone: 0.95 }), { id: 'ibedM' }));
    f.push(put(-2.5, [-1.4, 0, 1.9, 3.2], p => { p.piece(rect(-1.15, 0, 1.3, 1.5), { tone: 0.5, dir: 90, puff: 0.1, edge: 0.05 }); p.piece(rect(-1.25, 1.45, 1.5, 0.16), { tone: 0.85, dir: 0, edge: 0.05 }); candlestick(p, -0.5, 1.6, 0.8); }, { id: 'istool' }), { ...flames([[-0.5, 2.42]], -2.46), id: 'iflame' });
    f.push(frontFloor('ifloor', 12, 0.42));
    return f;
  }
  FRONT.lodgeIn = ['iwall', 'idark', 'istove', 'ibedS', 'ibedM', 'istool'];

  /* The police captain's: "a well-fitted billiard-room, with pictures of English race-horses, in black frames on the walls" (IX.2) */
  function captainFront() {
    const f = [];
    f.push(put(-3.6, FULL, p => {
      paper(p, -13, 0, 26, 12.4, { tone: 0.5, motif: 'stripe', dado: 1.5, step: 1.1, r: seeded(6) });
      for (const [x, y, g] of [[-5.9, 5.3, 1], [-2.7, 5.3, -1], [0.5, 5.3, 1], [3.6, 5.6, 1]]) { // the horses, in black frames
        const w = x > 3 ? 1.9 : 2.7, h = x > 3 ? 1.6 : 2.0; p.piece(rect(x - 0.18, y - 0.18, w + 0.36, h + 0.36), { tone: 0.06, dir: 0, puff: 0.08, edge: 0.06 }); p.piece(rect(x, y, w, h), { tone: 0.95, dir: 0, edge: 0.03 }); p.cut(rect(x, y, w, h * 0.3), { tone: 0.55, dir: 0 });
        horse(p, x + w * 0.5 - g * 0.05, y + 0.2 * h / 2, x > 3 ? 0.4 : 0.52, { m: g, gallop: x < 3, tone: 0.24, walks: false, r: seeded(5) });
      }
      wayIn(p); wayIn(p, -9.3, 2.2, 5.1);
    }, { id: 'uwall' }), dark('udark', 5.6, 4.4), put(-3.98, [-10.6, 0, 4.6, 6.4], p => { paper(p, -10.6, 0, 4.6, 6.4, { tone: 0.95, motif: 'flower', dado: 1.2, step: 1.2, r: seeded(4) }); }, { id: 'uladies', self: 0.35 }));
    f.push(put(-3.3, [-6.9, 0, 6.6, 2.7], p => { // the billiard table
      for (const x of [-6.3, -3.75, -1.25]) p.piece(blob([[x, 0, 1], [x - 0.06, 0.5], [x + 0.05, 0.9], [x - 0.02, 1.5, 1], [x + 0.52, 1.5, 1], [x + 0.45, 0.9], [x + 0.56, 0.5], [x + 0.5, 0, 1]]), { tone: 0.55, dir: 90, puff: 0.14, edge: 0.05 });
      p.piece(rect(-6.7, 1.4, 6.2, 0.72), { tone: 0.6, dir: 0, puff: 0.12, edge: 0.06 }); p.piece(poly([[-6.75, 2.1], [-6.45, 2.5], [-0.75, 2.5], [-0.45, 2.1]]), { tone: 0.4, dir: 0, edge: 0.05 });
    }, { id: 'ubill', spot: '#4f8a5c', spotK: 0.5 }), put(-3.25, [-6.0, 2.1, 4.6, 0.8], p => { for (const [x, y] of [[-4.9, 2.36], [-2.6, 2.3]]) p.piece(oval(x, y, 0.13), { tone: 1, dir: 20, puff: 0.08, edge: 0.03 }); p.line(open([[-4.5, 2.24], [-2.0, 2.42]]), 0.07, 1, 0); }, { id: 'uballs' }));
    f.push(put(-3.0, [0.4, 0, 1.6, 2.7], p => chair(p, 1.2, 0, 1.06), { id: 'uchairA' }), put(-3.0, [4.7, 0, 1.6, 2.7], p => chair(p, 5.5, 0, 1.06), { id: 'uchairB' }));
    f.push(put(-2.6, [1.9, 0, 3.4, 3.4], p => { // the card table: "They had positively thrown down their cards"
      for (const x of [2.35, 4.5]) p.piece(rect(x, 0, 0.18, 1.85), { tone: 0.6, dir: 90, puff: 0.07, edge: 0.04 }); p.piece(rect(2.2, 1.6, 2.5, 0.3), { tone: 0.55, dir: 0, puff: 0.06, edge: 0.05 }); p.piece(poly([[2.05, 1.88], [2.25, 2.16], [4.65, 2.16], [4.85, 1.88]]), { tone: 0.5, dir: 0, edge: 0.05 });
      for (const x of [2.3, 4.6]) candlestick(p, x, 2.1, 0.85); const r = seeded(15); for (let i = 0; i < 11; i++) { const x = 2.55 + r() * 1.7, y = 1.94 + r() * 0.14, a = (r() - 0.5) * 0.1; p.piece(poly([[x - 0.12, y], [x + 0.12, y + a], [x + 0.14, y + 0.12 + a], [x - 0.1, y + 0.12]]), { tone: 1, dir: 0, edge: 0.03 }); }
    }, { id: 'utable' }), { ...flames([[2.3, 2.98], [4.6, 2.98]], -2.56), id: 'uflame' });
    f.push(put(-2.0, [0.6, 0, 5.4, 0.5], p => { for (const [x, a] of [[1.2, 0.05], [2.6, -0.04], [4.3, 0.03], [5.5, -0.05]]) p.piece(poly([[x - 0.22, 0.05], [x + 0.2, 0.05 + a], [x + 0.26, 0.2 + a], [x - 0.16, 0.2]]), { tone: 1, dir: 0, edge: 0.03 }); }, { id: 'ucards' }));
    f.push(frontFloor('ufloor', 27, 0.6));
    return f;
  }
  FRONT.captain = ['uwall', 'udark', 'uladies', 'ubill', 'uballs', 'uchairA', 'uchairB', 'utable', 'uflame', 'ucards'];

  /* "Only after four o'clock, almost at sunrise, all the officials ... drove up in two carriages, each drawn by three horses" (IX.2) */
  function dawnRoad() {
    const f = [{ ...skyFlat('dawn', { seed: 61 }), z: -3.96, id: 'osky' }];
    f.push(put(-3.8, [-14, 0, 28, 5.4], p => { const r = seeded(17);
      for (let i = 0; i < 6; i++) { const x = 4.4 + i * 1.05, h = 0.5 + (i % 3) * 0.16; p.piece(rect(x, 1.0, 0.8, h), { tone: 0.2, dir: 0, edge: 0.04 }); p.piece(poly([[x - 0.12, 0.98 + h], [x + 0.4, 1.42 + h], [x + 0.92, 0.98 + h]]), { tone: 0.14, dir: 0, edge: 0.04 }); }
      for (const [x, h] of [[-12.4, 2.2], [-11.4, 2.8], [-10.5, 2.1], [11.4, 2.4], [12.4, 3.0]]) p.piece(poly([[x - 0.36, 0.9], [x, 1.0 + h], [x + 0.36, 0.9]]), { tone: 0.16, dir: 80, edge: 0.04 });
      p.piece(blob([[-14, 0, 1], [-14, 1.0, 1], [-9, 1.3], [-3, 0.9], [4, 1.05], [9, 1.3], [14, 1.0, 1], [14, 0, 1]]), { tone: 0.34, dir: 3, puff: 0.3, edge: 0.05 });
      for (let i = 0; i < 60; i++) { const x = -14 + r() * 28, y = 0.1 + r() * 0.8; p.line(open([[x, y], [x + 0.9 + r(), y + 0.02]]), 0.035, r() > 0.5 ? 0.8 : 0.05, 2); }
    }, { id: 'ohill' }));
    f.push(put(-3.4, [-9.4, 0, 18.8, 4.0], p => {
      for (const o of [-9.0, 0.6]) {
        for (const [d, y, t, ph] of [[0.35, 0.42, 0.18, 1.6], [0, 0.26, 0.26, 0.4], [-0.3, 0.08, 0.34, 2.4]]) horse(p, o + 6.2 + d, y, 0.92, { gallop: true, tone: t, phase: ph, bow: d === 0, r: seeded(4) });
        p.piece(blob([[o + 0.4, 1.0, 1], [o + 0.2, 1.9], [o + 0.6, 2.7], [o + 1.7, 2.9, 1], [o + 1.5, 2.0], [o + 3.0, 1.9], [o + 3.5, 1.3, 1], [o + 3.0, 0.72], [o + 0.9, 0.7]]), { tone: 0.3, dir: 12, puff: 0.3, edge: 0.06 });
        p.piece(poly([[o + 3.0, 1.0], [o + 4.0, 1.0], [o + 4.0, 1.62], [o + 3.0, 1.62]]), { tone: 0.42, dir: 90, edge: 0.06 }); p.line(open([[o + 3.96, 1.1], [o + 4.5, 0.86]]), 0.08, 0.7, 5); // the box on which the driver sits, and the board under his feet
        for (const [x, h, w, up] of [[1.7, 3.1, 0.34, 0], [2.5, 3.0, 0.32, 0], [3.5, 3.3, 0.34, 0.22]]) { if (up) p.piece(blob([[o + x + 0.1, 1.94, 1], [o + x + 0.72, 1.9], [o + x + 0.86, 1.62], [o + x + 0.8, 1.02, 1], [o + x + 0.56, 1.02, 1], [o + x + 0.5, 1.56], [o + x - 0.1, 1.6, 1]]), { tone: 0.24, dir: 80, edge: 0.05 }); p.piece(blob([[o + x - w, up ? 1.6 : 1.7, 1], [o + x - w, 2.4 + up], [o + x, 2.72 + up], [o + x + w, 2.4 + up], [o + x + w, up ? 1.6 : 1.7, 1]]), { tone: 0.2, dir: 88, puff: 0.14, edge: 0.05 }); p.piece(oval(o + x + 0.04, h - 0.18, 0.2, 0.24), { tone: 0.75, dir: 20, puff: 0.08, edge: 0.04 }); p.piece(blob([[o + x - 0.24, h - 0.02, 1], [o + x - 0.18, h + 0.26], [o + x + 0.2, h + 0.26], [o + x + 0.34, h - 0.02, 1]]), { tone: 0.12, dir: 0, puff: 0.06, edge: 0.04 }); }
        p.line(open([[o + 3.3, 1.2], [o + 6.0, 1.5]]), 0.08, 0.8, 5); p.line(open([[o + 3.6, 2.1], [o + 7.4, 2.4]]), 0.035, 0.9, 5); for (const [x, R] of [[1.1, 0.68], [3.0, 0.56]]) wheel(p, o + x, R, R, true);
      }
    }, { id: 'ocars', jog: { rate: 9, up: 0.05, tip: 0.004 } }));
    f.push(earth('ofloor', 29));
    return f;
  }
  FRONT.dawnRoad = ['osky', 'ohill', 'ocars'];

  /* ---------- the inquest at Mokroye: the blue room, and three pictures let down in front of it ---------- */
  /* "In the market-place I think it was ... I did it with my fingers in one minute." (IX.7) */
  function marketFront() {
    const f = [{ ...skyFlat('night', { seed: 61, stars: 30 }), z: -3.73, id: 'jsky' }];
    f.push(put(-3.68, [-14, 0, 28, 10.4], p => { const r = seeded(33);
      dome(p, 6.6, 4.4, 1.9, 2.6, 0.3); dome(p, 8.6, 4.2, 1.1, 1.6, 0.26); p.piece(rect(5.0, 0, 5.4, 4.6), { tone: 0.24, dir: 0, edge: 0.05 }); for (const x of [6.0, 8.6]) p.piece(blob([[x, 2.2, 1], [x, 3.3], [x + 0.28, 3.6], [x + 0.56, 3.3], [x + 0.56, 2.2, 1]]), { tone: 0.04, dir: 90, edge: 0.04 });
      p.piece(rect(-14, 0, 18.2, 5.0), { tone: 0.32, dir: 0, edge: 0.06 }); p.piece(poly([[-14, 5.0], [4.5, 5.0], [3.5, 6.5], [-14, 6.5]]), { tone: 0.2, dir: 82, puff: 0.2, edge: 0.06 }); p.piece(rect(-14, 4.86, 18.5, 0.26), { tone: 0.6, dir: 0, puff: 0.08, edge: 0.05 });
      for (let i = 0; i < 7; i++) { const x = -13.3 + i * 2.5; p.piece(blob([[x, 0, 1], [x, 2.8], [x + 0.28, 3.6], [x + 0.9, 3.95], [x + 1.52, 3.6], [x + 1.8, 2.8], [x + 1.8, 0, 1]]), { tone: 0.05, dir: 90, edge: 0.06 }); boards(p, x + 0.18, 0, 1.44, 2.9, { n: 4, vertical: true, dir: 90, tone: 0.3, r }); p.piece(rect(x + 0.1, 1.5, 1.6, 0.16), { tone: 0.7, dir: 0, edge: 0.04 }); p.piece(rect(x + 0.78, 1.36, 0.22, 0.34), { tone: 0.95, dir: 0, edge: 0.03 }); }
    }, { id: 'jrow' }));
    f.push(put(-3.3, [3.6, 0, 6.6, 5.6], p => { // an empty stall
      for (const x of [4.2, 9.0]) p.piece(rect(x, 0, 0.2, 4.4), { tone: 0.6, dir: 90, puff: 0.07, edge: 0.04 }); p.piece(poly([[3.8, 4.2], [9.6, 4.2], [8.9, 5.2], [4.5, 5.2]]), { tone: 0.55, dir: 84, puff: 0.12, edge: 0.05 }); for (let i = 0; i < 8; i++) p.piece(blob([[3.8 + i * 0.725, 4.24, 1], [4.52 + i * 0.725, 4.24, 1], [4.16 + i * 0.725, 3.88]]), { tone: i % 2 ? 0.8 : 0.4, dir: 90, edge: 0.03 });
      p.piece(rect(4.0, 0, 5.4, 1.5), { tone: 0.3, dir: 90, edge: 0.05 }); for (let i = 0; i < 8; i++) p.line(open([[4.6 + i * 0.62, 0], [4.6 + i * 0.62, 1.5]]), 0.04); p.piece(rect(3.85, 1.45, 5.7, 0.2), { tone: 0.8, dir: 0, puff: 0.06, edge: 0.05 });
    }, { id: 'jstall' }));
    f.push(put(-2.5, [-1, 0, 1.4, 0.6], p => p.piece(blob([[-0.72, 0.03, 1], [-0.62, 0.26], [-0.3, 0.2], [-0.1, 0.36], [0.16, 0.18], [0.24, 0.03, 1], [-0.2, 0.08]]), { tone: 1, dir: 30, puff: 0.1, edge: 0.04 }), { id: 'jrag', self: 0.25 }));
    f.push(earth('jfloor', 41, 0.34));
    return f;
  }
  FRONT.market = ['jsky', 'jrow', 'jstall'];

  /* a peasant's cart: the far side, and the near side with its wheels; four units long from x */
  const telegaBack = (p, x) => p.piece(blob([[x + 0.1, 1.1, 1], [x - 0.12, 2.2, 1], [x + 2, 2.04], [x + 4.0, 2.16, 1], [x + 3.9, 1.1, 1]]), { tone: 0.26, dir: 90, edge: 0.05 });
  const telega = (p, x, { tone = 0.7, shaft = 2.2 } = {}) => {
    p.line(open([[x + 3.8, 1.1], [x + 4 + shaft, 1.62]]), 0.13, 0.9, 8);
    p.piece(blob([[x, 0.92, 1], [x - 0.25, 1.92, 1], [x + 0.4, 1.76], [x + 2, 1.62], [x + 3.6, 1.74], [x + 4.15, 1.94, 1], [x + 4, 0.92, 1], [x + 2, 0.84]]), { tone, dir: 6, puff: 0.26, edge: 0.06 });
    for (const a of [0.5, 1.25, 2, 2.75, 3.5]) p.line(open([[x + a, 0.92], [x + a + (a - 2) * 0.05, 1.7]]), 0.06);
    const r = seeded(4); for (let i = 0; i < 26; i++) leaf(p, x + 0.2 + r() * 3.6, 1.62 + r() * 0.3, 0.4 + r() * 0.4, r() * 3.1, { tone: 0.8 });
    wheel(p, x + 0.8, 0.66, 0.66, true); wheel(p, x + 3.25, 0.66, 0.66, true);
  };

  /* His dream: "Not far off was a village, he could see the black huts, and half the huts were burnt down, there were only the charred beams sticking up ... there were peasant women drawn up along the road ... a whole row, all thin and wan" (IX.8) */
  const hut = (p, x, y, s, r) => { logs(p, x, y, 2.7 * s, 1.5 * s, { size: 0.34 * s, tone: 0.16, r, ends: x }); p.piece(poly([[x - 0.35 * s, y + 1.44 * s], [x + 1.35 * s, y + 2.7 * s], [x + 3.05 * s, y + 1.44 * s]]), { tone: 0.12, dir: 30, puff: 0.1, edge: 0.05 }); p.piece(blob([[x - 0.35 * s, y + 1.5 * s, 1], [x + 1.35 * s, y + 2.82 * s, 1], [x + 2.0 * s, y + 2.3 * s], [x + 1.3 * s, y + 2.46 * s]]), { tone: 0.95, dir: 20, edge: 0.03 }); p.piece(rect(x + 0.9 * s, y + 0.5 * s, 0.5 * s, 0.5 * s), { tone: 0.02, edge: 0.05 }); };
  const burnt = (p, x, y, s, r) => { p.piece(rect(x, y, 0.62 * s, 3.1 * s), { tone: 0.5, dir: 0, puff: 0.16, edge: 0.06 }); p.piece(rect(x - 0.1 * s, y + 3.05 * s, 0.82 * s, 0.22 * s), { tone: 0.6, dir: 0, edge: 0.05 }); for (let i = 0; i < 8; i++) { const a = x - 1.5 * s + i * 0.52 * s, h = (0.7 + r() * 1.9) * s, t = (r() - 0.5) * 0.7 * s; p.piece(poly([[a, y], [a + 0.18 * s, y], [a + 0.2 * s + t, y + h], [a + 0.05 * s + t, y + h + 0.12 * s]]), { tone: 0.04, dir: 90, edge: 0.05 }); } p.piece(poly([[x - 1.7 * s, y + 0.24 * s], [x + 2.4 * s, y + 1.3 * s], [x + 2.42 * s, y + 1.52 * s], [x - 1.7 * s, y + 0.46 * s]]), { tone: 0.05, dir: 12, edge: 0.05 }); };
  const wan = (p, x, y, s, { turn = -1, tone = 0.4, arm = 0 } = {}) => { // one of the thin women, facing the road
    const q = (u, v, k) => [x + u * s * turn, y + v * s, k];
    p.piece(blob([q(-0.52, 0, 1), q(-0.46, 0.9), q(-0.3, 1.7), q(-0.2, 1.95), q(0.22, 1.95), q(0.3, 1.6), q(0.36, 0.9), q(0.5, 0, 1)]), { tone, dir: 86, puff: 0.24, edge: 0.05 }); for (const u of [-0.22, 0, 0.2]) p.line(open([q(u * 0.6, 1.5).slice(0, 2), q(u * 1.5, 0.05).slice(0, 2)]), 0.04, 0.02, 90);
    p.piece(blob([q(-0.34, 1.5, 1), q(-0.42, 2.1), q(-0.26, 2.46), q(0.16, 2.46), q(0.32, 2.1), q(0.36, 1.62), q(0.1, 1.42, 1), q(0, 1.7)]), { tone: tone * 1.5, dir: 60 * turn, puff: 0.16, edge: 0.05 }); // the shawl
    if (arm) p.piece(blob([q(0.1, 2.0), q(0.4, 1.66), q(0.3, 2.3), q(0.4, 2.62), q(0.27, 2.66), q(0.14, 2.24)]), { tone: 0.7, dir: 40 * turn, puff: 0.06, edge: 0.04 }); else p.piece(blob([q(-0.16, 1.62), q(0.3, 1.5), q(0.36, 1.66), q(-0.1, 1.82)]), { tone: 0.75, dir: 10, puff: 0.06, edge: 0.04 });
    p.piece(blob([q(-0.1, 2.44, 1), q(-0.12, 2.8), q(0.02, 3.02), q(0.2, 2.98), q(0.27, 2.82), q(0.34, 2.7), q(0.26, 2.64), q(0.26, 2.5), q(0.14, 2.38), q(0.02, 2.4)]), { tone: 0.6, dir: 24 * turn, puff: 0.1, edge: 0.04 }); // a face "a sort of brownish color"
    p.piece(blob([q(-0.24, 2.3, 1), q(-0.3, 2.76), q(-0.12, 3.12), q(0.12, 3.14), q(0.2, 2.98), q(0.06, 2.9), q(0.0, 2.62), q(0.08, 2.4), q(0.0, 2.26, 1)]), { tone: 0.85, dir: 120 * turn, puff: 0.12, edge: 0.05 }); // the kerchief
    p.cut(oval(...q(0.17, 2.77).slice(0, 2), 0.032 * s), { tone: 0 }); p.line(open([q(0.1, 2.86).slice(0, 2), q(0.23, 2.84).slice(0, 2)]), 0.026, 0, 0); p.line(open([q(0.14, 2.55).slice(0, 2), q(0.25, 2.56).slice(0, 2)]), 0.026, 0, 0); p.line(open([q(0.08, 2.68).slice(0, 2), q(0.13, 2.58).slice(0, 2)]), 0.022, 0, 0);
  };
  function dreamFront() {
    const f = [put(-3.73, [-14, 0, 28, 13], p => { p.piece(rect(-14, 0, 28, 13), { tone: [0, 0, 0.9, 0, 5, 0.62, 0, 13, 0.34], dir: 0 }); for (const [x, y, w] of [[-8, 9.4, 3], [1, 8.2, 4], [8, 10, 3]]) p.cut(blob([[x - w, y], [x - w * 0.3, y + 0.4], [x + w * 0.4, y + 0.3], [x + w, y], [x, y - 0.16]]), { tone: 0.3, dir: 0 }); }, { id: 'lsky', self: 0.3 })];
    f.push(put(-3.7, [-14, 0.8, 42, 5.4], p => { const r = seeded(18);
      p.piece(blob([[-14, 0.8, 1], [-14, 1.9, 1], [-4, 2.2], [6, 1.9], [16, 2.2], [28, 1.9, 1], [28, 0.8, 1]]), { tone: 0.98, dir: 3, puff: 0.4, edge: 0.05 });
      for (const [k, x, s] of [[0, -12.4, 0.7], [1, -7.6, 0.72], [0, -4.6, 0.74], [1, 0.6, 0.8], [1, 4.4, 0.7], [0, 7.4, 0.78], [1, 12.4, 0.76], [0, 15.4, 0.7], [1, 20.6, 0.8], [0, 23.4, 0.7]]) (k ? burnt : hut)(p, x, 1.9, s, r);
    }, { id: 'lfar' }));
    f.push(put(-3.66, [-14, 0, 42, 6.6], p => { const r = seeded(29);
      p.piece(blob([[-14, 0, 1], [-14, 1.0, 1], [-6, 1.35], [4, 1.0], [14, 1.3], [28, 1.0, 1], [28, 0, 1]]), { tone: 1, dir: 2, puff: 0.4, edge: 0.05 });
      for (const [x, s] of [[-9.6, 1.25], [2.2, 1.2], [9.6, 1.3], [17.4, 1.2], [25, 1.2]]) burnt(p, x, 1.0, s, r);
    }, { id: 'lnear' }));
    f.push(put(-3.4, [4.6, 0, 8.6, 5.3], p => { for (const [x, y, s, o] of [[12.0, 0.42, 1.36, { tone: 0.3 }], [10.1, 0.36, 1.48, { tone: 0.42, arm: 1 }], [8.0, 0.34, 1.36, { tone: 0.32 }], [6.0, 0.28, 1.46, { tone: 0.46, arm: 1 }]]) wan(p, x, y, s, o); }, { id: 'lrow' }));
    f.push(put(-3.0, [-2.4, 0, 5.8, 4.2], p => horse(p, 0.75, 0.36, 1.02, { gallop: true, tone: 0.3, phase: 1.7, r: seeded(4) }), { id: 'lnagA', jog: { rate: 7, up: 0.14, phase: 1.2, tip: 0.015 } }));
    f.push(put(-3.0, [-2.4, 0, 5.8, 4.2], p => horse(p, 0.75, 0.3, 1.02, { tone: 0.3, r: seeded(4) }), { id: 'lstandA' }), put(-2.5, [-2.8, 0, 5.8, 4.2], p => horse(p, 0.2, 0.06, 1.06, { tone: 0.55, r: seeded(4) }), { id: 'lstandB' })); // the same two, standing
    f.push(put(-2.9, [-7.4, 0.8, 5.4, 1.8], p => telegaBack(p, -6.9), { id: 'lcartA', jog: { rate: 8.4, up: 0.08, tip: 0.01 } }));
    f.push(put(-2.5, [-2.8, 0, 5.8, 4.2], p => horse(p, 0.2, 0.14, 1.06, { gallop: true, tone: 0.55, phase: 0.3, r: seeded(4) }), { id: 'lnagB', jog: { rate: 7, up: 0.14, phase: 0, tip: 0.015 } }));
    f.push(put(-2.4, [-7.6, 0, 7.4, 2.4], p => telega(p, -6.9, { shaft: 1.8 }), { id: 'lcartB', jog: { rate: 8.4, up: 0.08, tip: 0.01 } }));
    { const p = new Plate(-14, 0, 42, 4.0, 48), r = seeded(9); p.piece(rect(-14, 0, 42, 4.0), { tone: 0.92, dir: 0, edge: 0.04 }); for (const y of [1.0, 1.5, 2.1]) p.line(open([[-14, y], [0, y + 0.12], [14, y - 0.08], [28, y + 0.06]]), 0.2, 0.12, 0); for (let i = 0; i < 90; i++) p.cut(oval(-14 + r() * 42, 0.6 + r() * 2.2, 0.1 + r() * 0.3, 0.03 + r() * 0.05), { tone: 0.15 }); f.push({ p, z: -3.75, floor: 0.04, id: 'lfloor', from: 'down' }); }
    return f;
  }
  FRONT.dream = ['lsky', 'lfar', 'lnear', 'lrow', 'lnagA', 'lstandA', 'lcartA', 'lnagB', 'lstandB', 'lcartB'];

  /* "At the bottom of the steps ... two carts stood in readiness." (IX.9): the inn by day, brought forward */
  function innYard() {
    const f = KT.KIT.innFront({ lit: false, ids: 'D' }).map(q => ({ ...q, z: q.z + 2.4 }));
    f.push(put(-3.68, [-21, 0, 11.6, 12.4], p => { // what is seen past the corner of the inn: a grey morning, two huts, a wattle fence
      const r = seeded(83); p.piece(rect(-21, 0, 11.6, 12.4), { tone: [0, 1, 0.92, 0, 12, 0.6], dir: 0 }); for (const [x, y, w] of [[-18, 8.2, 5.6], [-13.4, 9.4, 3.4], [-15.4, 6.9, 3.0]]) p.piece(blob([[x - w / 2, y, 1], [x - w * 0.1, y + 0.2], [x + w / 2, y + 0.04, 1], [x, y - 0.14]]), { tone: 0.3, dir: 1, edge: 0.02 });
      for (const [x, w, h] of [[-19.4, 3.2, 1.9], [-13.6, 2.8, 1.7]]) { logs(p, x, 1.0, w, h, { size: 0.34, tone: 0.3, r }); p.piece(poly([[x - 0.4, 1.0 + h], [x + w + 0.4, 1.0 + h], [x + w * 0.72, 2.5 + h], [x + w * 0.28, 2.5 + h]]), { tone: 0.44, dir: 76, puff: 0.1, edge: 0.05 }); p.piece(rect(x + w * 0.4, 1.7, 0.6, 0.7), { tone: 0.06, dir: 90, edge: 0.05 }); }
      tree(p, -15.6, 6.4, { lean: 0.4, tone: 0.3, r, leaves: 1 }); fence(p, -21, -9.4, 1.7, { tone: 0.42, r }); p.piece(rect(-21, 0, 11.6, 0.2), { tone: 0.5, dir: 0, edge: 0.04 });
    }, { id: 'innsideD' }));
    f.push(put(-3.2, [2.7, 0, 9.8, 4.6], p => { telegaBack(p, 6.4); telega(p, 6.4, { tone: 0.55 }); }, { id: 'ecartB' }));
    f.push(put(-1.95, [-3.0, 0.8, 5.0, 1.8], p => telegaBack(p, -2.4), { id: 'ecartA' }), put(-1.5, [-3.0, 0, 7.6, 2.4], p => telega(p, -2.4), { id: 'ecart' }), put(-1.7, [1.6, 0, 6.0, 4.4], p => horse(p, 4.3, 0.05, 1.06, { tone: 0.55, bow: true, r: seeded(4) }), { id: 'enag' }));
    f.push(earth('efloor', 57, 0.42));
    return f;
  }
  FRONT.yard = ['innsideD', 'innwallD', 'innlightD', 'innhallD', 'innstepsD', 'ecartB', 'ecartA', 'ecart', 'enag'];
  function inquest() { const s = KT.SETS.blueRoom({ arrest: true, view: true }); s.flats.push(...marketFront(), ...dreamFront(), ...innYard(), put(-3.98, [-3.6, 1.7, 2.2, 1.0], p => { p.line(open([[-3.05, 2.14], [-1.8, 2.2]]), 0.24, 0); p.line(open([[-3.05, 2.14], [-1.8, 2.2]]), 0.16, 1, 4); p.piece(oval(-3.14, 2.13, 0.23, 0.2), { tone: 1, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(oval(-1.72, 2.2, 0.15), { tone: 1, dir: 0, puff: 0.06, edge: 0.05 }); }, { id: 'bpestle', spot: '#e2b04c', spotK: 1 })); return s; } // the brass pestle, laid on the table

  /* IX.1-2: the lodge from inside and from outside, Madame Khokhlakova's drawing-room, the police captain's, and the road at sunrise */
  function alarm() { const s = KT.SETS.wall(); s.flats.push(...lodgeInside(), ...khokhFront(), ...captainFront(), ...dawnRoad()); return s; }

  Object.assign(KT.SETS, { bedroom, alarm, inquest });
  Object.assign(KT.KIT, { lodgeInside, captainFront, dawnRoad, marketFront, dreamFront, innYard, earth, telega, telegaBack });
})();
