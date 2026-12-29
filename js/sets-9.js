/* Book XI, room by room: Grushenka's bedroom, the telegram, the funeral, the prison, the hospital corridor, Smerdyakov's lodging, Katerina's staircase, Ivan's rooms.
   Drawn when the book was checked step by step against the text. See sets.js for the drawing helpers, sets-6.js for the front rooms. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, rect, seeded } = KT;
  const { open, leaf, branch, boards, logs, folds, icon, chair, pot, paper, window_, door, table, candlestick, flames, sofa, stove, bed, mirror, picture, curtain, beamTop, skyFlat, tree, fence, house, wheel, horse, flip, FL, put, FULL, frontFloor, bottle, cup, plate, samovar, wayIn, dark, khokhFront, dome, armchair, pillow, cover, hangingLamp, bookcase, earth, paned, gusts, balusters, clock, parlourFront, crow, text, glowFlat, lattice, bush, flower, carriage, imp } = KT.KIT;
  const FRONT = KT.FRONT;

  /* rain or sleet behind a window: a plate taller than what is seen of it by one repeat of three units */
  const rainFlat = (id, z, x, w, y, h, { seed = 77, v = 7, slant = 0.12, n = 40, sleet = true } = {}) => put(z, [x, y, w, h + 3.2], p => { const r = seeded(seed); for (let i = 0; i < n; i++) { const a = x + 0.1 + r() * (w - 0.3), b = y + r() * 3, l = 0.5 + r() * 0.5; for (let k = 0; k < h + 3; k += 3) { p.line(open([[a + l * slant, b + k + l], [a, b + k]]), 0.024, 1, 90); if (sleet && i % 3 === 0) p.piece(oval(a + 0.2, b + k, 0.045), { tone: 1 }); } } }, { id, self: 0.55, drift: { v, every: 3, fall: true } });

  /* ---------- XI.1: Grushenka comes home, and falls ill ---------- */
  function sickroom() {
    const f = [];
    f.push(put(-7.4, [-8.0, 2.2, 5.8, 6.4], p => { p.piece(rect(-8.0, 2.2, 5.8, 6.4), { tone: 0.06, dir: 0 }); for (const [x, y] of [[-6.2, 6.4], [-4.4, 7.0], [-5.2, 5.2], [-3.8, 5.6]]) p.piece(oval(x, y, 0.05), { tone: 1 }); }, { id: 'rnight' }), put(-7.2, [-8.0, 2.2, 5.8, 6.4], p => p.piece(rect(-8.0, 2.2, 5.8, 6.4), { tone: [0, 2.2, 0.98, 0, 8.6, 0.72], dir: 0 }), { id: 'rday', self: 0.4 }));
    f.push(put(-6.5, FULL, p => {
      paper(p, -13, 0, 26, 12.4, { tone: 0.58, motif: 'diamond', dado: 1.4, step: 1.1 }); window_(p, -6.3, 3.0, 2.9, 4.4, { shut: false, drapes: 0.85 }); p.piece(rect(-4.9, 3.0, 0.1, 4.4), { tone: 0.6, dir: 90, edge: 0.03 }); for (const y of [4.45, 5.95]) p.piece(rect(-6.3, y, 2.9, 0.09), { tone: 0.6, dir: 0, edge: 0.03 });
      icon(p, -0.6, 5.7, 1.2, 1.65); wayIn(p, -10.3, 2.2, 5.3, 0.9);
    }), dark('rdark', -10.8, 3.4, 6.2, -6.95));
    f.push(put(-6.1, [-1.6, 3.4, 2.6, 5], p => hangingLamp(p, 0.0, 5.0, 8.4), { self: 0.5, spot: '#ffc766', spotK: 0.8 }));
    f.push(put(-5.2, [0.6, 0, 8.4, 5.6], p => { p.piece(blob([[1.0, 0, 1], [0.9, 3.0], [1.15, 3.6, 1], [1.4, 3.0], [1.4, 0, 1]]), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(7.7, 0, 0.36, 2.5), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(1.2, 0.5, 6.7, 0.8), { tone: 0.7, dir: 0, puff: 0.2, edge: 0.05 }); pillow(p, 1.5, 1.2, 1.9, 1.1); pillow(p, 1.55, 1.75, 1.7, 0.9); }));
    f.push(put(-4.3, [2.4, 0, 6.2, 2.6], p => cover(p, 3.0, 7.9, 0.35, 1.62, 0.95), { id: 'rcover' }));
    f.push(put(-3.9, [-3.0, 0, 2.6, 4.0], p => { table(p, -1.7, 0, 1.6, 1.75, { tone: 0.9 }); bottle(p, -2.15, 1.85, 0.9, 0.5); bottle(p, -1.8, 1.85, 0.65, 0.8); cup(p, -1.2, 1.85, 0.9); }));
    f.push(put(-4.7, [-5.4, 0, 2.2, 3.0], p => chair(p, -4.3, 0, 1.1)));
    return f;
  }
  function homecoming() {
    const f = sickroom();
    f.push(...parlourFront({ wet: true }));
    f.push(put(-3.96, [-1.2, 2.6, 3.8, 5.0], p => p.piece(rect(-1.2, 2.6, 3.8, 5.0), { tone: 0.05, dir: 0 }), { id: 'pnight' }), put(-3.94, [-1.2, 2.6, 3.8, 5.0], p => p.piece(rect(-1.2, 2.6, 3.8, 5.0), { tone: 0.62, dir: 0 }), { id: 'pday', self: 0.12 }), rainFlat('prain', -3.8, -0.7, 2.7, 2.9, 5.2, { n: 34, slant: 0.2 }));
    f.push(put(-2.86, [-8.0, 0.6, 7.4, 2.6], p => { cover(p, -5.6, -1.4, 1.02, 0.52, 0.95, seeded(8)); pillow(p, -7.3, 1.1, 1.8, 1.0); }, { id: 'pquilt' })); // "make him a bed on the sofa"
    f.push(put(-1.9, [-7.6, 0, 4.6, 0.6], p => { p.piece(blob([[-7.3, 0.04], [-6.6, 0.2], [-5.4, 0.24], [-4.2, 0.18], [-3.6, 0.04], [-5.4, 0]]), { tone: 0.95, dir: 0, edge: 0.05 }); for (const [x, w] of [[-6.2, 0.4], [-4.9, 0.5]]) p.line(oval(x, 0.12, w, 0.05), 0.04); }, { id: 'ppuddle', self: 0.3 })); // what runs off him
    return { flats: f, floor: FL.wood(71, 0.42) };
  }
  FRONT.homecoming = [...FRONT.parlour, 'pcurL', 'pcurR', 'pflame', 'pnight', 'pday', 'prain', 'pquilt', 'ppuddle'];

  /* ---------- XI.6: the telegram to Moscow, and the funeral ---------- */
  /* Three pictures side by side, drawn past the audience under one and the same wire: our town, the fields, Moscow. The poles stand at the same places on each, so that the wire runs through. */
  const POLE = [-6.5, 6.5], wire = p => { for (const y of [8.95, 8.45]) for (const [a, b] of [[-19.5, -6.5], [-6.5, 6.5], [6.5, 19.5]]) p.line(open([0, 0.17, 0.34, 0.5, 0.66, 0.83, 1].map(u => [a + (b - a) * u, y - Math.sin(u * 3.1416) * 0.55])), 0.07, 0.02); };
  const pole = (p, x, y0) => { p.piece(rect(x - 0.12, y0, 0.24, 9.5 - y0), { tone: 0.8, dir: 90, puff: 0.09, edge: 0.05 }); for (const y of [8.62, 8.12]) { p.piece(rect(x - 0.7, y, 1.4, 0.14), { tone: 0.85, dir: 0, edge: 0.05 }); for (const d of [-0.55, 0.55]) p.piece(blob([[x + d - 0.09, y + 0.14, 1], [x + d - 0.09, y + 0.36], [x + d + 0.09, y + 0.36], [x + d + 0.09, y + 0.14, 1]]), { tone: 1, dir: 0, edge: 0.04 }); } };
  const eaves = (p, tone) => { p.piece(rect(-13, 7.0, 26, 0.5), { tone, dir: 0, puff: 0.18, edge: 0.06 }); p.piece(poly([[-13, 7.5], [13, 7.5], [13, 7.74], [-13, 7.74]]), { tone: 1, dir: 0, edge: 0.05 }); };
  function wireFront() {
    const f = [{ ...skyFlat('grey', { seed: 43 }), z: -3.97, id: 'tsky' }];
    f.push(put(-3.62, FULL, p => { // the telegraph office of our town
      boards(p, -13, 0, 26, 7.1, { n: 27, vertical: true, dir: 90, tone: 0.74, r: seeded(12) }); p.piece(rect(-13, 0, 26, 0.5), { tone: 0.5, dir: 0, edge: 0.05 }); window_(p, -4.6, 2.9, 2.0, 2.7, { night: false }); clock(p, -0.8, 5.0, 11, 20, 0.8); eaves(p, 0.5);
      p.piece(rect(1.3, 3.2, 2.0, 2.5), { tone: 1, dir: 2, edge: 0.05 }); p.line(open([[1.6, 5.0], [2.0, 4.6], [2.3, 4.7], [2.9, 3.7]]), 0.05, 0); for (const [x, y] of [[1.6, 5.0], [2.3, 4.7], [2.9, 3.7]]) p.cut(oval(x, y, 0.09), { tone: 0 }); // the line on a map
      wayIn(p, -9.4, 2.2, 5.2); wire(p); for (const x of POLE) pole(p, x, 7.7); p.line(open([[6.5, 8.4], [6.1, 7.7], [6.1, 4.0], [5.7, 3.0]]), 0.06, 0.02);
    }, { id: 'twall' }), dark('tdark', -10.0, 3.6, 6.0, -3.94));
    f.push(put(-2.5, [2.2, 0, 7.2, 4.2], p => { // the counter, and the instrument on it
      p.piece(rect(2.6, 0, 6.4, 2.1), { tone: 0.62, dir: 90, puff: 0.12, edge: 0.06 }); for (let i = 0; i < 5; i++) p.piece(rect(2.85 + i * 1.24, 0.35, 1.0, 1.4), { tone: 0.5, dir: 90, puff: 0.08, edge: 0.04 }); p.piece(rect(2.4, 2.05, 6.8, 0.22), { tone: 1, dir: 0, puff: 0.07, edge: 0.06 });
      p.piece(rect(4.9, 2.27, 1.7, 0.24), { tone: 0.6, dir: 0, edge: 0.05 }); p.piece(oval(5.3, 2.86, 0.4), { tone: 0.95, dir: 30, puff: 0.1, edge: 0.06 }); p.cut(oval(5.3, 2.86, 0.13), { tone: 0.02 }); p.piece(rect(5.8, 2.5, 0.16, 0.5), { tone: 1, dir: 90, edge: 0.04 }); p.line(open([[5.7, 2.9], [6.7, 2.66]]), 0.1, 1, 0); p.line(open([[5.0, 2.62], [4.4, 2.5], [4.0, 2.3], [3.9, 1.7]]), 0.08, 1, 0);
    }, { id: 'tdesk' }));
    f.push(put(-3.62, FULL, p => { // the fields between
      const r = seeded(19); p.piece(blob([[-13, 0, 1], [-13, 4.4, 1], [-7, 4.9], [0, 4.3], [6, 4.8], [13, 4.4, 1], [13, 0, 1]]), { tone: 0.42, dir: 4, puff: 0.6, edge: 0.05 }); for (let i = 0; i < 26; i++) { const x = -13 + i * 1.04 + r(), h = 0.5 + r() * 0.7; p.piece(blob([[x - 0.34, 4.3, 1], [x - 0.2, 4.3 + h], [x, 4.5 + h], [x + 0.24, 4.3 + h * 0.8], [x + 0.36, 4.3, 1]]), { tone: 0.2, dir: 80, puff: 0.1, edge: 0.04 }); }
      p.piece(blob([[-13, 0, 1], [-13, 3.0, 1], [-4, 2.7], [4, 3.1], [13, 3.0, 1], [13, 0, 1]]), { tone: 0.75, dir: 178, puff: 0.5, edge: 0.05 }); for (let i = 0; i < 60; i++) { const x = -13 + r() * 26, y = r() * 2.6; p.line(open([[x, y], [x + 0.7 + r(), y + 0.03]]), 0.04); }
      p.piece(rect(-13, 1.5, 26, 0.34), { tone: 0.3, dir: 0, edge: 0.05 }); p.piece(rect(-13, 1.84, 26, 0.1), { tone: 1, dir: 0 }); wire(p); for (const x of POLE) pole(p, x, 1.9); crow(p, 1.4, 8.55, 1.1, -1); crow(p, 2.2, 8.5, 1.1, -1);
    }, { id: 'tfield' }));
    f.push(put(-3.5, [-9, 1.5, 22, 5.0], p => { // the train that brings him back
      p.piece(rect(-7.6, 2.3, 2.6, 0.95), { tone: 0.3, dir: 0, puff: 0.3, edge: 0.06 }); p.piece(rect(-5.2, 2.2, 1.3, 1.9), { tone: 0.42, dir: 90, puff: 0.1, edge: 0.06 }); p.piece(rect(-5.0, 3.1, 0.7, 0.6), { tone: 1, dir: 0, edge: 0.04 }); p.piece(rect(-5.4, 4.05, 1.7, 0.2), { tone: 0.8, dir: 0, edge: 0.05 }); p.piece(poly([[-7.2, 3.2], [-6.8, 3.2], [-6.62, 4.2], [-7.38, 4.2]]), { tone: 0.5, dir: 90, edge: 0.05 }); p.piece(poly([[-7.6, 2.3], [-8.3, 1.8], [-7.2, 1.8]]), { tone: 0.7, dir: 40, edge: 0.05 });
      for (const [x, y, s] of [[-6.6, 4.7, 0.42], [-5.7, 5.1, 0.56], [-4.4, 5.35, 0.7], [-2.8, 5.45, 0.8]]) p.piece(blob([[x - s * 1.4, y], [x - s * 0.6, y + s * 0.7], [x + s * 0.7, y + s * 0.6], [x + s * 1.6, y + 0.1], [x + s * 0.4, y - s * 0.5]]), { tone: 0.95, dir: 10, puff: 0.3, edge: 0.04 });
      for (let i = 0; i < 4; i++) { const x = -3.5 + i * 3.9; p.piece(rect(x, 2.15, 3.6, 1.7), { tone: 0.46, dir: 0, puff: 0.12, edge: 0.06 }); p.piece(rect(x - 0.1, 3.85, 3.8, 0.24), { tone: 0.8, dir: 0, puff: 0.08, edge: 0.05 }); for (let k = 0; k < 4; k++) p.piece(rect(x + 0.3 + k * 0.82, 2.85, 0.54, 0.66), { tone: 1, dir: 90, edge: 0.05 }); for (const w of [0.7, 2.9]) p.piece(oval(x + w, 2.0, 0.3), { tone: 0.6, dir: 30, edge: 0.05 }); }
      for (const x of [-7.0, -6.1, -4.5]) p.piece(oval(x, 2.05, 0.38), { tone: 0.6, dir: 30, edge: 0.05 });
    }, { id: 'ttrain' }));
    f.push(put(-3.62, FULL, p => { // a drawing-room in Moscow
      paper(p, -13, 0, 26, 7.1, { tone: 0.72, motif: 'flower', dado: 1.3, step: 1.0 }); window_(p, 2.2, 2.5, 3.4, 3.7, { shut: false, drapes: 0.95 }); for (const x of [3.3, 4.45]) p.piece(rect(x, 2.5, 0.09, 3.7), { tone: 0.6, dir: 90, edge: 0.03 }); p.piece(rect(2.2, 4.6, 3.4, 0.09), { tone: 0.6, dir: 0, edge: 0.03 });
      picture(p, -3.6, 3.8, 1.5, 1.9, 2); picture(p, -1.4, 4.0, 1.3, 1.6, 1); mirror(p, 7.6, 3.0, 1.7, 2.6); wayIn(p, -9.4, 2.2, 5.2); eaves(p, 0.6); wire(p); for (const x of POLE) pole(p, x, 7.7);
    }, { id: 'vwall' }), dark('vdark', -10.0, 3.6, 6.0, -3.94));
    f.push(put(-3.9, [1.8, 2.1, 4.4, 4.8], p => p.piece(rect(1.8, 2.1, 4.4, 4.8), { tone: 0.06, dir: 0 }), { id: 'vnight' }), put(-3.86, [1.8, 2.1, 4.4, 4.8], p => { p.piece(rect(1.8, 2.1, 4.4, 4.8), { tone: 0.9, dir: 0 }); for (const [x, w, h] of [[2.5, 0.7, 1.1], [3.8, 1.0, 1.6], [5.0, 0.7, 1.1]]) { p.piece(rect(x - w * 0.4, 2.1, w * 0.8, 1.3), { tone: 0.5, dir: 90, edge: 0.04 }); dome(p, x, 3.2, w, h, 0.5); } p.piece(rect(1.8, 2.1, 4.4, 0.7), { tone: 0.42, dir: 0, edge: 0.04 }); }, { id: 'vday', self: 0.3 })); // the domes of Moscow
    f.push(put(-2.6, [-2.4, 0, 3.0, 3.0], p => { table(p, -0.9, 0, 2.0, 1.8, { tone: 0.95 }); p.piece(oval(-0.9, 1.94, 0.7, 0.11), { tone: 0.7, dir: 0, edge: 0.05 }); }, { id: 'vtable' }), put(-2.56, [-1.8, 1.6, 1.8, 1.0], p => { p.piece(poly([[-1.36, 1.92], [-0.42, 1.92], [-0.5, 2.44], [-1.3, 2.44]]), { tone: 1, dir: 0, edge: 0.05 }); p.line(open([[-1.3, 2.42], [-0.9, 2.14], [-0.5, 2.42]]), 0.04); }, { id: 'vletter', self: 0.35 }), put(-2.9, [3.6, 0, 4.2, 3.6], p => armchair(p, 5.4, 0, 1.0, -1, 0.5), { id: 'vchair' }));
    f.push(put(-3.4, [-0.6, -0.6, 1.2, 1.2], p => { p.piece(oval(0, 0, 0.26, 0.18), { tone: 1 }); for (const a of [0.5, 2.6, 3.7, 5.8]) p.line(open([[Math.cos(a) * 0.3, Math.sin(a) * 0.24], [Math.cos(a) * 0.52, Math.sin(a) * 0.42]]), 0.05, 1, 0); }, { self: 1.3, spot: '#ffd070', spotK: 1, id: 'tpulse' }));
    f.push(frontFloor('tfloor', 9, 0.6));
    return f;
  }
  FRONT.wireA = ['twall', 'tdark', 'tdesk']; FRONT.wireB = ['vwall', 'vdark', 'vnight', 'vday', 'vtable', 'vletter', 'vchair'];
  function funeral() {
    const b = KT.SETS.burial().flats, f = [b[0], b[1], b[2], b[4], { ...b[4], id: 'coffinB' }, { ...b[5], id: 'heapR' }]; // the sky, the churchyard, the wire with its crows, the coffin, the heap of earth
    { const p = new Plate(-3.6, 0, 7.2, 1.3, 90); p.piece(poly([[-3.2, 0.1], [3.2, 0.1], [2.9, 1.15], [-2.9, 1.15]]), { tone: 0.005, edge: 0.09 }); f.push({ p, z: -4.75, floor: 0.035, id: 'grave', from: 'down' }); }
    f.push(put(-3.42, [-4.2, 0, 8.4, 1.4], p => { const r = seeded(23); p.piece(blob([[-4.0, 0, 1], [-3.2, 0.42], [-1.4, 0.62], [0.6, 0.5], [2.4, 0.66], [3.4, 0.36], [4.0, 0, 1]]), { tone: 0.42, dir: 20, puff: 0.24, edge: 0.06 }); for (let i = 0; i < 34; i++) { const u = r(), x = -3.5 + u * 7; p.piece(oval(x, r() * 0.46 * Math.sin(u * 3.1), 0.11 + r() * 0.1, 0.08), { tone: 0.3 + r() * 0.5, dir: r() * 180, puff: 0.04, edge: 0.04 }); } }, { id: 'heapL' }));
    f.push(put(-3.9, [-3.6, 0, 7.4, 5.4], p => { p.piece(blob([[-3.2, 0, 1], [-2.6, 0.7], [-1.2, 1.15], [0.8, 1.2], [2.4, 0.8], [3.2, 0, 1]]), { tone: 0.5, dir: 24, puff: 0.4, edge: 0.06 }); p.piece(rect(-0.12, 0.9, 0.26, 3.6), { tone: 1, dir: 90, puff: 0.08, edge: 0.06 }); p.piece(rect(-0.8, 3.3, 1.62, 0.26), { tone: 1, dir: 0, puff: 0.08, edge: 0.06 }); p.piece(rect(-0.42, 3.9, 0.86, 0.2), { tone: 1, dir: 0, edge: 0.05 }); p.piece(poly([[-0.5, 2.0], [0.56, 2.34], [0.56, 2.54], [-0.5, 2.2]]), { tone: 1, dir: 20, edge: 0.05 }); }, { id: 'mound' })); // filled in, with its cross
    f.push(...wireFront());
    return { flats: f, floor: FL.road(73) };
  }

  /* ---------- a street of the town, in front of another room: by day, at dusk, at night ---------- */
  const streetFront = ({ k = 'a', time = 'day', seed = 31, snow = false, moon = null } = {}) => {
    const q = { day: 1, dusk: 0.72, night: 0.5 }[time], on = time !== 'day', glow = [], f = [{ ...skyFlat(time, { seed, stars: time === 'night' ? 34 : 0 }), z: -3.97, id: k + 'sky' }];
    f.push(put(-3.86, [-13.4, 0, 26.8, 10], p => { const r = seeded(seed);
      for (const [x, y, w, h] of [[-0.7, 4.7, 1.1, 1.7], [2.9, 4.7, 1.1, 1.7], [1.1, 5.2, 2.0, 3.0]]) dome(p, x, y, w, h, 0.5 * q); p.piece(rect(-1.5, 0, 5.2, 5.2), { tone: 0.78 * q, dir: 0, edge: 0.05 }); for (const x of [-0.9, 0.75, 2.4]) p.piece(blob([[x, 2.7, 1], [x, 3.9], [x + 0.35, 4.3], [x + 0.7, 3.9], [x + 0.7, 2.7, 1]]), { tone: 0.05, dir: 90, edge: 0.04 });
      house(p, -13.6, 5.0, 3.4, { cols: 3, rows: 1, stone: true, roof: 1.2, tone: 0.62 * q, r }); house(p, 10.2, 4.2, 4.6, { cols: 2, rows: 2, stone: true, roof: 1.0, tone: 0.6 * q, r });
    }, { id: k + 'far' }));
    f.push(put(-3.72, [-13.4, 0, 26.8, 10], p => { const r = seeded(seed + 1);
      fence(p, -2.6, 4.4, 2.1, { tone: 0.5 * q, r }); tree(p, 3.4, 6.4, { lean: -0.4, tone: 0.4 * q, r });
      glow.push(...house(p, -8.8, 6.0, 4.6, { cols: 3, rows: 2, stone: true, roof: 1.3, tone: 0.86 * q, lit: on ? [1, 5] : [], r }), ...house(p, 4.4, 5.8, 3.4, { cols: 3, rows: 1, roof: 1.5, tone: 0.6 * q, lit: on ? [2] : [], r }));
      p.piece(rect(-13.4, 0, 26.8, 0.26), { tone: snow ? 1 : 0.8 * q, dir: 0, puff: 0.08, edge: 0.05 }); if (snow) for (const [x, w, y] of [[-9.1, 6.6, 4.62], [4.1, 6.4, 3.42], [-2.6, 7.0, 2.1]]) p.piece(blob([[x, y, 1], [x + w * 0.2, y + 0.3], [x + w * 0.6, y + 0.24], [x + w, y, 1]]), { tone: 1, dir: 0, edge: 0.03 });
    }, { id: k + 'near' }));
    f.push(...glowFlat(glow, -3.71).map(g => ({ ...g, id: k + 'glow' })));
    if (moon) f.push(put(-3.93, [moon[0] - 1, moon[1] - 1, 2, 2], p => p.piece(oval(moon[0], moon[1], 0.62), { tone: 1, dir: 0 }), { id: k + 'moon', self: 1.15 }));
    f.push(snow ? snowFront(k + 'floor', seed) : earth(k + 'floor', seed, 0.5 * q + 0.1, -3.7));
    return f;
  };
  const STREET = (k, ...more) => ['sky', 'far', 'near', ...more].map(n => k + n);

  /* ---------- the room where prisoners see their visitors: "a bench", bare walls, a dozing warder (XI.4) ---------- */
  const brickwork = (p, x, y, w, h, r) => { p.piece(blob([[x, y + h * 0.2], [x + w * 0.1, y + h * 0.8], [x + w * 0.4, y + h], [x + w * 0.8, y + h * 0.88], [x + w, y + h * 0.4], [x + w * 0.76, y], [x + w * 0.3, y + h * 0.06]]), { tone: 0.2, dir: 0, edge: 0.05 }); for (let j = 0; j * 0.32 < h - 0.4; j++) for (let i = 0; i * 0.62 < w - 0.9; i++) if (r() > 0.18) p.piece(rect(x + w * 0.12 + i * 0.62 + (j % 2) * 0.3, y + h * 0.14 + j * 0.32, 0.54, 0.25), { tone: 0.36 + r() * 0.2, dir: 0, puff: 0.05, edge: 0.03 }); };
  function prisonFront() {
    const f = [put(-3.95, [-5.4, 4.8, 3.8, 3.4], p => p.piece(rect(-5.4, 4.8, 3.8, 3.4), { tone: [0, 4.8, 1, 0, 8.2, 0.8], dir: 0 }), { id: 'zday', self: 0.6 }), dark('zdark', 5.6, 4.0)];
    f.push(put(-3.6, FULL, p => { const r = seeded(51);
      p.piece(rect(-13, 0, 26, 12.4), { tone: 0.72, dir: 0 }); p.piece(rect(-13, 0, 26, 0.5), { tone: 0.3, dir: 0, edge: 0.05 });
      for (const [x, y, w, h] of [[-11.8, 1.0, 3.2, 2.4], [-8.2, 7.2, 3.0, 1.7], [0.6, 5.6, 3.0, 1.9], [2.0, 0.9, 2.2, 1.5], [9.6, 4.6, 2.9, 2.6]]) brickwork(p, x, y, w, h, r);
      for (let i = 0; i < 16; i++) { const x = -12 + r() * 24, y = 1 + r() * 8; p.line(open([[x, y], [x + 0.4 + r() * 0.5, y - 0.3 - r() * 0.4], [x + 0.6 + r() * 0.7, y - 0.8 - r() * 0.5]]), 0.04); }
      p.piece(rect(-4.9, 5.0, 2.9, 2.6), { tone: 0.4, dir: 90, puff: 0.12, edge: 0.06 }); p.hole(rect(-4.6, 5.25, 2.3, 2.1)); for (let i = 1; i < 5; i++) p.piece(rect(-4.6 + i * 0.46 - 0.06, 5.25, 0.12, 2.1), { tone: 0.12, edge: 0.02 }); for (let i = 1; i < 4; i++) p.piece(rect(-4.6, 5.25 + i * 0.52 - 0.05, 2.3, 0.1), { tone: 0.12, edge: 0.02 });
      wayIn(p, undefined, undefined, undefined, 0.55);
    }, { id: 'zwall' }));
    f.push(put(-3.56, [6.25, 0, 2.3, 5.4], p => { p.piece(rect(6.25, 0, 2.3, 5.4), { tone: 0.42, dir: 90, puff: 0.1, edge: 0.06 }); for (const y of [0.5, 2.5, 4.9]) p.piece(rect(6.3, y, 2.2, 0.22), { tone: 0.95, dir: 0, puff: 0.06, edge: 0.05 }); p.piece(rect(6.9, 3.4, 1.0, 0.95), { tone: 0.03, edge: 0.06 }); for (const x of [7.12, 7.4, 7.68]) p.piece(rect(x - 0.04, 3.4, 0.08, 0.95), { tone: 0.8, dir: 90, edge: 0.02 }); p.piece(oval(6.55, 2.2, 0.16), { tone: 1, dir: 0, edge: 0.05 }); }, { id: 'zdoor', hinge: 8.55 }));
    f.push(put(-3.05, [-4.4, 0, 6.0, 1.9], p => { p.piece(rect(-4.1, 1.12, 5.4, 0.24), { tone: 0.95, dir: 0, puff: 0.09, edge: 0.05 }); for (const x of [-3.7, 0.6]) p.piece(rect(x, 0, 0.28, 1.14), { tone: 0.6, dir: 90, puff: 0.06, edge: 0.05 }); }, { id: 'zbench' }));
    f.push(put(-3.3, [-9.4, 0, 2.2, 1.9], p => { p.piece(rect(-9.1, 1.1, 1.5, 0.2), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 }); for (const x of [-9.0, -7.9]) p.piece(rect(x, 0, 0.2, 1.12), { tone: 0.6, dir: 90, edge: 0.04 }); }, { id: 'zstool' }));
    f.push(put(-3.52, [-3.6, 0.6, 5.6, 4.4], p => { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const x = -2.9 + i * 0.56 + j * 0.34, y = 3.9 - j * 0.66; p.piece(poly([[x, y], [x + 0.42, y - 0.02], [x + 0.7, y - 0.54], [x + 0.28, y - 0.52]]), { tone: 1, dir: 118 }); } }, { id: 'zrays', self: 0.18, spot: '#ffe9b8', spotK: 0.4 }));
    f.push(frontFloor('zfloor', 57, 0.4));
    return f;
  }
  FRONT.prison = ['zday', 'zdark', 'zwall', 'zdoor', 'zbench', 'zstool', 'zrays'];

  /* ---------- XI.6: the corridor of the town hospital ---------- */
  function corridorFront() {
    const f = [dark('qdark', 5.6, 4.0)];
    f.push(put(-3.6, FULL, p => {
      p.piece(rect(-13, 0, 26, 12.4), { tone: 0.92, dir: 0 }); p.piece(rect(-13, 0, 26, 3.0), { tone: 0.5, dir: 90, edge: 0.06 }); p.piece(rect(-13, 2.95, 26, 0.16), { tone: 1, dir: 0, edge: 0.05 }); const r = seeded(9); for (let i = 0; i < 24; i++) { const x = -12 + r() * 24, y = 3.6 + r() * 6; p.line(open([[x, y], [x + 0.6 + r(), y + (r() - 0.5) * 0.4]]), 0.035); }
      paned(p, -9.6, 3.6, 2.2, 4.4); door(p, -5.6, 0, 2.2, 5.3, { tone: 0.62 }); door(p, 0.4, 0, 2.2, 5.3, { tone: 0.62 }); for (const [x, n] of [[-4.5, 1], [1.5, 2], [7.4, 3]]) { p.piece(rect(x - 0.35, 5.9, 0.7, 0.6), { tone: 1, dir: 0, edge: 0.05 }); for (let i = 0; i < n; i++) p.line(open([[x - 0.1 * (n - 1) + i * 0.2, 6.04], [x - 0.1 * (n - 1) + i * 0.2, 6.36]]), 0.06); }
      p.piece(rect(3.4, 3.8, 1.3, 1.8), { tone: 1, dir: 2, edge: 0.05 }); for (let i = 0; i < 6; i++) p.line(open([[3.55, 5.3 - i * 0.24], [4.4 + (i % 2) * 0.15, 5.3 - i * 0.24]]), 0.04); // the rules of the house
      wayIn(p);
    }, { id: 'qwall' }));
    f.push(put(-3.56, [6.25, 0, 2.3, 5.4], p => door(p, 6.25, 0, 2.3, 5.4, { tone: 0.62 }), { id: 'qdoor', hinge: 8.55 }));
    f.push(put(-3.2, [-3.2, 0, 3.4, 1.8], p => { p.piece(rect(-3.0, 1.0, 3.0, 0.22), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 }); for (const x of [-2.8, -0.44]) p.piece(rect(x, 0, 0.24, 1.02), { tone: 0.62, dir: 90, edge: 0.04 }); }, { id: 'qbench' }));
    f.push(frontFloor('qfloor', 59, 0.72));
    return f;
  }
  FRONT.corridor = ['qdark', 'qwall', 'qdoor', 'qbench'];
  FRONT.streetA = STREET('a'); FRONT.streetDusk = STREET('a', 'glow'); FRONT.streetB = STREET('b', 'glow', 'moon');
  function hospital() {
    const [wall, dropsy, frame, blanket] = KT.SETS.ward().flats, f = [wall, dropsy, { ...frame, z: -4.75 }, { ...blanket, z: -3.95 }];
    f.push(put(-4.0, [-9.6, 0, 2.4, 3.2], p => { p.piece(rect(-9.2, 0, 1.4, 1.7), { tone: 0.6, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(rect(-9.35, 1.66, 1.7, 0.16), { tone: 1, dir: 0, edge: 0.05 }); bottle(p, -8.8, 1.82, 0.9, 0.6); cup(p, -8.1, 1.82, 0.9); }));
    f.push(put(-3.9, [-0.9, 0, 2.2, 1.8], p => { p.piece(oval(0.2, 1.34, 0.78, 0.16), { tone: 1, dir: 0, puff: 0.08, edge: 0.06 }); for (const [a, b] of [[-0.3, -0.5], [0.7, 0.9], [0.2, 0.2]]) p.line(open([[a, 1.24], [b, 0]]), 0.14, 0.75, 90); }, { id: 'wstool' })); // "He sat down on the stool at his feet."
    f.push(...corridorFront(), ...prisonFront(), ...streetFront({ k: 'a', time: 'day', seed: 31 }));
    return { flats: f, floor: FL.wood(75, 0.8) };
  }

  /* ---------- XI.7-10: "the better room on the left, occupied by Smerdyakov" ---------- */
  const BLUE = '#5c93d0';
  function lodgingRoom(state = 'visit') { // visit: benches; sofa: "one of the benches at the side had been removed, and in its place had been put a large old mahogany leather sofa"; after: his last note
    const f = [], after = state === 'after', sofaIn = state !== 'visit';
    f.push(put(-6.4, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: after ? 0.36 : 0.64, motif: 'flower', step: 0.92 }); for (const x of [-1.6, 3.6]) window_(p, x, 3.7, 1.7, 2.3, { panes: [2, 2] }); for (const [x, y, w] of [[0.9, 6.9, 1.7], [1.0, 2.9, 1.3], [-4.0, 7.4, 1.4]]) p.cut(blob([[x, y, 1], [x + w * 0.4, y + 0.16, 1], [x + w, y - 0.05, 1], [x + w * 0.8, y - 0.55, 1], [x + w * 0.5, y - 0.38, 1], [x + w * 0.2, y - 0.8, 1]]), { tone: 0.03 }); }, { spot: BLUE, spotK: after ? 0.3 : 0.7 }));
    if (!after) for (const [k, x, y, w, n, sd] of [[0, 0.9, 6.3, 2.0, 14, 5], [1, 0.8, 2.3, 1.7, 11, 9], [2, -4.2, 6.6, 1.8, 12, 13]]) f.push(put(-6.32, [x - 0.4, y - 0.8, w + 0.8, 2.2], p => { const r = seeded(sd); for (let i = 0; i < n; i++) { const a = x + r() * w, b = y - 0.5 + r() * 1.5, t = r() * 6.28, c = Math.cos(t), q = Math.sin(t); p.piece(oval(a, b, 0.12, 0.085), { tone: 0.02, edge: 0.06 }); for (const d of [-0.07, 0.03]) p.line(open([[a + c * d - q * 0.2, b + q * d + c * 0.2], [a + c * d + q * 0.2, b + q * d - c * 0.2]]), 0.035); p.line(open([[a, b + 0.03], [a + 0.06, b + 0.03]]), 0.03, 1); } }, { jog: { rate: 3.2 + k, up: 0.07, phase: k * 2, tip: 0.02 } })); // "cockroaches swarmed in amazing numbers"
    f.push(put(-6.1, [-3.0, 2.9, 9.4, 2.4], p => { const r = seeded(21); pot(p, -0.75, 3.45, 0.95, r); pot(p, 4.45, 3.45, 0.95, r); })); // "a pot of geranium on each of the two little windows"
    if (sofaIn) { // the wall on the other side, with the door in it
      f.push(put(-5.95, [6.6, 0, 2.6, 5.6], p => p.piece(rect(6.6, 0, 2.6, 5.6), { tone: 0.05, dir: 90 }), { id: 'wdark' }));
      f.push(put(-5.3, [5.7, 0, 8.4, 12.4], p => { paper(p, 6.2, 0, 7.9, 12.4, { tone: after ? 0.24 : 0.42, motif: 'flower', step: 0.92, r: seeded(5) }); p.piece(rect(5.9, 0, 0.36, 12.4), { tone: 0.9, dir: 90, puff: 0.12, edge: 0.06 }); wayIn(p, 6.9, 2.0, 5.0); }, { spot: BLUE, spotK: after ? 0.24 : 0.55 }));
      f.push(put(-5.26, [6.9, 0, 2.0, 5.0], p => { boards(p, 6.9, 0, 2.0, 5.0, { n: 4, vertical: true, dir: 90, tone: 0.6, r: seeded(6) }); for (const y of [0.9, 3.8]) p.piece(rect(6.96, y, 1.88, 0.24), { tone: 0.95, dir: 0, puff: 0.06, edge: 0.05 }); p.piece(oval(7.24, 2.4, 0.11), { tone: 1, dir: 0, edge: 0.04 }); }, { id: 'wdoor', hinge: 8.9 }));
    } else f.push(put(-5.9, [6.0, 0, 4.4, 9.4], p => { stove(p, 6.7, 0, 3.0, 6.4); p.piece(rect(7.6, 6.65, 1.1, 2.7), { tone: 0.9, dir: 0, puff: 0.2, edge: 0.05 }); }));
    if (!sofaIn) f.push(put(-5.86, [7.2, 0.2, 2.0, 1.4], p => { p.piece(blob([[7.55, 0.4, 1], [7.55, 0.92], [8.2, 1.16], [8.85, 0.92], [8.85, 0.4, 1]]), { tone: 1, dir: 20 }); for (let i = 0; i < 8; i++) p.cut(oval(7.7 + i * 0.15, 0.55 + (i % 3) * 0.13, 0.07), { tone: 0.1 }); }, { self: 0.8, spot: '#ff7a38', spotK: 1 }));
    f.push(put(-5.5, [-14, 0, 7.8, 12.4], p => { paper(p, -14, 0, 7.5, 12.4, { tone: after ? 0.24 : 0.42, motif: 'flower', step: 0.92, r: seeded(3) }); p.piece(rect(-6.66, 0, 0.36, 12.4), { tone: 0.9, dir: 90, puff: 0.12, edge: 0.06 }); icon(p, -8.3, 5.7, 1.2, 1.65); }, { spot: BLUE, spotK: after ? 0.24 : 0.55 })); // the wall he falls back against, with the ikons in its corner
    if (sofaIn) f.push(put(-4.95, [-7.0, 0, 7.6, 4.4], p => { sofa(p, -6.2, 0, 5.8, { h: 1.7, tone: 0.45 }); if (!after) p.piece(blob([[-5.9, 1.1, 1], [-5.8, 1.5], [-3.2, 1.62], [-0.9, 1.5], [-0.7, 1.1, 1]]), { tone: 1, dir: 6, puff: 0.2, edge: 0.05 }); pillow(p, -6.0, 1.35, 1.5, 1.1); if (!after) pillow(p, -5.7, 1.95, 1.3, 0.8); }));
    else f.push(put(-4.95, [-7.0, 0, 4.6, 1.8], p => { p.piece(rect(-6.3, 1.1, 3.3, 0.24), { tone: 0.95, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-6.0, -3.5]) p.piece(rect(x, 0, 0.22, 1.12), { tone: 0.6, dir: 90, edge: 0.05 }); }));
    f.push(put(-5.6, [2.2, 0, 4.4, 1.8], p => { p.piece(rect(2.5, 1.0, 3.6, 0.24), { tone: 0.95, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [2.8, 5.6]) p.piece(rect(x, 0, 0.22, 1.0), { tone: 0.6, dir: 90, edge: 0.05 }); }));
    const tx = sofaIn ? -2.0 : -2.5, tw = sofaIn ? 3.2 : 2.6; // "a cloth with pink patterns on it"
    f.push(put(-4.2, [tx - 2.4, 0, 4.8, 2.2], p => { table(p, tx, 0, tw, 1.55, { tone: 1 }); for (let i = 0; i < tw / 0.55 - 0.6; i++) for (let j = 0; j < 3; j++) { const x = tx - tw / 2 + 0.4 + i * 0.55, y = 0.22 + j * 0.45; p.cut(blob([[x, y + 0.12, 1], [x + 0.14, y], [x, y - 0.12, 1], [x - 0.14, y]]), { tone: 0.15 }); } }, { spot: '#f2a8bd', spotK: after ? 0.2 : 0.45 }));
    f.push(put(-4.16, [tx - 2.0, 1.4, 4.0, 2.4], p => { if (state === 'visit') { samovar(p, tx + 0.85, 1.6, 0.78); cup(p, tx + 0.3, 1.6, 0.8); bottle(p, tx - 0.2, 1.6, 0.42, 0.1); } candlestick(p, state === 'visit' ? tx - 0.45 : after ? tx - 1.15 : tx + 1.2, 1.6, 0.95); if (after) samovar(p, tx + 0.95, 1.6, 0.9); }));
    if (state === 'visit') f.push(put(-4.1, [tx - 1.6, 1.4, 1.6, 0.8], p => { p.piece(poly([[tx - 1.35, 1.62], [tx - 0.45, 1.62], [tx - 0.55, 1.86], [tx - 1.25, 1.86]]), { tone: 1, dir: 0, edge: 0.05 }); p.line(open([[tx - 0.9, 1.64], [tx - 0.9, 1.84]]), 0.05); for (const y of [1.7, 1.77]) { p.line(open([[tx - 1.2, y], [tx - 0.98, y]]), 0.03); p.line(open([[tx - 0.82, y], [tx - 0.62, y]]), 0.03); } }, { id: 'wbook', self: 0.2 })); // the exercise-book with the French words
    f.push(flames([[state === 'visit' ? tx - 0.45 : after ? tx - 1.15 : tx + 1.2, 2.56, 1]], -4.08));
    if (after) f.push(put(-4.1, [tx - 1.0, 1.4, 1.6, 1.4], p => { p.piece(poly([[tx - 0.62, 1.64], [tx - 0.5, 2.3], [tx + 0.34, 2.26], [tx + 0.24, 1.6]]), { tone: 1, dir: 0, edge: 0.06 }); for (let i = 0; i < 4; i++) p.line(open([[tx - 0.44 + i * 0.02, 2.14 - i * 0.12], [tx + 0.18 - (i % 2) * 0.12, 2.1 - i * 0.12]]), 0.045); }, { self: 0.6, id: 'wnote' }), put(-5.45, [-9.9, 5.4, 1.4, 3.4], p => { p.piece(oval(-9.2, 8.5, 0.16), { tone: 1, dir: 45, puff: 0.1, edge: 0.06 }); p.line(open([[-9.2, 8.5], [-9.22, 7.7], [-9.16, 6.9], [-9.2, 6.35]]), 0.13, 1, 90); for (const d of [-0.12, 0.02, 0.13]) p.line(open([[-9.2, 6.4], [-9.2 + d, 6.08]]), 0.05, 1, 90); }, { self: 0.6, spot: '#46ad46', spotK: 1, id: 'wcord' })); // the nail, and a thread cut through
    f.push(put(-4.5, [-0.4, 0, 3.0, 3.2], p => chair(p, 1.0, 0, 1.12), { id: 'wchair' }));
    f.push(put(-5.5, [2.6, 0.9, 3.4, 1.2], p => { p.piece(blob([[2.9, 1.24, 1], [2.86, 1.66], [3.6, 1.86], [4.6, 1.7], [5.4, 1.78], [5.7, 1.4], [5.62, 1.24, 1]]), { tone: 0.62, dir: 20, puff: 0.26, edge: 0.06 }); p.piece(blob([[5.0, 1.3], [5.2, 0.98], [5.6, 0.94], [5.66, 1.3]]), { tone: 0.62, dir: 70, puff: 0.1, edge: 0.05 }); }, { id: 'wcoat', spot: '#4a86d8', spotK: 0.8 })); // Ivan's overcoat, thrown on the other bench
    f.push(beamTop(8.9, 0.4));
    return f;
  }
  /* The passage between the two halves of the cottage: the street door in the middle, his room on the left, the women's on the right. */
  function lodgingPassage({ snow = false } = {}) {
    const f = [put(-3.95, [-2.2, 0, 4.4, 6.0], p => { p.piece(rect(-2.2, 0, 4.4, 6.0), { tone: snow ? 0.1 : [0, 0, 0.66, 0, 6, 0.24], dir: 0 }); fence(p, -2.2, 2.2, 1.7, { tone: snow ? 0.3 : 0.2, r: seeded(5) }); if (snow) p.piece(blob([[-2.2, 0, 1], [-2.2, 0.7, 1], [-0.6, 1.0], [1.0, 0.7], [2.2, 0.9, 1], [2.2, 0, 1]]), { tone: 1, dir: 0, edge: 0.04 }); }, { id: 'cstreet', self: 0.3 }), dark('cdark', -10.0, 3.6, 6.0, -3.96), dark('cdarkR', 5.4, 3.4, 6.0, -3.96)];
    f.push(put(-3.6, FULL, p => { logs(p, -13, 0, 26, 12.4, { size: 0.62, tone: 0.6, r: seeded(71) }); wayIn(p, -9.0, 2.2, 5.2); wayIn(p, -1.1, 2.2, 5.2); wayIn(p, 6.0, 2.2, 5.2); p.piece(rect(-5.4, 4.4, 2.4, 0.2), { tone: 0.9, dir: 0, puff: 0.06, edge: 0.04 }); for (const x of [-5.0, -4.2, -3.5]) { p.piece(rect(x, 4.05, 0.12, 0.36), { tone: 1, dir: 90, edge: 0.03 }); } p.piece(blob([[-4.4, 4.1], [-4.7, 2.9], [-4.4, 2.1], [-3.9, 2.2], [-3.8, 3.1], [-4.0, 4.1]]), { tone: 0.35, dir: 88, puff: 0.24, edge: 0.05 }); }, { id: 'cwall' }));
    for (const [id, x] of [['cdoorL', -9.0], ['cdoorM', -1.1], ['cdoorR', 6.0]]) f.push(put(-3.56, [x, 0, 2.2, 5.2], p => { boards(p, x, 0, 2.2, 5.2, { n: 5, vertical: true, dir: 90, tone: id === 'cdoorM' ? 0.5 : 0.72, r: seeded(8) }); for (const y of [0.9, 3.9]) p.piece(rect(x + 0.06, y, 2.08, 0.26), { tone: 0.95, dir: 0, puff: 0.06, edge: 0.05 }); p.piece(oval(x + 0.36, 2.5, 0.12), { tone: 1, dir: 0, edge: 0.04 }); }, { id, hinge: x + 2.2 }));
    f.push(put(-3.2, [2.0, 0, 3.0, 2.4], p => { for (const [x, w, h] of [[2.9, 1.1, 1.5], [4.2, 0.9, 1.1]]) { p.piece(blob([[x - w * 0.44, 0, 1], [x - w * 0.54, h * 0.5], [x - w * 0.46, h, 1], [x + w * 0.46, h, 1], [x + w * 0.54, h * 0.5], [x + w * 0.44, 0, 1]]), { tone: 0.6, dir: 90, puff: 0.2, edge: 0.06 }); for (const k of [0.2, 0.8]) p.piece(rect(x - w * 0.52, h * k - 0.05, w * 1.04, 0.12), { tone: 1, dir: 0, edge: 0.04 }); } }, { id: 'ctubs' }));
    f.push(frontFloor('cfloor', 83, 0.46));
    return f;
  }
  FRONT.lodging = ['cstreet', 'cdark', 'cdarkR', 'cwall', 'cdoorL', 'cdoorM', 'cdoorR', 'ctubs'];
  function secondvisit() { return { flats: [...lodgingRoom('visit'), ...lodgingPassage(), ...streetFront({ k: 'a', time: 'dusk', seed: 37 }), ...streetFront({ k: 'b', time: 'night', seed: 47, moon: [-5.4, 7.4] })], floor: FL.wood(79, 0.5) }; }

  /* ---------- XI.7: Katerina's drawing-room at night, with her writing-table; and what the letter was: Mitya at the "Metropolis" ---------- */
  function nightRoom() {
    const k = KT.SETS.katroom({ night: true, candle: false }).flats, f = [...k.slice(0, 6), k[k.length - 1]];
    f.push(put(-4.9, [-9.2, 0, 5.0, 4.6], p => { // the writing-table
      p.piece(rect(-8.7, 1.95, 3.9, 0.24), { tone: 1, dir: 0, puff: 0.08, edge: 0.06 }); for (const x of [-8.5, -5.3]) p.piece(blob([[x, 0, 1], [x + 0.06, 1.0], [x - 0.02, 1.95, 1], [x + 0.32, 1.95, 1], [x + 0.24, 1.0], [x + 0.24, 0, 1]]), { tone: 0.8, dir: 90, edge: 0.05 }); p.piece(rect(-8.4, 1.32, 3.3, 0.64), { tone: 0.7, dir: 0, puff: 0.1, edge: 0.05 }); for (const x of [-7.6, -5.9]) p.piece(oval(x, 1.62, 0.09), { tone: 1, edge: 0.04 });
      candlestick(p, -8.2, 2.18, 1.0); p.piece(rect(-7.6, 2.19, 0.5, 0.3), { tone: 0.3, dir: 0, edge: 0.05 }); p.line(open([[-7.4, 2.45], [-7.1, 3.1]]), 0.07, 1, 60); }), { ...flames([[-8.2, 3.2, 1]], -4.8), id: 'kflameA' });
    f.push(put(-4.84, [-6.9, 2.1, 1.9, 1.2], p => { p.piece(rect(-6.6, 2.19, 1.4, 0.7), { tone: 0.9, dir: 0, puff: 0.08, edge: 0.06 }); p.piece(rect(-6.66, 2.8, 1.52, 0.2), { tone: 1, dir: 0, puff: 0.06, edge: 0.05 }); p.piece(oval(-5.9, 2.62, 0.09), { tone: 0.2, edge: 0.05 }); }, { id: 'kbox' }));
    f.push(put(-4.83, [-7.1, 2.1, 2.1, 1.9], p => { p.piece(poly([[-6.6, 2.85], [-5.2, 2.85], [-5.4, 3.62], [-6.8, 3.62]]), { tone: 0.72, dir: 60, puff: 0.08, edge: 0.06 }); p.piece(rect(-6.6, 2.19, 1.4, 0.7), { tone: 0.9, dir: 0, puff: 0.08, edge: 0.06 }); p.piece(rect(-6.5, 2.8, 1.2, 0.12), { tone: 0.04 }); }, { id: 'kboxOpen' })); // "opened a box standing on it"
    f.push(put(-4.3, [-0.4, 0, 3.8, 3.6], p => { table(p, 1.5, 0, 2.8, 1.62, { tone: 0.95 }); candlestick(p, 1.0, 1.68, 1.05); }), { ...flames([[1.0, 2.76, 1.1]], -4.2), id: 'kflameB' });
    f.push(put(-4.24, [0.9, 1.5, 1.7, 0.8], p => { p.piece(poly([[1.5, 1.7], [2.44, 1.7], [2.3, 1.98], [1.44, 1.98]]), { tone: 1, dir: 0, edge: 0.05 }); for (const y of [1.76, 1.83, 1.9]) p.line(open([[1.56, y], [1.8, y + 0.02], [2.0, y - 0.01], [2.3, y + 0.01]]), 0.03); }, { id: 'kletter', self: 0.35 }));
    for (const [x, id] of [[-1.4, 'kchairL'], [4.3, 'kchairR']]) f.push(put(-4.7, [x - 1.1, 0, 2.2, 3.2], p => { chair(p, x, 0, 1.12); }, { id }));
    return f;
  }
  function metropolisFront() {
    const f = [put(-3.6, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.42, motif: 'stripe', dado: 1.9, step: 0.8 }); window_(p, -8.6, 3.0, 2.4, 3.2, { night: true, panes: [2, 3], drapes: 0.6 }); picture(p, -4.4, 4.6, 1.8, 1.4, 0);
      p.piece(rect(3.6, 0, 7.6, 2.9), { tone: 0.56, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(3.4, 2.86, 8.0, 0.26), { tone: 1, dir: 0, edge: 0.05 }); for (const y of [4.5, 6.0]) p.piece(rect(3.8, y, 7.2, 0.18), { tone: 0.95, dir: 0, edge: 0.05 }); const r = seeded(13); for (const y of [4.68, 6.18]) for (let i = 0; i < 12; i++) bottle(p, 4.2 + i * 0.58, y, 0.95 + r() * 0.3, 0.35 + r() * 0.55); samovar(p, 9.0, 3.12, 1.0); for (let i = 0; i < 6; i++) cup(p, 4.4 + i * 0.6, 3.14); }, { id: 'mwall' })];
    f.push(put(-3.2, [-2.2, 4.4, 4.4, 8.0], p => hangingLamp(p, 0, 6.8, 12.2), { id: 'mlamp', self: 0.6, spot: '#ffc766', spotK: 0.8 }));
    f.push(put(-2.5, [-1.6, 0, 5.6, 3.8], p => { table(p, 1.0, 0, 3.8, 1.72, { tone: 0.9 }); bottle(p, 2.2, 1.78, 1.25, 0.25); bottle(p, 2.65, 1.78, 1.1, 0.5); for (const x of [1.75, 0.3]) p.piece(poly([[x - 0.16, 2.26], [x + 0.16, 2.26], [x + 0.11, 1.8], [x - 0.11, 1.8]]), { tone: 0.95, dir: 90, edge: 0.05 }); }, { id: 'mtable' }));
    f.push(put(-2.44, [0.3, 1.6, 1.6, 0.9], p => { p.piece(poly([[0.56, 1.8], [1.5, 1.8], [1.36, 2.1], [0.5, 2.1]]), { tone: 1, dir: 0, edge: 0.05 }); for (const y of [1.87, 1.95, 2.03]) p.line(open([[0.62, y], [0.9, y + 0.02], [1.1, y - 0.01], [1.36, y + 0.01]]), 0.03); }, { id: 'mpaper', self: 0.35 }));
    f.push(put(-2.9, [-3.0, 0, 2.4, 3.2], p => chair(p, -1.8, 0, 1.12), { id: 'mchair' }));
    /* what he writes: "I give you my word of honor I shall go to my father and break his skull and take the money from under the pillow" */
    f.push(put(-3.4, [-0.6, 5.0, 5.4, 6.8], p => { for (const x of [0.4, 4.0]) p.line(open([[x, 8.6], [x + (x < 2 ? 0.2 : -0.2), 11.8]]), 0.05, 0.9, 90); p.piece(rect(-0.2, 5.2, 4.8, 3.4), { tone: 0.1, dir: 0, edge: 0.05 }); p.line(rect(-0.1, 5.3, 4.6, 3.2), 0.08, 1, 0);
      p.piece(rect(0.2, 5.6, 4.0, 0.34), { tone: 0.7, dir: 0, edge: 0.04 }); p.piece(blob([[1.5, 5.96, 1], [1.7, 6.5], [2.6, 6.8], [3.6, 6.5], [4.1, 5.96, 1]]), { tone: 0.9, dir: 80, puff: 0.3, edge: 0.05 }); pillow(p, 0.3, 5.9, 1.4, 0.62); // an old man asleep, the envelope under his pillow
      p.piece(oval(1.1, 6.72, 0.36, 0.3), { tone: 1, dir: 10, puff: 0.14, edge: 0.05 }); p.piece(blob([[1.34, 6.72], [1.66, 6.62], [1.36, 6.56]]), { tone: 1, dir: 0, edge: 0.04 }); p.piece(blob([[0.72, 6.7], [0.7, 6.96], [1.0, 7.06], [1.16, 6.96]]), { tone: 0.3, dir: 0, edge: 0.04 });
      p.piece(poly([[2.2, 8.3], [2.5, 8.42], [3.3, 7.5], [3.0, 7.3]]), { tone: 0.8, dir: 130, puff: 0.08, edge: 0.05 }); p.piece(blob([[2.86, 7.44], [3.1, 7.7], [3.4, 7.56], [3.36, 7.2], [3.06, 7.14]]), { tone: 1, dir: 20, puff: 0.1, edge: 0.05 }); p.piece(blob([[3.3, 7.7], [4.5, 8.5, 1], [4.5, 7.7, 1], [3.5, 7.2]]), { tone: 0.55, dir: 40, puff: 0.14, edge: 0.05 }); // an arm raised over him
    }, { id: 'mcard', self: 0.24, shift: 0.9 }), put(-3.38, [-0.2, 5.4, 1.8, 0.7], p => { p.piece(rect(0.1, 5.62, 0.86, 0.36), { tone: 1, dir: 0, edge: 0.05 }); p.line(open([[0.1, 5.8], [0.96, 5.8]]), 0.08, 0.5, 0); }, { id: 'mmoney', self: 0.5, spot: '#e88aa6', shift: 0.9 }));
    f.push(frontFloor('mfloor', 87, 0.42));
    return f;
  }
  FRONT.metropolis = ['mwall', 'mlamp', 'mtable', 'mpaper', 'mchair', 'mcard', 'mmoney'];
  function letterroom() { return { flats: [...nightRoom(), ...metropolisFront()], floor: FL.wood(51, 0.7) }; }

  /* ---------- XI.1-2: the day before the trial: Grushenka's parlour by daylight, and Madame Khokhlakova's boudoir ---------- */
  const pinned = (x, y, w, h, id, draw, z = -3.42) => put(z, [x - 0.2, y - 0.2, w + 0.4, 7], p => { for (const u of [0.2, 0.8]) p.line(open([[x + w * u, y + h], [x + w * u, y + 6.6]]), 0.035, 0.9, 90); p.piece(rect(x - 0.06, y - 0.06, w + 0.12, h + 0.12), { tone: 1, dir: 0, puff: 0.03, edge: 0.06 }); draw(p, x, y, w, h); }, { id, self: 0.24 }); // a small picture let down on strings: something told, not seen
  function dayParlour() {
    const f = parlourFront({ wet: true }).filter(q => !['ptable', 'pflame', 'pwine', 'pnote', 'pglass', 'pshards'].includes(q.id)).map(q => (q.id === 'pchair' ? { ...q, shift: 1.9 } : q));
    f.push(put(-3.94, [-1.2, 2.6, 3.8, 5.0], p => { p.piece(rect(-1.2, 2.6, 3.8, 5.0), { tone: 0.8, dir: 0 }); p.piece(rect(-1.2, 2.6, 3.8, 1.3), { tone: 0.4, dir: 0, edge: 0.04 }); p.piece(poly([[-0.4, 3.9], [1.9, 3.9], [1.5, 4.6], [0, 4.6]]), { tone: 0.95, dir: 0, edge: 0.05 }); }, { id: 'pday', self: 0.3 }));
    f.push(put(-2.86, [-8.0, 0.6, 7.4, 2.6], p => { cover(p, -5.0, -2.5, 1.02, 0.52, 0.95, seeded(8)); pillow(p, -7.3, 1.1, 1.8, 1.0); pillow(p, -7.2, 1.7, 1.6, 0.9); }, { id: 'pquilt' })); // "A bed had been made up on the leather sofa"
    f.push(put(-2.5, [-1.2, 0, 3.6, 2.4], p => table(p, 0.6, 0, 2.4, 1.8, { tone: 0.9 }), { id: 'ptea' }));
    f.push(put(-2.46, [-1.0, 1.5, 3.2, 1.0], p => { for (const [x, y, a, b] of [[-0.3, 1.88, 0.1, 1], [0.05, 1.9, -0.12, 0], [0.9, 1.88, 0.06, 1], [1.25, 1.9, -0.1, 1], [0.5, 1.9, 0.3, 0]]) { p.piece(poly([[x - 0.2, y - 0.05], [x + 0.2, y - 0.05 + a * 0.2], [x + 0.24, y + 0.16 + a * 0.2], [x - 0.14, y + 0.16]]), { tone: 1, dir: 0, edge: 0.05 }); if (b) p.cut(oval(x + 0.04, y + 0.06, 0.05, 0.04), { tone: 0 }); } }, { id: 'pfools', self: 0.2 })); // "a pack of cards dealt for a game of 'fools'"
    f.push(put(-2.44, [-1.0, 1.5, 3.4, 1.6], p => { cup(p, 1.35, 1.84, 1.2); p.line(open([[1.3, 2.34], [1.36, 2.5], [1.28, 2.66]]), 0.04, 0.9, 90); p.piece(oval(0.4, 1.9, 0.72, 0.13), { tone: 1, dir: 0, edge: 0.05 }); for (const [x, y] of [[-0.02, 1.96], [0.36, 1.98], [0.76, 1.96], [0.16, 2.2], [0.56, 2.2]]) p.piece(blob([[x - 0.22, y, 1], [x - 0.18, y + 0.18], [x, y + 0.27], [x + 0.18, y + 0.18], [x + 0.22, y, 1]]), { tone: 0.8, dir: 20, puff: 0.1, edge: 0.05 }); }, { id: 'ppies' })); // "little pies, and mind they are hot"
    for (const [id, x] of [['pcardA', -0.5], ['pcardB', 0.4], ['pcardC', 1.4]]) f.push(put(-1.7, [x - 0.4, -0.3, 0.8, 0.8], p => { p.piece(poly([[x - 0.18, 0], [x + 0.2, 0.04], [x + 0.16, 0.5], [x - 0.22, 0.46]]), { tone: 1, dir: 0, edge: 0.05 }); p.cut(oval(x, 0.25, 0.09), { tone: 0 }); }, { id, self: 0.2 }));
    f.push(pinned(3.0, 5.7, 2.9, 2.3, 'ptoldA', (p, x, y, w, h) => { // "He flung one of them on the floor and stamped on it."
      p.piece(rect(x, y, w, h), { tone: 0.16, dir: 0, edge: 0.04 }); p.piece(rect(x, y, w, 0.42), { tone: 0.7, dir: 0, edge: 0.04 }); p.piece(blob([[x + 0.7, y + h, 1], [x + 0.62, y + 1.2], [x + 0.6, y + 0.72, 1], [x + 1.95, y + 0.62, 1], [x + 1.9, y + 0.92], [x + 1.36, y + 1.12], [x + 1.4, y + h, 1]]), { tone: 0.5, dir: 86, puff: 0.2, edge: 0.06 }); p.piece(rect(x + 0.58, y + 0.52, 1.4, 0.14), { tone: 0.95, dir: 0, edge: 0.04 });
      p.piece(blob([[x + 0.9, y + 0.3], [x + 1.0, y + 0.5], [x + 1.7, y + 0.52], [x + 2.2, y + 0.36], [x + 1.9, y + 0.24], [x + 1.2, y + 0.2]]), { tone: 1, dir: 10, puff: 0.08, edge: 0.05 }); for (const [a, b] of [[2.3, 0.7], [2.5, 0.36], [0.5, 0.6], [0.34, 0.3], [2.2, 1.0]]) p.piece(oval(x + a, y + b, 0.08, 0.06), { tone: 1, edge: 0.03 });
    }), pinned(3.0, 5.7, 2.9, 2.3, 'ptoldB', (p, x, y, w, h) => { // "He came secretly."
      p.piece(rect(x, y, w, h), { tone: 0.3, dir: 0, edge: 0.04 }); for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) p.line(rect(x + 0.08 + i * 0.46 + (j % 2) * 0.18, y + 0.08 + j * 0.37, 0.42, 0.32), 0.03); p.piece(blob([[x + 1.6, y, 1], [x + 1.6, y + 1.5], [x + 2.1, y + 1.95], [x + 2.6, y + 1.5], [x + 2.6, y, 1]]), { tone: 0.02, edge: 0.05 }); for (const a of [1.78, 1.98, 2.2, 2.42]) p.piece(rect(x + a - 0.04, y, 0.08, 1.7), { tone: 1, dir: 90 });
      p.piece(blob([[x + 0.5, y, 1], [x + 0.46, y + 1.0], [x + 0.62, y + 1.4], [x + 1.02, y + 1.44], [x + 1.2, y + 1.0], [x + 1.24, y, 1]]), { tone: 0.9, dir: 84, puff: 0.18, edge: 0.06 }); p.piece(oval(x + 0.86, y + 1.62, 0.22, 0.25), { tone: 1, dir: 0, edge: 0.05 }); p.piece(rect(x + 0.5, y + 1.74, 0.74, 0.08), { tone: 0.04, edge: 0.03 }); p.piece(rect(x + 0.64, y + 1.8, 0.46, 0.3), { tone: 0.04, edge: 0.03 }); // a man with his collar up, at the prison gate
    }));
    return f;
  }
  FRONT.dayParlour = ['pwall', 'pdark', 'pcurL', 'pcurR', 'psofa', 'pchair', 'pday', 'pquilt', 'ptea'];
  function boudoirFront() {
    const f = [put(-3.6, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.84, motif: 'flower', dado: 1.1, step: 1.15, r: seeded(8) }); window_(p, -2.6, 3.0, 2.3, 3.8, { night: false, panes: [2, 3], drapes: 1 }); mirror(p, 3.4, 3.6, 1.7, 2.7); picture(p, 1.4, 4.8, 1.2, 1.5, 0); wayIn(p); wayIn(p, -9.4, 2.1, 5.2); }, { id: 'owall' }), dark('odark', 5.6, 4.0), dark('odarkL', -10.2, 3.6)];
    f.push(put(-2.95, [-6.6, 0, 7.6, 4.0], p => { // the couch
      for (const x of [-5.7, -0.2]) p.piece(blob([[x - 0.12, 0, 1], [x + 0.1, 0.3], [x - 0.1, 0.62, 1], [x + 0.34, 0.62, 1], [x + 0.26, 0.3], [x + 0.36, 0, 1]]), { tone: 1, dir: 90, edge: 0.05 }); p.piece(blob([[-6.2, 0.6, 1], [-6.35, 2.0], [-6.1, 3.2], [-5.5, 3.4], [-5.0, 2.7], [-4.4, 1.9], [-3.0, 1.5], [-2.4, 1.0, 1]]), { tone: 0.62, dir: 70, puff: 0.36, edge: 0.06 }); p.piece(blob([[-6.2, 0.55, 1], [-6.2, 1.1], [-3.0, 1.24], [0.4, 1.1], [0.5, 0.8], [0.4, 0.55, 1]]), { tone: 0.75, dir: 0, puff: 0.3, edge: 0.06 }); pillow(p, -6.0, 1.6, 1.4, 1.3);
    }, { id: 'ocouch' }));
    f.push(put(-2.7, [-2.6, 0.8, 2.4, 1.6], p => { pillow(p, -2.3, 1.06, 1.7, 0.46); pillow(p, -2.2, 1.46, 1.5, 0.42); }, { id: 'ocushion' })); // for the swollen foot
    f.push(put(-2.9, [1.2, 0, 3.0, 3.4], p => armchair(p, 2.7, 0, 0.98, -1, 0.7), { id: 'ochair' }));
    f.push(put(-3.2, [-8.4, 0, 2.0, 3.4], p => { table(p, -7.2, 0, 1.2, 1.8, { tone: 1 }); bottle(p, -7.5, 1.88, 0.8, 0.4); cup(p, -7.0, 1.88, 1.0); }, { id: 'otable' }));
    f.push(frontFloor('ofloor', 7, 0.8));
    return f;
  }
  FRONT.boudoir = ['owall', 'odark', 'odarkL', 'ocouch', 'ocushion', 'ochair', 'otable'];
  const nothing = () => put(-6, FULL, p => p.piece(rect(-13, 0, 26, 12.4), { tone: 0.05, dir: 0 }));
  function twovisits() { return { flats: [nothing(), ...dayParlour(), ...boudoirFront()], floor: FL.wood(71, 0.42) }; }

  /* ---------- XI.3: Lise's room by the last daylight, with what she tells: a house on fire, the compote, Ivan, and the devils of her dream ---------- */
  function demonroom() {
    const s = KT.SETS.liseroom({ night: false }), f = s.flats;
    f.push(put(-4.9, [-1.2, 1.8, 2.2, 1.0], p => { p.piece(blob([[-0.72, 2.12, 1], [-0.6, 2.26], [0.42, 2.26], [0.56, 2.12, 1]]), { tone: 0.5, dir: 0, puff: 0.08, edge: 0.05 }); p.piece(blob([[-0.44, 2.22, 1], [-0.42, 2.5], [-0.1, 2.6], [0.22, 2.5], [0.26, 2.22, 1]]), { tone: 0.42, dir: 80, puff: 0.14, edge: 0.05 }); }, { id: 'lhat' }));
    f.push(pinned(-2.2, 6.0, 3.3, 2.3, 'lfire', (p, x, y, w, h) => { // "I keep wanting to set fire to the house."
      p.piece(rect(x, y, w, h), { tone: 0.05, dir: 0, edge: 0.04 }); p.piece(rect(x + 0.95, y + 0.1, 1.5, 1.0), { tone: 0.5, dir: 0, edge: 0.05 }); p.piece(poly([[x + 0.8, y + 1.1], [x + 2.6, y + 1.1], [x + 1.7, y + 1.7]]), { tone: 0.3, dir: 90, edge: 0.05 }); for (const a of [1.12, 1.62, 2.1]) p.piece(rect(x + a, y + 0.42, 0.24, 0.36), { tone: 1, dir: 90, edge: 0.03 });
    }, -3.9), put(-3.86, [-2.2, 6.0, 3.3, 2.3], p => { for (const [x, y, k] of [[-1.1, 7.0, 0.5], [-0.75, 7.5, 0.62], [-0.45, 7.7, 0.8], [-0.1, 7.5, 0.66], [0.3, 7.0, 0.5], [-0.95, 6.5, 0.36], [0.1, 6.5, 0.4]]) p.piece(blob([[x - 0.26 * k, y - 0.1, 1], [x - 0.32 * k, y + 0.3 * k], [x - 0.06, y + 0.95 * k, 1], [x + 0.1 * k, y + 0.5 * k], [x + 0.3 * k, y + 0.62 * k, 1], [x + 0.28 * k, y - 0.1, 1]]), { tone: 1, dir: 90, edge: 0.04 }); }, { id: 'lflame', self: 0.9, spot: '#ff9d45', spotK: 0.9 }));
    f.push(pinned(-2.2, 6.0, 3.3, 2.3, 'lcompote', (p, x, y, w, h) => { // "eating pineapple compote"
      p.piece(rect(x, y, w, h), { tone: 0.16, dir: 0, edge: 0.04 }); p.piece(rect(x, y, w, 0.4), { tone: 0.8, dir: 0, edge: 0.04 }); p.piece(blob([[x + 1.0, y + 1.25, 1], [x + 1.12, y + 0.82], [x + 1.65, y + 0.68], [x + 2.18, y + 0.82], [x + 2.3, y + 1.25, 1]]), { tone: 0.95, dir: 0, puff: 0.12, edge: 0.05 }); p.piece(rect(x + 1.6, y + 0.4, 0.12, 0.3), { tone: 1, edge: 0.04 }); p.piece(oval(x + 1.66, y + 0.38, 0.4, 0.07), { tone: 1, edge: 0.04 });
      for (const [a, b] of [[1.3, 1.34], [1.66, 1.42], [2.02, 1.34], [1.48, 1.56], [1.84, 1.58]]) { p.piece(oval(x + a, y + b, 0.2, 0.13), { tone: 1, dir: 0, edge: 0.05 }); p.cut(oval(x + a, y + b, 0.06, 0.04), { tone: 0.1 }); } p.line(open([[x + 2.1, y + 1.4], [x + 2.75, y + 2.05]]), 0.08, 1); p.piece(oval(x + 2.8, y + 2.1, 0.13, 0.09), { tone: 1, edge: 0.04 });
    }, -3.9));
    f.push(pinned(-2.2, 6.0, 3.3, 2.3, 'livan', (p, x, y, w, h) => { // "He answered, laughed, got up and went away."
      p.piece(rect(x, y, w, h), { tone: 0.85, dir: 0, edge: 0.04 }); p.piece(rect(x + 1.7, y, 1.1, 2.05), { tone: 0.03, dir: 90, edge: 0.05 }); p.piece(rect(x + 1.56, y, 0.16, 2.2), { tone: 1, dir: 90, edge: 0.04 }); p.piece(rect(x + 2.8, y, 0.16, 2.2), { tone: 1, dir: 90, edge: 0.04 });
      p.piece(blob([[x + 0.86, y, 1], [x + 0.78, y + 0.8], [x + 0.82, y + 1.36], [x + 1.24, y + 1.46], [x + 1.5, y + 1.2], [x + 1.46, y + 0.6], [x + 1.62, y, 1]]), { tone: 0.24, dir: 84, puff: 0.18, edge: 0.06 }); p.piece(blob([[x + 1.0, y + 1.5], [x + 0.96, y + 1.82], [x + 1.2, y + 1.98], [x + 1.44, y + 1.8], [x + 1.4, y + 1.52]]), { tone: 1, dir: 0, edge: 0.05 }); p.piece(blob([[x + 0.92, y + 1.72], [x + 0.98, y + 2.02], [x + 1.28, y + 2.06], [x + 1.46, y + 1.9], [x + 1.14, y + 1.86]]), { tone: 0.2, dir: 40, edge: 0.03 });
      p.line(open([[x + 1.02, y + 1.6], [x + 0.92, y + 1.66], [x + 0.98, y + 1.74]]), 0.05); for (const [a, b] of [[0.7, 1.95], [0.55, 1.7], [0.62, 1.42]]) p.line(open([[x + a, y + b], [x + a - 0.24, y + b + (b - 1.7) * 0.5]]), 0.05);
    }, -3.9));
    for (const [id, k, m, z] of [['ldevA', 1.05, 1, -3.7], ['ldevB', 0.8, 1, -5.6], ['ldevC', 0.9, -1, -4.4], ['ldevD', 1.15, -1, -3.8], ['ldevE', 0.75, -1, -5.6], ['ldevF', 0.85, 1, -3.5], ['ldevG', 1.0, -1, -4.2]]) f.push(put(z, [-2.2, 0, 4.4, 3.4], p => imp(p, 0, 0, k, m), { id, self: 0.3 }));
    f.push(put(-3.55, [-5.1, 1.6, 1.0, 2.2], p => { candlestick(p, -4.6, 1.7, 0.9); }, { id: 'lcandle' }), { ...flames([[-4.6, 2.66, 0.9]], -3.5), id: 'lcflame' });
    return s;
  }
  const DEMONS = { ldevA: [-7.0, 0], ldevB: [-5.0, 3.2], ldevC: [-0.7, 0], ldevD: [2.3, 0], ldevE: [-1.1, 3.2], ldevF: [-5.0, 0], ldevG: [3.9, 0] };
  /* where the devils of the dream are: [second, how far in]; 0 = away, 1 = close to her */
  KT.demons = (...keys) => Object.fromEntries(Object.entries(DEMONS).map(([id, [x, y]], i) => [id, keys.map(([t, k], n) => { const late = n ? 0.1 * (i % 3) : 0, side = x < -3 ? -1 : 1; return [t + late, k <= 0 ? { x: x + side * 1.5, y: -12 } : { x: x + side * 1.5 * (1 - k), y: y + (k > 0.9 ? 0.2 : 0), r: side * (k > 0.9 ? 0.16 : -0.08) }]; })]));

  /* ---------- XI.4: the prison gate at dusk, the room for visitors, and the mine that Dmitri imagines beneath it ---------- */
  function gateFront() {
    const f = [{ ...skyFlat('dusk', { seed: 61 }), z: -3.97, id: 'jsky' }, dark('jdark', 0.9, 3.4, 5.8, -3.94)];
    f.push(put(-3.6, FULL, p => { const r = seeded(63);
      p.piece(rect(-13, 0, 26, 9.4), { tone: 0.42, dir: 0 }); for (let j = 0; j < 17; j++) for (let i = 0; i < 24; i++) if (r() > 0.16) p.piece(rect(-13 + i * 1.12 + (j % 2) * 0.56, 0.1 + j * 0.55, 1.06, 0.5), { tone: 0.36 + r() * 0.2, dir: (r() - 0.5) * 8, puff: 0.07, edge: 0.04 }); p.piece(rect(-13, 9.3, 26, 0.36), { tone: 0.95, dir: 0, puff: 0.1, edge: 0.06 });
      for (const [x, lit] of [[-10.4, 0], [-7.0, 1], [-3.6, 0], [5.4, 1], [8.8, 0]]) { p.piece(rect(x - 0.2, 5.8, 2.0, 2.3), { tone: 0.9, dir: 90, puff: 0.1, edge: 0.06 }); p.piece(rect(x, 6.0, 1.6, 1.9), { tone: lit ? 1 : 0.05, dir: 90, edge: 0.04 }); for (let i = 1; i < 4; i++) p.piece(rect(x + i * 0.4 - 0.05, 6.0, 0.1, 1.9), { tone: lit ? 0.04 : 0.7, edge: 0.02 }); p.piece(rect(x, 6.9, 1.6, 0.1), { tone: lit ? 0.04 : 0.7, edge: 0.02 }); }
      p.piece(blob([[0.7, 0, 1], [0.7, 5.2, 1], [1.4, 6.3], [2.5, 6.7], [3.6, 6.3], [4.3, 5.2, 1], [4.3, 0, 1]]), { tone: 0.88, dir: 90, puff: 0.14, edge: 0.07 }); p.piece(blob([[1.2, 5.2, 1], [1.7, 5.9], [2.5, 6.2], [3.3, 5.9], [3.8, 5.2, 1]]), { tone: 0.3, dir: 90, edge: 0.05 }); p.hole(rect(1.2, 0, 2.6, 5.2));
    }, { id: 'jwall' }));
    f.push(put(-3.56, [1.2, 0, 2.6, 5.2], p => { boards(p, 1.2, 0, 2.6, 5.2, { n: 6, vertical: true, dir: 90, tone: 0.5, r: seeded(4) }); for (const y of [0.6, 2.6, 4.5]) { p.piece(rect(1.25, y, 2.5, 0.24), { tone: 0.95, dir: 0, puff: 0.06, edge: 0.05 }); for (let i = 0; i < 6; i++) p.piece(oval(1.45 + i * 0.42, y + 0.12, 0.06), { tone: 0.3, edge: 0.02 }); } p.piece(rect(2.9, 3.3, 0.6, 0.7), { tone: 0.03, edge: 0.06 }); }, { id: 'jdoor', hinge: 3.8 }));
    f.push(put(-3.4, [-1.1, 5.4, 1.8, 2.2], p => { p.line(open([[0.6, 7.0], [-0.5, 7.0], [-0.5, 6.7]]), 0.1, 0.95, 0); }, { id: 'jarm' }), put(-3.38, [-1.1, 5.5, 1.2, 1.4], p => p.piece(blob([[-0.58, 6.7], [-0.72, 6.3], [-0.9, 5.95, 1], [-0.1, 5.95, 1], [-0.28, 6.3], [-0.42, 6.7]]), { tone: 0.95, dir: 90, puff: 0.14, edge: 0.05 }), { id: 'jbell' }), put(-3.39, [-0.7, 2.6, 0.4, 3.5], p => { p.line(open([[-0.5, 6.0], [-0.5, 3.0]]), 0.06, 0.95, 90); p.piece(oval(-0.5, 2.92, 0.12), { tone: 1, puff: 0.06, edge: 0.04 }); }, { id: 'jcord' }));
    f.push(put(-3.3, [4.4, 5.4, 1.8, 2.2], p => { p.line(open([[4.5, 7.2], [5.3, 7.2], [5.3, 6.9]]), 0.1, 0.95, 0); p.piece(poly([[4.9, 6.8], [5.7, 6.8], [5.55, 5.8], [5.05, 5.8]]), { tone: 0.5, dir: 90, edge: 0.05 }); p.piece(poly([[4.8, 6.8], [5.8, 6.8], [5.3, 7.2]]), { tone: 0.95, dir: 0, edge: 0.05 }); }, { id: 'jlamp' }), { ...flames([[5.3, 5.98, 1.1]], -3.26), id: 'jflame' });
    f.push(put(-3.44, [-7.9, 0, 3.4, 7.2], p => { p.piece(poly([[-7.7, 5.6], [-4.7, 5.6], [-6.2, 7.0]]), { tone: 0.95, dir: 0, puff: 0.12, edge: 0.06 }); p.piece(rect(-7.5, 0, 2.6, 5.7), { tone: 0.95, dir: 90, edge: 0.06 }); for (let i = 0; i < 5; i++) p.piece(poly([[-7.5, 0.2 + i * 1.15], [-4.9, 0.8 + i * 1.15], [-4.9, 1.35 + i * 1.15], [-7.5, 0.75 + i * 1.15]].map(([x, y]) => [x, Math.min(5.7, y)])), { tone: 0.12, dir: 0 }); p.piece(rect(-7.1, 0, 1.8, 5.1), { tone: 0.03, dir: 90, edge: 0.05 }); }, { id: 'jbox' })); // the sentry's box
    f.push(earth('jfloor', 65, 0.42, -3.7));
    return f;
  }
  FRONT.gate = ['jsky', 'jdark', 'jwall', 'jdoor', 'jarm', 'jbell', 'jcord', 'jlamp', 'jflame', 'jbox'];
  function mine() {
    const f = [put(-9.4, [-13, 0, 26, 7], p => p.piece(rect(-13, 0, 26, 7), { tone: 0.08, dir: 30 }))];
    f.push(put(-8.2, [-11, 0, 22, 5], p => { const r = seeded(17); for (let i = 0; i < 100; i++) { const x = -11 + r() * 22, y = r() * 4.6, s = 0.5 + r() * 0.8; p.piece(blob([[x - s, y, 1], [x - s * 0.4, y + s * 0.5, 1], [x + s * 0.6, y + s * 0.4, 1], [x + s, y - s * 0.1, 1], [x + s * 0.1, y - s * 0.4, 1]]), { tone: 0.2 + r() * 0.34, dir: r() * 180, puff: 0.14, edge: 0.05 }); } }));
    f.push(put(-6.4, [-10, 0, 20, 5], p => { for (const x of [-7.6, -3.4, 2.6, 7.2]) { p.piece(rect(x, 0, 0.42, 4.1), { tone: 0.85, dir: 90, puff: 0.18, edge: 0.07 }); p.piece(rect(x - 0.6, 3.95, 1.6, 0.36), { tone: 0.95, dir: 0, puff: 0.12, edge: 0.06 }); } }));
    f.push(put(-4.9, [-13, -0.6, 26, 7], p => { const r = seeded(29); p.piece(rect(-13, -0.6, 26, 7), { tone: 0.2, dir: 0 }); // the earth, cut through
      for (let i = 0; i < 130; i++) { const x = -13 + r() * 26, y = -0.4 + r() * 6.6, s = 0.45 + r() * 0.75; p.piece(blob([[x - s, y + r() * 0.2, 1], [x - s * 0.4, y + s * 0.55, 1], [x + s * 0.5, y + s * 0.5, 1], [x + s, y, 1], [x + s * 0.3, y - s * 0.45, 1], [x - s * 0.6, y - s * 0.4, 1]]), { tone: 0.24 + r() * 0.24, dir: r() * 180, puff: 0.16, edge: 0.06 }); }
      p.hole(blob([[-9.0, -0.8, 1], [-9.2, 1.4], [-8.2, 3.0], [-6.0, 3.6], [-3.0, 3.95], [0, 3.8], [3.4, 3.98], [6.4, 3.6], [8.4, 2.9], [9.2, 1.2], [9.0, -0.8, 1]])); }));
    f.push(put(-4.7, [-7, 0, 14, 1.2], p => { for (let i = 0; i < 62; i++) { const x = -6.2 + i * 0.2, y = 0.42 + Math.abs(Math.sin((x + 6.2) * 0.78)) * -0.3; p.line(oval(x, y + 0.06, i % 2 ? 0.13 : 0.06, i % 2 ? 0.07 : 0.05), 0.04, 1); } }, { id: 'mchain', self: 0.2 })); // "Oh, yes, we shall be in chains"
    f.push(put(-3.74, [-12, -0.2, 24, 1.4], p => { const r = seeded(31); for (let i = 0; i < 60; i++) { const s = i % 2 ? 1 : -1, x = s * (5.2 + r() * 6), y = r() * 0.1, w = 0.3 + r() * 0.4; p.piece(blob([[x - w, y, 1], [x - w * 0.5, y + w * 0.8, 1], [x + w * 0.6, y + w * 0.7, 1], [x + w, y, 1]]), { tone: 0.3 + r() * 0.4, dir: r() * 180, puff: 0.12, edge: 0.06 }); } }, { id: 'mstones' })); // away while the prison stands in front: one would see them through its door
    return f;
  }
  function prisonvisit() {
    const f = [...mine(), ...gateFront(), ...prisonFront()];
    f.push(put(-3.0, [0.8, 0, 1.6, 2.4], p => { p.piece(blob([[1.75, 0.02, 1], [1.62, 0.5], [1.26, 1.62, 1], [1.12, 1.68], [1.2, 1.44], [1.44, 0.44]]), { tone: 0.16, dir: 80, puff: 0.08, edge: 0.05 }); p.line(open([[1.16, 1.64], [1.06, 1.9], [1.2, 2.04], [1.34, 1.94]]), 0.08, 0.9, 80); }, { id: 'zumb' })); // Rakitin's umbrella
    f.push(put(-3.92, [-5.6, 4.6, 1.8, 3.2], p => { p.piece(oval(-4.8, 6.0, 0.62, 0.7), { tone: 1, dir: 90 }); p.cut(oval(-4.8, 6.0, 0.26, 0.32), { tone: 0.5 }); }, { id: 'zlant', self: 1, spot: '#ffc766' })); // "There's the superintendent shouting in the yard."
    f.push(put(-3.46, [-5, -0.2, 10, 4.6], p => { for (let i = 0; i < 11; i++) { const a = 2.62 - i * 0.21; p.piece(poly([[Math.cos(a) * 0.5, 0.05 + Math.sin(a) * 0.3], [Math.cos(a) * 4.4 - 0.14, 0.1 + Math.sin(a) * 3.9], [Math.cos(a) * 4.4 + 0.14, 0.1 + Math.sin(a) * 3.9]]), { tone: 1, dir: a * 57 }); } }, { self: 0.8, spot: '#ffd98a', spotK: 0.7, id: 'zhymn' })); // the hymn rises through the floor
    f.push(pinned(2.6, 6.0, 3.6, 2.4, 'zship', (p, x, y, w, h) => { // Ivan's plan: escape, and America
      p.piece(rect(x, y, w, h), { tone: 0.9, dir: 0, edge: 0.04 }); p.piece(rect(x, y, w, 0.7), { tone: 0.3, dir: 0 }); for (let i = 0; i < 5; i++) p.line(open([[x + 0.1 + i * 0.72, y + 0.42], [x + 0.36 + i * 0.72, y + 0.54], [x + 0.66 + i * 0.72, y + 0.42]]), 0.05, 1);
      p.piece(poly([[x + 0.5, y + 1.0], [x + 3.1, y + 1.0], [x + 2.8, y + 0.52], [x + 0.8, y + 0.52]]), { tone: 0.12, dir: 0, edge: 0.05 }); p.piece(rect(x + 1.0, y + 1.0, 1.5, 0.22), { tone: 0.95, dir: 0, edge: 0.04 }); p.piece(rect(x + 1.6, y + 1.2, 0.3, 0.66), { tone: 0.2, dir: 90, edge: 0.04 }); for (const [a, b, k] of [[1.6, 1.98, 0.16], [1.28, 2.1, 0.2], [0.86, 2.14, 0.22]]) p.piece(oval(x + a, y + b, k, k * 0.7), { tone: 0.5, puff: 0.06, edge: 0.04 }); for (const a of [2.66, 2.88]) { p.piece(oval(x + a, y + 1.38, 0.07), { tone: 0.1 }); p.piece(poly([[x + a - 0.08, y + 1.0], [x + a + 0.08, y + 1.0], [x + a + 0.04, y + 1.32], [x + a - 0.04, y + 1.32]]), { tone: 0.1, edge: 0.02 }); }
    }));
    return { flats: f, floor: FL.road(33) };
  }

  /* ---------- XI.5: the stairs of Katerina's house, "dimly lighted by a Chinese lantern", her room, and the street with its lamp-posts ---------- */
  function stairsFront() {
    const f = [put(-3.98, [6.0, 3.4, 3.4, 6.2], p => p.piece(rect(6.0, 3.4, 3.4, 6.2), { tone: 0.95, dir: 90 }), { id: 'hdark', self: 0.5, spot: '#ffd9a0', spotK: 0.5 })], U = x => Math.max(0, Math.min(4, (x + 2.2) * 0.5556));
    f.push(put(-3.6, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.5, motif: 'stripe', dado: 0, step: 0.9, r: seeded(67) }); picture(p, -6.8, 4.6, 1.7, 2.1, 2); picture(p, 2.4, 7.6, 1.3, 1.6, 0);
      p.piece(rect(6.3, 4.0, 2.6, 5.2), { tone: 0.95, dir: 90, puff: 0.1, edge: 0.06 }); p.hole(rect(6.6, 4.0, 2.0, 4.9)); }, { id: 'hwall' }));
    f.push(put(-3.56, [6.6, 4.0, 2.0, 4.9], p => door(p, 6.6, 4.0, 2.0, 4.9, { tone: 0.7 }), { id: 'hdoor', hinge: 8.6 }));
    f.push(put(-3.5, [-2.6, 0, 16, 4.4], p => { // the stairs, and the landing
      const pts = [[-2.2, 0]]; for (let i = 0; i < 10; i++) pts.push([-2.2 + i * 0.72, 0.4 * (i + 1)], [-2.2 + (i + 1) * 0.72, 0.4 * (i + 1)]); p.piece(poly([...pts, [13, 4.0], [13, 0]]), { tone: 0.42, dir: 90, puff: 0.1, edge: 0.07 }); for (let i = 0; i < 10; i++) p.piece(rect(-2.32 + i * 0.72, 0.4 * (i + 1) - 0.12, 0.88, 0.14), { tone: 1, dir: 0, edge: 0.04 }); p.piece(rect(4.9, 3.86, 8.4, 0.18), { tone: 1, dir: 0, edge: 0.05 }); p.piece(rect(6.2, 0.2, 5.6, 3.2), { tone: 0.24, dir: 90, edge: 0.05 });
    }, { id: 'hstairs' }));
    f.push(put(-2.3, [-3.4, -0.2, 16.6, 6], p => { // the banister, nearer to us than the people
      for (let i = 0; i <= 20; i++) { const x = -2.4 + i * 0.37; p.piece(rect(x - 0.05, U(x) - 0.1, 0.1, 1.24), { tone: 0.8, dir: 90, edge: 0.03 }); } for (let i = 0; i < 16; i++) p.piece(rect(5.3 + i * 0.48, 3.9, 0.1, 1.24), { tone: 0.8, dir: 90, edge: 0.03 }); p.piece(poly([[-2.6, 1.02], [5.0, 5.12], [5.0, 5.34], [-2.6, 1.24]]), { tone: 1, dir: 28, puff: 0.05, edge: 0.05 }); p.piece(rect(5.0, 5.1, 8, 0.22), { tone: 1, dir: 0, puff: 0.05, edge: 0.05 }); p.piece(rect(-2.86, 0, 0.34, 1.6), { tone: 0.95, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(oval(-2.69, 1.74, 0.24), { tone: 1, puff: 0.12, edge: 0.05 });
    }, { id: 'hrail' }));
    f.push(put(-3.2, [-1.6, 5.4, 3.2, 7], p => { p.line(open([[0, 12.2], [0, 8.5]]), 0.05, 0.9, 90); for (const y of [6.3, 8.36]) p.piece(rect(-0.42, y, 0.84, 0.18), { tone: 0.3, dir: 0, edge: 0.05 }); p.line(open([[0, 6.3], [0, 5.9]]), 0.05, 0.9, 90); for (const x of [-0.08, 0, 0.08]) p.line(open([[x * 0.5, 5.95], [x * 1.6, 5.5]]), 0.04, 0.95, 90); }, { id: 'hcord' }));
    f.push(put(-3.18, [-1.4, 6.3, 2.8, 2.3], p => { p.piece(blob([[-0.4, 6.44], [-0.98, 6.9], [-1.1, 7.42], [-0.98, 7.94], [-0.4, 8.38], [0.4, 8.38], [0.98, 7.94], [1.1, 7.42], [0.98, 6.9], [0.4, 6.44]]), { tone: 1, dir: 0, edge: 0.05 }); for (const k of [0.34, 0.72]) for (const s of [-1, 1]) p.line(open([[s * 0.4 * k, 6.46], [s * 1.08 * k, 7.42], [s * 0.4 * k, 8.36]]), 0.05); p.piece(blob([[-0.5, 7.1], [-0.2, 7.5], [-0.5, 7.86], [0.1, 7.7], [0.5, 7.92], [0.3, 7.44], [0.5, 7.02], [0, 7.2]]), { tone: 0.1, dir: 0, edge: 0.03 }); }, { id: 'hlamp', self: 0.8, spot: '#ff9d6b', spotK: 0.75 })); // the Chinese lantern
    f.push(frontFloor('hfloor', 47, 0.5));
    return f;
  }
  FRONT.stairs = ['hdark', 'hwall', 'hdoor', 'hstairs', 'hrail', 'hcord', 'hlamp'];
  const lampPost = (id, x) => [put(-3.3, [x - 1.8, 0, 3.6, 9.2], p => { const q = l => l.map(([a, b, k]) => [x + a, b, k]); p.piece(blob(q([[-0.52, 0, 1], [-0.42, 0.45], [-0.17, 0.8], [-0.13, 5.4, 1], [0.13, 5.4, 1], [0.17, 0.8], [0.42, 0.45], [0.52, 0, 1]])), { tone: 0.8, dir: 90, puff: 0.12, edge: 0.06 }); for (const y of [1.4, 4.9]) p.piece(rect(x - 0.28, y, 0.56, 0.2), { tone: 1, dir: 0, puff: 0.06, edge: 0.05 }); p.line(open(q([[-0.75, 4.6], [0.75, 4.6]])), 0.12, 0.95, 0); p.piece(poly(q([[-0.52, 5.4], [0.52, 5.4], [0.8, 6.7], [-0.8, 6.7]])), { tone: 0.95, dir: 90, edge: 0.07 }); for (const s of [-1, 1]) p.line(open(q([[s * 0.17, 5.4], [s * 0.27, 6.7]])), 0.06); p.piece(poly(q([[-1.0, 6.7], [1.0, 6.7], [0.3, 7.24], [0, 7.64], [-0.3, 7.24]])), { tone: 0.75, dir: 0, puff: 0.1, edge: 0.06 }); }, { id, self: 0.1 }), { ...flames([[x, 5.55, 2.2]], -3.26), id: id + 'L' }];
  const scraps = (id, z, sd, n) => put(z, [-1.6, -1.6, 3.2, 3.2], p => { const r = seeded(sd); for (let i = 0; i < n; i++) { const x = (r() - 0.5) * 2.6, y = (r() - 0.5) * 2.6, a = r() * 3, c = Math.cos(a), t = Math.sin(a), w = 0.12 + r() * 0.12; p.piece(poly([[-w, -w * 0.8], [w, -w], [w * 0.8, w], [-w * 0.7, w * 0.7]].map(([u, v]) => [x + u * c - v * t, y + u * t + v * c])), { tone: 1, dir: a * 57, edge: 0.04 }); } }, { id, self: 0.6 });
  /* a long street that slides past two people walking: lamp-posts 17 and 37 units along it, Ivan's gate 59 units along it */
  function longStreet() {
    const f = [{ ...skyFlat('night', { seed: 45, stars: 30 }), z: -3.97, id: 'vsky' }], glow = [[], [], []];
    f.push(put(-3.9, [-13.6, 0, 40, 7.4], p => { const r = seeded(3); for (const [x, w, h, rows] of [[-13, 5, 4.0, 2], [-7.6, 4.6, 5.0, 2], [-2.4, 3.8, 3.4, 1], [2.0, 4.8, 4.6, 2], [7.4, 5, 3.8, 1], [13, 4.6, 4.8, 2], [18, 5.2, 3.6, 1], [24, 2.4, 4.4, 2]]) house(p, x, w, h, { cols: 3, rows, roof: 1.3, tone: 0.24, stone: w < 5, r }); }, { id: 'vfar' }));
    const row = (id, i, x0, x1, seed, draw) => f.push(put(-3.74, [x0, 0, x1 - x0, 10], p => { const r = seeded(seed); draw(p, r); p.piece(rect(x0, 0, x1 - x0, 0.24), { tone: 0.5, dir: 0, puff: 0.08, edge: 0.05 }); }, { id }));
    row('vA', 0, -13.6, 13, 16, (p, r) => { glow[0].push(...house(p, -9.6, 7.0, 5.6, { cols: 3, rows: 2, stone: true, tone: 0.44, roof: 1.6, lit: [3, 4, 5], r })); fence(p, -2.4, 4.8, 2.3, { tone: 0.36, r }); tree(p, 1.6, 7.0, { lean: 0.5, tone: 0.34, r }); glow[0].push(...house(p, 5.0, 6.2, 3.4, { cols: 3, rows: 1, tone: 0.34, roof: 1.5, lit: [1], r })); });
    row('vB', 1, 13, 40, 18, (p, r) => { fence(p, 13, 18.6, 2.2, { tone: 0.34, r }); glow[1].push(...house(p, 18.8, 6.4, 4.8, { cols: 3, rows: 2, stone: true, tone: 0.42, roof: 1.4, lit: [2], r })); fence(p, 25.2, 31.0, 2.5, { tone: 0.36, r }); tree(p, 27.4, 8.0, { lean: -0.6, tone: 0.32, r }); glow[1].push(...house(p, 31.2, 4.4, 3.2, { cols: 2, rows: 1, tone: 0.34, roof: 1.4, lit: [], r })); });
    row('vC', 2, 40, 68, 22, (p, r) => { fence(p, 40, 47.6, 2.3, { tone: 0.34, r }); glow[2].push(...house(p, 47.8, 7.2, 5.8, { cols: 4, rows: 2, stone: true, tone: 0.46, roof: 1.6, lit: [6], r })); // the fine house, the gate, and the lodge behind it
      boards(p, 55.4, 0, 3.0, 4.2, { n: 7, vertical: true, dir: 90, tone: 0.4, r }); for (const x of [55.0, 58.4]) { p.piece(rect(x, 0, 0.5, 5.0), { tone: 0.75, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(rect(x - 0.14, 4.9, 0.78, 0.3), { tone: 1, dir: 0, edge: 0.05 }); } p.piece(rect(56.8, 0, 0.1, 4.2), { tone: 0.04 }); fence(p, 58.9, 61.4, 2.5, { tone: 0.36, r }); glow[2].push(...house(p, 61.4, 5.4, 3.4, { cols: 3, rows: 1, tone: 0.36, roof: 1.4, lit: [], r })); });
    glow.forEach((g, i) => f.push(...glowFlat(g, -3.73).map(q => ({ ...q, id: 'vglow' + 'ABC'[i] }))));
    f.push(...lampPost('vpostA', 17), ...lampPost('vpostB', 37));
    f.push(put(-3.4, [58.4, 2.4, 1.6, 3.0], p => { p.line(open([[58.9, 4.9], [59.5, 4.9], [59.5, 4.6]]), 0.09, 0.95, 0); p.line(open([[59.5, 4.6], [59.5, 3.2]]), 0.05, 0.95, 90); p.piece(oval(59.5, 3.1, 0.13), { tone: 1, puff: 0.06, edge: 0.04 }); p.piece(blob([[59.3, 4.62], [59.18, 4.2, 1], [59.82, 4.2, 1], [59.7, 4.62]]), { tone: 1, dir: 90, puff: 0.08, edge: 0.05 }); }, { id: 'vbell' }));
    f.push(scraps('vbitsA', -2.7, 5, 8), scraps('vbitsB', -2.6, 8, 8), scraps('vbitsC', -2.5, 12, 7), earth('vfloor', 69, 0.34, -3.7));
    return f;
  }
  FRONT.longStreet = ['vsky', 'vfar', 'vA', 'vB', 'vC', 'vglowA', 'vglowB', 'vglowC', 'vpostA', 'vpostAL', 'vpostB', 'vpostBL', 'vbell'];
  function lampstreet() {
    const f = [...nightRoom().map((q, i) => (i === 6 ? { ...q, id: 'kbeam' } : q)), ...stairsFront(), ...longStreet()];
    f.push(pinned(4.4, 6.0, 3.4, 2.4, 'kbow', (p, x, y, w, h) => { // "that I bowed down to the ground for that money!"
      p.piece(rect(x, y, w, h), { tone: 0.86, dir: 0, edge: 0.04 }); p.piece(rect(x, y, w, 0.34), { tone: 0.42, dir: 0, edge: 0.03 }); p.piece(blob([[x + 0.3, y + 0.3, 1], [x + 0.24, y + 0.8], [x + 0.6, y + 1.06], [x + 1.1, y + 0.9], [x + 1.5, y + 0.62], [x + 1.62, y + 0.34], [x + 1.3, y + 0.28, 1]]), { tone: 0.08, dir: 30, puff: 0.12, edge: 0.05 }); p.piece(oval(x + 1.62, y + 0.44, 0.2, 0.17), { tone: 1, dir: 0, edge: 0.04 }); p.piece(blob([[x + 1.46, y + 0.5], [x + 1.56, y + 0.68], [x + 1.8, y + 0.62], [x + 1.7, y + 0.5]]), { tone: 0.1, edge: 0.03 });
      for (const a of [2.42, 2.72]) p.piece(rect(x + a, y + 0.3, 0.2, 0.86), { tone: 0.05, dir: 90, edge: 0.04 }); p.piece(blob([[x + 2.3, y + 1.1, 1], [x + 2.34, y + 1.8], [x + 2.6, y + 1.94], [x + 2.96, y + 1.84], [x + 3.02, y + 1.1, 1]]), { tone: 0.24, dir: 84, puff: 0.14, edge: 0.05 }); p.piece(oval(x + 2.62, y + 2.12, 0.18, 0.2), { tone: 1, dir: 0, edge: 0.04 }); p.piece(rect(x + 2.44, y + 2.22, 0.4, 0.12), { tone: 0.05, edge: 0.03 });
    }, -3.9));
    return { flats: f, floor: FL.wood(51, 0.7) };
  }

  /* ---------- XI.8: the road in the snowstorm; the little house with a light stands at the right ---------- */
  const capped = (p, x, w, h, up) => p.piece(blob([[x - 0.5, h - 0.06, 1], [x - 0.56, h + 0.3], [x + w * 0.08, h + up * 0.66], [x + w * 0.2, h + up * 0.96], [x + w * 0.5, h + up], [x + w * 0.8, h + up * 0.95], [x + w * 0.92, h + up * 0.66], [x + w + 0.56, h + 0.3], [x + w + 0.5, h - 0.06, 1], [x + w * 0.76, h + 0.16], [x + w * 0.5, h + 0.02], [x + w * 0.24, h + 0.18]]), { tone: 0.95, dir: 8, puff: 0.26, edge: 0.05 });
  const snowyRoof = (p, x, w, h, roof) => { const s = w * 0.12 + 0.35, L = u => [x - 0.35 + u * s, h + u * roof], R = u => [x + w + 0.35 - u * s, h + u * roof], a = L(0.24), b = R(0.24); p.piece(blob([[a[0] - 0.1, a[1], 1], [x + w * 0.12 - 0.12, h + roof + 0.12], [x + w * 0.3, h + roof + 0.3], [x + w * 0.7, h + roof + 0.28], [x + w * 0.88 + 0.12, h + roof + 0.12], [b[0] + 0.1, b[1], 1], [x + w * 0.8, h + roof * 0.42], [x + w * 0.62, h + roof * 0.26], [x + w * 0.42, h + roof * 0.46], [x + w * 0.2, h + roof * 0.3]]), { tone: 1, dir: 6, puff: 0.2, edge: 0.05 }); }; // snow lying on a town house's roof
  function snowRoad() {
    const f = [{ ...skyFlat('storm', { seed: 47 }), z: -3.97, id: 'usky' }];
    f.push(put(-3.94, [-13.4, 0, 26.8, 7], p => { const r = seeded(9); for (const [x, w, h] of [[-12.6, 4.4, 2.6], [-6.4, 3.6, 2.2], [-1.0, 3.8, 2.5]]) { house(p, x, w, h, { cols: 2, rows: 1, roof: 1.3, tone: 0.3, r }); capped(p, x, w, h, 1.6); } }, { id: 'ufar' }));
    f.push(put(-3.9, [6.6, 0, 2.5, 5], p => p.piece(rect(6.6, 0, 2.5, 5), { tone: 0.9, dir: 90 }), { id: 'uin', self: 0.55, spot: '#ffc766', spotK: 0.7 }));
    f.push(put(-3.6, [-13.4, 0, 26.8, 10], p => { const r = seeded(14); tree(p, -5.4, 8.4, { lean: 1.6, tone: 0.28, r }); fence(p, -13.4, 3.2, 1.9, { tone: 0.42, r }); p.piece(blob([[-13.4, 1.84, 1], [-9, 2.2], [-4, 2.06], [0, 2.24], [3.2, 1.9, 1]]), { tone: 1, dir: 0, edge: 0.04 });
      logs(p, 3.5, 0, 7.4, 5.3, { size: 0.56, tone: 0.5, r }); capped(p, 3.5, 7.4, 5.2, 2.6); p.piece(rect(4.0, 1.9, 2.3, 2.3), { tone: 0.95, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(rect(4.22, 2.12, 1.86, 1.86), { tone: 0.06 }); wayIn(p, 6.9, 1.9, 4.6);
    }, { id: 'unear' }));
    f.push(put(-3.58, [4.2, 2.1, 1.9, 1.9], p => { p.piece(rect(4.22, 2.12, 1.86, 1.86), { tone: 1, dir: 90 }); for (const x of [5.1]) p.piece(rect(x, 2.12, 0.1, 1.86), { tone: 0.1 }); p.piece(rect(4.22, 3.2, 1.86, 0.1), { tone: 0.1 }); }, { id: 'uglow', self: 0.9, spot: '#ffc766', spotK: 0.9 }));
    for (const [id, x, h] of [['ushutL', 4.2, 4.2], ['ushutR', 5.15, 6.1]]) f.push(put(-3.55, [x, 2.05, 0.95, 2.0], p => { boards(p, x, 2.05, 0.95, 2.0, { n: 3, vertical: true, dir: 90, tone: 0.62, r: seeded(4) }); p.hole(blob([[x + 0.47, 3.2, 1], [x + 0.26, 3.46], [x + 0.36, 3.62], [x + 0.47, 3.52, 1], [x + 0.58, 3.62], [x + 0.68, 3.46]])); p.hole(rect(x + 0.44, 2.3, 0.06, 0.6)); }, { id, hinge: h })); // light through the shutters
    f.push(put(-3.52, [6.9, 0, 1.9, 4.6], p => { boards(p, 6.9, 0, 1.9, 4.6, { n: 4, vertical: true, dir: 90, tone: 0.46, r: seeded(5) }); for (const y of [0.8, 3.4]) p.piece(rect(6.96, y, 1.78, 0.24), { tone: 0.85, dir: 0, edge: 0.05 }); p.piece(oval(7.2, 2.2, 0.1), { tone: 1, edge: 0.04 }); }, { id: 'udoor', hinge: 8.8 }));
    f.push(put(-3.4, [-13.4, -0.2, 26.8, 2], p => p.piece(blob([[-13.4, -0.2, 1], [-13.4, 0.8, 1], [-9, 1.1], [-5, 0.5], [-1, 0.66], [2.6, 0.9], [5, 0.56], [6.6, 0.3], [8.8, 0.24], [10.4, 0.8], [13.4, 1.0, 1], [13.4, -0.2, 1]]), { tone: 1, dir: 6, puff: 0.4, edge: 0.06 }), { id: 'udrift' }));
    f.push(put(-2.3, [0.2, -0.1, 6.4, 1.3], p => p.piece(blob([[0.5, 0, 1], [1.2, 0.6], [2.2, 0.82], [3.2, 0.7], [4.3, 0.86], [5.2, 0.46], [6.0, 0, 1]]), { tone: 1, dir: 8, puff: 0.3, edge: 0.05 }), { id: 'uheap' })); // an hour later: "the snow had almost covered his face"
    f.push(put(-1.5, [-13.4, -0.7, 26.8, 1.6], p => p.piece(blob([[-13.4, -0.7, 1], [-13.4, 0.6, 1], [-9, 0.8], [-5, 0.22], [0, 0.05], [5, 0.16], [9, 0.7], [13.4, 0.5, 1], [13.4, -0.7, 1]]), { tone: 1, dir: 5, puff: 0.4, edge: 0.06 }), { id: 'ubank' }));
    f.push({ ...gusts(-3.3, 5, -6, 0.8), id: 'ugustA' }, { ...gusts(-2.2, 11, -9, 0.7), id: 'ugustB' }, { ...gusts(-1.2, 19, -13, 0.5), id: 'ugustC' }, snowFront('ufloor', 31));
    return f;
  }
  const snowFront = (id, seed) => { const p = new Plate(-14, 0, 28, 3.9, 60), r = seeded(seed); p.piece(rect(-14, 0, 28, 3.9), { tone: 1, dir: 0, edge: 0.02 }); for (let i = 0; i < 26; i++) { const x = -14 + r() * 26, y = 0.2 + r() * 3.4, w = 1.6 + r() * 3.4; p.piece(blob([[x, y, 1], [x + w * 0.3, y + 0.16 + r() * 0.14], [x + w, y + 0.03, 1], [x + w * 0.5, y - 0.06]]), { tone: 0.55 + r() * 0.35, dir: 4, puff: 0.08, edge: 0 }); } return { p, z: -3.65, floor: 0.03, id, from: 'down' }; };
  FRONT.snowRoad = ['usky', 'ufar', 'uin', 'unear', 'uglow', 'ushutL', 'ushutR', 'udoor', 'udrift', 'uheap', 'ubank', 'ugustA', 'ugustB', 'ugustC'];
  /* what lies on the table: the thick book in the yellow cover, the bundle out of the stocking, the three packets */
  const evidence = () => [
    put(-4.12, [-3.7, 1.5, 1.8, 0.9], p => { p.piece(poly([[-3.5, 1.6], [-2.1, 1.6], [-2.1, 1.98], [-3.5, 1.98]]), { tone: 1, dir: 0, puff: 0.06, edge: 0.05 }); for (const y of [1.7, 1.79, 1.88]) p.line(open([[-3.42, y], [-2.14, y]]), 0.025); p.piece(poly([[-3.56, 1.96], [-2.06, 1.96], [-2.22, 2.2], [-3.36, 2.2]]), { tone: 0.95, dir: 12, edge: 0.05 }); p.line(open([[-3.0, 2.04], [-2.96, 2.15]]), 0.05); p.line(open([[-3.06, 2.1], [-2.9, 2.1]]), 0.04); }, { id: 'wyellow', spot: '#e8c23a', spotK: 0.95, self: 0.12 }),
    put(-4.13, [-2.2, 1.5, 1.4, 0.8], p => { p.piece(blob([[-2.0, 1.62, 1], [-2.02, 1.86], [-1.5, 1.96], [-1.0, 1.86], [-1.0, 1.62, 1]]), { tone: 1, dir: 20, puff: 0.12, edge: 0.05 }); for (const x of [-1.8, -1.45, -1.15]) p.line(open([[x, 1.64], [x + 0.05, 1.9]]), 0.03); }, { id: 'wroll', self: 0.3, spot: '#f2a8bd', spotK: 0.35 }),
    put(-4.13, [-2.4, 1.5, 1.8, 0.9], p => { p.piece(poly([[-2.26, 1.6], [-0.74, 1.6], [-0.9, 1.78], [-2.1, 1.78]]), { tone: 0.8, dir: 0, edge: 0.04 }); for (const [x, y] of [[-2.08, 1.66], [-1.66, 1.72], [-1.24, 1.66]]) { p.piece(poly([[x, y], [x + 0.42, y], [x + 0.46, y + 0.3], [x + 0.04, y + 0.3]]), { tone: 1, dir: 0, puff: 0.04, edge: 0.05 }); p.line(open([[x + 0.02, y + 0.15], [x + 0.44, y + 0.15]]), 0.05); p.line(oval(x + 0.23, y + 0.15, 0.07), 0.03); } }, { id: 'wnotes', self: 0.4, spot: '#f08aa6', spotK: 0.9 }),
  ];
  const thirdvisit = () => ({ flats: [...lodgingRoom('sofa'), ...evidence(), ...snowRoad(), ...lodgingPassage({ snow: true })], floor: FL.wood(79, 0.5) });

  /* XI.8, on the way back: the same road an hour later, the police-station, and his own gate */
  function policeFront() {
    const f = [dark('odark', 6.0, 2.8, 6.0, -3.98)];
    f.push(put(-3.6, FULL, p => { const r = seeded(91); p.piece(rect(-13, 0, 26, 12.4), { tone: 0.86, dir: 0, puff: 0.1 }); boards(p, -13, 0, 26, 2.9, { n: 26, vertical: true, dir: 90, tone: 0.42, r }); p.piece(rect(-13, 2.86, 26, 0.24), { tone: 0.95, dir: 0, puff: 0.08, edge: 0.05 }); wayIn(p, 6.25, 2.3, 5.4);
      window_(p, -10.4, 3.7, 2.5, 3.2, { night: true, panes: [2, 3], sill: true }); for (const x of [-9.8, -9.15, -8.5]) p.piece(rect(x, 3.8, 0.09, 3.0), { tone: 0.75, dir: 90, edge: 0.04 }); // bars
      for (const [x, y, w, h, d] of [[-6.6, 4.4, 1.5, 2.0, 0.05], [-4.8, 4.7, 1.2, 1.6, -0.06], [-6.3, 6.8, 1.3, 1.5, -0.04]]) { p.piece(poly([[x, y + d], [x + w, y - d], [x + w + d, y + h - d], [x + d, y + h + d]]), { tone: 1, dir: 4, edge: 0.05 }); p.line(open([[x + 0.3, y + h - 0.24], [x + w - 0.3, y + h - 0.24]]), 0.1, 0.05); for (let i = 0; i < 5; i++) if (h - 0.6 - i * 0.24 > 0.15) p.line(open([[x + 0.16, y + h - 0.56 - i * 0.24], [x + w * (0.6 + r() * 0.3), y + h - 0.56 - i * 0.24]]), 0.045, 0.1); } // notices
    }, { id: 'owall' }));
    f.push(put(-3.52, [6.25, 0, 2.3, 5.4], p => { boards(p, 6.25, 0, 2.3, 5.4, { n: 5, vertical: true, dir: 90, tone: 0.5, r: seeded(12) }); for (const y of [0.9, 4.1]) p.piece(rect(6.3, y, 2.2, 0.26), { tone: 0.95, dir: 0, puff: 0.06, edge: 0.05 }); p.piece(oval(6.6, 2.6, 0.12), { tone: 1, edge: 0.04 }); }, { id: 'odoor', hinge: 8.55 }));
    f.push(put(-3.5, [0.7, 5.5, 3.2, 3.2], p => { p.piece(oval(2.3, 7.1, 1.3), { tone: 0.4, dir: 90, puff: 0.2, edge: 0.07 }); p.piece(oval(2.3, 7.1, 1.06), { tone: 1, dir: 0, edge: 0.05 }); for (let i = 0; i < 12; i++) { const a = i * 0.5236, k = i % 3 ? 0.84 : 0.76; p.line(open([[2.3 + Math.cos(a) * k, 7.1 + Math.sin(a) * k], [2.3 + Math.cos(a) * 0.96, 7.1 + Math.sin(a) * 0.96]]), 0.06, 0); } }, { id: 'oclock' }));
    for (const [id, l, w, z] of [['ohandH', 0.56, 0.12, -3.47], ['ohandM', 0.86, 0.08, -3.45]]) f.push(put(z, [1.3, 6.1, 2.0, 2.0], p => { p.line(open([[2.3, 6.98], [2.3, 7.1 + l]]), w, 0); p.piece(oval(2.3, 7.1, 0.09), { tone: 0 }); }, { id }));
    f.push(put(-3.0, [-10.2, 0, 4.2, 3.6], p => { const r = seeded(13); p.piece(rect(-9.8, 0, 3.4, 2.1), { tone: 0.55, dir: 90, puff: 0.1, edge: 0.06 }); p.piece(rect(-10.0, 2.1, 3.8, 0.22), { tone: 1, dir: 0, puff: 0.06, edge: 0.05 }); for (const x of [-9.4, -8.0]) p.piece(rect(x, 0.5, 1.2, 1.2), { tone: 0.75, dir: 90, edge: 0.05 }); for (let i = 0; i < 3; i++) p.piece(rect(-9.7 + i * 0.05, 2.32 + i * 0.12, 1.1, 0.12), { tone: 0.95, dir: 0, edge: 0.04 }); p.piece(rect(-7.4, 2.32, 0.4, 0.3), { tone: 0.3, edge: 0.05 }); p.line(open([[-7.2, 2.6], [-6.9, 3.4]]), 0.06, 1, 70); candlestick(p, -6.75, 2.32, 0.7); }, { id: 'odesk' }), { ...flames([[-6.75, 3.1, 1]], -2.95), id: 'oflame' });
    f.push(put(-3.1, [-4.9, 0, 6.6, 1.6], p => { p.piece(rect(-4.7, 1.24, 6.2, 0.24), { tone: 0.95, dir: 0, puff: 0.07, edge: 0.05 }); for (const x of [-4.4, -1.7, 1.0]) p.piece(rect(x, 0, 0.26, 1.24), { tone: 0.7, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(rect(-4.4, 0.4, 5.6, 0.14), { tone: 0.5, dir: 0, edge: 0.04 }); }, { id: 'obench' }));
    f.push(frontFloor('ofloor', 93, 0.5));
    return f;
  }
  function ownGate() { // the fine house by the lamp-post scene's last street, now in the storm
    const f = [{ ...skyFlat('storm', { seed: 45 }), z: -3.97, id: 'qsky' }];
    f.push(put(-3.9, [-13.6, 0, 27.2, 7.4], p => { const r = seeded(3); for (const [x, w, h, rows] of [[-13, 5, 4.0, 2], [-7.6, 4.0, 5.0, 2], [8.6, 4.8, 4.4, 2]]) { house(p, x, w, h, { cols: 3, rows, roof: 1.3, tone: 0.24, stone: w < 5, r }); snowyRoof(p, x, w, h, 1.3); } }, { id: 'qfar' }));
    const glow = [];
    f.push(put(-3.74, [-13.4, 0, 26.8, 10], p => { const r = seeded(22); fence(p, -13.4, -3.4, 2.3, { tone: 0.34, r }); p.piece(blob([[-13.4, 2.2, 1], [-9, 2.6], [-6, 2.4], [-3.3, 2.5, 1], [-3.3, 2.2, 1]]), { tone: 1, dir: 0, edge: 0.04 }); glow.push(...house(p, -3.2, 7.2, 5.8, { cols: 4, rows: 2, stone: true, tone: 0.46, roof: 1.6, lit: [6], r })); snowyRoof(p, -3.2, 7.2, 5.8, 1.6);
      boards(p, 4.4, 0, 3.0, 4.2, { n: 7, vertical: true, dir: 90, tone: 0.4, r }); for (const x of [4.0, 7.4]) { p.piece(rect(x, 0, 0.5, 5.0), { tone: 0.75, dir: 90, puff: 0.12, edge: 0.06 }); p.piece(blob([[x - 0.2, 4.9, 1], [x, 5.4], [x + 0.5, 5.4], [x + 0.7, 4.9, 1]]), { tone: 1, dir: 0, edge: 0.05 }); } p.piece(rect(5.8, 0, 0.1, 4.2), { tone: 0.04 }); p.piece(blob([[4.5, 4.16, 1], [5.4, 4.5], [6.6, 4.46], [7.4, 4.16, 1]]), { tone: 1, dir: 0, edge: 0.04 }); fence(p, 7.9, 13.4, 2.5, { tone: 0.36, r }); p.piece(blob([[7.9, 2.4, 1], [9.6, 2.8], [12, 2.6], [13.4, 2.7, 1], [13.4, 2.4, 1]]), { tone: 1, dir: 0, edge: 0.04 });
    }, { id: 'qnear' }));
    f.push(...glowFlat(glow, -3.73).map(q => ({ ...q, id: 'qglow' })));
    f.push(put(-3.4, [7.4, 2.4, 1.6, 3.0], p => { p.line(open([[7.9, 4.9], [8.5, 4.9], [8.5, 4.6]]), 0.09, 0.95, 0); p.line(open([[8.5, 4.6], [8.5, 3.2]]), 0.05, 0.95, 90); p.piece(oval(8.5, 3.1, 0.13), { tone: 1, puff: 0.06, edge: 0.04 }); p.piece(blob([[8.3, 4.62], [8.18, 4.2, 1], [8.82, 4.2, 1], [8.7, 4.62]]), { tone: 1, dir: 90, puff: 0.08, edge: 0.05 }); }, { id: 'qbell' }));
    f.push(put(-3.44, [-13.4, -0.2, 26.8, 1.8], p => p.piece(blob([[-13.4, -0.2, 1], [-13.4, 1.1, 1], [-9, 0.7], [-5, 1.0], [-1, 0.5], [3, 0.7], [5, 0.22], [7.4, 0.2], [9.4, 0.8], [13.4, 1.1, 1], [13.4, -0.2, 1]]), { tone: 1, dir: 6, puff: 0.4, edge: 0.06 }), { id: 'qdrift' }));
    f.push({ ...gusts(-3.3, 6, -6, 0.8), id: 'qgustA' }, { ...gusts(-1.6, 13, -10, 0.6), id: 'qgustB' }, snowFront('qfloor', 37));
    return f;
  }
  const snowrescue = () => ({ flats: [nothing(), ...snowRoad(), put(-3.565, [4.22, 2.12, 1.86, 1.86], p => { p.piece(blob([[4.5, 2.12, 1], [4.56, 2.6], [4.9, 2.78], [4.96, 2.96], [4.84, 3.3], [5.0, 3.62], [5.3, 3.66], [5.5, 3.36], [5.42, 3.0], [5.46, 2.8], [5.84, 2.6], [5.94, 2.12, 1]]), { tone: 0.02 }); }, { id: 'uman' }), ...policeFront(), ...ownGate()], floor: FL.wood(51, 0.4) });
  Object.assign(FRONT, { police: ['odark', 'owall', 'odoor', 'oclock', 'ohandH', 'ohandM', 'odesk', 'oflame', 'obench'], ownGate: ['qsky', 'qfar', 'qnear', 'qglow', 'qbell', 'qdrift', 'qgustA', 'qgustB'] });

  /* XI.10: the empty room, Alyosha's lodgings, and the note */
  function lodgerFront() { // Alyosha's own rooms in the town
    const f = [dark('rdark', 6.0, 2.8, 6.0, -3.98)];
    f.push(put(-3.6, FULL, p => { paper(p, -13, 0, 26, 12.4, { tone: 0.8, motif: 'diamond', step: 1.3, dado: 1.8, r: seeded(17) }); wayIn(p, 6.25, 2.3, 5.4); window_(p, -2.6, 3.5, 2.3, 2.9, { night: true, panes: [2, 2], sill: true }); for (let i = 0; i < 2; i++) p.piece(blob([[-2.6 + i * 1.18, 3.52, 1], [-2.5 + i * 1.18, 3.8], [-2.0 + i * 1.18, 3.7], [-1.56 + i * 1.18, 3.52, 1]]), { tone: 1, edge: 0.04 }); icon(p, -6.6, 5.4, 1.3, 1.8); hangingLamp(p, -5.95, 5.0, 8.2); p.piece(rect(3.6, 4.5, 1.9, 0.2), { tone: 0.95, dir: 0, puff: 0.05, edge: 0.05 }); for (const x of [4.0, 5.0]) p.piece(oval(x, 4.4, 0.1), { tone: 1, edge: 0.04 }); }, { id: 'rwall' }));
    f.push(put(-3.52, [6.25, 0, 2.3, 5.4], p => { boards(p, 6.25, 0, 2.3, 5.4, { n: 5, vertical: true, dir: 90, tone: 0.62, r: seeded(12) }); for (const y of [0.9, 4.1]) p.piece(rect(6.3, y, 2.2, 0.26), { tone: 0.95, dir: 0, puff: 0.06, edge: 0.05 }); p.piece(oval(6.6, 2.6, 0.12), { tone: 1, edge: 0.04 }); }, { id: 'rdoor', hinge: 8.55 }));
    f.push(put(-3.4, [-10.2, 0, 6.0, 4.4], p => bed(p, -9.9, 0, 5.2, { tone: 0.95, pillows: 1 }), { id: 'rbed' }));
    f.push(put(-2.9, [-1.6, 0, 4.4, 3.6], p => { table(p, 0.6, 0, 3.0, 1.75, { cloth: false, tone: 0.9 }); p.piece(rect(-0.8, 1.3, 2.8, 0.4), { tone: 0.6, dir: 0, puff: 0.08, edge: 0.05 }); candlestick(p, 1.5, 1.86, 0.95); p.piece(blob([[-0.5, 1.88, 1], [-0.44, 2.04], [0.1, 2.0], [0.14, 1.94, 1], [0.18, 2.0], [0.72, 2.06], [0.8, 1.88, 1]]), { tone: 1, dir: 0, edge: 0.05 }); }, { id: 'rtable' }), { ...flames([[1.5, 2.86, 1.1]], -2.85), id: 'rflame' });
    f.push(put(-3.3, [-3.0, 0, 2.4, 3.2], p => chair(p, -1.9, 0, 1.12), { id: 'rchair' }));
    f.push(put(-3.5, [3.3, 2.9, 1.5, 1.7], p => { p.piece(blob([[3.5, 3.9, 1], [3.4, 3.7], [4.6, 3.7], [4.5, 3.9, 1], [4.36, 3.92], [4.3, 4.34], [3.7, 4.34], [3.64, 3.92]]), { tone: 0.3, dir: 0, puff: 0.12, edge: 0.05 }); }, { id: 'rhat', self: 0.2 }));
    f.push(frontFloor('rfloor', 101, 0.6));
    return f;
  }
  const lastnote = () => ({ flats: [...lodgingRoom('after'), ...lodgerFront(), pinned(1.7, 5.0, 6.0, 3.3, 'wbig', (p, x, y, w, h) => { [['I destroy my life', 2.52], ['of my own will and desire,', 1.86], ['so as to throw no blame', 1.2], ['on any one.', 0.54]].forEach(([t, v]) => text(p, t, x + w / 2, y + v, 0.52)); }, -4.02)], floor: FL.wood(79, 0.32) });
  Object.assign(FRONT, { lodger: ['rdark', 'rwall', 'rdoor', 'rbed', 'rtable', 'rflame', 'rchair', 'rhat'] });

  /* XI.9 and XI.10: Ivan's room, with two sofas, a dressing-table in the corner, and a bed further on */
  function feverroom() {
    const f = [skyFlat('night', { seed: 49, stars: 0 }), gusts(-9.0, 23, 4.2, 1.2)], W = [-1.2, 3.0, 3.2, 4.8], T = { motif: 'diamond', dado: 1.6, step: 1.3 };
    f.push(put(-7.3, [-10.4, 0, 3.0, 5.8], p => p.piece(rect(-10.4, 0, 3.0, 5.8), { tone: 0.05, dir: 90 }), { id: 'ydark' }));
    f.push(put(-6.6, [-13, 0, 23.4, 12.4], p => { paper(p, -13, 0, 23.4, 12.4, { tone: 0.42, ...T }); window_(p, ...W, { shut: false }); p.piece(rect(0.33, 3.0, 0.14, 4.8), { tone: 0.8, dir: 90, edge: 0.04 }); for (const y of [4.54, 6.14]) p.piece(rect(-1.2, y, 3.2, 0.12), { tone: 0.8, dir: 0, edge: 0.04 }); p.piece(blob([[-1.2, 3.0, 1], [-1.2, 3.5], [-0.3, 3.26], [0.9, 3.34], [2.0, 3.6], [2.0, 3.0, 1]]), { tone: 1, dir: 8, puff: 0.16, edge: 0.04 }); wayIn(p, -9.9, 2.1, 5.2); picture(p, 4.0, 5.2, 2.0, 1.5, 0); p.piece(rect(-7.3, 4.9, 0.9, 0.16), { tone: 0.9, dir: 0, edge: 0.04 }); }, { id: 'ywall' }));
    f.push(put(-6.6, [10.4, 0, 13, 12.4], p => { paper(p, 10.4, 0, 13, 12.4, { tone: 0.42, ...T }); folds(p, 11.0, 12.6, 0, 9.4, 4, { tone: 0.34, r: seeded(5) }); folds(p, 18.0, 19.6, 0, 9.4, 4, { tone: 0.34, r: seeded(6) }); p.piece(rect(10.8, 9.2, 9.0, 0.4), { tone: 0.8, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(rect(12.4, 0, 5.8, 9.3), { tone: 0.12, dir: 90, edge: 0.05 }); }, { id: 'ywallB' })); // the alcove with the bed
    f.push(put(-6.56, [0.4, 4.6, 1.7, 1.6], p => { p.piece(rect(0.46, 4.64, 1.56, 1.52), { tone: 1, dir: 90, puff: 0.04, edge: 0.05 }); p.hole(rect(0.64, 4.82, 1.2, 1.16)); }, { id: 'ypane', hinge: 2.02 })); // "the movable pane"
    f.push(put(-6.55, [-9.9, 0, 2.1, 5.2], p => { boards(p, -9.9, 0, 2.1, 5.2, { n: 4, vertical: true, dir: 90, tone: 0.56, r: seeded(16) }); for (const [y, h] of [[0.5, 1.7], [2.7, 2.0]]) p.piece(rect(-9.6, y, 1.5, h), { tone: 0.4, dir: 90, puff: 0.06, edge: 0.05 }); p.piece(oval(-8.1, 2.5, 0.11), { tone: 1, edge: 0.04 }); }, { id: 'ydoor', hinge: -9.9 }));
    f.push(put(-6.45, [-7.7, 1.8, 1.6, 3.4], p => { p.piece(blob([[-6.86, 4.95, 1], [-7.2, 4.6], [-7.5, 2.2, 1], [-6.2, 2.1, 1], [-6.5, 4.6]]), { tone: 0.62, dir: 88, puff: 0.24, edge: 0.06, folds: g => { g.lineWidth = 0.08; for (const [a, b] of [[-6.9, -7.1], [-6.8, -6.7], [-6.7, -6.4]]) { g.strokeStyle = '#000'; g.stroke(open([[a, 4.6], [b, 2.2]])); } } }); }, { id: 'ycoat', spot: '#4a86d8', spotK: 0.8 }));
    f.push(put(-5.0, [-7.9, 0, 5.4, 4.0], p => { sofa(p, -7.5, 0, 4.6, { h: 1.75, tone: 0.5 }); }, { id: 'ysofaL' }), put(-5.0, [2.3, 0, 5.8, 4.0], p => { sofa(p, 2.7, 0, 5.0, { h: 1.75, tone: 0.5 }); }, { id: 'ysofaR' }));
    f.push(put(-4.2, [-4.7, 0, 4.2, 2.2], p => { table(p, -2.6, 0, 3.6, 1.72, { cloth: false, tone: 0.7 }); p.piece(rect(-4.2, 1.3, 3.2, 0.4), { tone: 0.6, dir: 0, puff: 0.1, edge: 0.05 }); }, { id: 'ytable' }));
    f.push(put(-4.16, [-4.6, 1.7, 4.0, 2.0], p => { for (const x of [-3.15, -1.3]) candlestick(p, x, 1.8, 1.15); }, { id: 'ycandA' }), { ...flames([[-3.15, 2.98, 1.05], [-1.3, 2.98, 1.05]], -4.1), id: 'yflameA' });
    f.push(put(-4.16, [-4.6, 1.7, 4.0, 2.0], p => { for (const x of [-3.15, -1.3]) { p.piece(blob([[x - 0.32, 1.8, 1], [x - 0.12, 1.92], [x - 0.12, 2.12], [x + 0.12, 2.12], [x + 0.12, 1.92], [x + 0.32, 1.8, 1]]), { tone: 0.8, dir: 0, edge: 0.05 }); p.piece(blob([[x - 0.1, 2.1, 1], [x - 0.12, 2.26], [x + 0.13, 2.24], [x + 0.1, 2.1, 1]]), { tone: 1, dir: 90, edge: 0.04 }); p.line(open([[x + 0.1, 2.2], [x + 0.17, 2.02], [x + 0.14, 1.9]]), 0.06, 1, 90); } }, { id: 'ycandB' }), { ...flames([[-3.15, 2.24, 0.62], [-1.3, 2.22, 0.55]], -4.1), id: 'yflameB' }); // "both candles had almost burnt out"
    f.push(put(-4.14, [-3.0, 1.7, 1.6, 2.0], p => samovar(p, -2.25, 1.8, 0.86), { id: 'ysamo' }));
    const glass = (p, x, y) => { p.piece(poly([[x - 0.19, y + 0.6], [x + 0.19, y + 0.6], [x + 0.14, y], [x - 0.14, y]]), { tone: 1, dir: 90, edge: 0.05 }); p.piece(poly([[x - 0.165, y + 0.4], [x + 0.165, y + 0.4], [x + 0.135, y + 0.04], [x - 0.135, y + 0.04]]), { tone: 0.4, dir: 0 }); };
    f.push(put(-4.12, [-4.4, 1.7, 1.2, 1.0], p => glass(p, -3.8, 1.8), { id: 'yglass', self: 0.3 }), put(-3.4, [-0.5, -0.5, 1.0, 1.0], p => glass(p, 0, -0.3), { id: 'yfly', self: 0.5 }), put(-3.6, [-1.2, -1.0, 2.4, 2.0], p => { const r = seeded(4); for (let i = 0; i < 16; i++) { const x = (r() - 0.5) * 2, y = (r() - 0.5) * 1.6; p.piece(blob([[x, y + 0.13, 1], [x + 0.055, y], [x, y - 0.06], [x - 0.055, y]]), { tone: 1, edge: 0.03 }); } }, { id: 'ydrops', self: 0.6 }));
    f.push(put(-4.4, [-0.2, 0, 1.8, 3.2], p => chair(p, 0.7, 0, 1.12), { id: 'ychair' }), put(-4.36, [-0.2, 0.4, 2.0, 1.6], p => { p.piece(blob([[0.14, 1.36], [0.5, 1.5], [1.1, 1.42], [1.34, 1.2], [1.24, 0.6, 1], [0.86, 0.72], [0.76, 1.06], [0.4, 1.12]]), { tone: 1, dir: 70, puff: 0.12, edge: 0.05 }); for (const x of [0.96, 1.1]) p.line(open([[x, 1.2], [x + 0.03, 0.74]]), 0.05); }, { id: 'yflung', self: 0.4 }));
    f.push(put(-4.9, [6.2, 1.1, 1.5, 1.2], p => { p.piece(blob([[6.35, 1.3, 1], [6.42, 1.42], [6.66, 1.44], [6.7, 1.9], [7.0, 1.98], [7.26, 1.88], [7.3, 1.44], [7.5, 1.42], [7.56, 1.3, 1]]), { tone: 1, dir: 30, puff: 0.16, edge: 0.05 }); p.line(open([[6.68, 1.5], [7.3, 1.5]]), 0.09, 0.15); }, { id: 'yhat', self: 0.5 })); // "his soft fluffy white hat"
    f.push(put(-5.7, [8.0, 0, 2.8, 5.6], p => { p.piece(oval(8.9, 3.8, 0.78, 1.16), { tone: 0.9, dir: 45, puff: 0.12, edge: 0.06 }); p.piece(oval(8.9, 3.8, 0.6, 0.96), { tone: 0.25, dir: 60, edge: 0.04 }); for (const [a, b] of [[8.5, 8.78], [8.94, 9.14]]) p.line(open([[a, 3.4], [b, 4.3]]), 0.05, 0.9, 60); p.piece(rect(8.1, 1.86, 2.5, 0.22), { tone: 1, dir: 0, puff: 0.06, edge: 0.05 }); p.piece(rect(8.24, 1.3, 2.2, 0.56), { tone: 0.6, dir: 0, puff: 0.1, edge: 0.05 }); for (const x of [8.24, 10.2]) p.piece(rect(x, 0, 0.22, 1.34), { tone: 0.7, dir: 90, puff: 0.06, edge: 0.05 });
      p.piece(blob([[9.5, 2.08, 1], [9.36, 2.44], [10.5, 2.44], [10.36, 2.08, 1]]), { tone: 1, dir: 0, puff: 0.1, edge: 0.05 }); p.piece(blob([[9.96, 2.46, 1], [9.8, 2.9], [9.94, 3.3], [9.9, 3.56, 1], [10.24, 3.56, 1], [10.24, 3.3], [10.4, 2.9], [10.2, 2.46, 1]]), { tone: 0.95, dir: 90, puff: 0.12, edge: 0.05 }); p.line(open([[10.32, 3.3], [10.54, 3.1], [10.38, 2.8]]), 0.08, 0.95); }, { id: 'ydress' })); // the dressing-table, with basin and jug
    f.push(put(-5.64, [8.1, 1.9, 1.4, 0.8], p => { p.piece(blob([[8.3, 2.08, 1], [8.26, 2.3], [8.34, 2.46, 1], [9.2, 2.46, 1], [9.26, 2.28], [9.22, 2.08, 1]]), { tone: 1, dir: 0, puff: 0.06, edge: 0.05 }); for (const y of [2.2, 2.33]) p.line(open([[8.3, y], [9.22, y]]), 0.045); }, { id: 'ytowel', self: 0.35 })); // "a clean towel, folded up and unused"
    f.push(put(-5.4, [12.2, 0, 6.2, 3.2], p => bed(p, 12.5, 0, 5.4, { tone: 0.95, pillows: 2 }), { id: 'ybed' }), put(-4.95, [12.8, 0.3, 5.4, 2.2], p => cover(p, 13.9, 17.8, 1.0, 0.95, 0.72, seeded(9)), { id: 'ycover', hinge: 17.9 }), put(-5.2, [10.2, 0, 2.2, 3.2], p => chair(p, 11.2, 0, 1.12), { id: 'ychairB' }));
    f.push(put(-5.14, [10.2, 0.6, 2.2, 2.9], p => p.piece(blob([[10.5, 3.02, 1], [10.6, 3.24], [11.2, 3.3], [11.74, 3.2], [11.86, 2.9], [11.8, 2.0], [11.96, 1.0, 1], [11.5, 1.12], [11.1, 1.0], [10.66, 1.14], [10.42, 1.0, 1], [10.56, 2.0]]), { tone: 0.6, dir: 88, puff: 0.2, edge: 0.06, folds: g => { g.lineWidth = 0.07; g.strokeStyle = '#000'; for (const [a, b] of [[10.8, 10.74], [11.2, 11.16], [11.56, 11.64]]) g.stroke(open([[a, 3.0], [b, 1.2]])); } }), { id: 'yjacket', spot: '#4a86d8', spotK: 0.8 })); // Ivan's coat over the chair
    f.push(put(-5.0, [18.2, 0, 1.6, 3.6], p => { p.piece(rect(18.4, 0, 1.2, 1.7), { tone: 0.55, dir: 90, puff: 0.08, edge: 0.05 }); p.piece(rect(18.3, 1.7, 1.4, 0.16), { tone: 1, dir: 0, edge: 0.05 }); candlestick(p, 19.0, 1.86, 0.8); }, { id: 'ynight' }), { ...flames([[19.0, 2.72, 0.9]], -4.96), id: 'ynightL' });
    f.push(pinned(2.9, 5.1, 4.6, 3.4, 'ywife', (p, x, y, w, h) => { // "some merchant's wife weighing eighteen stone"
      p.piece(rect(x, y, w, h), { tone: 0.2, dir: 90, edge: 0.04 }); icon(p, x + 3.2, y + 1.3, 1.1, 1.6); for (const [a, b] of [[2.84, 0.5], [3.1, 0.7], [3.36, 0.56], [3.62, 0.74], [3.9, 0.54]]) { p.piece(rect(x + a, y + 0.5, 0.09, b), { tone: 1, dir: 90, edge: 0.03 }); p.piece(blob([[x + a + 0.045, y + 0.72 + b, 1], [x + a + 0.12, y + 0.58 + b], [x + a + 0.045, y + 0.5 + b], [x + a - 0.03, y + 0.58 + b]]), { tone: 1, edge: 0.02 }); } p.piece(rect(x + 2.7, y + 0.36, 1.5, 0.16), { tone: 0.9, dir: 0, edge: 0.04 }); p.piece(rect(x + 3.36, y, 0.18, 0.4), { tone: 0.7, dir: 90, edge: 0.04 });
      p.piece(blob([[x + 0.24, y + 0.02, 1], [x + 0.3, y + 0.9], [x + 0.62, y + 1.7], [x + 1.1, y + 2.0], [x + 1.6, y + 1.76], [x + 2.02, y + 0.9], [x + 2.14, y + 0.02, 1]]), { tone: 0.8, dir: 88, puff: 0.5, edge: 0.06 }); for (const [a, b] of [[0.7, 0.62], [1.1, 1.08], [1.5, 1.62]]) p.line(open([[x + a + 0.1, y + 1.2], [x + b, y + 0.06]]), 0.05); p.piece(blob([[x + 0.42, y + 1.2], [x + 0.6, y + 1.9], [x + 1.1, y + 2.16], [x + 1.6, y + 1.9], [x + 1.8, y + 1.2], [x + 1.1, y + 1.0]]), { tone: 0.5, dir: 20, puff: 0.2, edge: 0.05 });
      p.piece(oval(x + 1.2, y + 2.4, 0.42, 0.44), { tone: 1, dir: 70, puff: 0.16, edge: 0.05 }); p.piece(blob([[x + 0.78, y + 2.1, 1], [x + 0.7, y + 2.6], [x + 1.0, y + 2.94], [x + 1.44, y + 2.88], [x + 1.36, y + 2.62], [x + 1.08, y + 2.5], [x + 1.0, y + 2.06, 1]]), { tone: 0.62, dir: 60, puff: 0.12, edge: 0.05 }); p.piece(oval(x + 1.42, y + 2.44, 0.035), { tone: 0 }); p.line(open([[x + 1.38, y + 2.2], [x + 1.5, y + 2.22]]), 0.04); p.piece(oval(x + 1.62, y + 2.36, 0.07), { tone: 1, edge: 0.03 });
      p.line(open([[x + 1.4, y + 1.6], [x + 1.9, y + 1.36], [x + 2.3, y + 1.66]]), 0.2, 0.8, 0); p.piece(oval(x + 2.32, y + 1.7, 0.1), { tone: 1, edge: 0.04 }); p.piece(rect(x + 2.29, y + 1.74, 0.08, 0.5), { tone: 1, dir: 90, edge: 0.03 }); p.piece(blob([[x + 2.33, y + 2.52, 1], [x + 2.42, y + 2.34], [x + 2.33, y + 2.24], [x + 2.24, y + 2.34]]), { tone: 1, edge: 0.02 });
    }, -4.02));
    f.push(pinned(2.5, 5.1, 5.4, 3.3, 'yroad', (p, x, y, w, h) => { // "to walk a quadrillion kilometers in the dark"
      p.piece(rect(x, y, w, h), { tone: 0.05, dir: 0, edge: 0.04 }); const r = seeded(8); for (let i = 0; i < 46; i++) p.piece(oval(x + 0.1 + r() * (w - 0.2), y + 1.2 + r() * (h - 1.3), 0.016 + r() * 0.03), { tone: 1 }); p.piece(blob([[x, y + 0.02, 1], [x, y + 0.78, 1], [x + 1.4, y + 0.98], [x + 2.8, y + 1.02], [x + 4.2, y + 0.94], [x + w, y + 0.72, 1], [x + w, y + 0.02, 1]]), { tone: 0.36, dir: 4, puff: 0.2, edge: 0.05 }); p.piece(blob([[x, y + 0.42, 1], [x + 2.7, y + 0.66], [x + w, y + 0.4, 1], [x + w, y + 0.62, 1], [x + 2.7, y + 0.84], [x, y + 0.64, 1]]), { tone: 0.9, dir: 0, edge: 0.03 });
      for (const [a, b] of [[0.7, 0.86], [2.0, 0.98], [3.3, 0.98], [4.6, 0.86]]) { p.piece(rect(x + a, y + b, 0.12, 0.62), { tone: 1, dir: 90, edge: 0.04 }); for (const c of [0.12, 0.36]) p.piece(rect(x + a, y + b + c, 0.12, 0.1), { tone: 0.05 }); }
    }, -4.02), put(-3.96, [-0.6, -0.9, 1.2, 1.8], p => { p.piece(blob([[-0.2, -0.36, 1], [-0.24, 0.1], [-0.08, 0.32], [0.12, 0.28], [0.2, -0.1], [0.24, -0.38, 1]]), { tone: 0.95, dir: 88, puff: 0.08, edge: 0.05 }); p.piece(oval(0.06, 0.48, 0.15, 0.17), { tone: 1, edge: 0.04 }); p.piece(blob([[0.0, 0.4, 1], [0.24, 0.42], [0.2, 0.12], [0.08, 0.06, 1]]), { tone: 1, dir: 90, edge: 0.03 }); p.line(open([[-0.1, -0.36], [-0.2, -0.76]]), 0.1, 1, 90); p.line(open([[0.1, -0.36], [0.22, -0.74]]), 0.1, 1, 90); p.line(open([[0.1, 0.16], [0.4, 0.06]]), 0.08, 1, 0); p.line(open([[0.42, 0.34], [0.46, -0.74]]), 0.05, 1, 90); }, { id: 'ywalker', self: 0.4 }));
    f.push(put(-6.4, [-7.5, 4.9, 1.2, 1.0], p => p.piece(blob([[-7.3, 5.06, 1], [-7.26, 5.2], [-7.08, 5.24], [-7.04, 5.62], [-6.8, 5.7], [-6.56, 5.62], [-6.52, 5.24], [-6.36, 5.2], [-6.3, 5.06, 1]]), { tone: 0.4, dir: 0, puff: 0.12, edge: 0.05 }), { id: 'yround', self: 0.2 })); // Alyosha's hat on the peg
    f.push(put(-4.9, [-7.0, 1.1, 1.9, 1.2], p => pillow(p, -6.8, 1.25, 1.4, 0.8), { id: 'ypillow', self: 0.3 }));
    f.push({ ...beamTop(8.9, 0.35), id: 'ybeam' });
    return { flats: f, floor: FL.wood(91, 0.34) };
  }
  KT.FEVER = ['ydark', 'ywall', 'ywallB', 'ypane', 'ydoor', 'ycoat', 'ysofaL', 'ysofaR', 'ytable', 'ycandB', 'yflameB', 'ysamo', 'yglass', 'ychair', 'ydress', 'ybed', 'ychairB', 'ynight', 'ynightL'];

  /* "How it was done?" A sheet is let down behind the two men, and his words play on it as shadows. At the left the old man's room, in section, with its window (or door) on the garden; at the right whatever comes next */
  function tellingSheet() {
    const G = 3.9, B = { tone: 0.02, edge: 0 }, W = { tone: 1, dir: 0, edge: 0 }, f = [], R = (p, x, y, w, h) => p.piece(rect(x, y, w, h), B), N = (p, ...a) => p.line(open(a), 0.09, 0.02);
    f.push(put(-5.16, [-6.6, 3.2, 14.4, 9.3], p => { for (const x of [-5.8, -1.2, 3.2, 7.0]) p.line(open([[x, 9.5], [x, 12.5]]), 0.05, 0.9, 90); p.piece(blob([[-6.3, 3.46, 1], [-6.2, 6.5], [-6.3, 9.56, 1], [0.6, 9.46], [7.5, 9.56, 1], [7.4, 6.5], [7.5, 3.46, 1], [4, 3.58], [0.6, 3.42], [-3, 3.56]]), { tone: 1, dir: 0, puff: 0.03, edge: 0.06 }); }, { id: 'tsheet', self: 0.72, spot: '#ffe0a0', spotK: 0.4 }));
    f.push(put(-5.12, [-6.4, 3.6, 14, 6], p => { R(p, -6.0, G - 0.14, 13.2, 0.14); R(p, -5.96, G, 0.2, 4.1); R(p, -5.96, G + 4.1, 6.72, 0.16); p.piece(poly([[-6.3, G + 4.2], [-4.9, 9.3], [-0.4, 9.3], [1.2, G + 4.2]]), B);
      R(p, -5.76, G + 2.44, 1.3, 0.1); for (const [x, w, h] of [[-5.66, 0.56, 0.86], [-5.02, 0.44, 0.66]]) { R(p, x, G + 2.54, w, h); p.piece(rect(x + 0.08, G + 2.62, w - 0.16, h - 0.16), W); p.piece(oval(x + w / 2, G + 2.54 + h * 0.58, w * 0.16), B); p.piece(blob([[x + 0.12, G + 2.62, 1], [x + w / 2, G + 2.54 + h * 0.46], [x + w - 0.12, G + 2.62, 1]]), B); } N(p, [-4.3, G + 4.1], [-4.3, G + 3.3]); p.piece(blob([[-4.46, G + 3.3, 1], [-4.4, G + 3.08], [-4.2, G + 3.08], [-4.14, G + 3.3, 1]]), B); // the ikons
      R(p, -4.0, G + 1.24, 2.1, 0.12); for (const x of [-3.86, -2.16]) R(p, x, G, 0.12, 1.24); R(p, -3.8, G + 1.36, 0.36, 0.06); // his table
    }, { id: 'thouse' }));
    f.push(put(-5.11, [-3.6, G + 1.3, 0.8, 0.8], p => p.piece(blob([[-3.42, G + 1.36, 1], [-3.42, G + 1.6, 1], [-3.26, G + 1.64], [-3.24, G + 1.86], [-3.06, G + 1.86], [-3.04, G + 1.64], [-2.88, G + 1.6, 1], [-2.88, G + 1.36, 1]]), B), { id: 'tweight' })); // the iron paper-weight
    f.push(put(-5.11, [0.2, 3.7, 1.8, 4.6], p => { R(p, 0.5, G, 0.24, 1.3); R(p, 0.34, G + 1.3, 0.6, 0.12); R(p, 0.5, G + 3.3, 0.24, 0.9); p.line(open([[0.76, G + 3.3, 1], [1.5, G + 3.5, 1], [1.5, G + 1.7, 1], [0.76, G + 1.44, 1]]), 0.08, 0.02); p.line(open([[1.12, G + 3.4], [1.12, G + 1.56]]), 0.05, 0.02); p.line(open([[0.76, G + 2.4], [1.5, G + 2.6]]), 0.05, 0.02); }, { id: 'twin' })); // the open window
    f.push(put(-5.11, [-1.2, 3.7, 2.8, 4.6], p => { R(p, 0.5, G + 3.4, 0.24, 0.8); R(p, 0.4, G, 0.9, 0.1); p.line(open([[0.46, G, 1], [-0.9, G + 0.24, 1], [-0.9, G + 3.2, 1], [0.46, G + 3.4, 1], [0.46, G, 1]]), 0.09, 0.02); p.piece(oval(-0.66, G + 1.6, 0.09), B); }, { id: 'tdoor' })); // the open door
    f.push(put(-5.0, [0.3, G + 1.3, 0.8, 1.2], p => { R(p, 0.42, G + 1.4, 0.4, 0.06); R(p, 0.58, G + 1.4, 0.08, 0.5); }, { id: 'tcand' }), { ...flames([[0.62, G + 1.9, 0.8]], -4.99), id: 'tcandL' }); // "put the candle in the window"
    f.push(put(-5.1, [0.9, 3.6, 6.6, 3.4], p => { p.piece(poly([[1.0, G], ...[0, 1, 2, 3, 4].flatMap(i => [[1.5 + i * 0.52, G + 1.75 - i * 0.35], [1.5 + i * 0.52 + 0.52, G + 1.75 - i * 0.35]]), [4.1, G]].map((q, i) => (i === 0 ? [1.0, G + 1.75] : q)).concat([[1.0, G]])), B); for (const x of [6.3]) p.piece(blob([[x - 0.42, G, 1], [x - 0.54, G + 0.7], [x - 0.42, G + 1.4, 1], [x + 0.42, G + 1.4, 1], [x + 0.54, G + 0.7], [x + 0.42, G, 1]]), B); }, { id: 'tcellar' })); // the cellar steps
    f.push(put(-5.1, [2.0, 3.6, 5.4, 4.6], p => { R(p, 3.1, G + 0.72, 3.5, 0.2); for (const x of [3.16, 6.4]) R(p, x, G, 0.14, 0.8); R(p, 3.0, G, 0.16, 1.9); p.piece(blob([[3.16, G + 0.9, 1], [3.2, G + 1.28], [3.8, G + 1.22], [4.0, G + 0.9, 1]]), B); R(p, 2.3, G, 0.12, 3.9); }, { id: 'tbed' })); // his bed in the lodge, behind the partition
    f.push(put(-5.1, [1.7, 3.6, 5.7, 5.8], p => { const r = seeded(5); for (const [x, w, h] of [[2.5, 0.8, 1.3], [3.2, 0.6, 0.9]]) for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = Math.sqrt(r()); p.piece(oval(x + Math.cos(a) * d * w * 0.7, G + h * 0.5 + Math.sin(a) * d * h * 0.55, 0.13, 0.09), B); } for (const x of [2.4, 2.7, 3.2]) N(p, [x, G], [x + 0.06, G + 0.7]);
      R(p, 6.5, G, 0.8, 2.7); R(p, 6.4, G + 2.7, 1.0, 0.16); }, { id: 'tgarden' })); // the bush, and the garden wall
    f.push(put(-5.1, [2.0, 3.6, 5.4, 5.8], p => { p.piece(blob([[4.0, G, 1], [4.3, G + 0.8], [4.36, G + 2.6], [4.0, G + 3.6, 1], [4.7, G + 3.2], [5.3, G + 3.7, 1], [5.16, G + 2.6], [5.3, G + 0.8], [5.8, G, 1]]), B); for (const [a, b, c, d] of [[4.3, 3.3, 2.7, 4.5], [4.4, 3.2, 3.7, 5.2], [5.0, 3.3, 5.4, 5.2], [5.2, 3.4, 6.7, 4.5], [3.5, 3.9, 2.4, 3.8], [6.0, 3.9, 6.9, 3.6]]) p.line(open([[a, G + b], [(a + c) / 2, G + (b + d) / 2 + 0.2], [c, G + d]]), 0.17, 0.02); const r = seeded(8); for (let i = 0; i < 34; i++) p.piece(oval(2.4 + r() * 4.6, G + 3.8 + r() * 1.4, 0.12, 0.08), B); p.piece(oval(4.78, G + 1.95, 0.3, 0.42), W); }, { id: 'ttree' })); // the apple-tree with the hollow
    f.push(put(-4.99, [-5.4, 3.6, 1.6, 1.6], p => { p.piece(poly([[-5.0, G + 0.02], [-4.3, G + 0.1], [-4.36, G + 0.46], [-5.06, G + 0.38]]), { tone: 1, dir: 0, edge: 0.06 }); p.line(open([[-5.03, G + 0.36], [-4.66, G + 0.2], [-4.34, G + 0.44]]), 0.04); }, { id: 'tenv' }), put(-4.98, [-4.6, 3.6, 1.6, 0.9], p => p.line(open([[-4.1, G + 0.1], [-3.8, G + 0.34], [-3.5, G + 0.08], [-3.3, G + 0.3], [-3.1, G + 0.12]]), 0.12, 1, 0), { id: 'tribbon', self: 0.8, spot: '#f0688e', spotK: 1 })); // the envelope, and the pink ribbon beside it: with the blood the only colour on the sheet
    return f;
  }
  KT.SHEET = ['tsheet', 'thouse', 'tweight', 'twin', 'tdoor', 'tcand', 'tcandL', 'tcellar', 'tbed', 'tgarden', 'ttree', 'tenv', 'tribbon'];
  const confession = () => ({ flats: [...lodgingRoom('sofa'), ...evidence(), ...tellingSheet()], floor: FL.wood(79, 0.5) });

  Object.assign(KT.SETS, { homecoming, funeral, hospital, secondvisit, letterroom, twovisits, demonroom, prisonvisit, lampstreet, thirdvisit, confession, snowrescue, lastnote, feverroom });
})();
