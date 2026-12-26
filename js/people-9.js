/* People added for Book XII, the trial, when it was checked step by step against the text. */
(() => {
  const KT = (window.KT ||= {});
  const { blob, poly, oval, rect, CAST, PROPS, makeHead: head, gentleman, monkRig: monk, dmitriRig, shadowOf: shadow } = KT;
  const open = (pts, k) => blob(pts, true, k);
  const prop = (box, draw) => ({ box, draw });
  const give = (r, ...more) => { Object.assign(r.parts, ...more); return r; };
  const F = (what, o = {}) => ({ ...PROPS[what], on: 'handF', at: [2, -22], z: 4, ...o }); // in the hand nearer to us
  const B = (what, o = {}) => ({ ...PROPS[what], on: 'handB', at: [2, -22], z: -4.9, ...o }); // in the other hand
  const PINK = '#f2c8d4';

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
    fyodorTold: () => give(shadow(CAST.fyodorNight()), { envelope: F('envelope', { at: [4, -30], rot: 90, self: 0.3 }), notes: F('notes', { at: [4, -32], rot: 90, scale: 1.3, spot: PINK, self: 0.3 }) }),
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
})();
