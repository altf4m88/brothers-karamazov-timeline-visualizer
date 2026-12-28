/* The people Ivan tells Alyosha about, and the ones in his poem (V.4 and V.5). None of them has a string of a colour: they live only in what he says. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, monkRig: monk, held, childRig: child, kidHead: kid, over, patch } = KT;
  const { HEADS, robeRig } = KT.RIG;
  const open = (pts, k) => blob(pts, true, k), W = '#fff', K = '#000';
  const prop = (box, draw) => ({ box, draw }), F = (what, o = {}) => ({ ...PROPS[what], on: 'handF', at: [2, -20], z: 4, rot: 0, ...o });
  const give = (r, parts) => (Object.assign(r.parts, parts), r);

  Object.assign(PROPS, {
    loaf: prop([-40, -30, 80, 56], p => { p.piece(blob([[-32, -14], [-34, 4], [-18, 18], [6, 20], [28, 12], [34, -4], [26, -18], [-6, -22]]), { tone: 1, dir: 16, puff: 14, edge: 2.4 }); for (const x of [-16, 0, 15]) p.line(open([[x - 5, 14], [x + 3, 4], [x + 6, -6]]), 3); }),
    /* what they lay down at his feet: a white bird for a free will */
    dove: prop([-54, -40, 104, 96], p => {
      p.piece(blob([[-10, 6], [-34, 40, 1], [-6, 34], [14, 12]]), { tone: 0.85, dir: 110, puff: 6, edge: 2.2 }); p.piece(blob([[-46, -8, 1], [-22, -4], [-6, 8], [12, 16], [24, 24], [34, 20], [44, 14, 1], [33, 10], [28, -6], [10, -18], [-12, -16]]), { tone: 1, dir: 14, puff: 10, edge: 2.4 });
      p.piece(blob([[-6, 4], [-30, 26, 1], [-14, 34], [2, 50, 1], [16, 20], [14, 2]]), { tone: 1, dir: 70, puff: 6, edge: 2.2 }); for (const [a, b] of [[-20, 24], [-8, 32], [2, 38]]) p.line(open([[a, b], [6, 8]]), 1.8); p.cut(oval(30, 18, 2.4), { tone: 0 });
    }),
    /* "the sword of Cæsar" */
    sword: prop([-34, -40, 68, 330], p => { p.piece(poly([[-7, 6], [7, 6], [6, 250], [0, 276], [-6, 250]]), { tone: 1, dir: 88, puff: 4, edge: 2.4 }); p.line(open([[0, 14], [0, 244]]), 2); p.piece(blob([[-30, 2], [-28, 12], [0, 8], [28, 12], [30, 2], [0, -4]]), { tone: 0.95, dir: 0, puff: 5, edge: 2.2 }); p.piece(rect(-4.5, -26, 9, 26), { tone: 0.4, dir: 0, puff: 4, edge: 2 }); p.piece(oval(0, -31, 7), { tone: 1, puff: 5, edge: 2 }); }),
    crown: prop([-44, -16, 88, 74], p => { p.piece(blob([[-34, 0, 1], [-38, 40, 1], [-20, 20, 1], [-10, 48, 1], [0, 22, 1], [10, 48, 1], [20, 20, 1], [38, 40, 1], [34, 0, 1], [0, -6]]), { tone: 1, dir: 90, puff: 6, edge: 2.4 }); for (const [x, y] of [[-38, 42], [-10, 50], [10, 50], [38, 42]]) p.piece(oval(x, y, 4.4), { tone: 1, edge: 1.8 }); p.line(open([[-33, 9], [0, 3], [33, 9]]), 3); for (const x of [-20, 0, 20]) p.cut(oval(x, 5 - Math.abs(x) * -0.12, 3), { tone: 0 }); }),
    pebble: prop([-28, -26, 56, 46], p => p.piece(blob([[-20, -10], [-16, 10], [2, 16], [19, 6], [20, -10], [0, -18]]), { tone: 0.55, dir: 40, puff: 10, edge: 2.4 })),
    horn: prop([-50, -34, 100, 70], p => { p.piece(blob([[-36, 24, 1], [-28, 4], [-6, -10], [24, -8], [42, 8, 1], [44, -22, 1], [18, -24], [-14, -22], [-40, 2]]), { tone: 1, dir: 20, puff: 7, edge: 2.4 }); }),
    teacup: prop([-32, -32, 68, 60], p => { p.piece(blob([[-21, 14, 1], [21, 14, 1], [16, -8], [7, -18, 1], [-7, -18, 1], [-16, -8]]), { tone: 1, dir: 0, puff: 8, edge: 2.6 }); p.piece(poly([[-19.5, 7], [19.5, 7], [17.5, -1], [-17.5, -1]]), { tone: 0.12, dir: 0, edge: 0 }); p.line(oval(24, 1, 7, 9), 3.6, 1); p.cut(oval(0, 14, 19, 4), { tone: 0.02, dir: 0 }); p.line(oval(0, 14, 20, 4.6), 2.4, 1); }),
    pistolLow: prop([-20, -56, 70, 70], p => { p.piece(poly([[-6, 4], [8, 6], [14, -22], [0, -26]]), { tone: 0.35, dir: 80, puff: 4, edge: 2 }); p.piece(poly([[0, 2], [44, 8], [45, 0], [4, -8]]), { tone: 1, dir: 4, puff: 3, edge: 2 }); }),
  });

  /* ---------- the general, whom "his huntsmen" and "his dog-boys" obey ---------- */
  const brass = p => { for (const y of [106, 88, 70, 52, 34]) for (const x of [2, 28]) p.piece(oval(x, y - x * 0.05, 3.6), { tone: 1, edge: 1.4 }); p.piece(blob([[-8, 124], [4, 134], [16, 126], [16, 114], [0, 112]]), { tone: 0.95, dir: 0, edge: 2 }); p.piece(blob([[-38, 12], [0, 4], [44, 12], [44, 0], [0, -8], [-38, 0]]), { tone: 1, dir: 0, edge: 2 }); p.piece(blob([[8, 88], [14, 98], [20, 88], [30, 86], [21, 79], [23, 69], [14, 75], [6, 69], [8, 79], [-1, 86]]), { tone: 1, dir: 40, edge: 1.8 }); };
  const fringe = p => { p.piece(blob([[-20, 12], [0, 20], [20, 10], [22, 0], [0, 2], [-22, 2]]), { tone: 1, dir: 0, puff: 6, edge: 2.2 }); for (let i = 0; i < 10; i++) p.line(open([[-20 + i * 4.6, 2], [-21 + i * 4.8, -13]]), 2, 1, 90); };
  const general = o => over(gentleman(head({ hair: 'short', hairTone: 0.9, hat: 'cap', hatTone: 0.2, beard: 'whiskers', beardTone: 0.95, nose: 14, hook: 0.4, fat: 10, frown: 1, old: 1, lid: 0.8, browTone: 0.9, browW: 5 }), { tone: 0.28, belly: 22, leg: 0.98, torso: { shirt: false, lapel: false, extra: brass }, tails: { len: 60 }, ...o }), 'armF', fringe);
  const hornOn = { horn: { ...PROPS.horn, on: 'torso', at: [-8, 26], z: 3.8, rot: 20 } };
  const huntsman = (hd, o) => { const r = peasant(head({ hair: 'none', hat: 'cap', hatTone: 0.15, beard: 'droop', beardTone: 0.2, nose: 13, ...hd }), { tone: 0.35, len: 74, ...o }); r.parts.horn = hornOn.horn; return r; };

  /* ---------- the spirit in the wilderness ---------- */
  HEADS.spirit = p => { // no face, only what looks out from under the hood
    p.piece(blob([[-44, -34], [-58, 20], [-56, 78], [-30, 122], [6, 140], [38, 124], [58, 92, 1], [50, 60], [46, 20], [40, -14], [18, -36]]), { tone: 0.13, dir: 100, puff: 22, edge: 2.6, folds: g => { g.lineWidth = 6; g.strokeStyle = W; g.stroke(open([[50, 100], [6, 122], [-34, 84], [-42, 10]])); g.strokeStyle = K; g.stroke(open([[30, 118], [-14, 100], [-32, 40]])); } });
    p.piece(blob([[52, 84], [30, 92], [12, 70], [8, 34], [16, 4], [34, -8], [43, 18], [48, 54]]), { tone: 0, edge: 1.8 });
    for (const [x, y, s] of [[34, 58, 1], [46, 57, 0.62]]) { p.cut(blob([[x - 8 * s, y - 2, 1], [x, y + 3.6], [x + 8 * s, y + 1, 1], [x, y - 3]]), { tone: 1 }); p.cut(oval(x + 1.6, y, 1.6), { tone: 0 }); }
    p.line(open([[30, 24], [38, 21], [44, 23]]), 1.8, 0.7, 0);
  };
  const cape = { box: [-190, -330, 260, 460], on: 'torso', at: [0, 0], z: -5, draw(p) { // it drags behind him and has no hem
    p.piece(blob([[-18, 116], [14, 120], [30, 60], [34, -60], [44, -180], [36, -300, 1], [18, -262, 1], [4, -318, 1], [-14, -270, 1], [-36, -322, 1], [-52, -272, 1], [-82, -316, 1], [-92, -264, 1], [-130, -308, 1], [-126, -250, 1], [-176, -286, 1], [-140, -190], [-96, -90], [-60, 20], [-44, 90]]), { tone: 0.09, dir: 82, puff: 34, edge: 2.8 });
    for (const [a, b, c] of [[-24, -70, -150], [-10, -36, -88], [2, -8, -34], [14, 12, 14]]) p.line(open([[a, 92], [b, -80], [c, -262]]), 2.6, 0.55, 84);
  } };
  const spirit = () => { const r = robeRig(null, '#fff', 'spirit', { tone: 0.12, leg: 1.34, w: 1.02, wide: 16, belt: false }); r.parts.head.box = [-90, -60, 180, 230]; return give(r, { cape, held: F('pebble', { at: [4, -26] }), loaf: F('loaf', { at: [6, -28] }), sword: F('sword', { at: [4, -26], rot: 90 }), crown: { ...PROPS.crown, on: 'handB', at: [4, -34], z: -4.4, rot: 180 } }); };

  /* ---------- the crowd in the poem: hungry, burdened, then content ---------- */
  const rags = q => { patch(-14, 62, 9)(q); patch(14, 34, 8)(q); q.piece(blob([[-32, 14], [0, 6], [32, 14], [32, 4], [0, -4], [-32, 4]]), { tone: 0.2, dir: 0, puff: 3, edge: 2 }); };
  const load = { box: [-150, -20, 150, 190], on: 'torso', at: [-22, 8], z: 5, draw(p) { // the weight of having to choose
    p.piece(blob([[-8, 20], [-14, 84], [-34, 132], [-78, 148], [-118, 124], [-134, 78], [-116, 28], [-70, 4], [-30, 4]]), { tone: 0.42, dir: 36, puff: 40, edge: 3 }); p.line(open([[-20, 118], [-60, 70], [-126, 56]]), 5, 1, 60); p.line(open([[-92, 142], [-66, 72], [-58, 8]]), 5, 1, 90); p.line(open([[-6, 96], [16, 104], [28, 80], [20, 40], [-4, 26]]), 5, 1, 60);
  } };
  const folk = r => give(r, { bird: F('dove', { at: [4, -30], scale: 1.05 }), loaf: F('loaf', { at: [4, -28], scale: 0.9 }), load });
  /* "We shall set them to work, but in their leisure hours we shall make their life like a child's game": every one the same */
  const garland = p => { for (let i = 0; i < 8; i++) { const a = 0.4 + i * 0.36, x = 2 + Math.cos(a) * 39, y = 62 + Math.sin(a) * 34; p.piece(oval(x, y, 8, 7.4), { tone: 1, dir: i * 50, puff: 4, edge: 2 }); p.cut(oval(x, y, 2.4), { tone: 0 }); } };
  const bliss = o => head({ kid: 1, hair: 'short', hairTone: 0.75, nose: 5, eye: 1.2, lid: 1.4, smile: 2.2, fat: 6, browY: 68, browW: 2.2, after: garland, ...o });

  Object.assign(CAST, {
    ivanTicket: () => give(CAST.ivan(), { held: F('ticket', { at: [4, -26], rot: 178, scale: 1.15 }) }),
    ivanCup: () => give(CAST.ivan(), { held: F('teacup', { at: [14, -30], rot: -90, scale: 1.25 }) }),

    /* V.4. The village and the general */
    generalWalks: () => give(general(), held('stick', { at: [2, -16], z: 4 })),
    generalRides: () => give(general(), held('whip', { rot: 60, z: 4 })),
    huntsman: () => huntsman({}, {}),
    huntsmanB: () => huntsman({ beard: 'full', beardTone: 0.35, fat: 5, nose: 11 }, { tone: 0.5 }),
    /* "a serf-boy, a little child of eight" */
    serfBoy: () => { const r = child(null, null, kid({ hair: 'short', hairTone: 0.55, nose: 4, eye: 1.8, browY: 67 }), { tone: 0.98, leg: 0.68, len: 56, extra: q => { patch(-12, 52, 8)(q); q.piece(blob([[-32, 10], [0, 3], [32, 10], [32, 3], [0, -4], [-32, 3]]), { tone: 0.3, dir: 0, puff: 2, edge: 2 }); } }); return give(r, { held: F('stone', { at: [2, -10] }) }); },
    serfMother: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.75, hair: 'none', nose: 8, eye: 1.5, browY: 67, gaunt: 1 }), { tone: 0.55, w: 0.86, flounce: false, buttons: false, apron: 1 }),
    /* "This poor child of five" */
    girlFive: () => womanRig(null, null, kid({ hair: 'long', hairTone: 0.7, nose: 4, eye: 2, browY: 68, smile: -1.2, female: 1 }), { tone: 1, w: 0.56, leg: 0.42, headScale: 1.2, buttons: false, flounce: false, sash: 1 }),
    girlSeven: () => womanRig(null, null, kid({ hair: 'ringlets', hairTone: 0.4, nose: 4, eye: 1.6, browY: 68, smile: -1, female: 1 }), { tone: 0.8, w: 0.62, leg: 0.5, headScale: 1.14, buttons: false }),
    /* Ivan's collection: "a pamphlet translated from the French", "Nekrassov", "Turks and Circassians" in Bulgaria, a trial */
    richard: () => peasant(head({ hair: 'wild', hairTone: 0.5, beard: 'goatee', beardTone: 0.4, nose: 11, gaunt: 1, eye: 1.7, browY: 68, smile: 1 }), { tone: 0.95, len: 40, torso: { extra: q => { q.line(open([[-30, 30], [0, 22], [32, 30]]), 6, 0.1, 0); q.line(open([[-30, 42], [0, 34], [32, 42]]), 6, 0.1, 0); } } }),
    pastor: () => monk(head({ hair: 'parted', hairTone: 0.8, nose: 11, smile: 1.4, lid: 1 }), { tone: 0.12, leg: 1.02, belt: false, extra: q => { q.piece(poly([[2, 124], [16, 120], [20, 88], [10, 92], [4, 88], [-4, 92]]), { tone: 1, dir: 90, edge: 2 }); }, props: held('gospel', { at: [4, -24], z: 4 }) }),
    genevaLady: () => give(CAST.guestLady(), held('flowers', { at: [2, -20], z: 4, rot: 180 })),
    genevaLadyB: () => give(CAST.guestWife(), held('bouquet', { at: [2, -20], z: 4, rot: 180 })),
    carter: () => give(peasant(head({ hair: 'fringe', hairTone: 0.3, hat: 'cap', hatTone: 0.4, beard: 'full', beardTone: 0.3, nose: 12, frown: 1, fat: 5 }), { tone: 0.6, len: 80 }), held('stick', { at: [2, -14], z: 4 })),
    soldier: () => { const r = gentleman(head({ hair: 'short', hairTone: 0.05, beard: 'droop', beardTone: 0.05, nose: 15, hook: 0.6, smile: 2, browW: 5, browTone: 0, after: p => { p.piece(blob([[-34, 66, 1], [-28, 118, 1], [24, 122, 1], [36, 74, 1], [0, 76]]), { tone: 0.6, dir: 90, puff: 14, edge: 2.4 }); p.line(open([[-2, 120], [-30, 126], [-44, 100]]), 3, 1, 60); p.line(open([[-44, 102], [-46, 80]]), 6, 1, 90); } }), { tone: 0.45, torso: { shirt: false, lapel: false, extra: q => { brass(q); q.piece(blob([[-36, 34], [0, 24], [38, 34], [40, 6], [0, -4], [-38, 6]]), { tone: 0.95, dir: 6, puff: 6, edge: 2.2 }); } }, tails: { len: 46 } }); r.parts.held = { ...PROPS.pistolLow, on: 'handB', at: [0, -22], z: -4.2, rot: 100 }; return r; },
    villageMother: () => CAST.mother(),
    advocate: () => gentleman(head({ hair: 'parted', hairTone: 0.6, beard: 'goatee', beardTone: 0.4, nose: 14, fat: 3, smile: 0.8 }), { tone: 0.12, belly: 8 }),
    accused: () => gentleman(head({ hair: 'pomade', hairTone: 0.3, beard: 'whiskers', beardTone: 0.35, nose: 11, fat: 6, smile: 1.2 }), { tone: 0.25, belly: 10 }),

    /* V.5. The poem */
    spirit,
    cardinal: () => { const r = CAST.inquisitor(); delete r.parts.held; return give(r, { loaf: F('loaf', { at: [4, -28] }), sword: F('sword', { at: [4, -26], rot: -90 }) }); },
    folkMan: () => folk(peasant(head({ hair: 'wild', hairTone: 0.2, beard: 'full', beardTone: 0.15, nose: 13, gaunt: 1, eye: 1.4 }), { tone: 0.62, len: 70, more: rags })),
    folkOld: () => folk(peasant(head({ hair: 'long', hairTone: 0.95, beard: 'long', beardTone: 0.98, old: 1, nose: 13, gaunt: 1 }), { tone: 0.8, len: 112, leg: 0.94, more: rags })),
    folkYoung: () => folk(peasant(head({ hair: 'short', hairTone: 0.15, nose: 11, gaunt: 1, eye: 1.5, browY: 66 }), { tone: 0.45, len: 50, more: rags })),
    folkWoman: () => folk(womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.4, hair: 'none', nose: 9, gaunt: 1, eye: 1.5, browY: 67 }), { tone: 0.7, w: 0.84, flounce: false, buttons: false })),
    folkGirl: () => folk(womanRig(null, null, head({ female: 1, hair: 'long', hairTone: 0.12, nose: 8, gaunt: 1, eye: 1.6 }), { tone: 0.9, w: 0.78, leg: 0.9, flounce: false, buttons: false })),
    content: () => gentleman(bliss(), { tone: 1, leg: 0.86, torso: { shirt: false, lapel: false }, tails: { len: 58 } }),
    contentB: () => womanRig(null, null, bliss({ hair: 'long', female: 1 }), { tone: 1, w: 0.92, leg: 0.82, buttons: false }),
    keeper: () => monk(head({ hair: 'none', nose: 14, gaunt: 1, old: 1, smile: -1.6, lid: 2, browY: 60, after: p => HEADS_COWL(p) }), { tone: 0.24, leg: 1.04 }),

    /* "the victim rise up and embrace his murderer": the choir of that last day */
    seraph: () => { const r = CAST.angel(); delete r.parts.held; delete r.parts.stalk; return r; },
  });
  const HEADS_COWL = p => { p.piece(blob([[36, 88], [30, 72], [18, 60], [8, 38], [4, 10], [0, -28], [-30, -38], [-50, -20], [-48, 40], [-38, 88], [-8, 112], [24, 106]]), { tone: 0.14, dir: 104, puff: 18, edge: 2.4 }); p.line(open([[36, 86], [29, 71], [17, 58], [7, 36], [3, 8]]), 2.4, 0.9, 90); };
})();
