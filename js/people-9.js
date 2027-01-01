/* People added for Book XII (the trial), for the Epilogue and for the author’s own years, when they were checked step by step against the sources. */
(() => {
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, gentleman, womanRig, monkRig: monk, dmitriRig, shadowOf: shadow, childRig: child, kidHead: kid, over, patch, satchel } = KT;
  const open = (pts, k) => blob(pts, true, k);
  const prop = (box, draw) => ({ box, draw });
  const give = (r, ...more) => { Object.assign(r.parts, ...more); return r; };
  const F = (what, o = {}) => ({ ...PROPS[what], on: 'handF', at: [2, -22], z: 4, ...o }); // in the hand nearer to us
  const B = (what, o = {}) => ({ ...PROPS[what], on: 'handB', at: [2, -22], z: -4.9, ...o }); // in the other hand
  const PINK = '#f2c8d4', RED = '#c2263a';

  Object.assign(PROPS, {
    /* "The Life of the Deceased Elder, Father Zossima" (XII.2) */
    pamphlet: prop([-30, -40, 60, 54], p => { p.piece(poly([[-24, -34], [24, -34], [24, 8], [-24, 8]]), { tone: 1, dir: 90, edge: 2.4 }); p.piece(rect(-3, -20, 6, 24), { tone: 0.02, edge: 1 }); p.piece(rect(-10, -8, 20, 6), { tone: 0.02, dir: 0, edge: 1 }); for (const y of [-26, -31]) p.line(open([[-15, y], [15, y]]), 1.8); }),
    /* what the priest holds while they take the oath */
    crossHeld: prop([-30, -60, 60, 96], p => { p.piece(rect(-4.5, -52, 9, 78), { tone: 1, dir: 90, puff: 3, edge: 2.2 }); p.piece(rect(-20, -40, 40, 8.6), { tone: 1, dir: 0, puff: 3, edge: 2.2 }); p.piece(poly([[-11, -14], [12, -7], [12, -15], [-11, -22]]), { tone: 1, dir: 0, puff: 2, edge: 2 }); }),
    /* the President's bell */
    handBell: prop([-24, -50, 48, 62], p => { p.piece(rect(-3.2, -22, 6.4, 30), { tone: 0.5, dir: 90, puff: 2, edge: 2 }); p.piece(blob([[-18, -44, 1], [-12, -32], [-7, -20], [7, -20], [12, -32], [18, -44, 1]]), { tone: 1, dir: 0, puff: 6, edge: 2.2 }); p.piece(oval(0, -45, 3.6), { tone: 0.3, edge: 1.6 }); }),
    /* and the Gospel */
    gospel: prop([-34, -46, 68, 60], p => { p.piece(poly([[-27, -40], [27, -40], [27, 8], [-27, 8]]), { tone: 0.4, dir: 90, puff: 5, edge: 2.6 }); p.piece(rect(-3.5, -34, 7, 36), { tone: 1, dir: 90, edge: 1.6 }); p.piece(rect(-14, -18, 28, 7), { tone: 1, dir: 0, edge: 1.6 }); }),
  });

  /* "there was an earthy look in it, a look like a dying man’s" (XII.5) */
  const dying = { box: [-40, 0, 100, 90], on: 'head', at: [0, 0], z: 0.7, face: 1, draw(p) {
    p.piece(blob([[19, 50], [29, 46], [38, 48], [36, 41], [28, 38], [20, 42]]), { tone: 0.3, dir: 10, edge: 0 }); p.line(open([[19, 47], [28, 41], [37, 44]]), 1.6);
    p.piece(blob([[8, 30], [20, 26], [27, 14], [24, 4], [16, 8], [10, 18]]), { tone: 0.34, dir: 62, edge: 0 }); for (let i = 0; i < 5; i++) p.line(open([[9 + i * 3.4, 30 - i * 2], [14 + i * 3, 12 - i * 2]]), 1.4);
  } };
  /* "his little breeches hanging by one button" (XII.3) */
  const breeches = { box: [-60, -130, 130, 190], on: 'root', at: [0, 0], z: 1.6, self: 0.1, draw(p) {
    p.piece(blob([[-27, 12, 1], [-30, -20], [-31, -58, 1], [-4, -62, 1], [1, -30], [8, -58, 1], [31, -52, 1], [27, -16], [25, 2, 1], [2, 6]]), { tone: 0.42, dir: 88, puff: 12, edge: 2.6 }); p.line(open([[1, 0], [0, -30]]), 2.2);
    p.piece(poly([[-24, 10], [-15, 9], [15, 62], [8, 66]]), { tone: 0.42, dir: 60, edge: 2.2 }); p.piece(oval(11, 60, 4.4), { tone: 1, edge: 1.8 });
  } };

  Object.assign(CAST, {
    /* as the prosecution tells it: a man with a pestle under the lighted window */
    dmitriShade: () => shadow(dmitriRig({ grip: true, props: { pestle: { ...PROPS.pestle, on: 'handF', at: [2, -18], z: 3.1, rot: 78 } } })),
    /* and what he did at the fence, which both of the speakers show: two shadows, and the only colour is the blood and the handkerchief it goes into */
    dmitriWipes: () => { const { kerchief, redHand } = KT.BLOOD, r = shadow(dmitriRig({ grip: true })), at = { at: [4, -22], scale: 1.15 }; return give(r, { clean: kerchief('wad', at), wad2: kerchief('wad', { ...at, part: 2 }), wad3: kerchief('wad', { ...at, part: 3 }), red: kerchief('hang', { at: [3, -26], rot: -86, scale: 1.3, part: 3 }) }); },
    grigoryDown: () => give(shadow(CAST.grigory()), { red: KT.BLOOD.struck(5) }),
    /* the counsel for the defence, with Rakitin's pamphlet */
    fetyukovichBook: () => give(CAST.fetyukovich(), { pamphlet: F('pamphlet', { at: [4, -24], rot: 172 }) }),
    /* the usher, who carries things from the witnesses to the President */
    usherCarries: () => give(CAST.usher(), { notes: F('notes', { at: [4, -30], rot: 90, scale: 1.25, spot: PINK }), letter: F('tavernLetter', { at: [4, -24], rot: 178 }) }),
    /* the President, with what the usher hands up to him */
    presidentReads: () => give(CAST.president(), { notes: F('notes', { at: [4, -28], rot: 90, scale: 1.1, spot: PINK }), letter: F('tavernLetter', { at: [2, -24], rot: 178 }), bell: B('handBell', { at: [2, -16], spot: '#e2b04c' }) }),
    /* the prosecutor on the evening of his speech, "with cold sweat on his forehead" */
    prosecutorSpeaks: () => give(CAST.prosecutor(), { hanky: F('hanky', { at: [2, -18], scale: 0.9 }) }),
    /* "The foreman of the jury, the youngest of the clerks": a light coat among all the dark ones, and the paper in his hand */
    foremanUp: () => give(gentleman(head({ hair: 'parted', hairTone: 0.5, nose: 8, eye: 1.4, browY: 66 }), { tone: 0.94, leg: 0.98 }), { paper: F('paper', { at: [2, -26], rot: 170, self: 0.3 }) }),
    /* the old man alone in his room, as the counsel for the defence imagines him: he "tears open the envelope" himself */
    fyodorTold: () => { const r = shadow(CAST.fyodorNight()), at = { on: 'handF', at: [4, -36], rot: 90, scale: 1.3, self: 0.3 }, rim = (x, y, w, h) => ({ ...prop([x - 4, y - 4, w + 8, h + 8], p => p.piece(rect(x, y, w, h), { tone: 0, edge: 0 })), ...at, z: 3.95 }); delete r.parts.held;
      return give(r, { rim: rim(-33, -25, 66, 44), envelope: { ...PROPS.envelope, ...at, z: 4 }, rimT: { ...rim(-49, -35, 98, 66), rot: 270 }, torn: { ...PROPS.envelopeTorn, ...at, rot: 270, z: 4 }, sealsT: { ...PROPS.seals, ...at, rot: 270, z: 4.1, spot: RED }, ribbonT: { ...PROPS.ribbon, ...at, rot: 270, z: 4.1, spot: PINK }, notes: B('notes', { at: [4, -32], z: -4.6, rot: 90, scale: 1.3, spot: PINK, self: 0.3 }) }); },
    /* the clerk of the court, who reads things aloud */
    courtClerk: () => gentleman(head({ hair: 'parted', hairTone: 0.55, nose: 14, gaunt: 1, chin: -2, eye: 1.1, lid: 1.2 }), { tone: 0.3, armW: 14, props: { paper: F('paper', { at: [2, -26], rot: 172 }), letter: F('tavernLetter', { at: [2, -24], rot: 178, scale: 1.1 }) } }),
    priestOath: () => give(CAST.priest(), { cross: F('crossHeld', { at: [2, -12], rot: 180, scale: 0.9 }), gospel: B('gospel', { at: [2, -20], rot: 178 }) }),
    /* Ivan at the trial: "irreproachably dressed", and ill to death */
    ivanCourt: () => give(CAST.ivan(), { dying, notes: F('notes', { at: [4, -30], rot: 90, scale: 1.25, spot: PINK }) }),
    /* Katerina with the letter she has kept until now */
    katerinaCourt: () => give(CAST.katerinaBlack(), { letter: F('tavernLetter', { at: [4, -26], rot: 178, scale: 1.1, self: 0.35 }) }),
    /* Herzenstube twenty-three years ago: "I was forty-five then, and had only just come here." */
    herzYoung: () => gentleman(head({ hair: 'parted', hairTone: 0.2, beard: 'whiskers', beardTone: 0.18, nose: 12, fat: 6, smile: 0.8, eye: 1.1 }), { tone: 0.5, belly: 12, leg: 0.92, props: { nuts: F('nuts', { rot: 180, scale: 1.2 }) } }),
    mityaChild: () => { const r = give(CAST.boyMitya(), { breeches }); return r; },
  });

  /* ================================================================ The Epilogue ================================================================ */
  Object.assign(PROPS, {
    /* the captain's "soft, old, wide-brimmed hat" (Ep.3) */
    softHat: prop([-52, -34, 104, 62], p => {
      p.piece(blob([[-26, -10, 1], [-30, 8], [-20, 22], [-4, 15], [12, 23], [28, 9], [25, -10, 1]]), { tone: 0.62, dir: 86, puff: 15, edge: 2.2, folds: g => { g.strokeStyle = '#000'; g.lineWidth = 4; g.stroke(open([[-12, 18], [-8, 4], [-14, -8]])); g.stroke(open([[14, 18], [10, 5], [15, -8]])); } });
      p.piece(blob([[-48, -6], [-20, -15], [6, -13], [30, -17], [49, -9], [44, -20], [16, -27], [-14, -26], [-42, -18]]), { tone: 0.72, dir: 2, puff: 6, edge: 2.2 }); p.line(open([[-26, -8], [0, -14], [25, -9]]), 4.5, 0.12, 0);
    }),
    /* one white flower */
    bloom: prop([-18, -44, 36, 56], p => { p.line(open([[0, 8], [2, -12], [0, -28]]), 2.4, 0.7, 90); p.piece(blob([[1, -10], [10, -8], [15, -14], [8, -16]]), { tone: 0.5, dir: 20, edge: 1.4 }); for (let k = 0; k < 5; k++) p.piece(oval(Math.cos(k * 1.257 + 0.3) * 6.4, -31 + Math.sin(k * 1.257 + 0.3) * 6.4, 5.4), { tone: 1, dir: k * 60, puff: 2.4, edge: 1.5 }); p.cut(oval(0, -31, 2.4), { tone: 0 }); }),
    spade: prop([-22, -150, 44, 190], p => { p.piece(blob([[-3, 34], [3, 34], [4, -98], [-4, -98]]), { tone: 0.85, dir: 90, puff: 3, edge: 1.8 }); p.piece(rect(-9, 30, 18, 6), { tone: 0.9, dir: 0, edge: 1.8 }); p.piece(blob([[-15, -96, 1], [15, -96, 1], [14, -128], [0, -146], [-14, -128]]), { tone: 0.75, dir: 90, puff: 5, edge: 2.2 }); }),
  });
  const hatB = (o = {}) => B('softHat', { at: [2, -24], rot: 180, scale: 1.05, ...o }), white = o => ({ self: 0.3, ...o });
  /* the boys out of doors, each with his bag: "they all had their school-bags or satchels on their shoulders" (Ep.3) */
  const out = (r, bag = true) => { delete r.parts.held; delete r.parts.heldB; return bag ? over(r, 'torso', satchel) : r; };
  const faced = (r, h) => { r.parts.head = child(null, null, kid(h), {}).parts.head; return r; }, capB = { ...PROPS.cap, on: 'handB', at: [4, -24], z: -3 }; // the same boy without the grin he had when they were throwing stones
  const muffler = p => { p.piece(blob([[-22, 126], [-4, 138], [20, 132], [26, 116], [10, 106], [-18, 108]]), { tone: 1, dir: 8, puff: 8, edge: 2.2 }); p.piece(blob([[8, 112, 1], [22, 110, 1], [24, 62, 1], [10, 60, 1]]), { tone: 1, dir: 88, puff: 5, edge: 2 }); for (const y of [72, 82]) p.line(open([[10, y], [23, y + 1]]), 3, 0.1, 0); };

  Object.assign(CAST, {
    /* the captain at the coffin, with "a bunch in his trembling hands" */
    snegiryovGrief: () => give(CAST.snegiryovBare(), { flowers: F('flowers', white({ at: [3, -20], scale: 1.15 })), bloom: F('bloom', white({ at: [3, -22] })) }),
    /* "in his short old summer overcoat, with his head bare and his soft, old, wide-brimmed hat in his hand" */
    snegiryovSummer: () => {
      const r = CAST.snegiryovBare(), light = gentleman(head({}), { tone: 0.95, torso: { extra: p => { patch(-14, 40, 10)(p); patch(20, 84, 8)(p); } }, tails: { len: 92, extra: patch(20, -44, 12) } });
      for (const k of ['torso', 'tails', 'armF', 'foreF', 'armB', 'foreB']) r.parts[k] = light.parts[k];
      return give(r, { hat: hatB(), hatArm: { ...PROPS.softHat, on: 'torso', at: [16, 34], z: 3.6, rot: 82, scale: 1.05 }, flowers: F('flowers', white({ at: [3, -20], scale: 1.15 })), flowersB: B('flowers', white({ at: [3, -20], z: 4.6, scale: 1.15 })), bloom: F('bloom', white({ at: [3, -22] })), bread: F('bread', { at: [3, -20], z: 4 }), candle: F('candle', { at: [2, -20], rot: 0 }), boot: F('boot', { at: [4, -26], rot: 170, spot: '#b06a3c', self: 0.12 }) });
    },
    captainWifeLast: () => { const r = CAST.captainWife(); delete r.parts.gun; return give(r, { flowers: F('flowers', white({ at: [3, -20], scale: 1.1 })) }); },
    /* "What an idea, bury him by an unholy stone, as though he had hanged himself!" */
    landlady: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.4, hair: 'none', nose: 12, fat: 5, chin: 3, frown: 1, browTone: 0.75 }), { tone: 0.62, apron: 1, w: 1.08, leg: 0.88, buttons: false, flounce: false, shawl: { tone: 0.3 } }),
    /* "About twelve" boys, with Kolya at their head */
    kartashovOut: () => give(out(child(null, null, kid({ hair: 'long', hairTone: 0.75, nose: 4, eye: 1.8, browY: 67 }), { tone: 0.7, leg: 0.8 })), { blush: { ...prop([-20, 8, 60, 50], p => { p.piece(blob([[-10, 28], [-2, 40], [12, 39], [25, 32], [28, 22], [18, 15], [2, 18]]), { tone: 0.92, dir: 30, edge: 0 }); }), on: 'head', at: [0, 0], z: 0.9, spot: '#e0574c', spotK: 0.75, self: 0.1 } }), // "blushed up to his ears like a peony"
    boyCapOut: () => faced(out(CAST.boyCap(), false), { hair: 'short', hat: 'cap', nose: 7 }), boyRedOut: () => out(CAST.boyRed()), boyBootsOut: () => faced(out(CAST.boyBoots()), { hair: 'parted', hairTone: 0.3, nose: 5, hat: 'cap', hatTone: 0.8 }), boyFatOut: () => faced(out(CAST.boyFat()), { hair: 'short', hairTone: 0.6, fat: 10, nose: 4 }), boyCurlyOut: () => faced(out(CAST.boyCurly()), { hair: 'fringe', hairTone: 0.35, nose: 6 }),
    /* in the church and at the grave nobody keeps his cap on */
    boyCapBare: () => give(faced(out(CAST.boyCap(), false), { hair: 'short', nose: 7 }), { cap: capB }), boyBootsBare: () => give(faced(out(CAST.boyBoots()), { hair: 'parted', hairTone: 0.3, nose: 5 }), { cap: capB }), boyFurBare: () => out(child(null, null, kid({ hair: 'short', hairTone: 0.3, nose: 5 }), { tone: 0.5, leg: 0.78, len: 74 })),
    boyTall: () => out(child(null, null, kid({ hair: 'parted', hairTone: 0.15, nose: 9, gaunt: 1, browY: 66 }), { tone: 0.36, leg: 1.0, len: 70 })),
    boySmall: () => out(child(null, null, kid({ hair: 'fringe', hairTone: 0.9, nose: 3, eye: 1.8, browY: 67 }), { tone: 0.92, leg: 0.6, len: 58, headScale: 1.16 })),
    boyFur: () => out(child(null, null, kid({ hair: 'short', hairTone: 0.3, hat: 'fur', hatTone: 0.3, nose: 5 }), { tone: 0.5, leg: 0.78, len: 74 })),
    boyScarf: () => over(out(child(null, null, kid({ hair: 'short', hairTone: 0.12, nose: 6, eye: 1.5 }), { tone: 0.66, leg: 0.86, len: 56 })), 'torso', muffler),
    /* Smurov "picked it up and carried it after him", and threw "a piece of red brick" at the sparrows */
    boySmurovHat: () => give(CAST.boySmurovOut(), { hat: hatB({ scale: 0.95 }), brick: F('stone', { at: [2, -8], spot: '#b5523b', scale: 1.1 }) }),
    gravemanA: () => give(CAST.peasantA(), { spade: F('spade', { at: [2, -12] }) }), gravemanB: () => give(CAST.peasantB(), { spade: F('spade', { at: [2, -12] }) }),
    /* what Alyosha sees at the stone: "Ilusha, weeping and hugging his father" */
    ilyushaShade: () => shadow(CAST.ilyusha()), snegiryovShade: () => shadow(CAST.snegiryovBare()),
    /* Katerina with what Ivan left her: "a sealed envelope" and "nearly ten thousand" (Ep.1) */
    katerinaPlan: () => give(CAST.katerina(), { envelope: F('envelope', white({ at: [4, -26], scale: 0.9 })), notes: F('notes', { at: [4, -28], rot: 90, scale: 1.2, spot: PINK }), hanky: F('hanky', white({ at: [2, -18] })) }),
  });

  /* ============================ The author's years. After Anna Dostoevskaya's memoirs and his letters; nobody here has a coloured string: they stand outside the novel. ============================ */
  Object.assign(PROPS, {
    pencil: prop([-8, -34, 16, 54], p => { p.piece(poly([[-2.6, 14], [2.6, 14], [2.6, -20], [0, -29], [-2.6, -20]]), { tone: 1, dir: 90, edge: 1.4 }); }),
    /* a page of notes; the magazine in its paper cover, shut and open */
    issue: prop([-32, -46, 64, 62], p => { p.piece(poly([[-24, -40], [24, -40], [24, 10], [-24, 10]]), { tone: 1, dir: 90, edge: 2.4 }); p.piece(rect(-17, -6, 34, 8), { tone: 0.05, dir: 0, edge: 1 }); p.line(open([[-14, -16], [14, -16]]), 2.2); p.line(open([[-9, -23], [9, -23]]), 1.8); p.line(open([[-12, -34], [12, -34]]), 1.8); }),
    gospelOpen: prop([-56, -46, 112, 66], p => { p.piece(poly([[-49, -40], [49, -40], [48, 13], [-48, 13]]), { tone: 0.12, dir: 90, edge: 2 }); for (const m of [-1, 1]) { p.piece(blob([[0, -33, 1], [m * 20, -37], [m * 44, -33, 1], [m * 43, 8, 1], [m * 20, 4], [0, 8, 1]]), { tone: 1, dir: 90 + m * 4, puff: 3, edge: 1.6 }); for (let i = 0; i < 6; i++) p.line(open([[m * 8, 1 - i * 5.6], [m * 37, 1.6 - i * 5.6]]), 1.5, 0.15, 0); } }),
    issueOpen: prop([-52, -42, 104, 60], p => { for (const m of [-1, 1]) { p.piece(blob([[0, -34, 1], [m * 20, -38], [m * 44, -33, 1], [m * 43, 8, 1], [m * 20, 4], [0, 8, 1]]), { tone: 1, dir: 90 + m * 4, puff: 3, edge: 2.2 }); for (let i = 0; i < 6; i++) p.line(open([[m * 7, 1 - i * 5.6], [m * 38, 1.6 - i * 5.6]]), 1.5, 0.15, 0); } }),
    /* the notebook she takes down his shorthand in */
    steno: prop([-34, -34, 68, 46], p => { p.piece(poly([[-28, -26], [28, -26], [28, 4], [-28, 4]]), { tone: 1, dir: 0, edge: 2.2 }); p.line(open([[0, 3], [0, -25]]), 1.8); for (let i = 0; i < 4; i++) for (const x of [-24, 5]) p.line(open([[x, -3 - i * 5.6], [x + 5, -5 - i * 5.6], [x + 9, -1.6 - i * 5.6], [x + 18, -4 - i * 5.6]]), 1.4, 0.15, 0); }),
    /* a candle to be carried about, and its flame */
    taper: prop([-16, -14, 32, 50], p => { p.piece(rect(-4.4, -4, 8.8, 32), { tone: 1, dir: 90, puff: 3, edge: 1.4 }); p.piece(blob([[-14, -3, 1], [14, -3, 1], [9, -11], [-9, -11]]), { tone: 0.75, dir: 0, puff: 3, edge: 1.5 }); }),
    taperFlame: prop([-9, 26, 18, 34], p => { p.piece(blob([[0, 55, 1], [6.4, 40], [0, 29], [-6.4, 40]]), { tone: 1, dir: 90, edge: 0 }); }),
    /* a rubber cushion filled with oxygen, with its tube */
    airbag: prop([-36, -74, 72, 92], p => { p.piece(blob([[-28, 8], [-31, -26], [-14, -36], [14, -36], [31, -26], [28, 8], [0, 13]]), { tone: 0.95, dir: 20, puff: 9, edge: 3 }); p.line(open([[-22, 0], [0, 5], [22, 0]]), 2, 0.25); p.line(open([[0, -36], [4, -47], [0, -58]]), 5.5, 0.4); p.piece(poly([[-7, -56], [7, -56], [12, -69], [-12, -69]]), { tone: 1, dir: 90, edge: 2 }); }),
    /* a child's shirt */
    smallShirt: prop([-34, -52, 68, 62], p => { p.piece(blob([[-10, 0, 1], [-28, -10, 1], [-22, -22, 1], [-13, -17, 1], [-14, -46, 1], [14, -46, 1], [13, -17, 1], [22, -22, 1], [28, -10, 1], [10, 0, 1], [0, -5]]), { tone: 1, dir: 88, puff: 5, edge: 2.2 }); p.line(open([[0, -6], [0, -20]]), 1.8, 0.1); for (const x of [-12, 12]) p.line(open([[x, -41], [x * 0.2, -42]]), 1.6, 0.2, 0); }),
    rosary: prop([-20, -70, 40, 80], p => { for (let i = 0; i < 18; i++) { const a = i * 0.349; p.piece(oval(Math.sin(a) * 9, -26 - Math.cos(a) * 24, 2.7), { tone: i % 6 ? 0.55 : 1, puff: 1, edge: 1.2 }); } p.piece(rect(-1.4, -66, 2.8, 14), { tone: 1, edge: 1 }); p.piece(rect(-5, -60, 10, 2.8), { tone: 1, edge: 1 }); }),
  });
  const highBrow = p => { p.line(open([[24, 76], [34, 74]]), 1.6); p.line(open([[22, 71], [35, 69]]), 1.4); };
  const writer = (o = {}, h = {}) => gentleman(head({ hair: 'parted', hairTone: 0.45, beard: 'long', beardTone: 0.55, nose: 11, gaunt: 1, old: 1, browY: 65, lid: 1, after: highBrow, ...h }), { tone: 0.32, leg: 0.98, ...o });
  const wornHat = (o = {}) => ({ ...PROPS.softHat, on: 'head', at: [5, 80], z: 0.95, scale: 0.86, ...o }); // the same hat on his head, and in his hand when he has taken it off
  const STAIN = () => ({ ...prop([-26, -58, 52, 70], p => p.piece(blob([[-3, -22], [-7, -30], [-1, -38], [7, -33], [6, -24]]), { tone: 1, dir: 30, edge: 0 })), on: 'handF', at: [2, -18], z: 4.1, spot: '#c62f2f', spotK: 1, self: 0.25 }); // a little blood on the handkerchief
  const PAPERS = { sheets: F('sheet', white({ at: [4, -26], rot: 180, scale: 0.86 })), sheetsB: B('sheet', white({ at: [2, -26], z: -4.4, rot: 180, scale: 0.86 })) };
  const anna = (o = {}, h = {}) => womanRig(null, null, head({ female: 1, hair: 'bun', hairTone: 0.32, nose: 9, eye: 1.5, browY: 66, chin: 1, ...h }), { tone: 0.5, w: 0.94, flounce: false, ...o });

  Object.assign(CAST, {
    /* at home, in a jacket: at his desk, dictating, in the nursery */
    dostoevskyHome: () => give(writer({ tone: 0.42, tails: { len: 46 } }), { ...PAPERS, quill: F('quill', { at: [2, -24] }), hanky: F('hanky', white({ at: [2, -18] })), stain: STAIN(), packet: F('envelope', white({ at: [4, -26], rot: 180, scale: 1.25 })), volume: F('gospel', { at: [2, -24], scale: 0.92 }) }),
    /* on the road, and in the monastery with his hat in his hand */
    dostoevskyRoad: () => give(writer({ tone: 0.36, tails: { len: 104 } }), { hatOn: wornHat(), hat: hatB() }),
    solovyovRoad: () => give(CAST.solovyov(), { hatOn: wornHat({ at: [4, 82] }), hat: hatB() }),
    /* the last day, on the sofa in his study */
    dostoevskyIll: () => give(writer({ tone: 0.97, tails: { len: 96 }, torso: { shirt: false, lapel: false, extra: p => { p.line(open([[12, 128], [15, 70]]), 2.2); for (const y of [112, 94, 76]) p.piece(oval(9, y, 2.4), { tone: 0.2, edge: 1 }); } } }), { gospel: F('gospel', { at: [2, -24], scale: 0.9 }), open: F('gospelOpen', white({ at: [6, -20], rot: 180, scale: 0.86 })), hanky: F('hanky', white({ at: [2, -18] })), stain: STAIN() }),
    /* his wife: she was thirty-one when the boy died */
    annaD: () => give(anna(), { pencil: F('pencil', white({ at: [3, -20] })), steno: B('steno', white({ at: [6, -14], z: -4.4 })), hanky: F('hanky', white({ at: [2, -18] })), hankyB: B('hanky', white({ at: [2, -18], z: 4.4 })), packet: F('envelope', white({ at: [4, -26], rot: 180, scale: 1.25 })), volume: F('gospel', { at: [2, -24], scale: 0.92 }), gospel: F('gospel', { at: [2, -24], scale: 0.9 }), open: F('gospelOpen', white({ at: [6, -20], rot: 180, scale: 0.86 })), candle: B('candle', { at: [2, -20], rot: 0, z: 4.2 }), airbag: F('airbag', { at: [2, -18], z: 4.2, scale: 1.4 }) }),
    annaMourns: () => give(anna({ tone: 0.12, buttons: false }), { shirt: F('smallShirt', white({ at: [2, -12], scale: 1.05 })), hanky: B('hanky', white({ at: [2, -18], z: 4.4 })) }),
    /* "old Prokhorovna", who was staying with them */
    prokhorovna: () => womanRig(null, null, head({ female: 1, old: 1, hat: 'kerchief', hatTone: 0.88, hair: 'none', fat: 6, nose: 11, chin: 3, smile: 0.9 }), { tone: 0.62, w: 1.1, leg: 0.86, apron: 1, buttons: false, flounce: false, shawl: { tone: 0.4 } }),
    lyosha: () => child(null, null, kid({ hair: 'short', hairTone: 0.75, nose: 4, eye: 1.9, browY: 67, smile: 1 }), { tone: 1, leg: 0.42, len: 34, headScale: 1.3 }),
    /* a specialist in nervous diseases, with twenty patients waiting for him at home */
    nerveDoctor: () => give(gentleman(head({ hair: 'parted', hairTone: 0.7, beard: 'whiskers', beardTone: 0.75, nose: 10, fat: 4, old: 0.6, eye: 1.2, after: p => { p.line(oval(31, 50, 9, 8), 2.4, 1, 0); p.line(oval(31, 50, 11, 10), 1.5); p.line(open([[21, 51], [-6, 48]]), 2.2, 1, 0); } }), { tone: 0.24, belly: 8, tails: { len: 104 } }), { bag: { ...PROPS.bag, on: 'handB', at: [2, -10], z: -4.4, scale: 0.8 } }),
    /* Father Amvrosy, sixty-five, ill and bent, as his portraits have him: a soft black cap, a thin beard, small lively eyes */
    amvrosy: () => give(monk(head({ hair: 'long', hairTone: 0.8, beard: 'wisp', beardTone: 0.95, old: 1, gaunt: 0.6, nose: 10, smile: 1, eye: 1.15, browTone: 0.85, after: p => { p.piece(blob([[-33, 66, 1], [-34, 82], [-22, 97], [2, 103], [24, 96], [33, 82], [33, 72, 1], [6, 76], [-14, 72]]), { tone: 0.14, dir: 10, puff: 10, edge: 2.4 }); p.line(open([[-32, 70], [-14, 75], [8, 79], [32, 75]]), 2.6, 0.9); } }), { tone: 0.32, leg: 0.78, stoop: 12, neckX: 6, wide: 8, w: 0.92 }), { stick: B('stick', { at: [2, -14], z: -4.2 }), rosary: B('rosary', { at: [0, -14], z: 4.4 }) }),
    /* three of those who had to wait a month for the next part */
    readerLady: () => give(womanRig(null, null, head({ female: 1, hair: 'ringlets', hairTone: 0.2, nose: 8, eye: 1.6, browY: 67 }), { tone: 0.8, w: 1.06 }), { issue: F('issue', white({ at: [4, -22], rot: 180 })), open: F('issueOpen', white({ at: [6, -20], rot: 180 })) }),
    readerStudent: () => give(CAST.seminarist(), { issue: F('issue', white({ at: [4, -22], rot: 180 })), open: F('issueOpen', white({ at: [6, -20], rot: 180 })) }),
    readerOld: () => give(gentleman(head({ hair: 'fringe', hairTone: 1, beard: 'whiskers', beardTone: 1, old: 1, nose: 13, fat: 6, eye: 1.2 }), { tone: 0.5, belly: 14, leg: 0.9 }), { issue: F('issue', white({ at: [4, -22], rot: 180 })), open: F('issueOpen', white({ at: [6, -20], rot: 180 })) }),
    /* his children: Lyubov was eleven, Fyodor nine */
    lyuba: () => womanRig(null, null, kid({ hair: 'long', hairTone: 0.5, eye: 1.7, browY: 67, nose: 6, female: 1 }), { tone: 0.62, w: 0.68, leg: 0.64, headScale: 1.16, buttons: false, flounce: false }),
    fedya: () => give(child(null, null, kid({ hair: 'parted', hairTone: 0.35, nose: 5, eye: 1.6 }), { tone: 0.5, leg: 0.68, len: 54 }), { gospel: F('gospel', { at: [2, -22], scale: 0.82 }) }),
    /* what the elder's words became in the novel: Zosima and the mother who has buried her little son (II.3) */
    zosimaShade: () => shadow(CAST.zosima()), motherShade: () => shadow(CAST.pilgrim()),
    /* the storyteller, with a piece of chalk for the thirteen years */
    narratorTells: () => give(CAST.narrator(), { held: B('taper', { at: [3, -18], z: -3.4, rot: 0, scale: 1.55, self: 0.2 }), flame: B('taperFlame', { at: [3, -18], z: -3.3, rot: 0, scale: 1.55, spot: '#ffc45a', spotK: 0.95, self: 0.95 }), chalk: F('pencil', white({ at: [3, -20], scale: 0.8 })) }),
  });
})();
