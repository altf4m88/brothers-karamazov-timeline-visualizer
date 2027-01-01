/* People added for Book XI, when it was checked step by step against the text. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, over, headTowel, overcoat } = KT;
  const open = (pts, k) => blob(pts, true, k);
  const prop = (box, draw) => ({ box, draw });
  const give = (r, ...more) => { Object.assign(r.parts, ...more); return r; };
  const F = (what, o = {}) => ({ ...PROPS[what], on: 'handF', at: [2, -22], z: 4, ...o }); // in the hand nearer to us
  const B = (what, o = {}) => ({ ...PROPS[what], on: 'handB', at: [2, -22], z: -4.9, ...o }); // in the other hand
  const PINK = '#f2c8d4', IV = '#3987e5';

  Object.assign(PROPS, {
    /* "make him a bed on the sofa" (XI.1): a pillow on a folded quilt, carried on the arms */
    quilt: prop([-70, -22, 140, 96], p => {
      p.piece(blob([[-58, -12, 1], [-62, 8], [-56, 26, 1], [56, 26, 1], [62, 8], [58, -12, 1]]), { tone: 0.7, dir: 0, puff: 9, edge: 2.4 }); for (const y of [0, 13]) p.line(open([[-59, y], [59, y]]), 2.4); for (const x of [-34, -8, 20, 44]) p.line(open([[x, -10], [x + 3, 24]]), 1.4, 1, 90);
      p.piece(blob([[-44, 26, 1], [-52, 46], [-36, 62], [30, 62], [46, 48], [42, 26, 1]]), { tone: 1, dir: 24, puff: 12, edge: 2.4 });
    }),
    /* something to eat: bread, a bowl and a cup */
    supper: prop([-52, -16, 104, 70], p => { p.piece(poly([[-46, 2], [46, 2], [40, -8], [-40, -8]]), { tone: 0.9, dir: 0, puff: 3, edge: 2 }); p.piece(blob([[-32, 2, 1], [-40, 18, 1], [-6, 18, 1], [-14, 2, 1]]), { tone: 1, dir: 0, puff: 5, edge: 2 }); for (const x of [-30, -20]) p.line(open([[x, 24], [x + 4, 32], [x - 2, 40], [x + 4, 48]]), 2, 0.9, 90); p.piece(blob([[2, 2, 1], [0, 18], [12, 26], [28, 22], [32, 2, 1]]), { tone: 0.6, dir: 20, puff: 8, edge: 2.2 }); p.line(open([[8, 16], [14, 22]]), 2, 1); p.line(open([[17, 16], [23, 21]]), 2, 1); }),
    /* "bring some little pies, and mind they are hot" (XI.1) */
    pies: prop([-52, -16, 104, 70], p => { p.piece(poly([[-46, 2], [46, 2], [40, -8], [-40, -8]]), { tone: 0.9, dir: 0, puff: 3, edge: 2 }); for (const [x, y] of [[-34, 2], [-18, 2], [-26, 12]]) p.piece(blob([[x - 9, y, 1], [x - 8, y + 8], [x, y + 13], [x + 8, y + 8], [x + 9, y, 1]]), { tone: 0.85, dir: 20, puff: 5, edge: 2 }); p.line(open([[-26, 28], [-22, 36], [-28, 44], [-22, 52]]), 2, 0.9, 90); p.piece(blob([[8, 2, 1], [4, 20], [10, 32, 1], [28, 32, 1], [34, 20], [30, 2, 1]]), { tone: 0.5, dir: 90, puff: 8, edge: 2.2 }); p.line(open([[30, 28], [42, 24], [38, 10], [32, 8]]), 3.4, 0.9, 0); p.line(open([[6, 22], [-4, 30]]), 4, 0.9, 0); }),
    pie: prop([-20, -26, 40, 32], p => p.piece(blob([[-14, -18, 1], [-13, -7], [0, 0], [13, -7], [14, -18, 1]]), { tone: 0.9, dir: 20, puff: 7, edge: 2.2 })),
    umbrella: prop([-14, -128, 40, 150], p => { p.line(open([[0, 14], [2, 20], [10, 20], [12, 12]]), 3.4, 0.9, 80); p.piece(blob([[-3, 12, 1], [3, 12, 1], [9, -30], [6, -96, 1], [0, -122, 1], [-6, -96, 1], [-9, -30]]), { tone: 0.86, dir: 88, puff: 6, edge: 2.4 }); }),
    /* "a dirty piece of ordinary paper of the cheapest kind": figures scrawled on the back (XI.7) */
    tavernLetter: prop([-34, -46, 68, 60], p => { p.piece(poly([[-26, -40], [27, -36], [24, 6], [-24, 2], [-28, -12]]), { tone: 0.95, dir: 8, edge: 2.2 }); for (let i = 0; i < 6; i++) p.line(open([[-20, -3 - i * 6], [-4, -5 - i * 6], [17 - (i % 3) * 7, -1 - i * 6]]), 1.8); p.line(oval(14, -28, 8), 2, 0.3); }),
    /* "a fair, thick roll of papers": three packets of hundred-rouble notes (XI.8) */
    roll: prop([-30, -40, 60, 50], p => { p.piece(blob([[-20, -32, 1], [-23, -14], [-18, 2, 1], [18, 4, 1], [23, -12], [20, -30, 1]]), { tone: 1, dir: 8, puff: 9, edge: 2.4 }); for (const y of [-22, -11]) p.line(open([[-21, y], [21, y + 2]]), 2.2); }),
    samovarHeld: prop([-44, -10, 88, 130], p => { p.piece(blob([[-16, 0, 1], [-20, 10], [-9, 18], [-24, 34], [-28, 62], [-18, 80, 1], [18, 80, 1], [28, 62], [24, 34], [9, 18], [20, 10], [16, 0, 1]]), { tone: 0.95, dir: 90, puff: 10, edge: 2.6 }); p.piece(blob([[-12, 80, 1], [-14, 92], [0, 98], [14, 92], [12, 80, 1]]), { tone: 0.8, dir: 0, puff: 4, edge: 2.2 }); p.piece(oval(0, 103, 4), { tone: 1, edge: 1.6 }); for (const m of [-1, 1]) p.line(open([[m * 27, 62], [m * 39, 58], [m * 37, 46], [m * 27, 46]]), 3.6, 0.95, 0); p.line(open([[-20, 26], [-34, 26], [-36, 18]]), 3.6, 0.95, 0); }),
    pillowHeld: prop([-46, -30, 92, 60], p => { p.piece(blob([[-38, -20], [-42, 0], [-36, 20], [0, 24], [36, 20], [41, 0], [37, -20], [0, -24]]), { tone: 1, dir: 24, puff: 14, edge: 2.4 }); for (const [a, b] of [[-26, -10], [22, 8]]) p.line(open([[a, b], [a + 10, b + 3]]), 2, 0.2); }),
    weight: prop([-22, -34, 44, 42], p => { p.piece(blob([[-15, -28, 1], [-17, -14], [-8, -5], [8, -5], [17, -14], [15, -28, 1]]), { tone: 0.4, dir: 0, puff: 7, edge: 2.4 }); p.piece(oval(0, -2, 5), { tone: 0.7, puff: 3, edge: 1.8 }); }),
  });

  /* a round fur cap for the road and the snow */
  const furCap = (tone = 0.35) => ({ box: [-60, 40, 120, 80], on: 'head', at: [0, 0], z: 0.92, draw(p) { p.piece(blob([[-38, 66, 1], [-37, 96], [-12, 112], [18, 110], [38, 94], [40, 66, 1]]), { tone, dir: 80, puff: 14, edge: 2.2 }); for (let i = 0; i < 20; i++) { const x = -40 + i * 4.3; p.piece(blob([[x - 5, 60], [x - 6, 70], [x + 1, 77], [x + 7, 70], [x + 5, 60]]), { tone: tone * (1.2 + (i % 3) * 0.3), dir: 90 + (i % 5) * 14, puff: 3, edge: 1.4 }); } } });
  const specs = { box: [-20, 30, 70, 40], on: 'head', at: [0, 0], z: 0.9, draw(p) { p.line(oval(31, 50, 9, 8), 2.4, 1, 0); p.line(oval(31, 50, 11, 10), 1.5); p.line(open([[21, 51], [-6, 48]]), 2.2, 1, 0); } };
  /* snow on someone who has been lying in it */
  const snowed = { box: [-70, -150, 150, 300], on: 'torso', at: [0, 0], z: 4.4, self: 0.3, draw(p) { for (const [x, y, w, h] of [[-30, 118, 26, 11], [6, 126, 22, 9], [26, 86, 14, 20], [-34, 60, 12, 26], [30, 24, 13, 30], [-6, 70, 20, 8], [-36, -20, 12, 30], [36, -50, 14, 34], [2, -10, 26, 9], [-10, -96, 34, 11], [40, -112, 16, 18]]) p.piece(blob([[x - w, y], [x - w * 0.4, y + h * 0.8], [x + w * 0.5, y + h], [x + w, y + h * 0.1], [x + w * 0.3, y - h * 0.6], [x - w * 0.6, y - h * 0.4]]), { tone: 1, dir: 8, puff: 5, edge: 1.8 }); } };
  /* somebody seen only as his shadow on a wall */
  const shadow = r => { r.id = null; for (const k of Object.keys(r.parts)) { const q = r.parts[k], draw = q.draw; r.parts[k] = { ...q, spot: false, self: 0, draw(p) { const d = Object.create(p); d.piece = s => p.piece(s, { tone: 0.015, edge: 0 }); d.cut = () => {}; d.line = (s, w) => p.line(s, w, 0.015); draw.call(q, d); } }; } return r; };

  Object.assign(CAST, {
    /* ---------- Grushenka's house ---------- */
    fenyaBusy: () => give(CAST.fenya(), { supper: F('supper', { at: [16, -16], z: 4.6, rot: -84 }), pies: F('pies', { at: [16, -16], z: 4.6, rot: -84 }), quilt: F('quilt', { at: [6, -14], z: 4.6, rot: -84 }), letter: F('letter', { at: [4, -26], rot: 180 }), candle: F('candle', { at: [2, -24], rot: 180, spot: '#ffd98a' }), bundle: F('bundle', { at: [2, -18] }) }),
    /* "Fenya and her grandmother, the cook": a cold compress in her hand */
    matryonaRag: () => give(CAST.matryona(), { rag: F('towel', { at: [2, -14], scale: 0.8 }) }),
    maximovWet: () => give(CAST.maximov(), { bread: F('bread', { at: [2, -26], rot: 170 }), hanky: F('hanky', { spot: '#8fb6dc' }) }),
    /* thinner, and in black; a shawl for the street */
    grushenkaUp: () => give(CAST.grushenkaBlack(), { hanky: F('hanky'), bundle: B('bundle', { at: [2, -16], z: -4.2 }), cards: F('cards', { at: [2, -26], rot: 180 }), pie: F('pie', { at: [2, -16] }), notes: F('notes', { at: [4, -28], rot: 90, scale: 0.8, spot: PINK }), letter: F('letter', { at: [4, -26], rot: 180 }) }),
    maximovNap: () => give(CAST.maximovCap(), { hanky: F('hanky', { spot: '#8fb6dc' }), cards: F('cards', { at: [2, -26], rot: 180 }) }),
    alyoshaNight: () => give(CAST.alyoshaOut(), { letter: F('envelope', { at: [4, -24], scale: 0.62 }) }), // in his hat, with the note from Lise
    /* "is it that little girl they've sent?" (XI.1) */
    polesGirl: () => give(CAST.nastya(), { parcel: F('bundle', { at: [2, -8], z: 4.6, scale: 1.15 }), shawl: { box: [-60, 20, 120, 110], on: 'torso', at: [0, 0], z: 3.6, draw(p) { p.piece(blob([[-30, 118], [-6, 128], [24, 118], [30, 84], [8, 62, 1], [-8, 66], [-34, 60, 1], [-36, 92]]), { tone: 0.35, dir: 70, puff: 9, edge: 2.4 }); } } }),
    alyoshaSits: () => give(CAST.alyoshaCoat(), { hat: B('hat', { at: [2, -26] }), pie: F('pie', { at: [2, -16] }), letter: F('envelope', { at: [4, -24], scale: 0.62 }), towelHand: F('towel', { at: [2, -14] }) }),
    /* ---------- the telegram, and the funeral ---------- */
    gravedigger: () => CAST.peasantA(), grigoryBandage: () => give(CAST.grigory(), { towel: headTowel }),
    katerinaWire: () => give(CAST.katerinaShawl(), { form: F('letter', { at: [4, -26], rot: 180 }) }),
    telegraphist: () => gentleman(head({ hair: 'parted', hairTone: 0.25, beard: 'droop', beardTone: 0.2, nose: 12, hat: 'cap', hatTone: 0.3 }), { tone: 0.42, torso: { shirt: false, lapel: false, extra: p => { for (const y of [104, 82, 60, 38]) p.piece(oval(14, y, 3), { tone: 1, edge: 1.4 }); p.piece(poly([[-14, 122], [26, 120], [28, 112], [-14, 113]]), { tone: 0.9, dir: 0, edge: 1.6 }); } }, tails: { len: 60 }, props: { form: F('letter', { at: [4, -26], rot: 180 }) } }),
    auntMoscow: () => give(womanRig(null, null, head({ female: 1, old: 1, hair: 'bun', hairTone: 0.85, hat: 'lace', nose: 11, fat: 6, eye: 1.2 }), { tone: 0.34, w: 1.14, buttons: false, shawl: { pattern: false, tone: 0.75 } }), { wire: F('envelope', { at: [4, -24], scale: 0.8 }) }),
    sisterMoscow: () => womanRig(null, null, head({ female: 1, hair: 'abundant', hairTone: 0.35, nose: 9, eye: 1.6, browW: 3 }), { tone: 0.8, w: 1.04 }),
    /* ---------- Ivan, with what he carries through this book ---------- */
    ivanRoad: () => give(CAST.ivan(), { bag: B('bag', { at: [2, -20] }), wire: F('letter', { at: [4, -26], rot: 180 }), cap: furCap(0.4) }),
    ivanCoat: () => give(CAST.ivan(), { shinel: overcoat(IV, 0.62), cap: furCap(0.3), coatOff: F('coat', { at: [0, -14], z: 4.6, spot: IV }), notes: F('notes', { at: [4, -30], rot: 90, scale: 1.25, spot: PINK }), letter: F('envelope', { at: [4, -24], scale: 0.62 }), notesB: B('notes', { at: [4, -28], z: -4.6, rot: 90, scale: 1.1, spot: PINK }) }),
    ivanReads: () => give(CAST.ivan(), { letter: F('tavernLetter', { at: [4, -26], rot: 178, scale: 1.1 }) }),
    ivanHome: () => give(CAST.ivan(), { towel: { ...headTowel, self: 0.45 }, rag: F('towel', { at: [2, -14], self: 0.45 }), glass: F('glass', { at: [6, -24], scale: 1.3 }), cup: F('glassRound', { at: [4, -24], scale: 1.1 }) }),
    /* ---------- Smerdyakov: spectacles on and off, pen, handkerchief, stocking, money ---------- */
    smerdyakovRoom: () => { const r = give(CAST.smerdyakovGown(), {}); r.parts.head = gentleman(head({ hair: 'pomade', old: 1, gaunt: 1, nose: 9, chin: -4, eye: 0.8, lid: 1.2, browW: 2, smile: 0.5 })).parts.head;
      return give(r, { specs, quill: F('quill', { at: [2, -24] }), hanky: F('hanky', { spot: '#6f93d6' }), specsOff: { ...prop([-26, -34, 52, 30], p => { for (const x of [-11, 11]) { p.line(oval(x, -18, 9, 8), 2.6, 1, 0); p.line(oval(x, -18, 11, 10), 1.4); } p.line(open([[-2, -18], [2, -18]]), 2.4, 1, 0); }), on: 'handF', at: [2, -12], z: 4 } }); },
    smerdyakovSick: () => { const r = CAST.smerdyakovRoom(); r.parts.head = gentleman(head({ hair: 'pomade', old: 1, gaunt: 1.6, nose: 9, chin: -4, eye: 0.85, lid: 1.4, browW: 2, smile: 0.3, after: p => { p.piece(blob([[20, 42], [30, 38], [40, 42], [31, 34]]), { tone: 0.25, dir: 0, edge: 0 }); } })).parts.head; delete r.parts.specs; delete r.parts.specsOff; delete r.parts.quill;
      return give(r, { stocking: { box: [-26, -100, 56, 124], on: 'shF', at: [0, 0], z: 0.5, self: 0.3, draw(p) { p.piece(blob([[-15, 14], [0, 20], [15, 14], [16, -30], [13, -88, 1], [-13, -88, 1], [-16, -30]]), { tone: 1, dir: 84, puff: 12, edge: 2.2 }); p.piece(poly([[-17, 4], [17, 4], [17, -5], [-17, -5]]), { tone: 0.3, dir: 0, edge: 1.8 }); } }, roll: F('roll', { at: [2, -16], spot: PINK, scale: 1.1 }), notes: F('notes', { at: [4, -30], rot: 90, scale: 1.2, spot: PINK }), book: F('book', { spot: '#e8c23a', scale: 1.3 }) }); },
    /* ---------- the prison ---------- */
    /* "a big fur-trimmed overcoat"; "looking for his umbrella" (XI.4) */
    rakitinFur: () => give(CAST.rakitin(), { shinel: { ...overcoat(null, 0.4), spot: false }, collar: { box: [-60, 80, 120, 80], on: 'torso', at: [0, 0], z: 4.0, draw(p) { for (let i = 0; i < 24; i++) { const u = i / 23, x = -32 + u * 60, y = 122 + Math.sin(u * 3.1) * 18; p.piece(blob([[x - 7, y - 8], [x - 8, y + 3], [x + 1, y + 10], [x + 9, y + 2], [x + 6, y - 9]]), { tone: 0.5 + (i % 3) * 0.2, dir: 90 + (i % 5) * 20, puff: 3, edge: 1.5 }); } } }, umbrella: F('umbrella', { at: [2, -12], z: 5.4, hang: 0 }), cap: furCap(0.24) }),
    warderOld: () => gentleman(head({ hair: 'fringe', old: 1, hat: 'cap', hatTone: 0.3, beard: 'whiskers', beardTone: 1, nose: 14, lid: 3, eye: 0.7, fat: 4 }), { tone: 0.4, belly: 12, torso: { shirt: false, lapel: false, extra: p => { for (const y of [108, 84, 60, 36]) p.piece(oval(18, y, 3), { tone: 1, edge: 1.4 }); p.line(open([[-30, 96], [34, 20]]), 5, 0.95, 0); } }, tails: { len: 92 }, props: { keys: { ...prop([-22, -44, 44, 50], p => { p.line(oval(0, -8, 9), 2.6, 1, 0); for (const [a, b] of [[-8, -36], [2, -40], [11, -34]]) { p.line(open([[a * 0.4, -16], [a, b]]), 3, 1, 90); p.line(open([[a, b], [a + 5, b]]), 3, 1, 0); } }), on: 'handB', at: [2, -14], z: -4.6 } } }),
    dmitriCell: () => give(CAST.dmitri(), { paper: F('letter', { at: [4, -26], rot: 180 }), hanky: F('hanky') }),
    dmitriWrites: () => give(CAST.dmitri(), { quill: F('quill', { at: [2, -24] }), hanky: F('hanky'), glass: F('glass', { at: [6, -24], scale: 1.2 }) }), // at the "Metropolis" (XI.7)
    waiterPen: () => give(CAST.waiter(), { sheet: F('letter', { at: [4, -26], rot: 180 }) }),
    /* ---------- Madame Khokhlakova and Lise ---------- */
    khokhlakovaIll: () => give(womanRig(null, null, head({ female: 1, hair: 'ringlets', nose: 9, eye: 1.45, browY: 65, smile: 0.6, hat: 'lace' }), { tone: 0.85, w: 1.18, wide: 9 }), { gossip: F('paper', { at: [4, -28], rot: 176, scale: 1.3 }), hanky: F('hanky'), slipper: { box: [-60, -140, 130, 60], on: 'skL', at: [0, 0], z: 2, draw(p) { p.piece(blob([[-12, -94, 1], [-20, -112], [-6, -128], [26, -130], [52, -122], [50, -106], [24, -100], [16, -92, 1]]), { tone: 1, dir: 20, puff: 14, edge: 2.4 }); for (const x of [2, 18, 34]) p.line(open([[x, -100], [x + 6, -127]]), 2); } } }),
    liseHurt: () => give(CAST.lise(), { letter: F('envelope', { at: [4, -24], scale: 0.62 }), hat: B('hat', { at: [2, -26] }), blood: { box: [-14, -40, 32, 44], on: 'handF', at: [0, 0], z: 0.6, spot: '#c2263a', draw(p) { p.piece(blob([[2, -22], [8, -24], [11, -34], [5, -37], [0, -32]]), { tone: 0.9, dir: 90, puff: 2, edge: 1.2 }); for (const [x, y, r] of [[8, -38, 2.2], [3, -30, 1.8]]) p.piece(oval(x, y, r), { tone: 1, edge: 0.6 }); } } }),
    perkhotinCall: () => give(CAST.perkhotin(), { hat: B('hat', { at: [2, -26] }) }),
    /* ---------- the night of the third visit ---------- */
    maryaCandle: () => give(CAST.marya(), { candle: F('candle', { at: [6, -16], rot: -90, spot: '#ffd98a' }) }),
    /* "a solitary, drunken little peasant ... wearing a coarse and patched coat" (XI.8) */
    singerSnow: () => give(CAST.singer(), { patch: { box: [-50, -60, 110, 190], on: 'torso', at: [0, 0], z: 1.7, draw(p) { for (const [x, y, w] of [[-22, 64, 15], [14, 30, 13], [-10, 100, 11]]) { p.piece(poly([[x - w, y - w], [x + w, y - w * 0.8], [x + w * 0.9, y + w], [x - w * 0.9, y + w * 0.9]]), { tone: 0.95, dir: 40, edge: 2 }); for (let i = -1; i < 2; i++) p.line(open([[x + i * w * 0.6, y - w * 1.25], [x + i * w * 0.6, y - w * 0.7]]), 1.8); } } }, snow: snowed }),
    fyodorShade: () => give(shadow(CAST.fyodorNight()), KT.soakedCloth(), { redFace: KT.BLOOD.struck(7) }), smerdyakovShade: () => give(shadow(give(CAST.smerdyakov(), { weight: F('weight', { at: [2, -16], scale: 1.5 }) })), { env: F('envelope', { at: [2, -16], scale: 1.2 }), notes: F('notes', { at: [2, -14], scale: 1.25 }) }), grigoryShade: () => shadow(CAST.grigory()), marfaShade: () => shadow(CAST.marfa()),
    deafWoman: () => give(womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.55, hair: 'none', nose: 14, chin: 6, gaunt: 1, browTone: 0.8 }), { tone: 0.34, apron: 1, w: 0.94, leg: 0.84, buttons: false, flounce: false }), { samovar: F('samovarHeld', { at: [22, -30], rot: 90 }) }), // "his only attendant was a deaf and rheumatic old crone" (XI.5)
    alyoshaBed: () => give(CAST.alyoshaSits(), { pillow: F('pillowHeld', { at: [14, -16], self: 0.4 }), coat: F('coat', { at: [0, -14], z: 4.6, spot: IV }) }), // "took a pillow and lay down on the sofa, without undressing" (XI.10)
    nightDoctor: () => gentleman(head({ hair: 'short', hairTone: 0.5, beard: 'points', beardTone: 0.6, nose: 10, old: 0.6 }), { tone: 0.3, belly: 3, props: { bag: { ...PROPS.bag, on: 'handB', at: [2, -10], z: -4.4, scale: 0.8 } } }), // "arranging for a doctor to see him at once" (XI.8)
    ferryman: () => peasant(head({ hair: 'short', hairTone: 0.4, beard: 'full', beardTone: 0.35, nose: 13, hat: 'fur', hatTone: 0.4 }), { tone: 0.62, len: 100, props: { lantern: B('lantern', { at: [2, -10], z: -4.4, spot: '#ffc766' }) } }), // the owner of the little house, who earns three roubles (XI.8)
    katerinaShade: () => shadow(CAST.katerina()), // whom Grushenka sees in her delirium (XI.1)
    /* ---------- Katerina at night ---------- */
    katerinaNight: () => give(CAST.katerina(), { letter: F('tavernLetter', { at: [4, -26], rot: 178, scale: 1.1 }) }),
  });
  KT.shadowOf = shadow;
})();
