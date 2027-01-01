/* Blood and wounds: one red for all of them, cut out of paper like everything else. It is laid on nearly solid, so that it can be read by moonlight and on a small screen, and it belongs to nobody's colour.
   The same few cuts serve every scene: a pool that spreads on the floor, drops, a trail, a split in the skin, blood that runs down. */
(() => {
  const KT = (window.KT ||= {});
  const { Plate, blob, poly, oval, seeded, CAST } = KT;
  const open = (pts, k) => blob(pts, true, k);
  const FRESH = '#b01220', DRY = '#7d141b';
  const INK = { spot: FRESH, spotK: 1, self: 0.62 }, WORN = { spot: FRESH, spotK: 1, glow: 0.55 }; // on the stage, on a figure

  /* ---------- the cuts; u: how many units of the plate make one unit of the stage ---------- */
  const spread = (r, [x, y], [w, d], { rough = 1, n = 26 } = {}) => { const [a, b, c, e] = [r() * 6.3, r() * 6.3, r() * 6.3, r() * 6.3], out = []; for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2, k = 1 + rough * (0.13 * Math.sin(2 * t + a) + 0.1 * Math.sin(3 * t + b) + 0.08 * Math.sin(5 * t + c) + 0.05 * Math.sin(9 * t + e)); out.push([x + Math.cos(t) * w / 2 * k, y + Math.sin(t) * d / 2 * k]); } return out; };
  /* a curve through some points, evenly walked */
  const along = (pts, n) => { const P = i => pts[Math.max(0, Math.min(pts.length - 1, i))], out = []; for (let i = 0; i <= n; i++) { const s = i / n * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(s)), t = s - k, a = P(k - 1), b = P(k), c = P(k + 1), d = P(k + 2); out.push([0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } return out; };
  const ribbon = (r, pts, w, { n = 18, rag = 0.5 } = {}) => { // pointed at both ends, ragged between
    const q = along(pts, n), A = [], B = [];
    q.forEach(([x, y], i) => { if (!i) return A.push([x, y, 1]); if (i === n) return A.push([x, y, 1]); const a = q[i - 1], b = q[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, k = w / 2 * Math.pow(Math.sin(Math.PI * i / n), 0.62), g = () => k * (1 - rag / 2 + rag * r()), u = g(), v = g(); A.push([x + nx * u, y + ny * u]); B.unshift([x - nx * v, y - ny * v]); });
    return [...A, ...B]; };
  const bead = (p, x, y, s, o = {}) => p.piece(blob([[x, y + s * 1.7, 1], [x + s * 0.62, y + s * 0.2], [x + s * 0.66, y - s * 0.5], [x, y - s], [x - s * 0.66, y - s * 0.5], [x - s * 0.62, y + s * 0.2]]), { tone: 1, dir: 90, ...o });
  /* it runs down from x, y: a thread, and the drop that pulls it */
  const run = (p, x, y, len, w, { sway = 0.1 } = {}) => { p.piece(blob([[x - w * 0.5, y, 1], [x + w * 0.5, y, 1], [x + w * 0.34 + sway * w, y - len * 0.5], [x + w * 0.3, y - len * 0.86], [x + w * 0.72, y - len], [x, y - len - w * 0.9], [x - w * 0.72, y - len], [x - w * 0.3, y - len * 0.86], [x - w * 0.22 + sway * w, y - len * 0.5]]), { tone: 1, dir: 90 }); };
  /* the skin split open along a lash: a swollen, dark edge, the raw inside, and what comes out of it */
  const weal = (p, r, pts, w, { runs = [], core = true, dir = 60 } = {}) => {
    p.piece(blob(ribbon(r, pts, w * 1.7, { rag: 0.4, n: 22 })), { tone: 0.26, dir });
    for (const [t, len, k = 0.4] of runs) { const [x, y] = along(pts, 40)[Math.round(t * 40)]; run(p, x, y, len, w * k); }
    p.piece(blob(ribbon(r, pts, w, { rag: 0.8, n: 30 })), { tone: 1, dir: 0 });
    const q = along(pts, 40); for (let i = 0; i < 7; i++) { const k = 5 + Math.floor(r() * 30), [x, y] = q[k], [a, b] = q[k + 1], d = Math.hypot(a - x, b - y) || 1, m = i % 2 ? 1 : -1, nx = -(b - y) / d * m, ny = (a - x) / d * m, l = w * (0.7 + r() * 0.5); p.piece(poly([[x - (a - x) * 0.5, y - (b - y) * 0.5], [a, b], [x + nx * l + (a - x) * (r() * 3), y + ny * l + (b - y) * (r() * 3)]]), { tone: 1, dir: 0 }); } // the edges are torn
    if (core) p.piece(blob(ribbon(r, q.slice(5, 35), w * 0.36, { rag: 1, n: 24 })), { tone: 0 });
  };

  /* ---------- on the stage ---------- */
  /* a pool on the floor, about x, z; w across and d deep. It spreads (moves: s from 0 to 1) from its middle, where it comes from */
  const pool = (id, x, z, [w, d], seed, { rough = 1, drops = 5, y = 0.06, shine = 0.3, dry = false, ...o } = {}) => { const r = seeded(seed), W = w * 0.72, D = d * 0.72, p = new Plate(-W, -D, 2 * W, 2 * D, 70), edge = spread(r, [0, 0], [w, d], { rough });
    p.piece(blob(edge), { tone: dry ? 0.8 : 0.94, dir: 90, puff: d * 0.16 }); p.line(blob(edge.map(([a, b]) => [a * 0.93, b * 0.88])), 0.045, 0.4, 90);
    for (let i = 0; i < drops; i++) { const t = r() * 6.28, k = 0.58 + r() * 0.1; p.piece(blob(spread(r, [Math.cos(t) * w * k, Math.sin(t) * d * k], [0.1 + r() * 0.16, 0.16 + r() * 0.24], { rough: 0.6, n: 10 })), { tone: 1, dir: 90 }); }
    if (shine) for (let i = 0; i < 3; i++) { const a = -0.26 + i * 0.2 + r() * 0.06, b = 0.12 - i * 0.14; p.line(open([[w * (a - shine * 0.3), d * b], [w * a, d * (b + 0.03)], [w * (a + shine * 0.36), d * (b - 0.01)]]), d * 0.045, 0); }
    return { p, z: z - D, floor: y, shift: x, id, grows: true, from: 'down', ...INK, ...(dry ? { spot: DRY } : {}), ...o }; };
  /* drops on the ground: [[x, z, size], ...] */
  const drops = (id, list, seed, o = {}) => { const r = seeded(seed), xs = list.map(q => q[0]), zs = list.map(q => q[1]), x0 = Math.min(...xs) - 0.5, x1 = Math.max(...xs) + 0.5, z0 = Math.min(...zs) - 0.5, z1 = Math.max(...zs) + 0.5, p = new Plate(x0, 0, x1 - x0, z1 - z0, 70);
    for (const [x, z, s] of list) { p.piece(blob(spread(r, [x, z1 - z], [s, s * 1.5], { rough: 0.9, n: 12 })), { tone: 1, dir: 90 }); for (let i = 0; i < 2; i++) p.piece(oval(x + (r() - 0.5) * s * 2.4, z1 - z + (r() - 0.5) * s * 2.6, s * 0.12, s * 0.2), { tone: 1, dir: 90 }); }
    return { p, z: z0, floor: 0.055, id, from: 'down', ...INK, ...o }; };
  /* where somebody bleeding has dragged himself: a broken, smeared band from x0 to x1 */
  const trail = (id, [x0, z0], [x1, z1], w, seed, o = {}) => { const r = seeded(seed), a = Math.min(x0, x1) - 0.6, b = Math.max(x0, x1) + 0.6, near = Math.max(z0, z1) + 0.6, far = Math.min(z0, z1) - 0.6, p = new Plate(a, 0, b - a, near - far, 60), n = Math.max(4, Math.round(Math.abs(x1 - x0) / 0.9));
    for (let i = 0; i < n; i++) { const u = (i + 0.08 + r() * 0.1) / n, v = (i + 0.62 + r() * 0.42) / n, at = t => [x0 + (x1 - x0) * t, near - (z0 + (z1 - z0) * t) + (r() - 0.5) * 0.14]; p.piece(blob(ribbon(r, [at(u), at((u + v) / 2), at(v)], w * (0.6 + r() * 0.7), { rag: 0.8, n: 12 })), { tone: 0.95, dir: 0 }); for (let k = 0; k < 3; k++) { const q = at(u + (v - u) * r()); p.piece(oval(q[0], q[1] + (r() - 0.5) * w * 2, 0.03 + r() * 0.05, 0.05 + r() * 0.08), { tone: 1, dir: 90 }); } }
    return { p, z: far, floor: 0.05, id, from: 'down', ...INK, ...o }; };

  /* ---------- on a figure, in hundredths of a unit ---------- */
  const paint = (p, r, list, o = {}) => { for (const [pts, w, rag = 0.5] of list) p.piece(blob(ribbon(r, pts, w, { rag })), { tone: 1, dir: 90, ...o }); };
  /* a head that has been struck (looking right): the split in the crown, the hair wet with it, and what runs over the brow, the cheek and the nape */
  const struck = (seed = 5, { fresh = false } = {}) => ({ on: 'head', at: [0, 0], z: 1.2, ...WORN, box: [-56, -50, 136, 170], draw(p) { // fresh: in the first second
    const r = seeded(seed);
    p.piece(blob(spread(r, [4, 80], fresh ? [36, 16] : [50, 24], { rough: 1.2, n: 34 })), { tone: 1, dir: 70 });
    if (fresh) paint(p, r, [[[[18, 80], [30, 70], [35, 60]], 6], [[[2, 78], [4, 64], [0, 56]], 5]]);
    else paint(p, r, [[[[20, 80], [35, 66], [32, 48], [25, 36], [24, 14]], 9], [[[6, 74], [11, 54], [5, 36], [11, 14], [16, -8]], 8], [[[-10, 78], [-18, 58], [-16, 34], [-20, 12], [-18, -8]], 9], [[[30, 71], [44, 54], [48, 41]], 5]]);
    for (const [x, y, k] of fresh ? [[35, 57, 2.6], [0, 52, 2.6], [44, 78, 2], [-20, 98, 2.2]] : [[24, 12, 4], [16, -10, 3.6], [-18, -11, 4], [48, 39, 2.6], [36, 20, 2], [2, 24, 2.2], [40, 74, 2]]) bead(p, x, y, k);
    p.piece(blob(ribbon(r, [[-16, 87], [4, 85], [26, 73]], 9, { rag: 1.1, n: 22 })), { tone: 0, dir: 0 }); paint(p, r, [[[[-10, 86], [5, 83], [19, 77]], 3, 1]], { dir: 0 }); // the split itself
  } });
  /* somebody else's blood: wiped over forehead and cheek with wet fingers */
  const smeared = (seed = 31) => ({ on: 'head', at: [0, 0], z: 0.95, ...WORN, box: [-24, -30, 100, 130], draw(p) {
    const r = seeded(seed);
    paint(p, r, [[[[2, 80], [20, 76], [38, 66]], 8, 0.9], [[[6, 71], [24, 67], [40, 58]], 7, 0.9], [[[12, 62], [26, 59], [38, 52]], 4, 1], [[[0, 44], [10, 28], [16, 6]], 10, 0.9], [[[11, 44], [21, 27], [26, 6]], 9, 0.9], [[[22, 38], [31, 24], [34, 10]], 6, 1]], { dir: 20 });
    for (const [x, y, k] of [[-4, 60, 2.4], [42, 44, 2], [6, 0, 2.2], [36, 0, 1.8], [-8, 30, 2]]) p.piece(oval(x, y, k * 0.8, k), { tone: 1, dir: 90 });
  } });
  /* a face that has been kicked or struck with the fist: out of the nose, over the lips, the chin and the throat, and a split over the eye; dx, dy: how far this nose is from the common one */
  const beaten = (seed = 15, { dx = 0, dy = 0, first = false, ...o } = {}) => ({ on: 'head', at: [0, 0], z: 1.15, ...WORN, box: [-60, -76, 146, 180], draw(p) { // first: after the first blow
    const r = seeded(seed), at = l => l.map(([x, y]) => [x + dx, y + dy]);
    if (first) paint(p, r, [[at([[48, 31], [47, 21], [44, 10]]), 9, 0.6]]);
    else paint(p, r, [[at([[48, 32], [47, 20], [43, 5], [41, -12], [36, -32]]), 17, 0.6], [at([[45, 24], [35, 13], [27, -4], [20, -30]]), 12, 0.7], [at([[46, 30], [28, 32], [4, 23]]), 12, 1], [at([[14, 63], [27, 69], [39, 63]]), 7, 0.9], [at([[34, 67], [40, 54], [38, 42]]), 6, 0.6], [at([[20, 66], [15, 48], [10, 30]]), 7, 0.7]]);
    for (const [x, y, k] of first ? [[45, 6, 2.6]] : [[42, -16, 3.4], [35, -36, 3.4], [20, -34, 3], [2, 20, 2.6], [10, 26, 2.4]]) bead(p, x + dx, y + dy, k);
  }, ...o });
  /* a shot that has only grazed: across the cheek and through the ear */
  const grazed = (seed = 27) => ({ on: 'head', at: [0, 0], z: 1.1, ...WORN, box: [-40, -50, 110, 130], draw(p) { const r = seeded(seed); paint(p, r, [[[[43, 28], [30, 35], [14, 40], [0, 47]], 8, 1.1], [[[34, 33], [22, 36], [8, 44]], 5, 1.2], [[[-8, 48], [-13, 32], [-9, 14], [-13, -4], [-9, -24]], 7, 0.7], [[[-4, 42], [-3, 28], [-6, 16]], 4, 0.8], [[[19, 38], [22, 28], [20, 15]], 4.6, 0.8]]);
    p.piece(blob(spread(r, [-8, 50], [15, 13], { rough: 1.7, n: 22 })), { tone: 1, dir: 40 }); bead(p, 20, 11, 2.4); bead(p, -9, -27, 3.2); for (const [x, y, k] of [[-22, 58, 2], [-27, 50, 1.6], [-18, 64, 1.4], [30, 24, 1.6], [-20, 30, 1.8]]) p.piece(oval(x, y, k, k * 0.8), { tone: 1 }); } });
  /* a fore-arm laid bare: what is left of the sleeve hangs at the elbow */
  const bareArm = (k, z, { tone = 1, sleeve = 0.5, ...o } = {}) => ({ on: 'fore' + k, at: [0, 0], z, spot: 0, box: [-34, -112, 68, 140], draw(p) {
    p.piece(blob([[-13, 6], [0, 10], [13, 6], [12.5, -22], [9, -56], [7.5, -76, 1], [-7.5, -76, 1], [-9, -54], [-13, -20]]), { tone, dir: 84, puff: 10, edge: 2 }); p.line(open([[4, -24], [3, -56]]), 1.5, 0.3);
    p.piece(blob([[-18, 14], [0, 20], [18, 13], [20, -14, 1], [10, -3], [3, -19, 1], [-6, -4], [-20, -17, 1]]), { tone: sleeve, dir: 10, puff: 6, edge: 2 }); }, ...o });
  /* blows that have not bled, or no longer do: patches under the skin; `list`: [x, y, w, h, depth] */
  const BRUISE = '#8a3f63';
  const bruises = (list, { seed = 19, eye, ...o } = {}) => ({ on: 'head', at: [0, 0], z: 1.05, spot: BRUISE, spotK: 1, glow: 0.06, box: [-60, -60, 150, 170], draw(p) { const r = seeded(seed); for (const [x, y, w, h, t = 0.7] of list) p.piece(blob(spread(r, [x, y], [w, h], { rough: 0.8 })), { tone: t, dir: 20 + r() * 40, puff: 6, edge: 0 }); if (eye) p.hole(blob(eye)); }, ...o });
  /* sores: raw, ragged places that have broken open here and there, small ones about them, and what runs out; `list`: [x, y, size] */
  const sores = (on, z, list, { seed = 23, box = [-80, -130, 170, 300], ...o } = {}) => ({ on, at: [0, 0], z, ...WORN, spot: DRY, glow: 0.7, box, draw(p) { const r = seeded(seed); for (const [x, y, s] of list) { const a = 0.75 + r() * 0.7, b = 0.7 + r() * 0.5;
    p.piece(blob(spread(r, [x, y], [s * 2 * a, s * 2 * b], { rough: 2.1, n: 26 })), { tone: 1, dir: 60 }); for (let i = 0; i < 3; i++) p.piece(oval(x + (r() - 0.5) * s * 3.6, y + (r() - 0.5) * s * 3.2, s * (0.14 + r() * 0.16), s * (0.12 + r() * 0.2)), { tone: 1 });
    for (let i = 0; i < 3; i++) { const u = x + (r() - 0.5) * s * 1.1 * a, v = y + (r() - 0.5) * s * 0.9 * b, d = r() * 3; p.line(open([[u - Math.cos(d) * s * 0.3, v - Math.sin(d) * s * 0.26], [u + s * 0.05, v + s * 0.05], [u + Math.cos(d) * s * 0.34, v + Math.sin(d) * s * 0.3]]), s * 0.17, 0); }
    if (s > 5) run(p, x + s * 0.3, y - s * 0.6, s * (0.7 + r() * 0.8), s * 0.26); } }, ...o });
  /* fingers that have been bitten: it runs over the hand, and down the wrist if the hand is held up */
  const bitten = (k, z, { up = true } = {}) => ({ on: 'hand' + k, at: [0, 0], z, ...WORN, box: [-24, -46, 50, 74], draw(p) { const r = seeded(33); p.piece(blob([[-9, -14], [-8, -24], [-3, -32], [4, -32], [9, -22], [10, -12], [5, -16], [0, -9], [-5, -15]]), { tone: 1, dir: 80 }); paint(p, r, up ? [[[[3, -28], [4, -10], [1, 6], [4, 20]], 7, 0.6], [[[-5, -26], [-6, -8], [-4, 8]], 5, 0.6], [[[8, -20], [13, -12], [11, -4]], 4]] : [[[[-2, -22], [0, -34], [1, -42]], 6]]); } });
  /* what comes through a bandage on the hand */
  const seeping = (k, z, { size = 1 } = {}) => ({ on: 'hand' + k, at: [0, 0], z, ...WORN, box: [-26, -46, 62, 52], draw(p) { const r = seeded(35); p.piece(blob(spread(r, [-1, -25], [21 * size, 22 * size], { rough: 1.3, n: 26 })), { tone: 1, dir: 20 }); p.line(open([[-9, -22], [0, -25], [8, -20]]), 1.6, 0); } });
  /* a hand that has been in it, and the cuff above */
  const redHand = (rig, k, z) => ({ ...rig.parts['hand' + k], on: 'hand' + k, at: [0, 0], z, ...WORN });
  const redCuff = (k, z, seed = 12, o = {}) => ({ on: 'fore' + k, at: [0, 0], z, ...WORN, ...o, box: [-34, -112, 68, 132], draw(p) { const r = seeded(seed); p.piece(blob([[-11, -72], [11, -72], [10, -58], [6, -50], [3, -57], [-2, -44], [-6, -56], [-10, -52]]), { tone: 1, dir: 0 }); for (const [x, y, k2] of [[4, -38, 2.4], [-5, -32, 1.8]]) p.piece(oval(x, y, k2, k2 * 1.4), { tone: 1 }); } });
  /* his coat, "stained with blood in patches over the pocket in which he had put his handkerchief": worn, or hanging from somebody's hand */
  const pocket = (o = {}) => ({ on: 'tails', at: [0, 0], z: 0.5, ...WORN, spot: DRY, box: [-86, -128, 176, 156], draw(p) { const r = seeded(21); p.piece(blob(spread(r, [-25, -34], [32, 52], { rough: 1.5, n: 34 })), { tone: 1, dir: 84, puff: 4 }); p.piece(blob(spread(r, [-10, -56], [17, 20], { rough: 1.3 })), { tone: 1, dir: 84 }); for (const [x, y, k] of [[-4, -36, 2.6], [-31, -68, 3], [-1, -70, 2]]) p.piece(oval(x, y, k * 0.8, k), { tone: 1 }); p.line(open([[-27, -14], [-31, -56]]), 1.8, 0); }, ...o });
  const coatPatch = (o = {}) => ({ z: 4.2, hang: 0, ...WORN, spot: DRY, box: [-52, -150, 104, 170], draw(p) { const r = seeded(22); p.piece(blob(spread(r, [-15, -78], [32, 54], { rough: 1.6, n: 36 })), { tone: 1, dir: 84, puff: 5 }); p.piece(blob(spread(r, [6, -98], [18, 22], { rough: 1.4 })), { tone: 1, dir: 84 }); for (const [x, y, k] of [[14, -76, 2.8], [-22, -116, 3], [10, -122, 2.2]]) p.piece(oval(x, y, k * 0.8, k), { tone: 1 }); p.line(open([[-14, -56], [-18, -100]]), 1.8, 0); }, ...o });
  /* cloth that is soaked: a patch with a ragged edge, and the folds still to be seen in it; `list`: [[x, y], [w, h]], ... */
  const soaked = (on, z, list, { seed = 3, folds = [], box = [-80, -160, 170, 320], runs = [], at = [0, 0], ...o } = {}) => ({ on, at, z, ...WORN, box, draw(p) { const r = seeded(seed); for (const [c, d, rough = 1] of list) p.piece(blob(spread(r, c, d, { rough, n: 34 })), { tone: 0.95, dir: 80, puff: 6 }); for (const [x, y, l, w] of runs) run(p, x, y, l, w); for (const f of folds) p.line(open(f), 2.2, 0); }, ...o });
  /* the handkerchief: hanging from the hand, pressed on something, crushed in the fist */
  const CLOTH = { hang: [[-8, 8], [8, 8], [14, -12], [27, -38], [35, -68, 1], [17, -56], [8, -82, 1], [-7, -58], [-26, -72, 1], [-22, -40], [-12, -12]], wad: [[-14, 8], [2, 13], [12, 6], [30, 10, 1], [23, -6], [34, -22, 1], [17, -25], [12, -44, 1], [-2, -31], [-19, -40, 1], [-18, -20], [-32, -8, 1], [-19, -3]], fist: [[-13, 2], [-29, -8, 1], [-18, -16], [-25, -32, 1], [-6, -29], [3, -43, 1], [12, -27], [31, -31, 1], [18, -13], [27, 1, 1], [6, 6]], dry: [[-20, 3], [-9, 15], [4, 13], [16, 12], [25, 2], [56, -13, 1], [30, -25], [16, -26], [10, -66, 1], [-12, -30], [-22, -22], [-33, -8]] };
  const kerchief = (form, { part, z = 4, on = 'handF', at = [2, -14], ...o } = {}) => ({ on, at, z, spot: 0, glow: 0.3, box: [-50, -100, 100, 130], ...(part ? { ...WORN, z: z + 0.05 } : {}), draw(p) {
    const q = CLOTH[form], r = seeded(8), lines = { hang: [[[-3, 4], [-9, -24], [-16, -60]], [[1, 4], [1, -30], [5, -66]], [[5, 4], [13, -26], [24, -56]]], wad: [[[-11, 5], [-3, -5], [10, -3], [27, 9]], [[-29, -8], [-13, -13], [1, -9]], [[4, -11], [15, -19], [31, -21]], [[-16, -37], [-7, -24], [2, -24], [11, -41]], [[-1, 11], [6, 3], [16, 4]]], fist: [[[-14, -6], [-4, -12], [4, -8], [15, -11]], [[-10, -22], [-1, -15], [6, -25]], [[-3, -13], [0, -3]]], dry: [[[24, -14], [46, -14]], [[-4, -30], [6, -56]]] }[form];
    if (part === 1) p.piece(blob(spread(r, form === 'wad' ? [2, -18] : [2, -26], [22, 22], { rough: 1.4 })), { tone: 1, dir: 20 });
    else if (part === 2) p.piece(blob(spread(r, form === 'wad' ? [1, -15] : [1, -30], form === 'wad' ? [42, 38] : [40, 62], { rough: 1.3, n: 30 })), { tone: 1, dir: 20 });
    else if (part === 4) { const B = [[-19, 3], [-6, 13.5], [12, 11], [27, -2], [20, -20], [6, -36], [-15, -24], [-29, -9]], P = [-8, 0], Q = [9, -4], R = [-6, -17], S = [9, -19]; // dried, in hard folds, and only the corners still white
      [[[B[0], B[1], P], 0.95, 20], [[B[1], B[2], Q, P], 0.6, 70], [[B[2], B[3], Q], 1, 110], [[B[3], B[4], S, Q], 0.55, 30], [[P, Q, S, R], 1, 160], [[S, B[4], B[5], R], 0.75, 100], [[R, B[5], B[6]], 0.5, 40], [[R, B[6], B[7], P], 0.9, 130], [[B[7], B[0], P], 0.6, 80]].forEach(([f, tone, dir]) => p.piece(poly(f), { tone, dir, puff: 3, edge: 1.3 })); }
    else p.piece(blob(part === 3 ? q.map(([x, y, k], i) => (form === 'hang' && i === 8 ? [x + 8, y + 16, k] : [x, y, k])) : q), { tone: part ? 0.95 : 1, dir: 84, puff: 7, edge: form === 'dry' ? 4 : 2.2 });
    if (part !== 4) for (const l of lines) p.line(open(l), 2, 0);
  }, ...o });

  /* the end of the pestle that has hit */
  const pestle = p => { const r = seeded(6); p.piece(blob(spread(r, [0, -42], [24, 24], { rough: 0.7 })), { tone: 1, dir: 90 }); paint(p, r, [[[[-4, -36], [-3, -22], [-4, -6]], 6], [[[6, -36], [5, -26], [6, -16]], 5]]); };

  KT.BLOOD = { pestle, FRESH, DRY, INK, WORN, spread, along, ribbon, bead, run, weal, pool, drops, trail, paint, struck, smeared, beaten, grazed, bareArm, bruises, sores, bitten, seeping, redHand, redCuff, pocket, coatPatch, soaked, kerchief };

  /* ---------- the nag of Nekrasov's poem: "a feeble little nag", thin enough to count its ribs. It has a neck and a head of its own (poll), and carries every stroke it has been given ---------- */
  const HIDE = 0.95;
  const thigh = t => ({ box: [-56, -126, 104, 184], draw(p) { p.piece(blob([[-46, 26], [-24, 46], [12, 42], [32, 18], [31, -14], [16, -42], [0, -76], [-9, -102], [-22, -112], [-33, -102], [-27, -72], [-32, -38], [-48, -4]]), { tone: t, dir: 78, puff: 20, edge: 5 }); p.line(open([[22, 12], [18, -20], [2, -52]]), 2.2); p.line(open([[-14, -70], [-18, -92]]), 2); } });
  const hock = t => ({ box: [-26, -106, 60, 126], draw(p) { p.piece(blob([[-13, 8], [-2, 14], [9, 6], [5, -14], [4, -52], [8, -66], [17, -76], [13, -84], [-6, -82], [-8, -62], [-7, -20], [-15, -2]]), { tone: t, dir: 88, puff: 7, edge: 5 }); p.piece(poly([[-5, -78], [16, -76], [24, -94], [-7, -94]]), { tone: 0.12, dir: 0, edge: 2 }); for (let i = 0; i < 5; i++) p.line(open([[-7 - i % 2 * 2, -58 - i * 5], [-13, -68 - i * 5]]), 1.6, t); } });
  const upper = t => ({ box: [-32, -124, 66, 170], draw(p) { p.piece(blob([[-22, 26], [4, 36], [25, 18], [21, -18], [11, -60], [9, -90], [13, -102], [5, -113], [-8, -111], [-13, -100], [-9, -84], [-11, -48], [-22, -8]]), { tone: t, dir: 86, puff: 13, edge: 5 }); p.line(open([[8, 6], [4, -40]]), 2); } });
  const cannon = t => ({ box: [-26, -132, 60, 150], draw(p) { p.piece(blob([[-11, 8], [3, 13], [13, 3], [8, -14], [5, -40], [5, -76], [11, -88], [17, -100], [13, -106], [-4, -106], [-3, -96], [-7, -84], [-5, -48], [-7, -16], [-13, -2]]), { tone: t, dir: 90, puff: 6, edge: 5 }); p.piece(poly([[-3, -102], [16, -100], [25, -119], [-6, -119]]), { tone: 0.12, dir: 0, edge: 2 }); for (let i = 0; i < 5; i++) p.line(open([[-5, -80 - i * 4], [-12, -90 - i * 4]]), 1.6, t); } });
  const RIBS = [58, 71, 84, 97, 110, 122];
  const strap = (p, pts, w) => { p.line(open(pts), w + 2.4, 0); p.line(open(pts), w, 0.12, 0); p.line(open(pts), 1.1, 0.9); };
  /* the strokes on its flank, in the order in which they fall: from the haunch, slantwise over the ribs */
  const STROKES = [[[-40, 54], [-16, 30], [4, -10]], [[18, 68], [46, 40], [70, -8]], [[62, 54], [94, 28], [118, -26]], [[106, 60], [136, 32], [158, -22]], [[-14, 66], [38, 24], [96, -2]], [[44, 58], [102, 18], [152, -6]], [[154, 74], [122, 38], [80, -30]]];
  const scar = (i, r = seeded(40 + i)) => ({ on: 'torso', at: [0, 0], z: 1.2 + i * 0.01, ...WORN, box: [-60, -90, 240, 190], draw: p => weal(p, r, STROKES[i], 5.4 + (i % 3) * 0.8, { runs: [[0.4, 16 + i % 3 * 7, 0.42], [0.74, 24 - i % 2 * 9, 0.48]], core: false, dir: 30 + i * 17 }) });
  const nag = () => ({ id: null, spot: '#fff', rig: 'beast', leg: 1.33, sole: 0, hooves: { thF: [[8.5, -94], -0.02], thB: [[8.5, -94], -0.32], armF: [[9.5, -119], 1.8], armB: [[9.5, -119], 1.6] }, parts: {
    tails: { box: [-72, -190, 96, 214], on: 'root', at: [-50, 46], z: -1, draw(p) { p.piece(blob([[-4, 12], [9, 2], [2, -40], [-2, -92], [-8, -156, 1], [-18, -118], [-28, -168, 1], [-34, -104], [-32, -44], [-20, -2]]), { tone: 0.3, dir: 86, puff: 11, edge: 2.4 }); for (const x of [-22, -14, -6]) p.line(open([[x * 0.4, 0], [x - 4, -60], [x - 6, -120]]), 1.8, 0.7); } },
    thB: { ...thigh(HIDE * 0.5), on: 'root', at: [10, -4], z: -2 }, shB: { ...hock(HIDE * 0.5), on: 'thB', at: [-20, -102], z: -2.1 },
    armB: { ...upper(HIDE * 0.5), on: 'torso', at: [190, -18], z: -2, scale: 1.085 }, foreB: { ...cannon(HIDE * 0.5), on: 'armB', at: [1, -102], z: -2.1 },
    duga: { box: [120, -10, 170, 250], on: 'torso', at: [0, 0], z: -0.6, draw(p) { const a = [[148, 8], [146, 104], [168, 186], [206, 210], [244, 180], [260, 104], [250, 12]]; p.line(open(a), 17, 0); p.line(open(a), 12, 0.85, 30); p.line(open(a.map(([x, y]) => [x - 2, y - 2])), 1.6, 0); } },
    torso: { box: [-96, -84, 344, 196], on: 'root', at: [0, 0], z: 0, draw(p) {
      p.piece(blob([[-60, 22], [-52, 54], [-22, 70], [10, 78, 1], [40, 57], [86, 47], [124, 56], [156, 81], [188, 78], [215, 36], [214, -8], [190, -42], [148, -52], [104, -45], [58, -24], [24, -10], [-8, -34], [-46, -20]]), { tone: HIDE, dir: 6, puff: 36, edge: 6, folds: g => { g.lineWidth = 6; for (const x of RIBS) { g.strokeStyle = '#fff'; g.stroke(open([[x, 40], [x + 11, 6], [x + 3, -34]])); g.strokeStyle = '#000'; g.stroke(open([[x + 7, 40], [x + 18, 6], [x + 10, -34]])); } } });
      for (const x of RIBS) p.line(open([[x + 6, 36], [x + 16, 4], [x + 8, -32]]), 2.3); // "thin enough to count": the ribs
      p.cut(blob([[22, 50], [40, 48], [50, 30], [42, 8], [26, 6], [18, 28]]), { tone: 0.2, dir: 70 }); // the hollow flank
      p.piece(blob([[-8, 66], [8, 77], [24, 64], [18, 50], [0, 50]]), { tone: 0.95, dir: 40, puff: 10, edge: 0 }); p.line(open([[-10, 62], [2, 48], [20, 50]]), 2.2); // the hip bone
      for (let i = 0; i < 11; i++) p.piece(oval(42 + i * 10.5, 53.5 - Math.sin(i / 10 * 3.14) * 5 + (i > 7 ? (i - 7) * 7 : 0), 4, 2.6), { tone: 1, dir: 0, edge: 1.2 }); // the backbone
      p.line(open([[168, 70], [190, 28], [186, -14]]), 2.6); p.line(open([[176, -20], [160, -40]]), 2);
      strap(p, [[134, 62], [142, 8], [136, -52]], 8); strap(p, [[138, 4], [60, 12], [-10, 6], [-58, 14]], 6); strap(p, [[-20, 70], [-24, 40], [-14, 6]], 4); // the harness
    } },
    thF: { ...thigh(HIDE), on: 'root', at: [-6, -4], z: 1 }, shF: { ...hock(HIDE), on: 'thF', at: [-20, -102], z: 0.9 },
    armF: { ...upper(HIDE), on: 'torso', at: [176, -20], z: 1, scale: 1.085 }, foreF: { ...cannon(HIDE), on: 'armF', at: [1, -102], z: 0.9 },
    head: { box: [-64, -80, 200, 196], on: 'torso', at: [184, 42], z: 1.6, draw(p) {
      p.piece(blob([[-36, 28], [-6, 46], [34, 66], [72, 90], [94, 96], [114, 82], [106, 58], [78, 34], [52, 2], [34, -36], [14, -58], [-12, -52], [-34, -14]]), { tone: HIDE, dir: 48, puff: 22, edge: 6 }); p.line(open([[90, 60], [58, 26], [30, -20]]), 2.4); p.line(open([[70, 62], [36, 28], [8, -20]]), 2);
      const r = seeded(9); for (let i = 0; i < 20; i++) { const u = i / 19, x = 92 - u * 122, y = 98 - u * 66, l = 30 + r() * 26; p.piece(blob([[x - 6, y + 3], [x + 6, y + 4], [x - 1, y - l * 0.6], [x - 10 - r() * 8, y - l, 1], [x - 10, y - l * 0.5]]), { tone: 0.12 + r() * 0.24, dir: 92, puff: 3, edge: 1.4 }); }
    } },
    poll: { box: [-44, -132, 160, 200], on: 'head', at: [96, 82], z: 2, face: 1, draw(p) {
      p.piece(blob([[-8, 12], [-24, 30], [-20, 50, 1], [-2, 36], [6, 18]]), { tone: HIDE * 0.6, dir: 78, puff: 5, edge: 2 }); // the ears laid back
      p.piece(blob([[-10, 14], [12, 22], [32, 8], [56, -28], [78, -58], [93, -72], [96, -90], [84, -101], [68, -98], [56, -83], [38, -60], [10, -53], [-14, -34], [-20, -6]]), { tone: 1, dir: -52, puff: 19, edge: 6 });
      p.piece(blob([[6, 14], [-8, 34], [-2, 54, 1], [14, 38], [20, 16]]), { tone: HIDE, dir: 80, puff: 6, edge: 2.2 });
      p.line(open([[-14, -26], [12, -20], [26, -40]]), 2.2); p.line(open([[44, -12], [66, -44], [80, -62]]), 1.8); p.line(open([[92, -88], [76, -83], [64, -74]]), 2.6); p.cut(blob([[14, 8], [24, 8], [28, 0], [18, -2]]), { tone: 0.2, dir: 40 });
      p.piece(blob([[82, -68], [89, -73], [88, -83], [81, -80]]), { tone: 0.02, edge: 1.6 });
      p.piece(blob([[20, -8], [30, -3], [41, -9], [36, -19], [25, -19]]), { tone: 1, dir: 0, edge: 2.2 }); p.cut(oval(31, -11.5, 6.6, 6.2), { tone: 0.02 }); p.cut(oval(33, -9.5, 1.9), { tone: 1 }); p.line(open([[17, -5], [29, 1], [43, -8]]), 2.6);
      strap(p, [[6, 18], [26, -28], [52, -64]], 4.4); strap(p, [[72, -42], [60, -56], [46, -70]], 4.4); p.line(oval(53, -65, 6), 2.6, 1);
      const r = seeded(4); for (let i = 0; i < 7; i++) p.piece(blob([[-6 + i * 4, 22], [2 + i * 4, 21], [10 + i * 4 + r() * 5, -2 - r() * 8, 1], [1 + i * 4, 8]]), { tone: 0.12 + r() * 0.2, dir: 100, edge: 1.4 });
    } },
    collar: { box: [-60, -90, 120, 180], on: 'torso', at: [198, 18], z: 2.3, draw(p) { p.piece(oval(0, 0, 17, 66, 0.3), { tone: 0.22, dir: 74, puff: 12, edge: 2.6 }); p.line(open([[-26, 58], [2, 40], [18, 0], [24, -52]]), 6.4, 0); p.line(open([[-26, 58], [2, 40], [18, 0], [24, -52]]), 4, 1, 80); } },
    shaft: { box: [-230, -40, 470, 80], on: 'torso', at: [0, 0], z: 2.6, draw(p) { p.piece(poly([[-224, -22], [214, 4], [214, 13], [-224, -9]]), { tone: 0.85, dir: 3, puff: 4, edge: 2.4 }); p.line(oval(206, 10, 7, 12), 3.4, 0.2); } },
    ...Object.fromEntries(STROKES.map((_, i) => ['w' + (i + 1), scar(i)])),
    /* across the eyes */
    cut1: { on: 'poll', at: [0, 0], z: 2.05, ...WORN, box: [-44, -120, 150, 160], draw: p => weal(p, seeded(60), [[2, 16], [26, 0], [58, -26]], 3.6, { runs: [[0.6, 20, 0.6]], core: false }) },
    cut2: { on: 'poll', at: [0, 0], z: 2.06, ...WORN, box: [-44, -140, 150, 180], draw: p => weal(p, seeded(61), [[-4, -18], [24, -24], [58, -44]], 3.6, { runs: [[0.35, 20, 0.6], [0.7, 26, 0.6]], core: false }) },
  } });
  Object.assign(CAST, { nag });

  /* how a horse stands, sinks, strains, and takes a blow */
  KT.NAG = {
    stand: { head: -16, poll: 12, armF: 2, foreF: 0, armB: -4, foreB: 0, thF: 4, shF: 2, thB: -8, shB: 6, tails: 0 },
    tired: { head: -40, poll: 26, torso: -1, armF: 4, foreF: -3, armB: -6, foreB: 0, thF: 6, shF: 0, thB: -8, shB: 8, tails: 0 },
    strain: { x: 0, y: -6, torso: -2, head: -46, poll: 44, armF: -22, foreF: 4, armB: 14, foreB: -10, thF: -24, shF: 8, thB: 8, shB: -6, tails: 10 },
    down: { y: -34, torso: -30, head: -14, poll: 44, armF: 42, foreF: -100, armB: 30, foreB: -92, thF: 24, shF: -40, thB: 8, shB: -26, tails: 4 }, // on its knees
    hit: { y: -14, torso: 3, head: 14, poll: 40, armF: 18, foreF: -26, armB: 8, foreB: -14, thF: 26, shF: -40, thB: 14, shB: -30, tails: -26 },
    gasp: { head: -30, poll: 34, torso: 0, armF: 10, foreF: -10, armB: -10, foreB: 2, thF: 10, shF: -8, thB: -12, shB: 10, tails: -6 },
    stepA: { y: 0, torso: -1.6, head: -38, poll: 48, armF: 26, foreF: -22, armB: -22, foreB: 2, thF: -24, shF: 4, thB: 22, shB: -26, tails: 14 },
    stepB: { y: -3, torso: -0.4, head: -48, poll: 34, armF: -24, foreF: 2, armB: 24, foreB: -24, thF: 22, shF: -28, thB: -24, shB: 6, tails: -10 },
  };
})();
