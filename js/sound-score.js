/* What is heard, and when.
   Steps, turns, falls, doors and changes of room are read from the cues themselves, so they follow the acting wherever it goes. The two tables hold only what the cues cannot tell: the beds, and single noises such as a bell or a letter. */
(() => {
  const KT = (window.KT ||= {}), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* The beds, "from this second on"; two at once where there are two. Indoors, unless something else is said, the wind goes on outside the wall.
     wind: snow, night, empty places. breeze: a late summer day. candle, stove, blaze: fire, by its size. far: music in the next room. "-": silence. */
  const AMB = {
    b1: 'wind', b3: 'wind', b4: 'indoors candle', b5: 'indoors candle', b6: 'breeze', b9: 'breeze', b7: 'indoors candle', b11: 'breeze; 3.8 breeze candle', b10: 'indoors candle; 26.8 rain', b12: 'breeze; 3 breeze stove', b13: 'breeze',
    d1p: 'breeze; 14 indoors; 35.6 breeze', d1q: 'breeze; 7.2 wind; 14.2 breeze; 16.6 candle; 35 indoors; 38.8 indoors clock; 46.4 breeze', d1d: 'indoors; 11 breeze', d1e: 'breeze; 36.6 indoors; 57.2 breeze', d1k: 'breeze; 14.6 indoors; 27.8 breeze; 57.6 wind; 64 breeze', d1l: 'breeze; 12.4 breeze embers; 46 breeze', d1m: 'wind; 14.4 indoors candle; 23 breeze', d1n: 'breeze', d1i: 'indoors; 5.4 indoors candle', d1j: 'wind',
    d2a: 'breeze; 9.6 indoors', d2c: 'breeze', d2d: 'indoors candle', d2e: 'breeze', d2f: 'indoors; 17 stove; 19.4 stove candle; 41.2 indoors', d2h: 'breeze', d2i: 'indoors; 10.8 breeze; 30.4 indoors', d2p: 'indoors; 7 breeze', d2q: 'indoors; 2.6 wind; 18.4 breeze; 37.6 indoors',
    d2qb: 'blaze; 27.4 -; 37.2 blaze; 48.2 indoors', d2qc: 'wind; 36 indoors; 41.7 -; 44 wind; 47.4 indoors', d2qd: 'indoors; 21.2 breeze; 40.8 -; 44.6 wind; 51.2 indoors', d2qe: 'wind; 21.2 -; 43.2 wind; 51.2 indoors', d2qf: 'indoors; 28.4 -; 31 indoors; 46.6 -; 49 indoors',
    d2r: 'wind', d2s: 'breeze; 13 wind; 41.4 indoors', d2t: 'indoors; 6 breeze; 21 wind', x4: 'breeze embers', d2u: 'indoors; 2.4 indoors candle; 19 blaze; 27.4 indoors candle', d2v: 'wind', d2w: 'wind', d2x: 'wind; 21.6 wind far; 27.4 wind; 33.2 wind far; 39.6 wind',
    d2j: 'indoors candle; 18 indoors; 34.6 breeze', d2k: 'breeze; 23.6 indoors', d2y: 'indoors candle',
    x1: 'breeze; 13.8 breeze candle; 24.6 breeze', x6: 'indoors; 13.8 wind; 16.6 breeze; 29.6 wind; 44.6 indoors; 51.4 wind; 56.6 breeze', x7: 'breeze; 36.2 wind; 49.8 breeze', x2: 'indoors candle; 4.4 indoors; 6.9 breeze', x3: 'indoors candle; 30.4 indoors', x8: 'breeze; 9 indoors; 57.8 wind; 62.4 breeze',
    z1: 'breeze candle; 4.4 candle; 28.6 indoors; 41.6 breeze candle', z2: 'press; 18.3 -; 23 breeze; 47 wind; 57.6 breeze candle', z3: 'breeze candle; 10.6 candle; 15.2 indoors; 28.2 wind; 45.6 breeze candle', z4: 'breeze candle; 7 breeze; 27.6 wind; 40.4 breeze; 54.4 wind; 60.4 breeze', z5: 'indoors candle; 24.6 indoors; 40.6 wind; 53.4 breeze candle',
    z7: 'wind; 17 breeze; 23.2 wind; 29.4 breeze; 43.2 breeze candle; 51.2 breeze', z6: 'blaze; 16.6 indoors; 19 indoors candle; 31 -; 33.8 wind; 53.6 breeze candle', d2l: 'indoors candle',
    d3a: 'breeze', d3c: 'breeze; 6 indoors candle; 30 breeze', d3d: 'breeze', d3e: 'breeze; 9.7 indoors; 16.6 indoors candle', x5: 'breeze; 8 blaze', d3f: 'indoors candle; 10.8 breeze', d3g: 'indoors candle; 26.6 wind',
    d3h: 'stove candle; 11.8 -', // "not the slightest breath of wind" (VIII.4)
    d3i: 'breeze', d3j: 'indoors candle', d3k: 'stove candle; 19.2 indoors candle; 46 breeze', d3l: 'harness wind; 37.6 wind', d3n: 'indoors candle; 11.2 -; 42 indoors candle', d3m: 'indoors candle; 9.4 breeze',
    m1: 'indoors candle; 61.2 candle far', m2: 'candle zither; 22.6 wind far; 38.4 candle far; 56.6 candle zither; 70.6 candle; 84.4 candle far', m3: 'indoors; 10.8 wind; 36.8 indoors candle; 72.8 harness wind', m4: 'indoors; 8.2 indoors candle', m5: 'train', m6: 'indoors candle; 40 indoors', m7: 'indoors; 26.8 breeze; 36.2 indoors; 47 rain; 55.6 indoors', m8: 'indoors; 41.4 wind; 54.8 indoors', m9: 'indoors; 21.8 wind; 36.4 harness wind; 40.6 wind',
    g1: 'rain; 17.8 rain candle; 26 indoors', g2: 'indoors; 18.4 train; 20.6 wind', g3: 'breeze; 9.4 indoors', g4: 'wind; 10.8 indoors candle; 55 wind', g5: 'indoors candle',
    n1: 'indoors; 20.2 wind; 51.6 breeze; 77 wind', n2: 'indoors candle', n2b: 'wind; 48.6 indoors candle; 65.6 wind', n4: 'indoors; 14.6 blaze; 18 indoors; 21.6 indoors candle; 31 indoors', n5: 'wind; 6 indoors', n6: 'indoors candle; 41 wind', n7: 'wind; 10 indoors candle', n7b: 'indoors candle', n8: 'wind; 32.6 indoors candle; 46.4 wind', n9: 'indoors candle; 43.2 wind', n10: 'indoors candle; 84 wind candle', n10b: 'indoors candle; 57.4 indoors',
    t2: 'indoors; 36.8 breeze; 58.4 indoors', t2b: 'indoors; 17 wind; 31.6 indoors', t5: 'indoors candle; 25.8 harness wind; 44.4 indoors candle; 84.2 breeze; 94.8 indoors candle; 105.4 breeze; 122.4 indoors candle', t6: 'indoors candle; 31 candle clock; 54 indoors candle; 62.4 -; 70 indoors candle; 77.8 -; 89.4 indoors candle',
    e1: 'indoors candle; 20.8 breeze; 28.6 indoors', e2: 'indoors; 14 wind; 32.2 indoors', e3: 'indoors; 96 breeze', e3b: 'breeze; 14.2 indoors candle; 42.8 breeze; 60.4 candle; 78.4 breeze', e3c: 'breeze; 32.4 indoors candle; 48 breeze', e4: 'breeze',
    f2: 'harness breeze; 9.2 breeze; 13.9 harness breeze; 19.7 breeze; 37.6 indoors candle', f3: 'indoors candle; 10.2 indoors; 25.8 press; 43.4 indoors; 64.8 press; 71.6 indoors', f4: 'wind; 33.4 -', f5: 'indoors candle; 17 indoors; 26.4 indoors candle; 42.2 indoors; 48.4 indoors candle; 67.4 wind',
  };

  /* Single noises: name@strength, then the seconds. "blow" is a clap on the arm that comes down nearest to that second. */
  const HIT = {
    b1: 'blow@.35 6.7', b2: 'crisp@.6 10.4', b4: 'bell@.6 4.7', b6: 'blow 1.95 2.6; blow@.8 6.6; slide@.6 7.8; blow@.35 12.2', b7: 'slide@.4 9.6; slide@.5 17.1', b10: 'crisp@.5 9.4 10.2; thunder 36.6', b14: 'tap@.4 4.5 4.9 5.3 5.7; tap@.6 6.9; knock 12.8 13.3 13.75 13.95 14.15',
    d1a: 'bell@.6 0.2', d1p: 'step@.3 15.92 16.24 16.57 16.9 17.23 17.56 17.89 18.22 18.54 18.87 19.2 19.53 19.86 20.19; tap@.4 21.8; step@.2 33.09 33.29 33.49 33.69 33.89 34.09 34.29 34.49', d1q: 'stir@.9 22.9 24.3 25.7', d1c: 'step@1.1 0.6 1.2', d1d: 'blow 9.45 9.95 10.45; blow@.9 16.85; fall@.7 17.2', d1e: 'blow 24.1; fall@.9 37.05', d1n: 'blow 8.65', d1h: 'blow 4.28; glass 6.4; clap@.5 11.22 11.72 12.22', d1i: 'fold@.5 17.95',
    d2b: 'clink@.6 16.55 23.8', d2c: 'tap@.6 3.45; tap@.4 4.45; clap@.5 5.35; tap@.7 6.65; tap@.5 6.85; clap@.45 8.45; clap@.5 9.45; tap@.5 9.55; clap@.5 15.3; tap@.6 16.25', d2d: 'crisp@.7 21.5', d2e: 'crisp@.6 5.35; crisp 13.8; crisp@.9 14.05; tap@.5 14.4; step 15.71 16.13 16.55 16.97; crisp@.5 23.1', d2h: 'tap@.7 1.8 24.6', d2i: 'clink@.5 7.1',
    d2qb: 'knock@.55 1 1.9 2.8', d2qc: 'clap@.5 32.5', d2qd: 'stir@.6 21.4 24.5 27.6; bend@.5 31; clap@1.2 40.9', d2qe: 'haul@.4 .9 2.2 3.5; bend@.6 5.6 6; blow@.5 10.7; blow@.55 11.9 12.9; blow@.62 13.7 14.38; blow@.7 14.96 15.46; blow@.95 26.4 29.2; blow@1.05 31.6; bend@.6 45 46.05; blow@.6 47.2; bend@.7 48.5 49.9', d2qf: 'tap@.3 22.8; stir 37.8; stir@.85 39.6; stir@.7 41.5; stir@.6 43.4',
    d2r: 'flap@.6 5.3', d2s: 'tap@.5 2.56; tap@.3 14.9 17.3; tap@.35 15.3 16.9; tap@.4 15.7 16.1 16.5', d2t: 'bend@.7 20.9', x4: 'bell@.5 5.4 6.9 8.4; tap@.7 9.8; stir@.6 12.9 17.6', d2u: 'clap@.5 7.26', d2v: 'fall 32.05; fall@1.1 32.5; tap@.6 35.5', d2k: 'knock@.6 12 12.45; knock@.7 12.9 13.1 13.3',
    x1: 'bell@.45 10.4 11.9', x6: 'bell@.4 0.5; tap@.8 9.6; thunder@.9 29.98; thunder@.7 31.32; fall@.8 32.85; crisp@1.1 37; stir@.6 45.2 49.6', x2: 'clap 1.3 2.2; shot 21.2; slide@.5 25.1; tap@.5 25.6', x3: 'blow@.9 12.2; clink@.5 12.3; clap@.7 15.48; crisp@.7 32.4; clink@.5 34.3', x8: 'stir@.4 0.6 2.4; clap@.8 24.28 25.58; fold@.7 28.1',
    z1: 'bend@.6 15 16; flap@.9 29.4; crisp@.5 47 48.4 49.8 51.2', z2: 'fall@.8 18.15', z3: 'bell@.35 4.4; bell@.3 7.2; bell@.25 47.8', z4: 'tap@.4 33.2; bend@.6 36', z5: 'bend@.5 13.6 45 49.6; clink@.6 26.4; fold@.5 57; clink@.5 58.4', z7: 'flap@.5 34.45 38.25; tap 61.95; tap@.5 62.35', z6: 'tap@.35 21.4; thunder@.3 38.2; bell@.4 56.2', d2l: 'bell 22.8; bell@.7 26.6',
    d3a: 'bend@.5 13.7', d3c: 'bell@.6 0.3; bell@.7 37.1', d3e: 'tap@.4 16.45; clink@.5 24.1; clink@.35 28.85; crisp@.7 36.65; glass 48.5', x5: 'crisp@.5 4; fall@.7 9; crisp@.9 23.05', d3f: 'crisp@.6 2; bend@.5 32.8', d3g: 'slide@.5 13.6 14.2 14.8; blow 22.95', d3h: 'clap@.6 0.4; tap@.5 9.55; knock@.8 39 39.6 40.05 40.3 40.55', d3i: 'blow@1.1 17.4',
    d3k: 'clap@.6 0.25; fold@.5 29.05; clink@.45 50.6', d3l: 'blow@.6 1.65 8.5 23; clap@.5 35.16 35.88 36.6; crisp@.6 47; crisp@.5 52.5', d3n: 'stir@.5 11.4 14; crisp@.3 43.6',
    m1: 'clink@.4 20.3 22.3 24.1; step@1.1 28.3; blow@.45 38.6; crisp@.5 47; flap@.8 70.65; tap@.6 76', m2: 'clink@.5 59.3; clap@.5 64.3 64.7 65.1', m3: 'sleeve@.5 40.2 40.9; crisp@.5 55.1 66.8', m4: 'step 17.4', m6: 'knock@.6 40 40.6 41 41.25 41.5; blow@.8 43.32 44.02; clap@.8 82.3; fold@.7 88', m7: 'clap@.5 12; blow@.9 18.85; clap@.35 23.3; crisp@.8 31 31.85; crisp 31.5; clink@.4 58.8 61.7', m8: 'crisp@.5 62.4 63.2', m9: 'crisp@.5 0.6; crisp@.35 2.2',
    g2: 'bell@.6 28.2 31; tap@.8 29.2; slide@.6 31.7', g4: 'knock@.8 11.8; blow 32.62; blow@.8 33.12; blow@1.1 36.5', g5: 'bend@.6 20.4; clink@.5 29.9; clap@.8 36.8; clap@.7 37.3',
    n1: 'tap@.5 6.32 75.35; tap@.6 13.15; blow@.4 73.6', n2: 'tap@.6 33.55 55.2; shot@.5 58.2', n2b: 'step 35.04 35.52 36; fold@.8 74.15; fold@.6 81.75', n3: 'tap@.6 11.6 13.75; step@1.1 14 14.5 15; crisp 63; crisp@.8 67.2', n4: 'stir@.8 22.6 27.8; flap 72.4; tap@.7 73.1', n5: 'handbell@.35 2.5; knock@.5 41.9 42.82 43.74 44.66 45.58 46.5 47.42 48.34', n6: 'crisp 56.9 57.4',
    n7: 'knock 11.3 11.7; blow@.9 30.62; blow@.6 47; tap 50.85; crisp@.8 58.3 60.4', n7b: 'tap@.6 5.3; crisp@.6 7.4; knock@.35 27.2 27.5 28; bend@.6 28.5; blow 39.2 40.05; blow@.9 40.75 62.75; crisp@.9 45.8', n8: 'tap 8.85; knock 17.7 18.2 18.7; handbell@.4 60.3', n9: 'flap@.7 9.6', n10: 'fold@.5 38.2; clap@.5 60.9; glass@.9 81.86; knock 85 85.4 85.8 86.8 87.2 87.6 88.6 89 89.4; knock@.3 92 92.4 94 94.4', n10b: 'fold@.5 31.2; blow@.5 47.1; slide@.5 61.2; slide@.4 72.4',
    t1: 'stir@.7 0.3 11.5 15 27.6 39 41.6 72.6 75.4 87.2 90.6', t1b: 'stir@.5 30.8; stir@.9 39.6 68.2 85; stir@.8 42.2; stir@.6 50.4 87.6 100.6; stir 66.9', t2: 'stir@.5 9.2; stir@.7 23', t2b: 'stir@.9 41.8 82.6; stir@.6 94.6 101.8', t3: 'stir@.7 59.4; stir@.9 63.8; stir 97.2 99 101.5 104; handbell@.6 97.6 99.1', t4: 'stir@.7 0.3 3 9 44 82.8 86 90 95 106; handbell@.65 0.1 97.2 98.9; crisp@.5 22.4 29.3; crisp@.6 39.4',
    t5: 'stir@.7 49.8; stir@.5 58.8; stir@1.1 95; stir 96.3 97.8 99.2; stir@.8 100.6 122.6 124.4 126.4 128.2; handbell 95.2 96.8 98.4 100; crisp 66.9', t6: 'stir@.7 2.6 10.8; stir@.5 39.6 43 47; stir@.8 70.2 92; stir 89.6; handbell@.7 6.2 55.5; handbell@.9 54.1; fold@.6 29.6',
    e1: 'bend@.5 12.05; bell@.35 34.4', e2: 'crisp@.5 19.8', e3: 'bell@.5 100.9 101.94 102.98 104.02 105.06', e3b: 'bell@.6 44.6 46.16 47.72 49.28 50.84 52.4; bell@.35 53.96 55.52 57.08 58.64; tap@.7 38.9 82.8; tap@.5 61.8; tap@.6 63; flap@.8 76.3; tap@.4 86.2 86.9 87.6 88.3', e3c: 'sleeve@.6 8.6; tap@.6 13.75', e4: 'stir@.8 56.2 71.8 74',
    f1: 'bend@.25 0.6 1.8 3 4.2 5.4; tap@.4 52.6; bell@.35 75.8', f2: 'blow@.5 14.1; bell@.45 17.2; bell@.55 19; bell@.6 20.8; fold@.5 66.9', f3: 'crisp@.5 22.5 74.4; crisp@.4 75.4', f4: 'tap@.4 14.6; tap@.35 15.6 16.1 16.6 17.1 17.6 18.1 18.6 19.1 19.6 20.1 20.6 21.1 21.6', f5: 'tap@.3 4.05; bend@.8 8.45 9.15 9.75; crisp@.4 26.2 33.6; tap@.4 38',
  };

  /* ---------- read from the cues ---------- */
  const DOOR = /door|gate$|leaf[AB]|^leaf[LR]|case[LR]$|pane|sash|shut|cover$|roomD$/, DRAPE = /cur[LR]$|port[LR]$|^cdrape|^vheav/, AIR = /sky|dawn|morning|day$|glow|sun|moon|light|night|dark|void|black|fog|mist|smoke|star|ray|beam|cloud|breath|floor|ember|flame|glory|bits/;
  const SHEETS = /^(notes|letter|paper|envelope|form|wire|issue|open|cards?|packB?|own|note|sheet|sheetsB|gospel|bigBook|volume|accounts|pamphlet|packet|steno|parcel|roll|fold)$/;
  const LEGS = ['walkA', 'walkB', 'stride', 'strideB'], of = (o, k) => o[k] || 0;

  function read(id) { // everything one hears in a scene: [second, name, strength, side]
    const c = KT.CUES[id], out = [], own = [], blows = []; if (!c) return out;
    const place = (t, x, z) => { const [cx, zoom] = sight(c, t), W = 7.4 / zoom * (1 - z * 0.03); return [clamp(1 + z * 0.045, 0.35, 1.08) * clamp(1 - (Math.abs(x - cx) - W) / 2.5, 0, 1), clamp((x - cx) / W, -1, 1) * 0.7]; }; // fainter in the depth, and past the edge of what is seen
    const add = (t, name, v, x = 0, z = 0) => { const [k, side] = place(t, x, z); if (t > 0.05 && t < c.length - 0.05 && k * v > 0.04) out.push([t, name, v * k, side]); };
    for (const a of c.cast) if (!a.pin && !/^insect/.test(a.who)) figure(a, c, add, blows); // an insect makes no noise
    for (const [a, b, who, part] of c.touch || []) if (b - a < 0.45 && part !== 'lips') { const f = c.cast.find(q => q.who === who); if (f) blows.push([(a + b) / 2, f.x || 0, f.z || 0]); }
    scenery(c, add);
    const hits = HIT[id] || [], M = match(hits.filter(h => h[1] === 'blow').map(h => h[0]), blows.sort((p, q) => p[0] - q[0]));
    let n = 0; for (const [t, name, v] of hits) if (name !== 'blow') own.push([t, name, v, 0]); else { const b = M[n++], [k, side] = b ? place(...b) : [1, 0]; own.push([b ? b[0] : t, 'clap', v * k, side]); }
    const covers = { fall: /fall|fold|sleeve/, clap: /clap|sleeve/, tap: /tap|sleeve/, crisp: /crisp|sleeve/, step: /step/, flap: /flap/, bend: /bend/, slide: /slide/, fold: /fold|sleeve/, sleeve: /sleeve/ };
    return thin(out.sort((p, q) => p[0] - q[0])).filter(e => !own.some(h => Math.abs(h[0] - e[0]) < 0.3 && covers[h[1]]?.test(e[1]))).concat(own).sort((p, q) => p[0] - q[0]);
  }
  function sight(c, t) { // where the audience is looking: [x, zoom]
    const m = c.cam; if (!m) return [0, 1]; const p = m.path || [[m.over[0], ...m.from], [m.over[1], ...m.to]]; let i = 1; while (i < p.length - 1 && p[i][0] < t) i++;
    const a = p[i - 1], b = p[i] || a, k = b[0] > a[0] ? clamp((t - a[0]) / (b[0] - a[0]), 0, 1) : 1; return [a[1] + (b[1] - a[1]) * k, Math.max(0.8, a[3] + (b[3] - a[3]) * k || 1)];
  }
  function match(T, B) { // the written seconds and the arms that come down, paired in order; at most a second apart
    const n = T.length, m = B.length, C = Array.from({ length: n + 1 }, () => new Float64Array(m + 1)), W = Array.from({ length: n + 1 }, () => []);
    for (let i = 1; i <= n; i++) { C[i][0] = i * 1.5; for (let j = 1; j <= m; j++) { const d = Math.abs(T[i - 1] - B[j - 1][0]), o = [C[i - 1][j] + 1.5, C[i][j - 1], d < 1 ? C[i - 1][j - 1] + d : 1e9], k = o.indexOf(Math.min(...o)); C[i][j] = o[k]; W[i][j] = k; } }
    const out = []; for (let i = n, j = m; i > 0;) { const k = j ? W[i][j] : 0; if (k === 1) { j--; continue; } out[--i] = k === 2 ? B[--j] : null; } return out;
  }

  function figure(a, c, add, blows) {
    const s = a.size, face = a.face || 1, legs = p => LEGS.find(k => p.thF === KT.POSE[k].thF && p.thB === KT.POSE[k].thB), on = a.on || [0, 1e6];
    const seen = (t, p) => { for (let i = 0; i < on.length; i += 2) if (t >= on[i] && t <= on[i + 1]) return p.y > -1500 && (a.y || 0) + of(p, 'y') / 100 * s < 8.5; return false; };
    const P = a.play, heavy = clamp(Math.pow(s / 1.15, 1.6), 0.4, 1.25); let last = -9;
    for (let i = 1; i < P.length; i++) {
      const [t0, p] = P[i - 1], [t1, q] = P[i], D = t1 - t0; if (D < 0.045 || a.carry || !seen(t1, q) || !seen(t0, p)) continue;
      const x = (a.x || 0) + of(q, 'x') / 100 * s * face, z = (a.z || 0) + of(q, 'z'), mid = (t0 + t1) / 2, L = legs(q), K = legs(p);
      if (D <= 0.42) for (const h of 'FB') if (of(p, 'arm' + h) >= 115 && of(q, 'arm' + h) >= 30 && of(q, 'arm' + h) <= 112 && of(p, 'arm' + h) - of(q, 'arm' + h) + 0.6 * (of(p, 'fore' + h) - of(q, 'fore' + h)) > 75) blows.push([t1, x, z]);
      if (D <= 0.6 && (L || K) && L !== K && !a.ride?.match(/coach|cart|sleigh|horse/)) add(t1, 'step', ((L || K).startsWith('stride') ? 0.95 : 0.72) * heavy, x, z);
      const dy = of(q, 'y') - of(p, 'y'), dt = of(q, 'torso') - of(p, 'torso') + of(q, 'lean') - of(p, 'lean');
      if ((q.turn || p.turn || 1) !== (p.turn || 1) && D < 0.7) { add(mid - 0.14, 'turn', 0.75 * heavy * clamp(1.15 - D, 0.5, 1), x, z); last = mid; }
      if (D <= 0.6 && (L || K)) { if (Math.abs(dt) >= 60) add(mid - 0.3, 'fold', 0.5 * heavy, x, z); continue; } // up and down a step one only walks
      if (Math.abs(dy) > 400) { add(mid - 0.3, 'slide', 0.5, x, z); continue; }
      if (D < 0.95 && of(q, 'y') > -180 && (of(q, 'y') < -135 && dy < -45 || D < 0.6 && dy < -140 || D < 0.45 && dy < -80 && dt < -34)) { add(t0 + D * 0.85 - 0.18, 'fall', 0.85 * heavy, x, z); last = t1; }
      else if (Math.abs(dy) >= 38 || Math.abs(dt) >= 34) { add(Math.max(t0, mid - 0.3), 'fold', clamp(0.35 + (Math.abs(dy) / 100 + Math.abs(dt) / 90) * 0.35, 0.4, 0.95) * clamp(1.2 - D * 0.22, 0.35, 1) * heavy, x, z); last = mid; }
      else if (D < 1.6 && t0 - last > 1.1) { let m = Math.abs(dt) * 1.5; for (const j of ['armF', 'foreF', 'armB', 'foreB']) m += Math.abs(of(q, j) - of(p, j)); if (m / Math.max(0.35, D) > 95) { add(Math.max(t0, mid - 0.2), 'sleeve', clamp(m / 230, 0.3, 0.9) * clamp(1.25 - D * 0.5, 0.45, 1) * heavy, x, z); last = mid; } }
    }
    for (const k in a.when || {}) if (SHEETS.test(k)) for (const t of a.when[k]) { const q = (P.find(e => e[0] >= t) || P[P.length - 1])[1]; if (seen(t, q)) add(t - 0.12, 'crisp', 0.6, (a.x || 0) + of(q, 'x') / 100 * s * face, (a.z || 0) + of(q, 'z')); }
  }

  function scenery(c, add) {
    const fly = [];
    for (const id in c.moves || {}) {
      const K = c.moves[id];
      for (let i = 1; i < K.length; i++) {
        const [t0, a] = K[i - 1], [t1, b] = K[i], D = t1 - t0; if (D < 0.045) continue;
        const w0 = a.w ?? 1, w1 = b.w ?? 1, dy = of(b, 'y') - of(a, 'y'), far = Math.hypot(of(b, 'x') - of(a, 'x'), dy);
        if (Math.abs(of(a, 'x')) < 15 && Math.abs(of(a, 'y')) < 15 && Math.abs(w1 - w0) > 0.1) {
          if (DRAPE.test(id)) add(t0, 'slide', 0.55, of(b, 'x'), -3);
          else if (w0 * w1 < 0 && !/shut/.test(id)) add((t0 + t1) / 2 - 0.14, 'turn', 0.5, 0, -2);
          else if (DOOR.test(id)) {
            const k = clamp(Math.abs(w1 - w0) / 0.8, 0.35, 1), fast = D < 0.2;
            if (Math.abs(w1) < Math.abs(w0)) { add(t0, 'bend', k * (fast ? 1 : 0.8), 0, -1.5); if (fast) add(t0, 'clap', 0.55, 0, -1.5); }
            else { if (D > 0.55) add(t0, 'bend', 0.4 * k, 0, -1.5); add(t1 - 0.135, 'flap', w1 > 0.9 ? 0.9 * k * (fast ? 1.25 : 1) : 0.35, 0, -1.5); }
          }
        }
        if (far > 1.6 && D > 0.3 && D < 3.6 && !(AIR.test(id) && far < 11) && Math.abs(of(b, 'x')) < 40) fly.push([t0, t1, id, (of(a, 'x') + of(b, 'x')) / 2, dy, b]);
      }
    }
    fly.sort((p, q) => p[0] - q[0]);
    for (let i = 0, j; i < fly.length; i = j) {
      const [t0, t1] = fly[i]; j = i; while (j < fly.length && fly[j][0] - t0 < 0.45) j++; const G = fly.slice(i, j), solid = G.filter(g => !AIR.test(g[2]));
      if (G.length >= 4) add(t0 + (t1 - t0 > 1.9 ? 0.2 : 0), 'haul', clamp(0.6 + G.length * 0.03, 0.7, 1)); // a whole room
      else if (solid.length) { add(t0, 'slide', 0.45 + 0.1 * solid.length, clamp(solid[0][3], -6, 6), -1); for (const g of solid) if (g[4] < -1.5 && Math.abs(of(g[5], 'y')) < 0.5 && g[1] - g[0] < 2) add(g[1], 'tap', 0.6, clamp(g[3], -6, 6), -1); }
    }
  }

  /* Many at once: feet that fall together are one sound, and a full house makes no more noise than two or three people. */
  const ROOM = { step: 1.2, turn: 1.1, fold: 1.4, sleeve: 0.5, crisp: 0.6, fall: 2.2, slide: 0.7, tap: 0.8 }, GAP = { step: 0.09, sleeve: 0.5, turn: 0.1, fold: 0.12, fall: 0.12 }, PAIR = { step: 0.035, bend: 0.16, flap: 0.12, crisp: 0.4, turn: 0.05, slide: 0.25, haul: 1, clap: 0.1, fold: 0.06, fall: 0.06, tap: 0.05 };
  function thin(list) {
    const E = {}, T = {}, last = {}, out = [];
    for (const e of list) {
      const [t, n, v] = e, l = last[n], d = l ? t - l[0] : 99; if (d < (PAIR[n] || 0)) { l[2] = Math.min(1.25, Math.hypot(l[2], v * 0.6)); l[3] = (l[3] + e[3]) / 2; continue; }
      if (d < (GAP[n] || 0)) continue;
      if (ROOM[n]) { const w = (E[n] || 0) * Math.exp(-(t - (T[n] ?? -9)) / 0.34), room = ROOM[n] ** 2 - w; T[n] = t; E[n] = w; if (room <= 0.02) continue; e[2] = Math.min(v, Math.sqrt(room)); if (e[2] < v * 0.3) continue; E[n] = w + e[2] ** 2; }
      out.push(e); last[n] = e;
    }
    return out;
  }

  /* ---------- the tables, unpacked ---------- */
  for (const id in HIT) HIT[id] = HIT[id].split(';').flatMap(s => { const [head, ...T] = s.trim().split(' '), [name, v] = head.split('@'); return T.map(t => [+t, name, +(v || 1)]); }).sort((a, b) => a[0] - b[0]);
  for (const id in AMB) AMB[id] = AMB[id].split(';').map(s => { const m = /^([\d.]+ )?(.*)$/.exec(s.trim()); return [+(m[1] || 0), m[2] === '-' ? '' : m[2]]; });
  const bedAt = (id, t) => { if (!id || id.startsWith('meet-')) return ''; let b = 'indoors'; for (const [at, names] of AMB[id] || []) if (t >= at) b = names; return b; }; // an introduction has none
  const known = new Map(), events = id => { if (!known.has(id)) known.set(id, read(id)); return known.get(id); };
  KT.Score = { AMB, HIT, bedAt, events };
})();
