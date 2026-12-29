/* The people in Ivan's collection of facts (V.4). None of them has a string of a colour: they live only in what he tells. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, monkRig: monk, childRig: child, kidHead: kid, patch } = KT;
  const open = (pts, k) => blob(pts, true, k);
  const prop = (box, draw) => ({ box, draw }), F = (what, o = {}) => ({ ...PROPS[what], on: 'handF', at: [2, -20], z: 4, rot: 0, ...o }), B = (what, o = {}) => F(what, { on: 'handB', z: -4.2, ...o });
  const give = (r, parts) => (Object.assign(r.parts, parts), r);
  const rope = q => q.piece(blob([[-32, 12], [0, 5], [32, 12], [32, 4], [0, -4], [-32, 4]]), { tone: 0.2, dir: 0, puff: 3, edge: 2 });
  const rags = (...at) => q => { for (const [x, y, s] of at) patch(x, y, s)(q); rope(q); };

  Object.assign(PROPS, {
    rifle: prop([-22, -170, 60, 400], p => { p.piece(poly([[-7, -150], [10, -156], [8, -84], [6, -40], [-5, -40]]), { tone: 0.4, dir: 90, puff: 4, edge: 2.2 }); p.piece(rect(-4, -44, 8, 190), { tone: 0.75, dir: 90, puff: 3, edge: 2 }); p.line(open([[5, -30], [15, -22], [12, -8], [5, -6]]), 2.6); p.piece(poly([[4, 128], [10, 134], [6, 222], [1, 134]]), { tone: 1, dir: 90, edge: 1.8 }); }),
    hammer: prop([-34, -88, 68, 116], p => { p.piece(poly([[-3.6, 16], [3.6, 16], [3, -62], [-3, -62]]), { tone: 0.85, dir: 90, puff: 2, edge: 1.8 }); p.piece(blob([[-24, -60, 1], [18, -60, 1], [24, -64], [24, -74], [18, -78, 1], [-10, -78], [-26, -70, 1]]), { tone: 0.35, dir: 0, puff: 4, edge: 2.2 }); }),
    /* the same whip as PROPS.whipLong in the instant in which it lands: the thong bends round what it hits */
    whipCrack: prop([-100, -210, 130, 240], p => { p.piece(poly([[-3.4, 18], [3.4, 18], [2, -112], [-2, -112]]), { tone: 1, dir: 90, puff: 2, edge: 1.6 }); const a = [[0, -110], [1, -134], [-14, -160], [-42, -178], [-80, -186]]; p.line(open(a), 6, 0); p.line(open(a), 3.4, 1, 0); }),
    /* "Turks are particularly fond of sweet things, they say" */
    sweets: prop([-34, -34, 68, 72], p => { p.piece(blob([[-20, 20, 1], [22, 22, 1], [6, -28, 1], [-4, -28, 1]]), { tone: 1, dir: 80, puff: 6, edge: 2.2 }); for (const [x, y] of [[-10, 22], [2, 27], [13, 23], [4, 18]]) p.piece(oval(x, y, 7), { tone: 0.5, puff: 5, edge: 2 }); }),
    /* "The papa was glad that the birch was covered with twigs." */
    birchRod: prop([-60, -60, 120, 260], p => { let q = 12; const r = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 13; i++) { const a = (i - 6) * 0.055, x = Math.sin(a) * 168, y = Math.cos(a) * (150 + r() * 26), m = [Math.sin(a) * 70, Math.cos(a) * 74]; p.line(open([[(i - 6) * 0.7, -34], [(i - 6) * 1.0, 10], m, [x + (r() - 0.5) * 8, y]]), 3.4, 0.95, 90); for (let k = 0; k < 4; k++) { const t = 0.42 + k * 0.15, u = x * t, v = y * t, d = r() > 0.5 ? 1 : -1; p.line(open([[u, v], [u + d * (9 + r() * 7), v + 13 + r() * 8]]), 2, 0.95, 60); } } p.piece(blob([[-9, 14], [9, 14], [8, -34], [-8, -34]]), { tone: 0.3, dir: 0, puff: 5, edge: 2.2 }); for (const y of [8, -4, -16, -28]) p.line(open([[-9, y], [9, y + 3]]), 2.6); }),
    hoopWork: prop([-40, -40, 80, 80], p => { p.piece(oval(0, 0, 28), { tone: 1, dir: 0, edge: 2 }); p.line(oval(0, 0, 29), 4, 0.4); for (const [x, y] of [[-8, 6], [8, 8], [0, -8]]) p.line(oval(x, y, 5), 2.4, 0.05); p.line(open([[-14, -10], [0, -2], [14, -8]]), 2, 0.05); }),
    doll: prop([-30, -56, 60, 84], p => { p.piece(blob([[-8, 4], [8, 4], [20, -44, 1], [-20, -44, 1]]), { tone: 0.55, dir: 88, puff: 7, edge: 2.2 }); for (const m of [-1, 1]) p.line(open([[m * 6, 0], [m * 19, -14]]), 5, 1); p.piece(oval(0, 13, 10.5), { tone: 1, puff: 6, edge: 2 }); p.piece(blob([[-11, 12], [-9, 23], [0, 27], [9, 23], [11, 12], [4, 19], [-5, 19]]), { tone: 0.2, dir: 80, edge: 1.6 }); for (const x of [-4, 4]) p.cut(oval(x, 13, 1.7), { tone: 0 }); }),
    /* "‘Yes, I’ve found grace!’": the letter he writes to the court */
    slate: prop([-48, -40, 96, 80], p => { p.piece(rect(-40, -30, 80, 60), { tone: 0.8, dir: 0, puff: 3, edge: 2.4 }); p.piece(rect(-34, -24, 68, 48), { tone: 0.03, edge: 1.6 }); for (const [x, s] of [[-22, 'A'], [0, 'B'], [20, 'C']]) { p.g.save(); p.g.globalCompositeOperation = 'source-over'; p.g.translate(x, -9); p.g.scale(1, -1); p.g.font = '26px Georgia, serif'; p.g.textAlign = 'center'; p.g.fillStyle = '#fff'; p.g.fillText(s, 0, 0); p.g.restore(); } }),
    dungPail: prop([-40, -70, 80, 90], p => { p.line(open([[-26, -10], [-14, 14], [14, 14], [26, -10]]), 3); p.piece(poly([[-28, -8], [28, -8], [20, -58], [-20, -58]]), { tone: 0.55, dir: 90, puff: 9, edge: 2.4 }); p.piece(oval(0, -8, 28, 7), { tone: 1, dir: 0, edge: 2 }); for (const y of [-24, -46]) p.line(open([[-25, y], [0, y - 5], [25, y]]), 3.4, 0.05); }),
  });

  /* the baby in her arms: quiet, then laughing, then with both hands out to the shining thing */
  const swaddle = p => { p.piece(blob([[-58, -10], [-50, 12], [-20, 20], [14, 18], [24, 0], [12, -20], [-24, -28], [-50, -24]]), { tone: 1, dir: 18, puff: 15, edge: 2.4 }); for (const x of [-42, -26, -10]) p.line(open([[x, 16], [x + 5, 0], [x + 2, -24]]), 2.4); };
  const skull = p => { p.piece(oval(30, 14, 20, 21), { tone: 1, dir: 8, puff: 12, edge: 2.2 }); p.piece(blob([[8, 14], [10, 32], [28, 39], [43, 33], [36, 29], [22, 27], [14, 18]]), { tone: 0.5, dir: 40, puff: 3, edge: 1.8 }); };
  const babyAt = draw => ({ box: [-66, -44, 150, 124], on: 'torso', at: [44, 58], z: 4.4, scale: 1.45, draw });
  const BABY = {
    babyStill: babyAt(p => { swaddle(p); skull(p); p.cut(oval(37, 16, 2.4), { tone: 0 }); p.line(open([[37, 4], [43, 4]]), 2.2); }),
    babyLaughs: babyAt(p => { swaddle(p); skull(p); p.line(open([[33, 16], [37, 20], [41, 16]]), 2.4); p.cut(blob([[30, 9, 1], [45, 9, 1], [42, 0], [34, -1]]), { tone: 0 }); p.piece(blob([[8, 10], [20, 24], [32, 47], [39, 45], [26, 16], [16, 2]]), { tone: 1, dir: 60, puff: 5, edge: 2.2 }); }),
    babyReaches: babyAt(p => { swaddle(p); p.piece(blob([[10, 8], [34, 24], [58, 42], [66, 38], [40, 12], [18, -2]]), { tone: 0.85, dir: 30, puff: 5, edge: 2.2 }); skull(p); p.line(open([[33, 17], [37, 21], [41, 17]]), 2.4); p.cut(blob([[30, 10, 1], [46, 10, 1], [43, -1], [34, -2]]), { tone: 0 }); p.piece(blob([[4, 2], [26, -6], [56, 10], [70, 22], [75, 16], [58, 0], [28, -20], [6, -12]]), { tone: 1, dir: 20, puff: 6, edge: 2.2 }); for (const [x, y, a] of [[72, 20, 0.2], [72, 20, 0.7], [72, 20, 1.2], [63, 41, 0.1], [63, 41, 0.7]]) p.line(open([[x, y], [x + Math.cos(a) * 9, y + Math.sin(a) * 9]]), 3.6, 1); }),
  };

  const turban = p => { p.piece(blob([[-36, 64, 1], [-44, 92], [-22, 118], [12, 124], [40, 104], [40, 78, 1], [4, 80]]), { tone: 0.95, dir: 12, puff: 14, edge: 2.6 }); for (const a of [[[-40, 84], [-6, 112], [38, 96]], [[-36, 70], [0, 94], [40, 84]]]) p.line(open(a), 2.6); p.piece(blob([[-12, 116], [-6, 134], [12, 134], [18, 118]]), { tone: 0.35, dir: 80, puff: 6, edge: 2.2 }); };
  const belt = q => { q.piece(blob([[-36, 36], [0, 26], [38, 36], [40, 4], [0, -6], [-38, 4]]), { tone: 0.95, dir: 6, puff: 7, edge: 2.4 }); for (const y of [24, 12]) q.line(open([[-37, y + 2], [0, y - 8], [39, y + 2]]), 2.4); q.line(open([[-24, 122], [6, 78], [34, 44]]), 7, 0.1); q.line(open([[28, 122], [2, 78], [-30, 44]]), 7, 0.1); };
  const trooper = (hd, o = {}) => gentleman(head({ hair: 'short', hairTone: 0.05, beard: 'droop', beardTone: 0.05, nose: 15, hook: 0.6, smile: 2.4, browW: 5, browTone: 0, after: turban, ...hd }), { tone: 0.4, torso: { shirt: false, lapel: false, extra: belt }, tails: { len: 58 }, ...o });
  const halo = { box: [-110, -50, 230, 230], on: 'head', at: [0, 0], z: -3.6, draw(p) { p.piece(oval(2, 62, 88), { tone: 0.2, dir: 45, edge: 0 }); p.line(oval(2, 62, 88), 7, 1); p.line(oval(2, 62, 74), 2.4, 0.9); } };

  Object.assign(CAST, {
    /* "John the Merciful, a saint", and the "hungry, frozen beggar" */
    saint: () => give(monk(head({ hair: 'long', hairTone: 0.95, beard: 'long', beardTone: 0.98, old: 1, nose: 12, lid: 1, browW: 3 }), { tone: 0.5, leg: 1.02 }), { halo }),
    beggar: () => { const { sores } = KT.BLOOD; return give(peasant(head({ hair: 'wild', hairTone: 0.85, beard: 'goatee', beardTone: 0.8, nose: 12, gaunt: 1, old: 1, eye: 1.3, smile: -2 }), { tone: 0.9, len: 66, more: rags([-14, 66, 10], [16, 36, 9], [-4, 92, 7]) }), {
      mouth: sores('head', 1.15, [[43, 14, 8.4], [29, 20, 6.4], [35, 1, 5.4], [13, 30, 4.4], [25, 67, 3.6]], { seed: 41 }), // "putrid and loathsome from some awful disease"
      armsF: sores('foreF', 3.5, [[1, -34, 6.4], [-5, -60, 4.6], [6, -78, 5.6]], { seed: 42 }), chest: sores('torso', 1.2, [[20, 104, 6.4], [4, 116, 4]], { seed: 43 }) }); },
    /* "a criminal in prison who had, in the course of his career as a burglar, murdered whole families" */
    convict: () => peasant(head({ hair: 'short', hairTone: 0.12, beard: 'full', beardTone: 0.1, nose: 14, fat: 6, frown: 0.4, smile: 1.4, browW: 5 }), { tone: 0.62, len: 70, torso: { extra: q => { q.piece(poly([[-14, 86], [14, 90], [14, 58], [-14, 56]]), { tone: 0.15, dir: 45, edge: 2 }); } } }),
    boyYard: () => child(null, null, kid({ hair: 'fringe', hairTone: 0.85, nose: 4, eye: 1.8, browY: 67, smile: 1.4 }), { tone: 0.95, leg: 0.62, len: 40, headScale: 1.18, extra: q => patch(12, 50, 8)(q) }),
    boyRunner: () => child(null, null, kid({ hair: 'short', hairTone: 0.25, nose: 5, eye: 1.6, smile: 1.2 }), { tone: 0.5, leg: 0.74, len: 44 }),
    girlHoop: () => womanRig(null, null, kid({ hair: 'long', hairTone: 0.35, nose: 4, eye: 1.7, browY: 67, smile: 1.4, female: 1 }), { tone: 0.8, w: 0.62, leg: 0.52, headScale: 1.16, apron: 1, buttons: false, flounce: false }),

    /* Bulgaria: "a trembling mother with her baby in her arms, a circle of invading Turks around her" */
    bulgarMother: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.9, hair: 'none', nose: 9, gaunt: 1, eye: 1.9, browY: 69, smile: -1.4 }), { tone: 0.62, w: 0.84, flounce: false, buttons: false, apron: 1, props: BABY }),
    trooperA: () => give(trooper({}, { tone: 0.5 }), { held: B('pistolLow', { at: [0, -22], rot: 100 }), aim: F('pistol', { at: [2, -24], scale: 1.4 }), sweets: F('sweets', { at: [4, -26] }), hammer: F('hammer', { at: [2, -14], scale: 1.1 }) }),
    trooperB: () => give(trooper({ beard: 'full', beardTone: 0.08, fat: 7, nose: 13 }, { tone: 0.28, belly: 14 }), { rifle: F('rifle', { at: [2, -10], rot: -20 }) }),
    trooperC: () => give(trooper({ gaunt: 1, nose: 17, hook: 1 }, { tone: 0.66, leg: 1.04 }), { rifle: F('rifle', { at: [2, -10], rot: -20 }) }),

    /* Richard: six, then twelve, then three and twenty */
    richardTot: () => child(null, null, kid({ hair: 'wild', hairTone: 0.75, nose: 5, gaunt: 1, eye: 1.9, browY: 68, smile: -1 }), { tone: 1, leg: 0.6, len: 52, headScale: 1.16, extra: rags([-12, 60, 9], [14, 34, 8]) }),
    richardLad: () => child(null, null, kid({ hair: 'wild', hairTone: 0.6, nose: 8, gaunt: 1, eye: 1.7, browY: 66, frown: 1, smile: -1 }), { tone: 0.95, leg: 0.96, len: 44, headScale: 1.04, extra: rags([-12, 60, 9], [14, 34, 8], [2, 88, 7]) }),
    richardWild: () => { const { redHand, redCuff, soaked } = KT.BLOOD, r = peasant(head({ hair: 'wild', hairTone: 0.4, beard: 'full', beardTone: 0.35, nose: 11, gaunt: 1, eye: 1.5, frown: 1 }), { tone: 0.9, len: 60, more: rags([-14, 62, 9], [14, 36, 8]) });
      return give(r, { club: F('stick', { at: [2, -14] }), redF: redHand(r, 'F', 3.6), redB: redHand(r, 'B', -3.9), cuffF: redCuff('F', 3.5, 14), shirt: soaked('torso', 1.3, [[[16, 74], [26, 40], 1.4], [[4, 44], [18, 20], 1.3], [[-8, 92], [9, 12]]], { seed: 9, folds: [[[10, 58], [14, 88]], [[20, 60], [22, 84]]] }) }); },
    shepherd: () => give(peasant(head({ hair: 'short', hairTone: 0.7, hat: 'cap', hatTone: 0.2, beard: 'full', beardTone: 0.75, nose: 13, fat: 8, frown: 1 }), { tone: 0.3, len: 88 }), { held: F('stick', { at: [2, -14] }), pail: F('dungPail', { at: [2, -22], hang: undefined }) }),
    shepherdB: () => peasant(head({ hair: 'short', hairTone: 0.3, hat: 'cap', hatTone: 0.6, beard: 'whiskers', beardTone: 0.4, nose: 12, fat: 9 }), { tone: 0.55, len: 84 }),
    alpFather: () => peasant(head({ hair: 'fringe', hairTone: 0.4, hat: 'cap', hatTone: 0.5, nose: 12, gaunt: 1, beard: 'goatee', beardTone: 0.3 }), { tone: 0.45, len: 74 }),
    oldMan: () => give(gentleman(head({ hair: 'long', hairTone: 0.95, beard: 'full', beardTone: 0.95, old: 1, nose: 13 }), { tone: 0.35, leg: 0.94 }), { purse: F('bag', { at: [2, -22], scale: 0.7 }) }),
    gendarme: () => gentleman(head({ hair: 'short', hairTone: 0.1, hat: 'cap', hatTone: 0.15, beard: 'droop', beardTone: 0.1, nose: 12, frown: 1 }), { tone: 0.16, torso: { shirt: false, lapel: false, extra: q => { for (const y of [108, 88, 68, 48]) for (const x of [-4, 24]) q.piece(oval(x, y, 3.8), { tone: 1, edge: 1.4 }); q.line(open([[-28, 122], [34, 26]]), 8, 1); } }, tails: { len: 60 } }),
    /* Geneva: "philanthropic ladies, and the like" */
    richardSaved: () => give(peasant(head({ hair: 'wild', hairTone: 0.5, beard: 'goatee', beardTone: 0.4, nose: 11, gaunt: 1, eye: 1.7, browY: 68, smile: 1 }), { tone: 0.98, len: 48, torso: { extra: q => { for (const y of [32, 50, 68, 86, 104]) q.line(open([[-32, y], [0, y - 9], [34, y]]), 6, 0.1, 0); } } }), { slate: F('slate', { at: [4, -26] }), chain: { box: [-20, -20, 100, 60], on: 'handF', at: [0, -10], z: 5, draw(p) { for (let i = 0; i < 4; i++) p.line(oval(i * 13, -Math.sin(i) * 5, 8, 5), 3.4, 1); } } }),
    genevaGent: () => gentleman(head({ hair: 'short', hairTone: 0.7, hat: 'top', hatTone: 0.08, beard: 'whiskers', beardTone: 0.8, nose: 12, fat: 8, smile: 1.4 }), { tone: 0.16, belly: 16 }),
    genevaPastor: () => give(monk(head({ hair: 'parted', hairTone: 0.95, beard: 'whiskers', beardTone: 0.95, nose: 11, smile: 1.6, lid: 1, fat: 6 }), { tone: 0.34, leg: 1.0, belt: false, extra: q => q.piece(poly([[2, 124], [16, 120], [20, 88], [10, 92], [4, 88], [-4, 92]]), { tone: 1, dir: 90, edge: 2 }) }), { held: F('gospel', { at: [4, -24] }) }),

    /* "a peasant lashes a horse on the eyes" */
    carterWhip: () => give(peasant(head({ hair: 'fringe', hairTone: 0.3, hat: 'cap', hatTone: 0.4, beard: 'full', beardTone: 0.3, nose: 12, frown: 1, fat: 5 }), { tone: 0.62, len: 80 }), { held: F('whipLong', { at: [2, -14], scale: 1.15 }), crack: F('whipCrack', { at: [2, -14], scale: 1.15 }) }),

    /* "A well-educated, cultured gentleman and his wife", and a girl of seven */
    papa: () => give(gentleman(head({ hair: 'pomade', hairTone: 0.3, beard: 'whiskers', beardTone: 0.35, nose: 11, fat: 6, smile: 1.6, lid: 0.8 }), { tone: 0.25, belly: 10 }), { rod: F('birchRod', { at: [2, -16], scale: 0.9, rot: 180 }) }),
    mamma: () => give(womanRig(null, null, head({ female: 1, hair: 'bun', hairTone: 0.25, nose: 9, lid: 1.2, smile: -0.4 }), { tone: 0.75, w: 1.05 }), { hoop: B('hoopWork', { at: [2, -26], z: 4.6 }) }),
    girlSeven: () => give(womanRig(null, null, kid({ hair: 'ringlets', hairTone: 0.4, nose: 4, eye: 1.7, browY: 68, smile: -1, female: 1 }), { tone: 1, w: 0.62, leg: 0.5, headScale: 1.14, buttons: false, sash: 0.2 }), { doll: F('doll', { at: [2, -20] }) }),
  });
})();
