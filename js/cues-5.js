/* The introductions, played on the character sheet (sets-5.js); their words are in who.js. */
(() => {
  const KT = (window.KT ||= {});
  const { A, L, ROW, HUES: { DAY } } = KT;
  const drop = t => [[t - 0.9, { y: 11 }], [t, { y: 0 }], [t + 0.22, { y: 0.3, r: 0.05 }], [t + 0.44, { y: 0, r: -0.035 }], [t + 0.75, { r: 0.018 }], [t + 1.1, { r: 0 }]];
  const END = 6.4, T = [1.5, 2.9, 4.3], SUN = [L.fill(0.95, DAY, [-6, 11, 7], 15), L.fill(0.6, DAY, [7, 7, 7], 14), L.lamp([0, 6.4, -1.2], 0.45, 5, { flicker: 0, color: DAY })];
  /* The three things hang at the upper left, the upper right and the lower left or right. */
  const at = { a: [-5.4, 7.15], b: [5.4, 7.15], c: [-5.4, 2.95], d: [5.4, 2.95] }, wider = names => names.length > 1 ? 0.3 : 0;
  const meet = (id, names, hue, things, cast, book, o = {}) => {
    const { chair, ...rest } = o;
    KT.CUES[id] = {
      set: 'character', plain: true, with: { names, hue, things: things.map(([what, p, s = 0.95, word]) => [what, at[p][0] + Math.sign(at[p][0]) * wider(names), at[p][1], s, word]), wide: names.length > 1, chair }, length: END,
      cam: { from: [0, 4.55, 0.96], to: [0, 4.62, 1.0], over: [0.4, 5.6] }, phoneX: 0, amb: [1, 0.98, 0.94, 0.36], lights: SUN,
      moves: Object.fromEntries(things.map((_, i) => ['t' + i, drop(T[i])])), book, cast, ...rest,
    };
  };
  const solo = { size: 1.42, y: 0.78 }, pair = { size: 1.24, y: 0.78 }, one = n => [[n, 0, 4.2]], two = (a, b, w = 3.2, v = w) => [[a, -1.8, w], [b, 1.8, v]];

  meet('meet-fy', one('FYODOR'), 'fy', [['cap', 'a'], ['notes', 'b'], ['brandy', 'c']],
    [A('fyodor', 0, -3.3, solo, [0, 'hip'], [1.3, 'hip', { head: 8 }], [1.9, 'heart', { torso: -18, head: -10, armB: -30, foreB: 20 }], [2.5, 'heart', { torso: -18, head: -8, armB: -30, foreB: 20 }], [3.1, 'stand', { armF: 92, foreF: 60, armB: 80, foreB: 66, torso: -6, head: 6 }], [3.9, 'stand', { armF: 92, foreF: 40, armB: 80, foreB: 46, torso: -6, head: 6 }], [4.5, 'stand', { armF: 34, foreF: 84, armB: 26, foreB: 96, torso: 6, head: 14 }], [4.8, 'stand', { armF: 28, foreF: 98, armB: 34, foreB: 82, torso: 8, head: 18 }], [5.1, 'stand', { armF: 36, foreF: 84, armB: 26, foreB: 96, torso: 8, head: 18 }], [5.5, 'stand', { armF: 28, foreF: 98, armB: 34, foreB: 82, torso: 6, head: 14 }], [END, 'hip', { head: 6, armF: 40, foreF: 60 }])],
    ['He calls himself “a buffoon in earnest”. (II.2)', 'In Odessa he “developed a peculiar faculty for making and hoarding money”. (I.4)']);

  meet('meet-gm', two('GRIGORY', 'MARFA'), null, [['cottage', 'a', 0.9], ['cradle', 'b', 0.88], ['book', 'c', 0.85]],
    [A('grigory', -1.9, -3.3, pair, [0, 'folded'], [1.2, 'folded', { head: 8 }], [1.9, 'point', { head: -4 }], [2.7, 'folded'], [4.4, 'stand', { armF: 60, foreF: 70, armB: 52, foreB: 76, head: -16 }], [END, 'stand', { armF: 60, foreF: 74, armB: 52, foreB: 78, head: -18 }]),
      A('marfa', 1.9, -3.4, { ...pair, face: -1, when: { held: [99] } }, [0, 'folded'], [1.8, 'folded', { head: 10 }], [3.0, 'lookUp', { armF: 26, foreF: 70 }], [3.7, 'heart', { head: 6 }], [5.0, 'listen'], [END, 'listen', { head: -8 }])],
    ['“Grigory was fond of children, and was not ashamed of showing it.” (III.1)', 'He is fond of the Book of Job. (III.1)', 'Husband and wife live in a cottage of their own in the yard. (III.1)']);

  meet('meet-gr', one('GRUSHENKA'), 'gr', [['tugged', 'a', 1.05], ['coins', 'b'], ['iou', 'd', 0.88, '1,000']],
    [A('grushenkaLace', 0, -3.3, solo, [0, 'stand', { head: 4 }], [1.3, 'hip', { head: 10 }], [2.0, 'hip', { head: -10, torso: 4 }], [2.8, 'hip', { head: -6 }], [3.4, 'stand', { armF: 84, foreF: 40, head: -4 }], [4.2, 'stand', { armF: 78, foreF: 74, head: -12 }], [5.1, 'hip', { head: 14, torso: 6 }], [END, 'hip', { head: 10 }])],
    ['She buys up bad debts “for a trifle, a tenth of their nominal value”, and makes “ten times their value” out of them. (VII.3)', 'She wears a “sumptuous black silk dress” and a “costly cashmere shawl”. (III.10)']);

  meet('meet-al', one('ALYOSHA'), 'al', [['monastery', 'a', 0.92], ['glad', 'b', 0.95], ['bird', 'c', 0.92]],
    [A('alyosha', 0, -3.3, solo, [0, 'stand'], [1.3, 'stand', { head: 6 }], [2.1, 'lookUp'], [2.8, 'heart', { head: 6 }], [3.8, 'heart', { head: 4 }], [4.6, 'offer', { head: -4 }], [5.4, 'offer', { head: 2 }], [END, 'stand', { armF: 46, foreF: 24, armB: -20, foreB: 20, head: 6 }])],
    ['You might leave him “without a penny, in the center of an unknown town of a million inhabitants, and he would not come to harm”, says a man who does not like the monks. (I.4)', 'He has lived for a year at the monastery, “wearing the cassock of a novice”. (I.3)']);

  meet('meet-zo', one('ZOSIMA'), 'zo', [['lamp', 'a', 0.95], ['cross', 'b', 0.92], ['flowers', 'c', 0.95]],
    [A('zosima', 0, -3.3, solo, [0, 'stand', { armF: 30, foreF: 60 }], [1.4, 'lookUp', { armF: 30, foreF: 60 }], [2.3, 'pray'], [3.2, 'pray', { head: 8 }], [4.0, 'stand', { armF: 96, foreF: 40, head: 2 }], [4.6, 'stand', { armF: 112, foreF: 26, head: 6 }], [5.2, 'stand', { armF: 92, foreF: 44, head: -4 }], [END, 'offer', { head: 2 }])],
    ['In his cell there are “two pots of flowers in the window”, and before one “huge ancient ikon of the Virgin a lamp was burning”. (II.2)']);

  meet('meet-dm', one('DMITRI'), 'dm', [['sabre', 'a', 0.92], ['ablaze', 'b', 1.0], ['spent', 'd', 0.86]],
    [A('dmitriHat', 0, -3.3, { ...solo, when: { hat: [99], held: [99] } }, [0, 'stand', { torso: 4, head: 4 }], [1.3, 'stand', { torso: 6, head: 8 }], [1.9, 'stride', { torso: -6 }], [2.7, 'stand', { torso: 6, head: 4 }], [3.3, 'heart', { torso: 6, head: 8 }], [4.1, 'heart', { torso: 4, head: 2 }], [4.7, 'offer', { armF: 62, foreF: 26, armB: 40, foreB: 40, torso: 4, head: 6 }], [5.4, 'offer', { torso: -4, head: -4 }], [END, 'stand', { torso: 8, head: 8, armF: 34, foreF: 96, armB: -30, foreB: 80 }])],
    ['He wears a frock-coat, black gloves and a top-hat, and still has his soldier’s moustache. (II.6)', 'He is “irascible by nature”. (II.6)']);

  meet('meet-ka', one('KATERINA'), 'ka', [['book', 'a', 0.92], ['laurel', 'b', 0.95], ['mirror', 'd', 0.92]],
    [A('katerina', 0, -3.3, solo, [0, 'stand', { torso: 6, head: 10 }], [1.4, 'stand', { torso: 6, head: 12 }], [2.2, 'stand', { armF: 64, foreF: 82, head: -6 }], [3.1, 'stand', { torso: 8, head: 16 }], [3.8, 'heart', { torso: 8, head: 16 }], [4.8, 'heart', { torso: 6, head: 8 }], [5.4, 'folded', { torso: 6, head: 12 }], [END, 'folded', { torso: 6, head: 10 }])],
    ['She has “education and intellect”, says Dmitri. (III.4)', '“She was the belle of the balls and picnics”. (III.4)']);

  meet('meet-iv', one('IVAN'), 'iv', [['books', 'a', 0.95], ['paper', 'b', 0.9, 'EYE-WITNESS'], ['question', 'c', 0.92]],
    [A('ivan', 0, -3.3, solo, [0, 'behind'], [1.4, 'behind', { head: -4 }], [2.4, 'folded', { head: -6 }], [3.2, 'folded', { head: 6 }], [4.2, 'folded', { head: 2 }], [5.0, 'listen', { head: -10 }], [END, 'listen', { head: -12, torso: -4 }])],
    ['As a student he wrote about street incidents for the newspapers, “under the signature of ‘Eye-Witness.’” (I.3)']);

  meet('meet-sn', two('SNEGIRYOV', 'ILYUSHA'), null, [['worn', 'a', 0.9], ['kite', 'b', 0.95], ['vodka', 'c', 0.85]],
    [A('snegiryov', -1.9, -3.3, { ...pair, when: { held: [98, 99] } }, [0, 'stand'], [1.3, 'stand', { head: 6 }], [2.0, 'heart', { torso: -20, head: -8 }], [2.7, 'offer', { torso: -12 }], [3.4, 'stand', { armF: 112, foreF: 14, armB: -26, head: 14 }], [4.4, 'hideFace'], [5.2, 'stand', { armF: 58, foreF: 34, torso: -20, head: -4 }], [END, 'stand', { armF: 62, foreF: 30, torso: -20, head: -6 }]),
      A('ilyusha', 1.8, -3.3, { ...pair, size: 0.96, face: -1 }, [0, 'stand', { armF: -10, armB: 14, torso: -4 }], [2.6, 'stand', { armF: -10, armB: 14, torso: -4 }], [3.0, 'lookUp', { turn: 1, armF: 116, foreF: 14 }], [3.6, 'lookUp', { turn: 1, armF: 124, foreF: 14, y: 6 }], [4.3, 'lookUp', { turn: 1, armF: 118, foreF: 14 }], [4.7, 'stand', { turn: -1 }], [5.2, 'offer', { torso: -14, head: 14 }], [END, 'offer', { torso: -14, head: 14 }])],
    ['On their table there is “a small bottle with a few drops of vodka”. (IV.6)', 'His coat is “very shabby”, “patched and spotted”. (IV.6)', 'Father and son own a kite. (IV.7)'], { touch: [[5.1, 9, 'snegiryov', 'F', null, [0.24, 3.3]], [5.1, 9, 'ilyusha', 'F', null, [0.34, 3.3]]] });

  meet('meet-sm', one('SMERDYAKOV'), 'sm', [['pan', 'a', 0.92], ['shine', 'b', 0.95], ['scent', 'd', 0.95]],
    [A('smerdyakov', 0, -3.3, solo, [0, 'behind', { head: -4 }], [1.4, 'behind', { head: -2 }], [2.0, 'stand', { armF: 60, foreF: 80, head: -10 }], [2.9, 'lookDown', { armF: 20 }], [3.8, 'lookDown', { armF: 20, torso: -8 }], [4.6, 'stand', { armF: 70, foreF: 116, head: 8 }], [5.3, 'behind', { head: 8 }], [END, 'behind', { head: 10 }])],
    ['He cleans “his smart calf boots with a special English polish, so that they shone like mirrors”. (III.6)', 'He spends his wages on “clothes, pomade, perfumes, and such things”. (III.6)', 'He is “a first-rate cook”. (III.6)']);

  meet('meet-kh', [['MME KHOKHLAKOVA', -2.45, 3.6], ['LISE', 2.05, 4.0]], null, [['chatter', 'a', 0.95], ['butterflies', 'b', 0.95], ['primer', 'd', 0.85]],
    [A('khokhlakova', -2.5, -3.3, pair, [0, 'talk'], [0.7, 'talk2'], [1.4, 'plead'], [2.1, 'raise', { head: 14 }], [2.6, 'rejoice'], [3.05, 'talk'], [3.3, 'offer', { armF: 70, foreF: 14, head: -8, torso: -6 }], [4.0, 'offer', { armF: 74, foreF: 12, head: -6, torso: -8 }], [4.4, 'talk2'], [4.9, 'plead'], [5.6, 'talk'], [END, 'talk2']),
      A('lise', 1.6, -3.25, { size: 1.12, y: 0.78, face: 1, still: true }, [0, 'sit', { y: -62, torso: 6, armF: 60, foreF: 60 }], [2.6, 'sit', { y: -62, torso: 6, armF: 60, foreF: 60, head: 6 }], [3.4, 'sit', { y: -62, torso: 6, armF: 90, foreF: 20, head: 14 }], [4.6, 'sit', { y: -62, torso: 10, armF: 66, foreF: 126, head: -6 }], [5.6, 'sit', { y: -62, torso: 6, armF: 64, foreF: 120, head: 4 }], [END, 'sit', { y: -62, torso: 6, armF: 64, foreF: 118, head: 6 }])],
    ['Lise is wheeled about in an invalid chair. (II.3)', 'Alyosha “used to come to teach me to read”, she says. (II.4)'], { chair: 1.7 });

  meet('meet-ra', one('RAKITIN'), null, [['ladder', 'a', 0.95], ['keyhole', 'b', 0.9], ['paper', 'c', 0.85, 'RAKITIN']],
    [A('rakitin', 0, -3.3, solo, [0, 'behind'], [1.3, 'behind', { head: 6 }], [2.0, 'lookUp', { armF: 90, foreF: 40 }], [2.8, 'folded', { head: 8 }], [3.4, 'listen', { torso: -14 }], [4.2, 'listen', { torso: -16 }], [4.9, 'folded', { head: 10 }], [5.6, 'hip', { head: 14, torso: 6 }], [END, 'hip', { head: 12, torso: 6 }])],
    ['The chapter in which he first explains himself is called “A Young Man Bent On A Career”. (II.7)', 'Ivan expects him to “become the owner of the magazine”. (II.7)']);

  meet('meet-ko', one('KOLYA'), null, [['engine', 'a', 0.95], ['cannon', 'b', 0.88], ['slate', 'c', 0.95]],
    [A('kolya', 0, -3.3, { ...solo, size: 1.22 }, [0, 'behind', { torso: 6 }], [1.4, 'behind', { torso: 6, head: 6 }], [2.1, 'folded', { torso: 8, head: 10 }], [2.9, 'folded', { torso: 8, head: 8 }], [3.5, 'point', { head: 4 }], [4.2, 'hip', { torso: 8, head: 8 }], [5.0, 'raise', { torso: 8, head: 10 }], [5.7, 'folded', { torso: 10, head: 14 }], [END, 'folded', { torso: 10, head: 12 }])],
    ['He bet two roubles that he would lie between the rails while the train went over him. (X.1)', 'He carries “a little bronze cannon” in his satchel. (X.2)', 'He will be fourteen “in a fortnight”. (X.4)']);

  meet('meet-la', two('THE PROSECUTOR', 'FETYUKOVICH', 3.4, 3.2), null, [['paper', 'a', 0.92], ['laurel', 'b', 0.92], ['scales', 'c', 0.85]],
    [A('prosecutor', -1.85, -3.3, pair, [0, 'behind', { torso: 4 }], [1.4, 'talk'], [2.2, 'behind', { torso: 6, head: 6 }], [2.9, 'folded', { torso: 6, head: 8 }], [4.2, 'folded', { torso: 4, head: 4 }], [4.8, 'heart', { torso: -4, head: 6 }], [5.5, 'heart', { torso: 2, head: 8 }], [END, 'heart', { torso: 2, head: 6 }]),
      A('fetyukovich', 1.85, -3.3, { ...pair, face: -1 }, [0, 'stand', { torso: -10 }], [1.6, 'heart', { torso: -14 }], [2.4, 'heart', { torso: -18, head: -8 }], [3.0, 'folded', { torso: -4, head: 8 }], [4.4, 'folded', { torso: -6, head: 4 }], [5.6, 'folded', { torso: -10, head: 6 }], [END, 'stand', { torso: -14, head: 6 }])],
    ['It is said that they have been “enemies from the beginning of their careers in Petersburg”. (XII.1)', 'Fetyukovich’s cases are “long remembered all over Russia”. (XII.1)']);

  /* The whole knot at once, before the first day begins. */
  const X = Object.fromEntries(ROW.map(([n, x]) => [n[0] + n[1], x])), R = [1.2, 2.3, 3.4, 4.5, 6.1, 7.4], who = (p, x, face, ...k) => A(p, x, -3.65, { size: 1.12, y: 0.7, face }, ...k);
  KT.CUES['meet-now'] = {
    set: 'standing', plain: true, length: 9.8, cam: { from: [0, 4.4, 0.96], to: [0, 4.45, 0.98], over: [0.4, 6] }, phonePan: [[0, -0.2], [1.2, 0], [2.3, 2.4], [3.4, 4.2], [5.2, 4.0], [6.1, -2.8], [6.8, -2.8], [7.8, -4.6], [8.0, -4.6], [8.8, 3.9]], amb: [1, 0.98, 0.94, 0.36], lights: SUN,
    moves: Object.fromEntries(R.map((t, i) => ['r' + i, drop(t)])),
    book: ['Rakitin explains all of this to Alyosha on the first day of the novel, and enjoys it. (II.7)'],
    cast: [
      who('alyosha', X.AL, 1, [0, 'stand'], [6.6, 'stand'], [7.6, 'lookUp'], [8.3, 'stand', { armF: 24, foreF: 64, armB: 16, foreB: 70, head: 4 }], [8.8, 'stand', { armF: 24, foreF: 64, armB: 16, foreB: 70, head: 4 }]),
      who('ivan', X.IV, 1, [0, 'behind'], [5.6, 'behind'], [6.4, 'folded', { head: 6 }], [8.8, 'folded', { head: 6 }]),
      who('katerina', X.KA, 1, [0, 'stand', { torso: 6, head: 8 }], [1.4, 'offer', { torso: 4 }], [2.4, 'heart', { torso: 6, head: 8 }], [8.8, 'heart', { torso: 6, head: 8 }]),
      who('dmitri', X.DM, 1, [0, 'stand'], [1.4, 'listen'], [2.4, 'heart', { torso: -10, head: 4 }], [3.5, 'heart', { torso: -6, head: 6 }], [4.0, 'stand', { armF: 20, foreF: 100, torso: 2 }], [4.6, 'strike', { torso: 0 }], [5.4, 'heart', { torso: -8, head: 4 }], [8.5, 'heart', { torso: -6, head: 6 }], [9.0, 'offer', { armF: 48, foreF: 34, torso: -6, head: 8 }], [9.8, 'offer', { armF: 52, foreF: 30, torso: -8, head: 8 }]),
      who('grushenkaLace', X.GR, -1, [0, 'hip'], [2.6, 'hip', { head: 10 }], [3.7, 'hip', { head: -4 }], [8.5, 'hip', { head: 8 }], [9.1, 'hip', { head: 8 }], [9.45, 'hip', { turn: 1, head: 8 }], [9.8, 'hip', { turn: 1, head: 12, torso: 5 }]),
      who('fyodor', X.FY, -1, [0, 'hip'], [2.2, 'hip'], [2.9, 'stand', { armF: 24, foreF: 96, armB: 16, foreB: 104, torso: -14, head: -2 }], [3.9, 'stand', { armF: 16, foreF: 106, armB: 24, foreB: 94, torso: -10, head: 2 }], [4.7, 'recoil'], [5.5, 'heart', { torso: 4 }], [8.5, 'heart', { torso: 4 }], [9.0, 'offer', { armF: 48, foreF: 34, torso: -6, head: 8 }], [9.8, 'offer', { armF: 52, foreF: 30, torso: -8, head: 8 }]),
    ],
  };
})();
