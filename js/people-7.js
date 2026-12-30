/* People added for Book X and the books after it, when each was checked step by step against the text. */
(() => {
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, held, heldB, childRig: child, kidHead: kid, over } = KT;
  const open = (pts, k) => blob(pts, true, k);
  const prop = (box, draw) => ({ box, draw });
  const give = (r, ...more) => { Object.assign(r.parts, ...more); return r; };
  const BRONZE = '#d9a441';

  Object.assign(PROPS, {
    /* "She had come back from market and had a bag full of provisions in her hand." (X.2) */
    provisions: prop([-56, -122, 112, 138], p => {
      p.piece(blob([[16, -34, 1], [30, 2], [36, 14, 1], [40, 0], [30, -36, 1]]), { tone: 0.8, dir: 70, puff: 4, edge: 2 }); for (const x of [24, 33, 41]) p.line(open([[x - 2, -8], [x + 2, 13]]), 2, 1, 80);
      p.piece(blob([[-30, -34, 1], [-36, -8], [-28, 4], [-18, -6], [-14, -34, 1]]), { tone: 0.95, dir: 20, puff: 7, edge: 2 });
      p.piece(blob([[-32, -30, 1], [-46, -70], [-38, -106], [0, -114], [38, -106], [46, -70], [32, -30, 1], [0, -24]]), { tone: 0.5, dir: 82, puff: 18, edge: 2.4, folds: g => { g.strokeStyle = '#000'; g.lineWidth = 5; for (const [a, b] of [[-20, -28], [0, 2], [20, 27]]) g.stroke(open([[a, -34], [b, -104]])); } });
      p.line(open([[-28, -30], [-16, -4], [0, 4], [16, -4], [28, -30]]), 4.5, 1, 0);
    }),
    /* "he pulled out a penknife" (X.4) */
    penknife: prop([-14, -84, 28, 92], p => { p.piece(blob([[-5, 4], [5, 4], [6, -32, 1], [-6, -32, 1]]), { tone: 0.45, dir: 90, puff: 3, edge: 2 }); p.piece(blob([[-5, -32, 1], [5, -32, 1], [4, -62], [-3, -78, 1], [-6, -58]]), { tone: 1, dir: 90, puff: 2, edge: 1.8 }); p.line(open([[-2, -36], [-2, -68]]), 1.4); }),
    /* larger than life, so that it can be seen from the stalls */
    pin: prop([-12, -66, 24, 74], p => { p.piece(blob([[-2, 4], [2, 4], [1.4, -58, 1], [-1.4, -58, 1]]), { tone: 1, dir: 90, edge: 1.4 }); p.piece(oval(0, 4, 5), { tone: 1, dir: 30, puff: 3, edge: 1.6 }); }),
    breadPin: prop([-26, -60, 52, 66], p => { p.piece(blob([[-17, -26, 1], [-18, -10], [0, -3], [18, -10], [17, -26, 1]]), { tone: 0.75, dir: 20, puff: 8, edge: 2.2 }); p.line(open([[2, -20], [6, -52]]), 2.6, 1, 90); p.piece(oval(6, -53, 4.4), { tone: 1, edge: 1.4 }); }),
    meat: prop([-24, -30, 48, 36], p => { p.piece(blob([[-15, -20], [-18, -8], [-4, -2], [14, -6], [17, -18], [4, -25]]), { tone: 0.6, dir: 25, puff: 7, edge: 2.2 }); p.line(open([[-10, -10], [2, -14], [12, -12]]), 2, 1, 0); }),
    whistleBit: prop([-12, -28, 34, 34], p => { p.piece(blob([[-4, -8], [2, -4], [20, -12], [18, -18], [6, -19], [-4, -16]]), { tone: 1, dir: 0, puff: 3, edge: 1.8 }); }),
    match: prop([-10, -62, 24, 70], p => { p.piece(rect(-1.6, -44, 3.2, 48), { tone: 0.9, dir: 90, edge: 1 }); }),
    matchFire: prop([-10, -66, 24, 30], p => p.piece(blob([[0, -40], [6, -48], [1, -62, 1], [-5, -48]]), { tone: 1, dir: 90, edge: 1 })),
  });

  const pocks = p => { for (const [x, y] of [[18, 40], [24, 34], [16, 32], [28, 40], [22, 27], [30, 30], [14, 24], [26, 21], [20, 18], [32, 24], [12, 38]]) p.cut(oval(x, y, 1.5, 1.2), { tone: 0.1 }); };
  const freckles = p => { for (const [x, y] of [[22, 38], [27, 34], [24, 29], [31, 37], [18, 33]]) p.cut(oval(x, y, 1.4), { tone: 0 }); };
  /* the short belted blouse schoolboys wear indoors */
  const blouse = p => { p.piece(blob([[-37, 16], [0, 6], [36, 16], [36, 2], [0, -8], [-37, 2]]), { tone: 0.95, dir: 0, puff: 4, edge: 2 }); p.piece(rect(16, 1, 13, 12), { tone: 1, dir: 45, edge: 1.8 }); p.line(open([[12, 126], [16, 60], [15, 16]]), 2.2); for (const y of [104, 82, 60, 38]) p.piece(oval(19, y, 2.6), { tone: 1, dir: 0, edge: 1.2 }); };
  const strapped = p => { p.piece(blob([[-26, 112], [-16, 116], [34, 14], [26, 4]]), { tone: 1, dir: 70, edge: 2 }); p.piece(poly([[-46, 40], [-14, 44], [-12, 0], [-44, -4]]), { tone: 0.85, dir: 0, puff: 6, edge: 2.4 }); };
  const catskin = p => { p.piece(blob([[-26, 128], [-6, 142], [18, 136], [26, 112], [18, 96], [0, 104], [-20, 104]]), { tone: 0.75, dir: 50, puff: 12, edge: 2.4 }); for (let i = 0; i < 16; i++) { const x = -20 + (i * 11 % 40), y = 134 - (i * 7 % 28); p.line(open([[x, y], [x + 4, y - 8]]), 1.6, i % 2 ? 0 : 1, 60); } };
  const kolyaHead = o => kid({ hair: 'short', hairTone: 0.7, nose: 8, ny: 37, eye: 1.2, smile: 0.7, chin: 0, after: freckles, ...o });

  /* a smooth-haired dog of the town, for Perezvon to meet; the joints borrow the people's names, as his do */
  const mutt = (tone, patch) => {
    const leg = { box: [-18, -92, 40, 108], draw: p => p.piece(blob([[-11, 10], [2, 14], [11, 6], [7, -30], [5, -66], [17, -72], [15, -80, 1], [-6, -80, 1], [-7, -50]]), { tone, dir: 88, puff: 8, edge: 2.2 }) };
    const hind = { box: [-26, -204, 56, 224], draw: p => p.piece(blob([[-18, 14], [6, 18], [16, -10], [7, -80], [-9, -120], [0, -172], [14, -182], [12, -196, 1], [-12, -196, 1], [-18, -130], [-13, -80]]), { tone, dir: 88, puff: 9, edge: 2.2 }) };
    return { id: null, spot: '#fff', rig: 'dog', leg: 0.4, sole: 0.04, parts: {
      armB: { ...leg, on: 'torso', at: [92, 0], z: -2 }, thB: { ...hind, on: 'root', at: [-4, -4], z: -2 },
      tails: { box: [-60, -10, 76, 90], on: 'root', at: [-8, 14], z: -1, draw: p => p.piece(blob([[6, -4], [-16, 6], [-36, 30], [-42, 70, 1], [-28, 38], [-8, 16], [10, 10]]), { tone, dir: 40, puff: 6, edge: 2.2 }) },
      torso: { box: [-34, -52, 160, 100], on: 'root', at: [0, 0], z: 0, draw(p) { p.piece(blob([[-20, 6], [-10, 25], [40, 20], [86, 30], [110, 18], [108, -16], [84, -30], [30, -16], [-12, -20]]), { tone, dir: 8, puff: 22, edge: 2.4 }); for (const [x, y, w, h] of patch) p.cut(oval(x, y, w, h), { tone: 1, dir: 20 }); } },
      thF: { ...hind, on: 'root', at: [4, -4], z: 1 }, armF: { ...leg, on: 'torso', at: [98, -2], z: 1 },
      head: { box: [-36, -34, 112, 90], on: 'torso', at: [106, 26], z: 2, face: 1, draw(p) {
        p.piece(blob([[-22, -14], [-24, 14], [-8, 32], [16, 30], [32, 18], [58, 12], [62, 1], [54, -8], [26, -10], [6, -24]]), { tone, dir: 20, puff: 15, edge: 2.4 }); p.piece(blob([[-14, 28], [-26, 14], [-28, -14], [-16, -18, 1], [-6, 2], [2, 26]]), { tone: tone * 0.7, dir: 80, puff: 6, edge: 2.4 });
        p.piece(oval(59, 8, 6, 5), { tone: 0.02, edge: 1.6 }); p.cut(oval(22, 16, 4.4), { tone: 1 }); p.cut(oval(23, 16, 2), { tone: 0 }); p.line(open([[56, -2], [38, -4], [28, -2]]), 2.4);
      } },
    } };
  };

  Object.assign(CAST, {
    /* ---------- Book X ---------- */
    /* "his wadded winter overcoat with its catskin fur collar, slung his satchel round his shoulder" (X.2); in the captain's room he keeps the coat on (X.4) */
    kolyaRoom: () => { const r = over(child(null, null, kolyaHead(), { tone: 0.42, leg: 0.88, len: 74, extra: catskin }), 'torso', strapped); return give(r, held('cannon', { at: [4, -14], z: 4, scale: 1.45, spot: BRONZE }), { meat: held('meat', { at: [3, -30], z: 4 }).held, whistle: held('whistleBit', { at: [2, -28], z: 4 }).held, cap: { ...PROPS.cap, on: 'handF', at: [4, -24], z: 5 } }); },
    kolyaHome: () => { const r = CAST.kolya(); return give(r, held('cannon', { at: [4, -14], z: 4, scale: 1.45, spot: BRONZE }), { whistle: held('whistleBit', { at: [2, -28], z: 4 }).held }); },
    kolyaWhistle: () => { const r = CAST.kolya(); return give(r, { whistle: held('whistleBit', { at: [2, -28], z: 4 }).held }); },
    /* in the spring and in September: a school jacket, no fur */
    kolyaSchool: () => { const { spread, run, WORN } = KT.BLOOD, { seeded } = KT; return give(over(child(null, null, kolyaHead({ hat: 'cap', hatTone: 0.35, smile: -0.3 }), { tone: 0.5, leg: 0.88, len: 34 }), 'torso', p => { blouse(p); strapped(p); }), {
      stab: { on: 'thF', at: [0, 0], z: -1.9, ...WORN, box: [-34, -130, 68, 150], draw(p) { const r = seeded(81); p.piece(blob(spread(r, [8, -58], [20, 17], { rough: 1.4 })), { tone: 1, dir: 80 }); p.line(open([[2, -57], [14, -60]]), 2.2, 0); run(p, 7, -62, 34, 5); run(p, 13, -62, 20, 4); } },
      trick: { on: 'shF', at: [0, 0], z: -2.1, ...WORN, box: [-34, -124, 92, 146], draw(p) { run(p, 5, 2, 40, 5); run(p, 11, 0, 18, 3.6); } } }); },
    /* "He was the same sort of shaggy dog": hungry, and nobody's */
    /* "putting a tempting morsel of meat just on his nose" (X.5) */
    perezvonTrick: () => { const r = CAST.perezvon(); return give(r, { held: { ...PROPS.meat, on: 'head', at: [52, 36], z: 3 } }); },
    ilyushaToy: () => give(CAST.ilyushaBed(), held('cannon', { at: [4, -14], z: 4, scale: 1.45, spot: BRONZE })),
    zhutchka: () => { const r = CAST.perezvon(); return over(r, 'torso', p => { for (let i = 0; i < 6; i++) p.line(open([[34 + i * 10, 20], [30 + i * 10, 2], [35 + i * 10, -16]]), 2.6, 0.02, 80); }); },
    muttDark: () => mutt(0.32, [[24, 0, 13, 9], [80, 6, 10, 12]]),
    /* "Nastya, the elder, a girl of eight, could read, and Kostya, the boy, aged seven, was very fond of being read to by her." (X.2) */
    nastya: () => womanRig(null, null, kid({ hair: 'long', hairTone: 0.6, smile: 0.9, eye: 1.8, browY: 67, female: 1 }), { tone: 0.75, w: 0.64, leg: 0.5, headScale: 1.14, apron: 1, buttons: false, flounce: false }),
    kostya: () => child(null, null, kid({ hair: 'fringe', hairTone: 0.85, nose: 4, eye: 1.9, browY: 67, smile: 1 }), { tone: 0.95, leg: 0.46, len: 26, headScale: 1.22, extra: blouse }),
    /* "a stout woman of forty, marked with small-pox" (X.2) */
    agafya: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.62, hair: 'none', fat: 10, nose: 9, smile: 0.7, after: pocks }), { tone: 0.55, w: 1.2, leg: 0.9, apron: 1, buttons: false, flounce: false, shawl: { tone: 0.4 }, props: { bag: { ...PROPS.provisions, on: 'handF', at: [2, -22], z: 5 } } }),
    /* "a young man ... with dark, curly hair and a long, pale face, marked with smallpox. He wore a long blue coat and a peaked cap" (X.3) */
    clerk: () => gentleman(head({ hair: 'curls', hairTone: 0.06, hat: 'cap', hatTone: 0.5, nose: 13, gaunt: 1, eye: 1.6, lip: 2, browW: 5, after: pocks }), { tone: 0.6, leg: 1.04, torso: { shirt: false, lapel: false, extra: p => { p.line(open([[10, 128], [14, 60], [12, -10]]), 2.4); for (const y of [104, 78, 52, 26]) p.piece(oval(8, y, 3), { tone: 1, dir: 0, edge: 1.2 }); } }, tails: { len: 126 } }),
    marketMarya: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.95, hair: 'none', fat: 11, nose: 11, frown: 1, chin: 2 }), { tone: 0.42, w: 1.2, leg: 0.9, apron: 1, buttons: false, flounce: false, shawl: { tone: 0.75 } }),
    marketWoman: () => womanRig(null, null, head({ female: 1, hat: 'kerchief', hatTone: 0.55, hair: 'none', fat: 6, nose: 9, smile: 1.4 }), { tone: 0.62, w: 1.1, leg: 0.92, apron: 1, buttons: false, flounce: false }),
    /* "Her face was thin and yellow, and her sunken cheeks betrayed at the first glance that she was ill ... a look of surprised inquiry and yet of haughty pride ... her big brown eyes" (IV.6) */
    captainWife: () => over(womanRig(null, null, head({ female: 1, old: 1, gaunt: 1, hat: 'lace', hair: 'bun', hairTone: 0.35, nose: 10, ny: 34, eye: 2, browY: 68, browTone: 0.12, chin: 1 }), { tone: 0.62, w: 0.96, leg: 0.88, wide: 6, buttons: false, flounce: false, shawl: { tone: 0.42 }, props: { gun: { ...PROPS.cannon, on: 'handF', at: [6, -16], z: 5, scale: 1.45, spot: BRONZE } } }), 'skL', p => { for (let i = 0; i < 26; i++) { const x = -58 + (i * 29 % 108), y = 14 - (i * 17 % 112); p.cut(oval(x, y, 3.4, 3.4), { tone: i % 2 ? 0.05 : 1 }); } }),
    /* "a young girl of about twenty, but hunchback and crippled ... The strikingly beautiful and gentle eyes of this poor girl looked with mild serenity" (IV.6) */
    nina: () => over(womanRig(null, null, head({ female: 1, hair: 'bun', hairTone: 0.55, gaunt: 0.6, nose: 6, ny: 34, eye: 2.1, browY: 68, browW: 2, smile: 0.5 }), { tone: 0.38, w: 0.74, leg: 0.72, buttons: false, flounce: false, headScale: 1.02 }), 'torso', p => { p.piece(blob([[-24, 116], [-46, 100], [-54, 70], [-40, 44], [-26, 40], [-22, 80]]), { tone: 0.45, dir: 66, puff: 14, edge: 2.2 }); p.piece(blob([[-12, 122], [2, 134], [14, 126], [22, 104], [6, 96], [-8, 104]]), { tone: 1, dir: 20, puff: 5, edge: 1.8 }); }),
    /* the boys without coats: "All the boys leave their coats in there, because the room is small and hot" (X.4) */
    roomSmurov: () => child(null, null, kid({ hair: 'curls', nose: 4, smile: 0.4 }), { tone: 0.3, leg: 0.8, len: 30, extra: blouse }),
    roomKartashov: () => child(null, null, kid({ hair: 'long', hairTone: 0.75, nose: 4, eye: 1.8, browY: 67 }), { tone: 0.7, leg: 0.8, len: 30, extra: blouse }),
    roomFat: () => child(null, null, kid({ hair: 'short', hairTone: 0.6, fat: 10, nose: 4, smile: 1 }), { tone: 0.85, leg: 0.7, len: 26, extra: blouse }),
    roomFringe: () => child(null, null, kid({ hair: 'fringe', hairTone: 0.35, nose: 6, smile: 0.5 }), { tone: 0.55, leg: 0.94, len: 28, extra: blouse }),
    roomRed: () => { const r = child(null, null, kid({ hair: 'short', hairTone: 0.2, nose: 6, smile: 0.6 }), { tone: 0.8, leg: 0.76, len: 40, extra: blouse }); for (const k of ['torso', 'tails', 'armF', 'foreF']) r.parts[k].spot = '#c23a3f'; return r; },
    roomParted: () => child(null, null, kid({ hair: 'parted', hairTone: 0.3, nose: 5, smile: 0.5 }), { tone: 0.62, leg: 0.86, len: 30, extra: blouse }),
    /* the piece of bread, and the penknife (X.4) */
    ilyushaBread: () => { const r = CAST.ilyusha(); return give(r, held('breadPin', { at: [4, -26], z: 4 }), { plain: held('bread', { at: [4, -26], z: 4 }).held, knife: held('penknife', { at: [2, -22], z: 4 }).held }); },
    smerdyakovPin: () => give(CAST.smerdyakov(), held('pin', { at: [2, -30], z: 4 })),
    /* the captain as a host: a piece of cooked beef, a match for the cannon, the doctor's fur coat over his arm */
    snegiryovHost: () => give(CAST.snegiryovBare(), held('coat', { at: [4, -20], z: 5 }), { meat: held('meat', { at: [3, -30], z: 4 }).held, match: held('match', { at: [2, -28], z: 4 }).held, fire: { ...PROPS.matchFire, on: 'handF', at: [2, -28], z: 4.2, spot: '#ffc766', scale: 0.8 } }),
    /* "an important-looking person with long, dark whiskers and a shiny, shaven chin ... the grand decoration at his neck" (X.5) */
    doctorInside: () => gentleman(head({ hair: 'parted', hairTone: 0.12, beard: 'whiskers', beardTone: 0.1, nose: 14, chin: 3, frown: 1, browY: 66 }), { tone: 0.2, belly: 18, leg: 1.04, torso: { extra: p => { p.piece(blob([[-4, 124], [10, 112], [27, 116], [28, 110], [11, 105], [-6, 118]]), { tone: 0.95, dir: 0, spot: '#fff', edge: 1.8 }); const x = 24, y = 96; for (let k = 0; k < 4; k++) { const a = k * 1.571, c = Math.cos(a), s = Math.sin(a), q = (u, v) => [x + u * c - v * s, y + u * s + v * c]; p.piece(poly([q(0, 0), q(7, 14), q(-7, 14)]), { tone: 1, dir: k * 90, puff: 2, edge: 1.6 }); } p.piece(oval(x, y, 4.4), { tone: 0.3, edge: 1.4 }); } }, tails: { len: 84 }, props: { cap: { ...PROPS.cap, on: 'handF', at: [4, -24], z: 5 } } }),
  });

  /* the doctor in the street: "wearing a bearskin coat ... his peaked sealskin cap" (X.5) */
  CAST.doctorMoscow = () => {
    const bear = (box, n, at) => p => { for (let i = 0; i < n; i++) { const [x, y] = at(i); p.piece(blob([[x - 7, y + 6], [x + 7, y + 5], [x + (i % 3) - 2, y - 15, 1]]), { tone: 0.16 + (i % 5) * 0.09, dir: 80 + (i % 5) * 7, edge: 1.4 }); } };
    const r = gentleman(head({ hair: 'short', hairTone: 0.12, hat: 'cap', hatTone: 0.14, beard: 'whiskers', beardTone: 0.1, nose: 14, chin: 3, frown: 1, browY: 66 }), { tone: 0.3, belly: 22, leg: 1.04, armW: 20, torso: { shirt: false, lapel: false, extra: p => { bear(null, 60, i => [-34 + (i * 23 % 76), 112 - (i * 17 % 124)])(p); p.piece(blob([[-30, 128], [-8, 146], [22, 140], [32, 114], [22, 94], [0, 102], [-24, 102]]), { tone: 0.5, dir: 50, puff: 14, edge: 2.4 }); for (let i = 0; i < 20; i++) { const x = -24 + (i * 11 % 50), y = 138 - (i * 7 % 34); p.line(open([[x, y], [x + 4, y - 9]]), 1.8, i % 2 ? 0 : 1, 60); } } }, tails: { len: 132 } });
    return over(r, 'tails', bear(null, 54, i => [-40 + (i * 19 % 84), -2 - (i * 13 % 116)]));
  };
  CAST.boySmurovOut = () => { const r = CAST.boySmurov(); delete r.parts.held; delete r.parts.heldB; return r; };
})();
