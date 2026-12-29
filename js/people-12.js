/* The people of Zosima's teaching: the women at the porch, the lady and her dream. None of them has a string of a colour. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, monkRig: monk, childRig: child, kidHead: kid, patch } = KT;
  const open = (pts, k) => blob(pts, true, k);
  const prop = (box, draw) => ({ box, draw }), F = (what, o = {}) => ({ ...PROPS[what], on: 'handF', at: [2, -20], z: 4, rot: 0, ...o }), B = (what, o = {}) => F(what, { on: 'handB', z: -4.2, ...o });
  const give = (r, parts) => (Object.assign(r.parts, parts), r);

  Object.assign(PROPS, {
    sherd: prop([-30, -60, 64, 74], p => { p.piece(blob([[-18, -4, 1], [-13, -26, 1], [-4, -20, 1], [6, -48, 1], [17, -40, 1], [27, -14, 1], [18, 6, 1], [0, 2]]), { tone: 1, dir: 70, puff: 7, edge: 2.8 }); p.line(open([[-15, -13], [4, -9], [25, -13]]), 5, 0.05); p.line(open([[8, -40], [14, -26], [12, -16]]), 1.8, 0); p.line(open([[-12, -20], [-8, -4]]), 1.6, 0); }),
    /* "sixty copecks" */
    coins: prop([-24, -30, 48, 48], p => { for (const [x, y] of [[-6, -6], [7, -3], [1, 6]]) { p.piece(oval(x, y, 8.4), { tone: 1, puff: 3, edge: 2 }); p.line(oval(x, y, 5), 1.2); } }),
    irons: prop([-46, -84, 78, 100], p => { [[-2, -12], [-9, -24], [-13, -37], [-19, -49], [-28, -46], [-32, -34], [-31, -22], [-26, -10]].forEach(([x, y], i) => p.line(oval(x, y, i % 2 ? 6.4 : 4, i % 2 ? 4 : 6.4), 2.6, 1)); p.line(oval(0, 0, 10, 6.5), 4.2, 1); p.line(oval(-24, 1, 10, 6.5), 4.2, 1); }),
    cudgel: prop([-20, -96, 40, 118], p => { p.piece(blob([[-4, 18], [4, 18], [6, -20], [11, -58], [12, -80], [2, -90], [-9, -84], [-10, -60], [-5, -20]]), { tone: 0.9, dir: 90, puff: 6, edge: 2.4 }); for (const [x, y] of [[4, -50], [-4, -70]]) p.piece(oval(x, y, 3), { tone: 0.1 }); }),
    halfRouble: prop([-20, -20, 40, 40], p => { p.piece(oval(0, 0, 15), { tone: 1, puff: 4, edge: 2.6 }); p.line(oval(0, 0, 10.6), 1.5); p.line(open([[-3, -5], [0, 6], [3, -5]]), 2); }),
    censer: prop([-24, -96, 48, 110], p => { for (const x of [-9, 0, 9]) p.line(open([[0, 8], [x * 0.7, -30], [x, -60]]), 1.8, 1, 90); p.piece(oval(0, -72, 15, 14), { tone: 0.95, dir: 0, puff: 9, edge: 2.2 }); p.piece(poly([[-11, -60], [11, -60], [0, -46]]), { tone: 0.8, dir: 40, edge: 2 }); p.piece(rect(-7, -90, 14, 6), { tone: 0.8, edge: 1.8 }); }),
    basin: prop([-52, -40, 104, 60], p => { p.piece(blob([[-44, 8, 1], [44, 8, 1], [32, -26], [0, -32], [-32, -26]]), { tone: 0.85, dir: 0, puff: 10, edge: 2.4 }); p.piece(oval(0, 8, 44, 9), { tone: 1, dir: 0, edge: 2 }); p.piece(oval(0, 7, 34, 5.4), { tone: 0.35, dir: 0, edge: 1.4 }); }),
  });

  /* a baby on her arm, awake and well */
  const infant = { box: [-66, -44, 150, 124], on: 'torso', at: [42, 58], z: 4.4, scale: 1.4, draw(p) {
    p.piece(blob([[-58, -10], [-50, 12], [-20, 20], [14, 18], [24, 0], [12, -20], [-24, -28], [-50, -24]]), { tone: 1, dir: 18, puff: 15, edge: 2.4 }); for (const x of [-42, -26, -10]) p.line(open([[x, 16], [x + 5, 0], [x + 2, -24]]), 2.4);
    p.piece(oval(30, 14, 20, 21), { tone: 1, dir: 8, puff: 12, edge: 2.2 }); p.piece(blob([[8, 14], [10, 34], [28, 41], [45, 33], [36, 29], [22, 28], [14, 18]]), { tone: 0.85, dir: 40, puff: 4, edge: 1.8 }); p.cut(oval(36, 16, 2.4), { tone: 0 }); p.line(open([[32, 6], [38, 3], [43, 7]]), 2.4);
  } };
  const ikonOn = { ...PROPS.neckIkon, on: 'torso', at: [20, 104], z: 1.7, scale: 1.05 };
  const veil = p => { p.piece(blob([[-20, -14], [-36, 10], [-44, 44], [-40, 78], [-20, 99], [6, 104], [30, 94], [37, 78, 1], [20, 78], [6, 66], [2, 40], [6, 6]]), { tone: 1, dir: 74, puff: 9, edge: 2.2 }); for (const a of [[[-26, 86], [-26, 40], [-14, -8]], [[-8, 96], [-10, 50], [-2, 0]]]) p.line(open(a), 2); };
  const redCross = p => { p.piece(rect(4, 50, 26, 27), { tone: 1, dir: 0, edge: 1.8 }); p.piece(rect(7, 59.5, 20, 8), { tone: 0.02, dir: 0 }); p.piece(rect(13, 53.5, 8, 20), { tone: 0.02, dir: 90 }); };
  const bandage = p => { p.piece(blob([[-34, 60], [-30, 84], [-8, 97], [20, 94], [38, 78], [39, 63], [10, 71], [-14, 68]]), { tone: 1, dir: 14, puff: 7, edge: 2.2 }); for (const a of [[[-32, 72], [0, 82], [38, 70]], [[-26, 84], [2, 91], [32, 82]]]) p.line(open(a), 2); };

  /* a figure as the engravers of star maps drew them: only its lines, and a star at every joint */
  const starry = (r, joints) => {
    r.id = null; for (const k of Object.keys(r.parts)) { const q = r.parts[k], draw = q.draw; r.parts[k] = { ...q, spot: '#eaf0ff', glow: 0.95, draw(p) {
      const d = Object.create(p); d.piece = s => { p.piece(s, { tone: 0.02 }); p.line(s, 3.6, 1); return d; }; d.cut = () => d; d.line = (s, w) => { p.line(s, Math.min(w, 2.2), 1); return d; }; draw.call(q, d);
      for (const [x, y, s] of joints[k] || []) p.piece(poly(Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + Math.PI / 2, m = i % 2 ? 0.24 : 1; return [x + Math.cos(a) * s * m, y + Math.sin(a) * s * m]; })), { tone: 1, edge: 3 });
    } }; }
    return r;
  };

  Object.assign(CAST, {
    /* II.3: "it was his custom to hang a little ikon on his neck", and he gives it away */
    zosimaPorch: () => give(CAST.zosimaStole(), { ikon: { ...ikonOn, at: [24, 88], z: 1.9 }, ikonHand: F('neckIkon', { at: [2, -20], scale: 1.05 }) }),
    widowAfraid: () => give(womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.22, hair: 'none', nose: 8, gaunt: 1, eye: 1.7, browY: 68, smile: -0.8 }), { tone: 0.3, w: 0.74, flounce: false, buttons: false }), { ikon: ikonOn }),
    vyshegorye: () => give(womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.95, hair: 'none', nose: 7, fat: 7, eye: 1.3, smile: 1.4 }), { tone: 0.72, w: 1.06, flounce: false, buttons: false, apron: 1 }), { baby: infant, coins: F('coins', { at: [4, -24], scale: 1.15 }) }),
    porchWoman: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.7, hair: 'none', nose: 9, eye: 1.3 }), { tone: 0.56, w: 0.92, flounce: false, buttons: false, apron: 1 }),
    /* "Nikita ... he has a carriage of his own", and since the child died he drinks */
    nikita: () => give(peasant(head({ hair: 'fringe', hairTone: 0.45, beard: 'full', beardTone: 0.4, nose: 11, smile: -1, lid: 0.8 }), { tone: 0.7, len: 74 }), { bottle: B('bottle', { at: [4, -8], z: 4.2, scale: 1.2 }) }),

    /* II.4: what the lady sees when she shuts her eyes */
    sisterDream: () => give(womanRig(null, null, head({ female: 1, hair: 'ringlets', nose: 9, eye: 1.45, browY: 65, smile: 0.8, after: veil }), { tone: 0.85, w: 0.98, wide: 7, apron: 1, buttons: false, flounce: false }), { cross: { box: [-30, 30, 80, 60], on: 'torso', at: [0, 0], z: 1.8, draw: redCross }, basin: B('basin', { at: [14, -16], z: 4.4 }), cup: F('teacup', { at: [4, -22], scale: 1.1 }) }),
    /* nobody in particular: the same work without an audience */
    nurseWard: () => give(womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.98, hair: 'none', nose: 9, eye: 1.3, smile: 0.4 }), { tone: 0.5, w: 0.9, apron: 1, buttons: false, flounce: false }), { cup: F('teacup', { at: [4, -22], scale: 1.1 }), rag: F('rag', { at: [2, -20], scale: 1.1 }) }),
    patientBed: () => give(peasant(head({ hair: 'short', hairTone: 0.5, beard: 'droop', beardTone: 0.45, nose: 13, gaunt: 1, frown: 1, smile: -1.4, after: bandage }), { tone: 1, len: 60 }), {}),
    /* "getting on in years, and undoubtedly clever" */
    doctorLove: () => gentleman(head({ hair: 'long', hairTone: 0.85, beard: 'goatee', beardTone: 0.9, old: 1, nose: 13, smile: 0.6, after: p => { p.line(oval(31, 51, 10, 9), 2.4, 1); p.line(open([[21, 52], [-8, 50]]), 2, 1); } }), { tone: 0.24, belly: 8 }),
    slowEater: () => give(gentleman(head({ hair: 'short', hairTone: 0.4, beard: 'whiskers', beardTone: 0.4, nose: 10, fat: 15, lid: 1, smile: 0.4 }), { tone: 0.62, belly: 24 }), { fork: F('fork', { at: [2, -16], scale: 1.15 }), bib: { box: [-40, 30, 100, 100], on: 'torso', at: [0, 0], z: 1.8, draw(p) { p.piece(poly([[-14, 118], [24, 112], [34, 52], [4, 40], [-10, 56]]), { tone: 1, dir: 86, puff: 5, edge: 2.2 }); } } }),
    sneezer: () => give(gentleman(head({ hair: 'wild', hairTone: 0.3, nose: 17, gaunt: 1, eye: 0.7, lid: 1.6, smile: -1, after: p => p.piece(oval(55, 34, 8, 7), { tone: 0.6, puff: 5, edge: 1.8 }) }), { tone: 0.42 }), { hanky: F('hanky', { at: [4, -16], scale: 1.2 }), scarf: { box: [-46, 80, 110, 60], on: 'torso', at: [0, 0], z: 1.8, draw(p) { p.piece(blob([[-28, 112], [0, 130], [30, 118], [32, 102], [4, 106], [-26, 98]]), { tone: 0.95, dir: 8, puff: 8, edge: 2.4 }); for (const x of [-14, 0, 14]) p.line(open([[x, 122], [x + 3, 102]]), 3); } } }),

    /* VI.1: "a youth came out into the middle of the church carrying a big book" */
    lector: () => give(monk(head({ hair: 'long', hairTone: 0.6, nose: 9, eye: 1.3, smile: 0.4 }), { tone: 0.95, leg: 0.98, extra: p => { p.line(open([[-30, 118], [0, 70], [34, 30]]), 9, 0.1); p.line(open([[32, 116], [4, 70], [-32, 30]]), 9, 0.1); } }), { bigBook: { box: [-70, -84, 156, 176], on: 'torso', at: [44, 46], z: 4.4, draw(p) { p.piece(poly([[-58, -70], [62, -62], [62, 76], [-58, 68]]), { tone: 0.5, dir: 88, puff: 8, edge: 3 }); p.piece(poly([[62, -62], [74, -54], [74, 70], [62, 76]]), { tone: 1, dir: 90, edge: 2 }); for (const y of [-50, 52]) p.line(open([[-52, y], [58, y + 8]]), 4, 1, 4); p.piece(rect(-5, -34, 14, 72), { tone: 1, dir: 90, edge: 2 }); p.piece(rect(-24, 6, 52, 14), { tone: 1, dir: 0, edge: 2 }); for (const [x, y] of [[-48, -58], [52, -50], [-48, 58], [52, 64]]) p.piece(oval(x, y, 6), { tone: 1, puff: 4, edge: 1.8 }); } } }),
    priestCenser: () => give(CAST.priest(), { censer: F('censer', { at: [2, -14] }) }),
    /* "a man in the land of Uz, righteous and God-fearing": his turban and his mantle come off */
    job: (grey = 0.45, sick = true) => give(monk(head({ hair: 'long', hairTone: grey, beard: 'long', beardTone: Math.min(1, grey + 0.1), nose: 15, hook: 0.5, old: 1, lid: 0.6 }), { tone: 0.95, leg: 1.0, belt: true }), {
      turban: { box: [-60, 40, 130, 110], on: 'head', at: [0, 0], z: 1.5, draw(p) { p.piece(blob([[-37, 62, 1], [-46, 90], [-24, 116], [12, 122], [42, 104], [42, 78, 1], [4, 78]]), { tone: 1, dir: 12, puff: 14, edge: 2.6 }); for (const q of [[[-42, 84], [-6, 112], [40, 96]], [[-38, 70], [0, 94], [42, 84]]]) p.line(open(q), 2.8); p.piece(oval(34, 92, 6), { tone: 0.3, puff: 4, edge: 2 }); } },
      mantle: { box: [-84, -190, 160, 330], on: 'torso', at: [0, 0], z: 2.2, draw(p) { p.piece(blob([[-6, 130], [-34, 116], [-50, 80], [-58, 0], [-66, -90], [-72, -178, 1], [2, -184, 1], [4, -90], [2, 0], [8, 70], [16, 124]]), { tone: 0.5, dir: 88, puff: 16, edge: 2.8 }); for (const [x, w] of [[-50, 7], [-30, 7], [-10, 7]]) p.line(open([[x * 0.4 - 6, 112], [x * 0.8, 20], [x, -80], [x - 6, -180]]), w, 0.95, 88); } },
      /* "smite him with sore boils so that he cleansed the corruption from his sores with a pot-sherd" */
      ...(sick ? (({ bareArm, sores }) => ({ bareF: bareArm('F', 3.42, { sleeve: 0.95 }), bareB: bareArm('B', -3.38, { tone: 0.8, sleeve: 0.6 }), boil1: sores('head', 1.12, [[27, 69, 6.6], [21, 33, 7], [40, 39, 4.4], [5, 55, 5]], { seed: 51 }), boil2: sores('foreF', 3.5, [[2, -20, 6.4], [-4, -43, 5.6], [4, -62, 5]], { seed: 52 }), boil3: sores('torso', 1.25, [[16, 88, 7.4], [28, 56, 6.4], [2, 62, 5.4], [18, 24, 6]], { seed: 53 }), boil4: sores('foreB', -3.3, [[0, -18, 6], [4, -40, 6.4], [-3, -62, 5]], { seed: 54 }), sherd: F('sherd', { at: [3, -30], z: 4.1, scale: 0.6 }) }))(KT.BLOOD) : {}) }),
    jobOld: () => CAST.job(0.96, false),
    jobGirl: () => womanRig(null, null, kid({ hair: 'long', hairTone: 0.3, nose: 4, eye: 1.7, browY: 67, smile: 1.4, female: 1 }), { tone: 0.95, w: 0.66, leg: 0.56, headScale: 1.14, flounce: false, buttons: false, sash: 0.2 }),
    jobBoy: () => child(null, null, kid({ hair: 'curls', hairTone: 0.35, nose: 5, eye: 1.7, smile: 1.4 }), { tone: 0.85, leg: 0.56, len: 58, headScale: 1.16 }),
    /* "nearly forty years ago, I traveled all over Russia with Father Anfim" */
    zosimaYoung: () => { const r = KT.RIG.robeRig('zo', '#c98500', head({ hair: 'none', hat: 'klobuk', beard: 'goatee', beardTone: 0.25, nose: 10, eye: 1.3, smile: 0.6 }), { tone: 0.42, leg: 0.94, w: 0.96 }); r.parts.head.box = KT.BIGHEAD; return r; },
    saintBread: () => give(CAST.saint(), { held: F('loaf', { at: [4, -28], scale: 1.1 }) }),
    anfimYoung: () => monk(head({ hair: 'long', hairTone: 0.3, beard: 'wisp', beardTone: 0.35, nose: 8, lid: 6, browY: 69 }), { tone: 0.7, leg: 0.8 }),
    fisherman: () => peasant(head({ hair: 'short', hairTone: 0.4, beard: 'full', beardTone: 0.3, nose: 13, fat: 6, lid: 6 }), { tone: 0.8 }),
    /* the same young monk, on the road with a bag */
    zosimaStars: () => starry(CAST.zosima(), { head: [[4, 92, 13], [26, -14, 9]], torso: [[-40, 78, 13]], foreF: [[0, 0, 12]], handF: [[0, -14, 14]], handB: [[0, -14, 11]], skL: [[0, 0, 14], [-6, -78, 12]] }),
    zosimaRoad: () => give(CAST.zosimaYoung(), { sack: { ...PROPS.bag, on: 'torso', at: [-26, 40], z: -3.4, scale: 1.3 }, coin: F('halfRouble', { at: [2, -34], scale: 1.5 }) }),
    afanasyK: () => { const r = peasant(head({ hair: 'short', hairTone: 0.6, beard: 'full', beardTone: 0.5, nose: 8, eye: 1.5, browY: 68, smile: 0.8 }), { tone: 0.9, len: 70, more: p => { p.piece(blob([[-14, 66], [30, 66], [34, 6, 1], [-16, 6, 1]]), { tone: 1, dir: 90, puff: 5, edge: 2 }); p.line(open([[-22, 66], [34, 68]]), 3); } }); return give(r, { coin: F('halfRouble', { at: [2, -34], scale: 1.5 }) }); },
    afanasyWife: () => give(womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.9, hair: 'none', nose: 7, fat: 4, eye: 1.4, smile: 1.2 }), { tone: 0.66, w: 0.96, flounce: false, buttons: false, apron: 1 }), { held: F('loaf', { at: [4, -26], scale: 1.2 }) }),
    kBoy: () => child(null, null, kid({ hair: 'short', hairTone: 0.7, nose: 5, eye: 1.6, smile: 1 }), { tone: 1, leg: 0.52, len: 58, headScale: 1.16 }),
    kGirl: () => womanRig(null, null, kid({ hair: 'long', hairTone: 0.8, nose: 4, eye: 1.7, browY: 67, smile: 1.2, female: 1 }), { tone: 0.85, w: 0.66, leg: 0.52, headScale: 1.14, flounce: false, buttons: false, apron: 1 }),
    /* "A good-looking peasant lad, about eighteen" */
    birdLad: () => peasant(head({ hair: 'curls', hairTone: 0.55, nose: 7, eye: 1.5, smile: 1.2, tone: 1 }), { tone: 0.95, len: 58, more: p => { p.line(open([[8, 120], [10, 84], [6, 60]]), 2.4); } }),
    /* VI.3: what a free man is, and what he is not */
    richMan: () => gentleman(head({ hair: 'short', hairTone: 0.6, hat: 'top', hatTone: 0.12, beard: 'whiskers', beardTone: 0.8, nose: 12, fat: 12, eye: 1.7, smile: 1 }), { tone: 0.32, belly: 22, leg: 0.94 }),
    champion: () => give(gentleman(head({ hair: 'wild', hairTone: 0.35, beard: 'full', beardTone: 0.3, nose: 11, gaunt: 1, eye: 1.7, browW: 5, frown: 1 }), { tone: 0.6, tails: { len: 50 } }), { held: F('paper', { at: [2, -24], scale: 1.3 }) }),
    plainMonk: () => give(monk(head({ hair: 'long', hairTone: 0.5, beard: 'full', beardTone: 0.55, nose: 10, eye: 1.4, smile: 0.8 }), { tone: 0.5, leg: 0.96 }), { held: F('blade', { at: [2, -24], scale: 0.7 }) }),
    facBoy: () => give(child(null, null, kid({ hair: 'short', hairTone: 0.4, nose: 6, eye: 1.5, smile: -0.8 }), { tone: 0.55, leg: 0.6, len: 58, headScale: 1.1 }), { held: F('pie', { at: [2, -18], scale: 1.4 }) }),
    facGirl: () => give(womanRig(null, null, kid({ hair: 'long', hairTone: 0.5, nose: 5, eye: 1.6, browY: 68, smile: -0.7, female: 1 }), { tone: 0.6, w: 0.62, leg: 0.6, headScale: 1.1, flounce: false, buttons: false }), { held: F('pie', { at: [2, -18], scale: 1.4 }) }),
    facBoyB: () => give(child(null, null, kid({ hair: 'fringe', hairTone: 0.85, nose: 5, eye: 1.6, smile: -0.6 }), { tone: 0.75, leg: 0.6, len: 58, headScale: 1.1 }), { held: F('pie', { at: [2, -18], scale: 1.4 }) }),
    facGirlB: () => give(womanRig(null, null, kid({ hair: 'long', hairTone: 0.2, nose: 4, eye: 1.7, browY: 68, smile: -0.5, female: 1 }), { tone: 0.85, w: 0.62, leg: 0.58, headScale: 1.1, flounce: false, buttons: false, apron: 1 }), { held: F('pie', { at: [2, -18], scale: 1.4 }) }),
    anfimCakes: () => give(CAST.anfimYoung(), { held: F('pies', { at: [18, -18], z: 4.6, rot: -84 }) }),
    spiteful: () => give(gentleman(head({ hair: 'short', hairTone: 0.2, hat: 'top', hatTone: 0.06, beard: 'droop', beardTone: 0.1, nose: 15, hook: 0.6, gaunt: 1, eye: 1.5, browW: 6, frown: 1, smile: -1.4 }), { tone: 0.14, leg: 1, tails: { len: 62 } }), {}),
    stranger: () => peasant(head({ old: 1, hair: 'short', hairTone: 0.95, beard: 'wisp', beardTone: 0.95, nose: 12, gaunt: 1, eye: 1.4, smile: -0.4 }), { tone: 1, len: 66 }),
    alyoshaTaper: () => give(CAST.alyoshaWrap(), { taper: F('taper', { at: [2, -18], z: 4.4, rot: 234, scale: 1.5, self: 0.25 }), taperFlame: F('taperFlame', { at: [2, -18], z: 4.5, rot: 234, scale: 1.5, spot: '#ffc45a', spotK: 0.95, self: 0.95 }) }),
    judgeHigh: () => give(gentleman(head({ hair: 'fringe', hairTone: 0.95, beard: 'whiskers', beardTone: 0.95, nose: 14, hook: 0.4, old: 1, eye: 1.6, browW: 6, frown: 1, smile: -1.2 }), { tone: 0.26, torso: { extra: q => { q.line(open([[-16, 96], [-6, 66], [12, 58], [20, 92]]), 5, 1); q.piece(oval(6, 54, 8), { tone: 1, puff: 3, edge: 2 }); } } }), { irons: F('irons', { at: [2, -14], z: 4.4, rot: -100, scale: 1.1 }) }),
    chainedMan: () => give(peasant(head({ hair: 'wild', hairTone: 0.12, beard: 'full', beardTone: 0.12, nose: 13, gaunt: 1, eye: 1.5, browW: 5, frown: 1 }), { tone: 0.7, len: 74 }), { irons: F('irons', { at: [2, -14], z: 4.4, rot: -100, scale: 1.1 }) }),
    alyoshaIrons: () => give(CAST.alyoshaWrap(), { irons: F('irons', { at: [2, -14], z: 4.4, rot: -100, scale: 1.1 }) }),
    alyoshaLantern: () => give(CAST.alyoshaWrap(), { lantern: F('lantern', { at: [2, -20], z: 4.4, rot: -98, scale: 1.1, spot: '#ffc766' }) }),
    grumbler: () => gentleman(head({ hair: 'short', hairTone: 0.4, hat: 'cap', hatTone: 0.3, beard: 'goatee', beardTone: 0.35, nose: 14, hook: 0.3, gaunt: 1, eye: 1.5, browW: 5, frown: 1, smile: -1.6 }), { tone: 0.75 }),
    robber: () => give(peasant(head({ hair: 'wild', hairTone: 0.1, hat: 'fur', hatTone: 0.15, beard: 'full', beardTone: 0.08, nose: 14, eye: 1.6, browW: 7, frown: 1, smile: -1.2 }), { tone: 0.5, len: 84 }), { cudgel: F('cudgel', { at: [2, -20], z: 4.4, rot: 200, scale: 1.1 }), taper: F('taper', { at: [2, -18], z: 4.4, rot: 234, scale: 1.5, self: 0.25 }), taperFlame: F('taperFlame', { at: [2, -18], z: 4.5, rot: 234, scale: 1.5, spot: '#ffc45a', spotK: 0.95, self: 0.95 }) }),
    dives: () => give(KT.RIG.robeRig(null, '#fff', head({ hair: 'short', hairTone: 0.12, beard: 'full', beardTone: 0.1, nose: 13, hook: 0.4, fat: 10, eye: 1.6 }), { tone: 0.62, wide: 14, w: 1.08, belt: false }), { turban: { ...CAST.job().parts.turban }, loaf: F('loaf', { at: [4, -26], scale: 0.9 }) }),
    lazarus: () => give(peasant(head({ hair: 'long', hairTone: 0.55, beard: 'full', beardTone: 0.5, nose: 12, gaunt: 1, eye: 1.5, browY: 68 }), { tone: 0.97, len: 62, torso: { extra: q => { q.piece(poly([[-12, 84], [8, 88], [10, 64], [-10, 62]]), { tone: 0.35, dir: 45, edge: 2 }); } } }), {}),
    proudOne: () => { const { bareArm, spread, paint, bead, WORN } = KT.BLOOD, { seeded } = KT; return give(gentleman(head({ hair: 'wild', hairTone: 0.08, beard: 'points', beardTone: 0.08, nose: 15, hook: 0.5, gaunt: 1, eye: 1.7, browW: 6, frown: 1, smile: -1.6 }), { tone: 0.2, tails: { len: 64 } }), { // "like a starving man in the desert sucking blood out of his own body"
      bareF: bareArm('F', 3.42, { sleeve: 0.2 }), bite: { on: 'foreF', at: [0, 0], z: 3.5, ...WORN, box: [-34, -112, 68, 150], draw(p) { const r = seeded(71); p.piece(blob(spread(r, [6, -53], [18, 24], { rough: 1.5 })), { tone: 1, dir: 20 }); paint(p, r, [[[[8, -48], [11, -28], [8, -6], [10, 14]], 7.5, 0.7], [[[2, -46], [-1, -30], [2, -14]], 5, 0.7]]); bead(p, 10, 17, 3); } },
      lips: { on: 'head', at: [0, 0], z: 1.15, ...WORN, box: [-20, -60, 100, 120], draw(p) { const r = seeded(72); p.piece(blob(spread(r, [44, 17], [16, 11], { rough: 1.2 })), { tone: 1, dir: 0 }); p.line(open([[51, 18], [38, 17]]), 1.8, 0); paint(p, r, [[[[43, 13], [42, 0], [38, -14]], 6, 0.7]]); bead(p, 38, -17, 2.6); } } }); },
    mocker: () => gentleman(head({ hair: 'pomade', hairTone: 0.2, hat: 'top', hatTone: 0.08, beard: 'goatee', beardTone: 0.15, nose: 14, smile: 2, lid: 0.8 }), { tone: 0.3 }),
    mockerB: () => gentleman(head({ hair: 'short', hairTone: 0.4, beard: 'whiskers', beardTone: 0.4, nose: 12, fat: 9, smile: 2.4, after: p => { p.line(oval(31, 51, 9, 9), 2.4, 1); } }), { tone: 0.55, belly: 14 }),
  });
})();
