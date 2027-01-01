/* The insect of Dmitri's confession, and the people around it: "I am that insect, brother, and it is said of me specially. All we Karamazovs are such insects" (III.3, III.4). It is an image in his mouth: it is seen while he confesses (cues-13.js), and in no other scene. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, oval, rect, CAST, PROPS, makeHead: head, womanRig, over } = KT;
  const open = (pts, k) => blob(pts, true, k);
  const give = (r, ...parts) => (Object.assign(r.parts, ...parts), r);

  /* Seen from above, as in a cabinet: six legs, two feelers, a horny back. The middle of its body is the point on which it stands or is carried, its head is up; the joints borrow the people's names, so that it runs when they walk.
     k: how large it is drawn. shade: a shadow on a lighted sheet, all black. It has nobody's colour: it is the same insect in all of them, and black with a white edge can be seen on every coat. */
  const insect = ({ k = 1, shade = false, fat = 1 } = {}) => {
    const S = pts => pts.map(([x, y, c]) => [x * k, y * k, c]), rim = shade ? 0 : 1, ink = shade ? 0 : 0.03;
    const turn = (pts, d) => { const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return pts.map(([x, y, e]) => [x * c - y * s, x * s + y * c, e]); };
    const limb = (p, pts, w) => { const o = open(S(pts)); if (rim) p.line(o, (w + 3.6) * k, 1); p.line(o, w * k, ink); };
    /* m: 1 the right side, -1 the left. rest: what the pose "stand" adds to this joint, taken off again here. */
    const leg = (m, pts, rest, spines) => { const q = turn(pts.map(([x, y, e]) => [x * m, y, e]), -rest), xs = q.map(a => a[0]), ys = q.map(a => a[1]), a = Math.min(...xs) - 12, b = Math.min(...ys) - 12; return { tip: S(q)[3].slice(0, 2), box: [a * k, b * k, (Math.max(...xs) + 12 - a) * k, (Math.max(...ys) + 12 - b) * k], draw(p) {
      for (const [i, t, l] of spines) { const [x0, y0] = q[i], [x1, y1] = q[i + 1], x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, d = Math.hypot(x1 - x0, y1 - y0); for (const s of [-1, 1]) limb(p, [[x, y], [x - (y1 - y0) / d * l * s + (x1 - x0) / d * 4, y + (x1 - x0) / d * l * s + (y1 - y0) / d * 4]], 1.2); }
      limb(p, q.slice(0, 2), 7.4); limb(p, q.slice(1, 3), 5); limb(p, q.slice(2), 2.8); if (rim) p.line(open(S(q.slice(0, 2).map(([x, y]) => [x, y + 1]))), 1.3 * k, 0.8);
    } }; };
    const front = [[0, 0], [25, 13, 1], [31, 43, 1], [41, 58]], mid = [[0, 0], [33, 9, 1], [55, -13, 1], [68, -18]], hind = [[0, 0], [30, -13, 1], [45, -54, 1], [59, -70]], sp = [[1, 0.35, 6], [1, 0.7, 5.4]];
    const feeler = (m, rest) => { const q = turn([[0, 0], [7 * m, 17], [24 * m, 38], [48 * m, 46], [66 * m, 38]], -rest); return { box: [-84 * k, -30 * k, 168 * k, 100 * k], draw: p => { limb(p, q, 2); } }; };
    const W = x => x * fat;
    return { id: null, spot: '#fff', rig: 'beast', leg: 1, parts: {
      torso: { box: [-44 * k, -78 * k, 88 * k, 126 * k], on: 'root', at: [0, -212], z: 0, draw(p) {
        const back = blob(S([[0, -66, 1], [W(17), -56], [W(27), -32], [W(27), -8], [W(18), 10], [0, 14], [W(-18), 10], [W(-27), -8], [W(-27), -32], [W(-17), -56]])), neck = blob(S([[-19, 8], [-24, 22], [-15, 37], [0, 40], [15, 37], [24, 22], [19, 8], [0, 12]]));
        p.piece(back, { tone: ink, dir: 90, edge: 0 }); p.piece(neck, { tone: ink, dir: 0, edge: 0 });
        if (!rim) return;
        p.line(back, 3 * k, 1); p.line(neck, 3 * k, 1); p.line(open(S([[0, 12], [0, -64]])), 1.8 * k, 1);
        for (const m of [-1, 1]) { // the shine on the wing-cases, and the furrows in them
          for (const [u, a, b] of [[7, 4, -54], [13, 2, -48], [19, -6, -38]]) p.line(open(S([[W(u * m), a], [W((u + 1.6) * m), (a + b) / 2], [W(u * 0.86 * m), b]])), 1.2 * k, 0.75);
          p.piece(blob(S([[W(-20 * m) * 0.96, 0], [W(-23 * m), -14], [W(-21 * m), -30], [W(-17 * m), -18], [W(-16 * m), -4]].map(([x, y]) => [m > 0 ? x : x * 0.55 , y]))), { tone: m > 0 ? 1 : 0.7, dir: 84, edge: 0 });
          p.line(open(S([[6 * m, 34], [15 * m, 30], [18 * m, 20]])), 1.6 * k, 0.9);
        }
      } },
      armF: { ...leg(1, front, 6, sp), on: 'torso', at: [15 * k, 27 * k], z: -1 }, thF: { ...leg(-1, front, 4, sp), on: 'torso', at: [-15 * k, 27 * k], z: -1 }, // three legs go forward while three stay, as they do
      thB: { ...leg(1, mid, -6, sp), on: 'torso', at: [17 * k, 11 * k], z: -1 }, armB: { ...leg(-1, mid, -4, sp), on: 'torso', at: [-17 * k, 11 * k], z: -1 },
      skU: { ...leg(1, hind, 0, sp), on: 'torso', at: [15 * k, -3 * k], z: -1 }, shF: { ...leg(-1, hind, -4, sp), on: 'torso', at: [-15 * k, -3 * k], z: -1 },
      head: { box: [-26 * k, -14 * k, 52 * k, 48 * k], on: 'torso', at: [0, 38 * k], z: 1, draw(p) {
        for (const m of [-1, 1]) { const jaw = blob(S([[5 * m, 9, 1], [13 * m, 15], [12 * m, 25], [3 * m, 29, 1], [7 * m, 21], [4 * m, 14]])); p.piece(jaw, { tone: ink, dir: 60, edge: 0 }); if (rim) p.line(jaw, 2 * k, 1); }
        const o = blob(S([[-13, -2], [-14, 7], [-8, 14], [0, 15], [8, 14], [14, 7], [13, -2], [0, -5]])); p.piece(o, { tone: ink, dir: 0, edge: 0 }); if (!rim) return; p.line(o, 2.6 * k, 1); for (const m of [-1, 1]) p.piece(oval(10 * m * k, 7 * k, 3.4 * k), { tone: 1, edge: 0 }); p.line(open(S([[-5, 9], [0, 11], [5, 9]])), 1.4 * k, 0.9);
      } },
      foreF: { ...feeler(1, 14), on: 'head', at: [6 * k, 12 * k], z: -1 }, foreB: { ...feeler(-1, 16), on: 'head', at: [-6 * k, 12 * k], z: -1 },
    } };
  };

  /* the insect at rest, with its legs drawn in */
  KT.CURL = { armF: -70, thF: 70, thB: -46, armB: 46, skU: -10, shF: 10, foreF: -110, foreB: 110 };

  /* a person cut out of black paper: the shape alone */
  const silhouette = r => { for (const k in r.parts) { const d = r.parts[k], draw = d.draw; r.parts[k] = { ...d, spot: undefined, draw: p => draw({ g: { save() {}, restore() {}, beginPath() {}, clip() {}, translate() {}, scale() {}, rotate() {}, stroke() {}, fill() {}, rect() {} }, piece: o => p.piece(o, { tone: 0, edge: 0 }), cut() {}, line: (o, w) => p.line(o, w, 0), hole: o => p.hole(o) }) }; } return { ...r, id: null, spot: '#fff' }; };
  /* "You’re blushing; your eyes flashed" (III.4) */
  const blush = { box: [-50, -10, 120, 100], on: 'head', at: [0, 0], z: 0.9, spot: '#f0443c', spotK: 1, glow: 0.3, draw(p) { for (let i = 0; i < 9; i++) { const x = 4 + i * 3.4, h = 8 - Math.abs(i - 4) * 1.2; p.line(open([[x, 31 - h], [x + 4.4, 31 + h]]), 2.3, 1, 70); } for (let i = 0; i < 4; i++) p.line(open([[-15 + i * 3.4, 37], [-12.4 + i * 3.4, 48]]), 2.1, 1, 70); } };
  /* wet mud on cloth, and on a cheek */
  const splashes = list => p => { for (const [a, b, k] of list) { const o = blob([[a - k, b], [a - k * 0.4, b + k * 0.7], [a + k * 0.7, b + k * 0.6], [a + k, b - k * 0.2], [a + k * 0.5, b - k * 1.5], [a, b - k * 0.6], [a - k * 0.5, b - k * 1.1]]); p.piece(o, { tone: 0.04, dir: 0, edge: 0 }); p.line(o, 1.7, 0.9); p.line(open([[a - k * 0.4, b + k * 0.2], [a + k * 0.2, b + k * 0.34]]), 1.8, 1); } };
  const muddy = (r, face) => give(r, { mudBody: { box: [-70, -30, 150, 170], on: 'torso', at: [0, 0], z: 1.9, draw: splashes([[-28, 96, 8], [-30, 60, 11], [-24, 24, 9], [16, 22, 12], [28, 52, 8], [10, 84, 7], [-4, 6, 10], [30, 4, 8]]) }, mudArm: { box: [-40, -90, 80, 110], on: 'armF', at: [0, 0], z: 3.3, draw: splashes([[-4, -20, 7], [6, -52, 9]]) }, mudFace: { box: [-60, -10, 130, 130], on: 'head', at: [0, 0], z: 1.3, draw: splashes(face) } });
  /* what a young lady wears for a drive in the snow: a fur edge down the front and round the neck */
  const fur = p => { const tuft = (x, y, s) => { p.piece(oval(x, y, s, s * 0.86), { tone: 0.95, dir: x * 9 + y * 5, puff: 4, edge: 1.8 }); }; for (const [x, y] of [[-20, 122], [-8, 128], [6, 129], [18, 124], [26, 115]]) tuft(x, y, 9.5); for (let y = 104; y > -10; y -= 14) tuft(22 - (104 - y) * 0.02, y, 8); };
  const sash = p => { p.piece(blob([[-25, 8], [0, 0], [25, 8], [24, -7], [0, -15], [-23, -7]]), { tone: 0.25, dir: 0, puff: 4, edge: 2 }); for (const m of [-1, 1]) p.piece(blob([[-22, 0], [-22 + m * 16, 12], [-22 + m * 18, -4], [-22, -4]]), { tone: 0.25, dir: 40, puff: 3, edge: 2 }); };
  const shy = o => head({ female: 1, hair: 'bun', hairTone: 0.78, nose: 6, eye: 1.7, lid: 0.8, browW: 2.2, browTone: 0.4, browY: 65, smile: -0.5, ...o });

  /* a banknote with its value on it, large enough to be read from the public's seats; m: -1 for somebody who looks to the left */
  const FIGURES = { 0: [[5, 0], [1, 4], [0, 9], [1, 14], [5, 18], [9, 14], [10, 9], [9, 4], [5, 0]], 1: [[2, 13], [6, 18], [6, 0]], 2: [[0, 13], [2, 17], [5, 18], [9, 16], [10, 12], [7, 7], [0, 0], [11, 0]], 5: [[10, 18], [2, 18], [1, 10], [5, 11], [9, 9], [10, 5], [8, 1], [4, 0], [0, 2]] };
  const bill = (worth, m = 1) => ({ box: [-46, -32, 92, 64], hang: 0, draw(p) {
    p.piece(rect(-41, -26, 82, 52), { tone: 1, dir: 0, edge: 2.4 }); p.line(open([[-35, -20], [35, -20], [35, 20], [-35, 20], [-35, -20]]), 1.4);
    [...worth].forEach((c, i) => p.line(open(FIGURES[c].map(([x, y]) => [m * ((i - (worth.length - 1) / 2) * 17 - 6 + x * 1.15), -11 + y * 1.25])), 3.6, 0));
  } });

  Object.assign(CAST, {
    /* the trial: the hundred roubles that he dropped, and Rakitin's twenty-five (XII.2) */
    peasantNote: () => give(CAST.peasantA(), { held: { ...bill('100'), on: 'handF', at: [6, -30], z: 5, scale: 1.05 } }),
    fetyukovichBill: () => give(CAST.fetyukovich(), { held: { ...bill('25', -1), on: 'handF', at: [6, -30], z: 5, scale: 1.05 } }),
    insect: () => insect(), insectShade: () => insect({ k: 4.6, shade: true }),
    insectFy: () => insect({ fat: 1.36 }), insectDm: () => insect(), insectIv: () => insect(), insectAl: () => insect(),
    dmitriBlack: () => silhouette(CAST.dmitri()),
    /* the father and Ivan as Dmitri speaks of them: they are not here, so they have no string */
    fyodorMud: () => ({ ...muddy(give(CAST.fyodor(), { held: { ...PROPS.bottle, on: 'handB', at: [4, -22], z: -3.4, rot: -90, scale: 1.25 } }), [[-14, 80, 9], [-24, 52, 6]]), id: null }), fyodorTop: () => ({ ...CAST.fyodorGlass(), id: null }), ivanDry: () => ({ ...CAST.ivan(), id: null }),
    dmitriDrag: () => { const r = CAST.dmitri(); for (const k of ['armB', 'foreB']) r.parts[k].spot = true; return r; }, // the arm behind him holds the captain's beard: it must be seen to be his
    dmitriMud: () => muddy(CAST.dmitri(), [[-12, 84, 9], [14, 88, 7], [2, 22, 6]]),
    alyoshaBlush: () => give(CAST.alyosha(), { blush }),
    /* "She let me ... she allowed me much in the dark. She thought, poor thing, that I should come next day to make her an offer" (III.4) */
    girlSledge: () => over(womanRig(null, null, shy({ hat: 'kerchief', hatTone: 0.95, hair: 'fringe' }), { tone: 0.5, w: 0.84, leg: 0.9, buttons: false, flounce: false, wide: 9 }), 'torso', fur),
    girlBall: () => over(womanRig(null, null, shy({ hair: 'ringlets' }), { tone: 1, w: 1.04, leg: 0.96, buttons: false }), 'torso', sash),
  });
  /* carried by a handle, a cord or one end: they hang straight down, whatever the arm does; and what is held upright, with the angle to which it tips at the mouth */
  for (const k of ['lantern', 'bag', 'pail', 'dungPail', 'sash', 'airbag', 'bundle', 'rosary', 'candle', 'cannon', 'tray', 'coat', 'trousers']) PROPS[k].hang = 0;
  for (const k of ['glass', 'glassRound', 'teacup']) PROPS[k].hang = 58;
})();
