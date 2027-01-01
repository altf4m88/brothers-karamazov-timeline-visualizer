/* People added for Book IX and the books after it, when each was checked step by step against the text. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, womanRig, peasant, gentleman, held, heldB, childRig: child, kidHead: kid, over } = KT;
  const { coatRig, armPart, forePart } = KT.RIG;
  const open = (pts, k) => blob(pts, true, k);
  const prop = (box, draw) => ({ box, draw });
  const ORANGE = '#d95926', RED = '#c62f2f', PINK = '#ff8fa8', dm = (o = {}) => coatRig('dm', ORANGE, 'dmitri', { armW: 18, tails: { pocket: true }, ...o });
  const give = (r, ...more) => { Object.assign(r.parts, ...more); return r; };

  Object.assign(PROPS, {
    /* "a big and thick envelope ... There were three seals of red sealing-wax on the envelope, but it had been torn open and was empty" (IX.2) */
    envelopeTorn: prop([-52, -40, 104, 80], p => { p.piece(poly([[-44, -30], [44, -30], [44, 16], [34, 24], [26, 15], [14, 26], [4, 16], [-8, 27], [-20, 15], [-30, 24], [-44, 14]]), { tone: 1, dir: 0, puff: 3, edge: 2.2 }); p.piece(poly([[-40, 13], [-30, 21], [-20, 12], [-8, 23], [4, 13], [14, 22], [26, 12], [40, 14], [40, 8], [-40, 8]]), { tone: 0.12, dir: 0, edge: 1.2 }); for (const [y, a, b] of [[0, -26, 24], [-9, -20, 28]]) p.line(open([[a, y], [(a + b) / 2, y + 2], [b, y - 1]]), 2, 0.1, 0); }),
    seals: prop([-52, -40, 104, 80], p => { for (const x of [-26, 0, 26]) p.piece(oval(x, -21, 6.4, 5.6), { tone: 1, dir: 30, puff: 3, edge: 1.4 }); }),
    /* "a piece of narrow pink ribbon, with which the envelope had been tied up" */
    ribbon: prop([-18, -112, 36, 118], p => { p.line(open([[0, 2], [-7, -22], [5, -48], [-6, -74], [4, -104]]), 6, 1, 90); }),
    /* a big portfolio: "Nikolay Parfenovitch ... opening his large portfolio" (IX.4) */
    portfolio: prop([-60, -44, 120, 84], p => { p.piece(rect(-50, -34, 100, 62), { tone: 0.3, dir: 0, puff: 4, edge: 2.6 }); for (const [x, y] of [[-50, -34], [40, -34], [-50, 18], [40, 18]]) p.piece(rect(x, y, 10, 10), { tone: 0.9, dir: 45, edge: 1.6 }); p.piece(rect(-6, -3, 12, 9), { tone: 1, dir: 0, edge: 1.4 }); }),
    /* clothes over an arm */
    clothes: prop([-44, -86, 88, 100], p => { p.piece(blob([[-30, 6, 1], [-34, -40], [-30, -78, 1], [-6, -72], [2, -30], [6, 8, 1]]), { tone: 0.45, dir: 86, puff: 9, edge: 2.4 }); p.piece(blob([[0, 8, 1], [-2, -34], [4, -68, 1], [32, -62, 1], [34, -26], [30, 8, 1]]), { tone: 0.75, dir: 92, puff: 9, edge: 2.4 }); p.line(open([[16, 4], [18, -60]]), 2.2, 0.1, 90); }),
  });
  /* a man's bare chest, and a leg in linen drawers with a bare foot; a sock goes over it */
  const bareTorso = () => ({ box: [-74, -40, 160, 198], draw(p) {
    p.piece(blob([[-29, -16], [-31, 14], [-34, 52], [-37, 84], [-33, 108], [-18, 122], [-4, 134], [9, 132], [21, 120], [32, 104], [35, 86], [31, 60], [27, 32], [28, 4], [26, -16], [0, -22]]), { tone: 1, dir: 8, puff: 24, edge: 2, folds: g => { g.strokeStyle = '#000'; g.lineWidth = 5; g.stroke(open([[-20, 108], [-24, 70], [-18, 30]])); g.stroke(open([[6, 88], [20, 82], [32, 88]])); } });
    p.line(open([[0, 124], [12, 116], [26, 114]]), 1.8, 0.2, 0); p.line(open([[8, 90], [18, 83], [31, 88]]), 2, 0.1, 0); for (const y of [66, 54, 42]) p.line(open([[14, y], [22, y - 4], [29, y - 1]]), 1.4, 0.25, 0); p.piece(oval(25, 95, 2), { tone: 0.2, edge: 0.8 }); p.piece(oval(20, 18, 1.8), { tone: 0.1, edge: 0.6 });
    p.piece(blob([[-32, 2, 1], [0, -4], [30, 3, 1], [31, -22, 1], [0, -34], [-33, -22, 1]]), { tone: 0.92, dir: 88, puff: 8, edge: 2 }); p.line(open([[-32, -4], [0, -10], [30, -3]]), 1.6); for (const x of [18, 22]) p.line(open([[16, -6], [x, -22]]), 1.6);
  } });
  const drawersThigh = tone => p => { p.piece(blob([[-21, 14], [0, 20], [21, 14], [22, -30], [17, -84], [14, -108], [-14, -108], [-17, -80], [-22, -28]]), { tone, dir: 84, puff: 18, edge: 2, folds: g => { g.strokeStyle = '#000'; g.lineWidth = 4; g.stroke(open([[-14, 6], [-10, -90]])); g.stroke(open([[8, 8], [8, -94]])); } }); };
  const drawersLeg = tone => p => { p.piece(blob([[-9, -70], [-9, -98], [2, -106], [30, -106], [34, -100], [14, -90], [10, -70]]), { tone: 1, dir: 4, puff: 8, edge: 2 }); for (const x of [20, 25, 30]) p.line(open([[x, -105], [x - 1, -99]]), 1.4); p.piece(blob([[-15, 10], [0, 14], [15, 10], [15, -30], [13, -70], [13, -82, 1], [-13, -82, 1], [-13, -60], [-16, -28]]), { tone, dir: 84, puff: 13, edge: 2 }); };
  const sock = tone => ({ box: [-22, -112, 62, 60], draw: p => { p.piece(blob([[-11, -62, 1], [-10, -98], [2, -108], [31, -108], [36, -101], [15, -90], [11, -62, 1], [0, -59]]), { tone, dir: 4, puff: 8, edge: 2 }); for (const y of [-68, -74]) p.line(open([[-11, y], [11, y]]), 1.4, 0.9, 0); } });
  Object.assign(PROPS, {
    sockOff: prop([-16, -60, 40, 66], p => p.piece(blob([[-7, 0, 1], [-7, -34], [-2, -48], [14, -52], [19, -46], [8, -36], [7, 0, 1]]), { tone: 0.35, dir: 80, puff: 6, edge: 2 })),
    trousers: prop([-40, -140, 80, 156], p => { p.piece(blob([[-22, 6, 1], [22, 6, 1], [27, -60], [24, -132, 1], [5, -130, 1], [2, -40], [-6, -128, 1], [-26, -130, 1], [-28, -58]]), { tone: 0.45, dir: 88, puff: 12, edge: 2.4, folds: g => { g.strokeStyle = '#000'; g.lineWidth = 5; g.stroke(open([[-14, -4], [-16, -120]])); g.stroke(open([[14, -4], [15, -122]])); } }); p.piece(rect(-23, -2, 46, 9), { tone: 0.9, dir: 0, edge: 1.6 }); }),
    /* "it was here, round my neck, sewn up in a rag" */
    amulet: prop([-34, -52, 60, 92], p => { p.line(open([[-14, 30], [-4, 4], [0, -16]]), 2, 0.9, 80); p.line(open([[10, 26], [4, 4], [0, -16]]), 2, 0.9, 80); p.piece(poly([[-13, -14], [12, -16], [14, -42], [-12, -44]]), { tone: 1, dir: 10, puff: 6, edge: 2.2 }); for (let i = 0; i < 5; i++) p.line(open([[-11 + i * 5.4, -18], [-9 + i * 5.4, -23]]), 1.4); p.line(open([[-9, -38], [11, -36]]), 1.4); }),
  });
  const foam = () => ({ box: [18, -4, 30, 30], on: 'head', at: [0, 0], z: 1.1, draw: p => { for (const [x, y, r] of [[34, 12, 3.6], [38, 8, 3], [31, 7, 2.8], [35, 3, 2.4]]) p.piece(oval(x, y, r), { tone: 1, dir: 20, edge: 1 }); } });

  /* what the gown and the shirt have drunk: on the dead man, and on his shadow when Smerdyakov tells of it */
  KT.soakedCloth = () => { const { seeded, BLOOD: { spread, WORN } } = KT, on = { on: 'torso', at: [0, 0], box: [-64, -30, 140, 184] }; return {
    soakShirt: { ...on, z: 1.5, ...WORN, draw(p) { const q = seeded(3);
      p.piece(blob([[-9, 132], [3, 134], [11, 130], [23, 116], [31, 99], [29, 88], [37, 80], [34, 70], [40, 62, 1], [31, 58], [29, 46, 1], [22, 56], [17, 48, 1], [10, 60], [-3, 86], [-9, 112]]), { tone: 0.96, dir: 8, puff: 5 });
      for (const l of [[[0, 122], [11, 116], [21, 112]], [[-4, 104], [10, 97], [26, 96]], [[0, 86], [14, 78], [31, 79]], [[11, 64], [22, 63], [32, 66]]]) p.line(open(l), 2.1);
      p.line(open([[18, 119], [28, 96], [35, 78]]), 1.6);
      for (const [x, y, k] of [[45, 66, 2.6], [41, 50, 3], [36, 41, 2.2], [49, 44, 1.8], [33, 48, 1.8], [40, 88, 2], [47, 32, 1.6]]) p.piece(blob(spread(q, [x, y], [k * 2, k * 2.3], { rough: 1, n: 10 })), { tone: 1, dir: 8 }); } },
    soakCollar: { ...on, z: 1.55, ...WORN, draw(p) { p.piece(blob([[-13, 133, 1], [-10, 112], [-4, 86], [8, 61], [18, 46, 1], [11, 44], [4, 52, 1], [-2, 57], [-14, 84], [-19, 113], [-21, 126, 1]]), { tone: 0.62, dir: 60, puff: 4 }); } },
    soakGown: { ...on, z: 1.5, ...WORN, draw(p) { const q = seeded(9);
      p.piece(blob([[-24, 116], [-36, 103], [-40, 78], [-38, 48], [-36, 26, 1], [-31, 38], [-26, 20, 1], [-21, 36], [-15, 28, 1], [-11, 44], [-3, 40, 1], [-3, 55], [-15, 84], [-20, 110]]), { tone: 0.9, dir: 100, puff: 7 });
      for (const l of [[[-26, 82], [-34, 44], [-31, 16]], [[-19, 74], [-21, 42], [-19, 14]], [[-7, 52], [-8, 34], [-8, 14]]]) p.line(open(l), 3.6); p.line(open([[-32, 98], [-26, 88], [-18, 92]]), 2);
      for (const [x, y, k] of [[-28, 10, 2.4], [-12, 18, 2.6], [2, 32, 2.4], [-20, 4, 1.8]]) p.piece(blob(spread(q, [x, y], [k * 2, k * 2.6], { rough: 1, n: 10 })), { tone: 1, dir: 90 }); } },
    soakSleeve: { on: 'armF', at: [0, 0], z: 3.2, box: [-34, -104, 68, 130], ...WORN, draw(p) { const q = seeded(11);
      p.piece(blob([[-16, 11], [0, 18], [18, 9], [20, -14], [19, -34], [17, -52, 1], [12, -38], [7, -46], [4, -64, 1], [-1, -42], [-7, -40], [-12, -58, 1], [-16, -36], [-20, -20]]), { tone: 0.92, dir: 12, puff: 8 });
      for (const l of [[[-19, -8], [-2, -16], [18, -8]], [[-17, -28], [-2, -34], [16, -26]]]) p.line(open(l), 2.2);
      for (const [x, y, k] of [[10, -66, 2.4], [-6, -72, 2], [14, -78, 1.6]]) p.piece(blob(spread(q, [x, y], [k * 2, k * 2.4], { rough: 1, n: 10 })), { tone: 1, dir: 12 }); } } }; };

  Object.assign(CAST, {
    /* ---------- Book IX ---------- */
    /* "lying on his back, motionless, on the floor. His light-colored dressing-gown and white shirt were soaked with blood." (IX.2) The striped gown has fallen open; under it "a clean, dandified shirt of fine linen with gold studs" (VIII.4) */
    fyodorDead: () => { const r = CAST.fyodorGown(), on = { on: 'torso', at: [0, 0], box: [-64, -30, 140, 184] }; delete r.parts.bruise;
      const edge = [[-10, 112], [-4, 86], [9, 60], [25, 37], [42, 18]], hem = [[-20, 114], [-14, 84], [0, 54], [17, 31], [34, 14]]; // where the gown ends and the shirt begins, and the width of its collar
      return give(r, {
        shirt: { ...on, z: 1.3, spot: 0, draw(p) {
          p.piece(blob([[-9, 134, 1], [4, 136], [11, 132], [24, 117], [34, 96], [43, 74], [50, 54], [56, 32], [55, 15, 1], ...[...edge].reverse()]), { tone: 1, dir: 6, puff: 3, edge: 2 });
          p.piece(blob([[-4, 137], [11, 135], [22, 124], [17, 117], [7, 125], [-6, 127]]), { tone: 1, dir: 40, puff: 3, edge: 1.8 }); // its collar
          p.line(open([[19, 118], [30, 95], [39, 72], [46, 48], [48, 20]]), 1.5); for (const l of [[[2, 74], [16, 66], [31, 65]], [[14, 54], [28, 47], [42, 47]], [[28, 36], [38, 32], [47, 34]]]) p.line(open(l), 1.4);
          p.piece(blob([[-12, 136, 1], ...edge, ...[...hem].reverse(), [-22, 128, 1]]), { tone: 0.8, dir: 60, puff: 3, edge: 2.4 }); } },
        studs: { ...on, z: 1.7, spot: '#ffc766', spotK: 1, glow: 0.4, draw: p => { for (const [x, y] of [[25, 107], [35, 84], [43, 60]]) p.piece(oval(x, y, 3), { tone: 1, edge: 1.4 }); } },
      }, KT.soakedCloth(), { redFace: KT.BLOOD.struck(7) }); },
    /* "There’s a man called Foma ... an old soldier" (III.3); "Foma had come back from his wanderings and was staying the night with them" (IX.2) */
    foma: () => peasant(head({ hair: 'short', hairTone: 0.5, beard: 'droop', beardTone: 0.4, nose: 13, chin: 3, browW: 5, hat: 'cap', hatTone: 0.25 }), { tone: 0.62, leg: 1.04, len: 108 }),
    /* "Varvinsky, our district doctor, a young man, who had only just come to us from Petersburg" (IX.2) */
    varvinsky: () => gentleman(head({ hair: 'parted', hairTone: 0.22, beard: 'goatee', beardTone: 0.2, nose: 10, eye: 1.3, gaunt: 0.4 }), { tone: 0.28, props: { bag: { ...PROPS.bag, on: 'handB', at: [2, -10], z: -4.4, scale: 0.8 } } }),
    /* the deputy police inspector, and what he picks up behind the screen */
    inspectorFinds: () => { const at = { on: 'handF', at: [4, -34], z: 4.2, rot: 90, scale: 1.05 }; return give(CAST.policeman(), heldB('lantern', { at: [2, -20], z: -4.4, spot: '#ffc766' }), { envelope: { ...PROPS.envelopeTorn, ...at }, seals: { ...PROPS.seals, ...at, z: 4.3, spot: RED }, ribbon: { ...PROPS.ribbon, on: 'handF', at: [2, -16], z: 4, spot: PINK } }); },
    prosecutorFinds: () => { const at = { on: 'handF', at: [4, -34], z: 4.2, rot: 90, scale: 1.05 }; return give(CAST.prosecutor(), { envelope: { ...PROPS.envelopeTorn, ...at }, seals: { ...PROPS.seals, ...at, z: 4.3, spot: RED } }); },
    witnessA: () => peasant(head({ hair: 'parted', hairTone: 0.3, beard: 'full', beardTone: 0.26, nose: 12, fat: 8 }), { tone: 0.4, len: 120, belly: 12 }),
    witnessB: () => peasant(head({ old: 1, hair: 'short', hairTone: 0.85, beard: 'goatee', beardTone: 0.85, nose: 12, hook: 0.3, hat: 'cap', hatTone: 0.4 }), { tone: 0.58, len: 96, props: { lantern: { ...PROPS.lantern, on: 'handB', at: [2, -20], z: -4.4, spot: '#ffc766' }, pestle: { ...PROPS.pestle, on: 'handF', at: [2, -18], z: 4, rot: 78, spot: '#e2b04c' } } }),
    marfaCloth: () => { const r = CAST.marfaTowel(), { spread, seeded: S, WORN } = { ...KT.BLOOD, seeded: KT.seeded }; return give(r, { candle: { ...PROPS.candle, on: 'handF', at: [2, -20], z: 4 }, heldRed: { ...r.parts.held, ...WORN, z: 4.05, draw(p) { const q = S(6); p.piece(blob(spread(q, [0, -32], [27, 38], { rough: 1.3 })), { tone: 1, dir: 88 }); for (const x of [-6, 3, 10]) p.line(blob([[x, -14], [x + 1, -46]], true), 1.8, 0); } } }); },
    smerdyakovFit: () => give(CAST.smerdyakovBed(), { foam: foam() }),
    /* "She was in her dressing-gown and slippers, but she flung a black shawl over her shoulders." (IX.1) */
    khokhlakovaShawl: () => womanRig(null, null, head({ female: 1, hair: 'ringlets', nose: 9, eye: 1.6, browY: 66, smile: 0.1 }), { tone: 0.97, w: 1.18, wide: 9, buttons: false, flounce: false, shawl: { pattern: false, tone: 0.07 }, props: { letter: { ...PROPS.letter, on: 'handF', at: [4, -26], z: 4 }, quill: { ...PROPS.quill, on: 'handF', at: [2, -24], z: 4 } } }),
    perkhotinNote: () => give(CAST.perkhotin(), { letter: { ...PROPS.letter, on: 'handF', at: [4, -26], z: 4 }, hat: { ...PROPS.hat, on: 'handB', at: [4, -36], z: -4.6, rot: 172 } }),
    /* ---------- the inquest (IX.3-9) ---------- */
    /* his own coat; what he turns out of his pockets, and the farewell letter he "flung ... on the table" (IX.5) */
    dmitriAsked: () => dm({ props: { notes: { ...PROPS.notes, on: 'handF', at: [4, -32], z: 4, rot: 90, scale: 1.2 }, letter: { ...PROPS.letter, on: 'handF', at: [4, -26], z: 4 }, pocket: KT.BLOOD.pocket() } }),
    /* behind the curtains: a shirt with one cuff turned in and stained, drawers and socks; then the shirt and the socks go too (IX.6) */
    dmitriSearch: () => {
      const r = dm({ plain: true }), P = r.parts, on = (k, z, d, spot) => ({ ...d, on: k, at: [0, 0], z, spot }); delete P.tails;
      Object.assign(P.torso, bareTorso());
      for (const k of ['F', 'B']) { const t = k === 'F' ? 1 : 0.72; Object.assign(P['arm' + k], armPart({ tone: t, w: 15, dir: 8 })); Object.assign(P['fore' + k], forePart({ tone: t, w: 12, cuff: false, dir: 8 })); P['th' + k] = { ...P['th' + k], draw: drawersThigh(k === 'F' ? 0.95 : 0.62) }; P['sh' + k] = { ...P['sh' + k], box: [-22, -110, 62, 124], draw: drawersLeg(k === 'F' ? 0.95 : 0.62) }; }
      return give(r, {
        shirtT: on('torso', 1.3, { box: [-60, -56, 124, 200], draw(p) { p.piece(blob([[-34, -44, 1], [-38, 20], [-41, 76], [-36, 106], [-19, 126], [-4, 134], [12, 130], [25, 116], [36, 94], [36, 50], [34, 10], [36, -46, 1], [2, -52]]), { tone: 1, dir: 84, puff: 22, edge: 2, folds: g => { g.lineWidth = 6; for (const [a, b, c] of [[-24, -26, '#000'], [-8, -10, '#fff'], [10, 6, '#000'], [24, 22, '#fff']]) { g.strokeStyle = c; g.stroke(open([[a, 104], [(a + b) / 2, 40], [b, -44]])); } } }); p.line(open([[17, 124], [18, 84]]), 2); for (const y of [112, 98]) p.piece(oval(20, y, 2.4), { tone: 0.1, edge: 1 }); } }),
        shirtA: on('armF', 3.1, armPart({ tone: 1, w: 18 })), shirtFo: on('foreF', 3.5, forePart({ tone: 1, w: 15 })), shirtAb: on('armB', -3.9, armPart({ tone: 0.72, w: 18 })), shirtFb: on('foreB', -4.3, forePart({ tone: 0.72, w: 15 })),
        cuff: KT.BLOOD.redCuff('F', 3.6, 14, { spot: KT.BLOOD.DRY }), cuffHand: KT.BLOOD.soaked('foreF', 3.62, [[[1, -61], [23, 16]]], { seed: 9, box: [-34, -112, 68, 132], spot: KT.BLOOD.DRY }),
        sockF: on('shF', -2.1, sock(0.35)), sockB: on('shB', -3.1, sock(0.22)),
        wornF: { ...PROPS.sockOff, on: 'handF', at: [2, -16], z: 4 },
      });
    },
    /* "But the coat turned out to be really tight in the shoulders ... 'I can hardly button it.'" Kalganov's clothes: finer and paler, the sleeves too short (IX.6) */
    dmitriTight: () => {
      const r = coatRig('dm', '#eba57c', 'dmitri', { armW: 15, tone: 0.95, tails: { len: 74, tone: 0.95 } }), P = r.parts;
      Object.assign(P.foreF, forePart({ tone: 0.95, w: 12.5, len: 44 })); Object.assign(P.foreB, forePart({ tone: 0.42, w: 12.5, len: 44 })); Object.assign(P.armB, armPart({ tone: 0.42, w: 15 }));
      over(r, 'torso', p => { for (const [y, d] of [[54, 1], [30, 1], [6, 1]]) for (const [x, k] of [[-22, 8], [-16, -7], [34, 5], [33, -6]]) p.line(open([[19, y], [(19 + x) / 2, y + k * 0.7], [x, y + k * 1.4]]), 1.8, 0.05, 20); });
      return give(r, { glass: { ...PROPS.glass, on: 'handF', at: [4, -24], z: 4, scale: 1.3 }, quill: { ...PROPS.quill, on: 'handF', at: [2, -24], z: 4 } });
    },
    /* on the way from Fenya's to Perkhotin's: blood on his face, the little bag on its cord, then the notes (IX.7) */
    dmitriBag: () => { const r = CAST.dmitriBlood(); for (const k of ['notesB', 'ball', 'ballRed']) delete r.parts[k]; return give(r, { amulet: { ...PROPS.amulet, on: 'torso', at: [22, 112], z: 1.6, scale: 1.7 }, pouch: { ...PROPS.amulet, on: 'handF', at: [2, -10], z: 4, scale: 1.7 }, rag: { ...PROPS.rag, on: 'handB', at: [2, -16], z: -4.2 } }); },
    /* the young lawyer with everything he lays on the table: the portfolio, the pestle, the envelope, a glass of tea; three rings */
    nelyudovLaw: () => { const at = { on: 'handF', at: [4, -34], z: 4.2, rot: 90, scale: 1.05 }; return give(CAST.nelyudovGlass(), { portfolio: { ...PROPS.portfolio, on: 'handB', at: [2, -24], z: -4.4 }, pestle: { ...PROPS.pestle, on: 'handF', at: [2, -18], z: 4, rot: 8, scale: (PROPS.pestle.scale || 1) * 1.35, spot: '#e2b04c' }, envelope: { ...PROPS.envelopeTorn, ...at }, seals: { ...PROPS.seals, ...at, z: 4.3, spot: RED }, coat: { ...PROPS.trousers, on: 'handF', at: [2, -12], z: 4 }, coatRed: { ...KT.BLOOD.soaked('handF', 4.1, [[[13, -44], [11, 17]], [[-12, -70], [9, 14]], [[16, -92], [8, 11]]], { at: [2, -12], seed: 17, box: [-40, -140, 80, 156], spot: KT.BLOOD.DRY }), hang: 0 }, // "There were bloodstains on the trousers, too."
      hk: KT.BLOOD.kerchief('dry', { at: [8, -18], rot: -104, scale: 1.5 }), hkRed: KT.BLOOD.kerchief('dry', { at: [8, -18], rot: -104, scale: 1.5, part: 4, spot: KT.BLOOD.DRY }) }); }, // "We have seen your handkerchief."
    /* "on the coat, especially on the left side at the back, a huge patch of blood" (IX.6) */
    prosecutorLaw: () => give(CAST.prosecutorCoat(), { patch: KT.BLOOD.coatPatch({ on: 'handF', at: [2, -12] }), glass: { ...PROPS.glass, on: 'handF', at: [4, -24], z: 4, scale: 1.3 } }),
    secretaryCap: () => give(CAST.secretary(), { cap: { ...PROPS.cap, on: 'handB', at: [6, -26], z: -4.2 } }),
    /* "quite different clothes, brought in behind him by a peasant" */
    peasantClothes: () => give(CAST.peasantA(), { clothes: { ...PROPS.clothes, on: 'foreF', at: [6, -40], z: 3.7, rot: -90 } }),
    /* "wrapped herself closely in her magnificent black shawl" (IX.8) */
    grushShawl: () => womanRig('gr', '#d55181', head({ female: 1, hair: 'abundant', lip: 3, chin: 1, browW: 3.6, eye: 1.3 }), { tone: 0.32, shawl: { pattern: true, tone: 0.07 }, w: 0.95, props: { hanky: { ...PROPS.hanky, on: 'handF', at: [2, -22], z: 4 } } }),
    /* "wiping his eyes with a blue check handkerchief" */
    maxHanky: () => give(CAST.maximov(), { hanky: { ...PROPS.hanky, on: 'handF', at: [2, -22], z: 4, spot: '#8fb6dc' } }),
    /* the dream: "he had a fair, long beard. He was not an old man, somewhere about fifty, and he had on a gray peasant’s smock" */
    dreamDriver: () => peasant(head({ hair: 'short', hairTone: 1, beard: 'long', beardTone: 1, nose: 12, hat: 'fur', hatTone: 0.5 }), { tone: 0.62, len: 112, props: { ...held('whip', { at: [2, -16], z: 4 }) } }),
    dmitriDream: () => { const r = CAST.dmitriRoad(); for (const k of ['hat', 'rag', 'pail']) delete r.parts[k]; r.parts.shinelSit = { ...r.parts.shinel, box: [-80, -44, 172, 188] }; return r; }, // sitting, his skirts are lost in the cart
  });
})();
