/* What is heard, and when.
   Walks, falls, doors and changes of room are read from the cues themselves, so they follow the acting wherever it goes. The two tables hold only what the cues cannot tell: the beds, and single noises such as a blow or a letter.
   It is a quiet theatre: one soft rustle for a whole walk instead of a click for every step, and room round every noise (see calm, at the end). */
(() => {
  const KT = (window.KT ||= {}), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* The beds, "from this second on"; two at once where there are two. Indoors, unless something else is said, the wind goes on outside the wall.
     wind: snow, night, empty places. breeze: a late summer day. candle, embers, stove, blaze: fire, by its size. rain. "-": silence. */
  const AMB = {
    b1: 'wind', b3: 'wind', b4: 'indoors candle', b5: 'indoors candle', b6: 'breeze', b9: 'breeze', b7: 'indoors candle', b11: 'breeze; 3.8 breeze candle', b10: 'indoors candle; 26.8 rain', b12: 'breeze; 3 breeze stove', b13: 'breeze',
    d1p: 'breeze; 14 indoors; 35.6 breeze', d1q: 'breeze; 7.2 wind; 14.2 breeze; 16.6 indoors candle; 35 indoors; 46.4 breeze', d1d: 'indoors; 11 breeze', d1e: 'breeze; 36.6 indoors; 57.2 breeze', d1k: 'breeze; 14.6 indoors; 27.8 breeze; 57.6 wind; 64 breeze', d1l: 'breeze; 12.4 breeze embers; 46 breeze', d1m: 'wind; 14.4 indoors candle; 23 breeze', d1n: 'breeze', d1i: 'indoors; 5.4 indoors candle', d1j: 'wind',
    d2a: 'breeze; 9.6 indoors', d2c: 'breeze', d2d: 'indoors candle', d2e: 'breeze', d2f: 'indoors; 17 indoors stove; 41.2 indoors', d2h: 'breeze', d2i: 'indoors; 10.8 breeze; 30.4 indoors', d2p: 'indoors; 7 breeze', d2q: 'indoors; 2.6 wind; 18.4 breeze; 37.6 indoors',
    d2qb: 'blaze; 27.4 -; 37.2 blaze; 48.2 indoors', d2qc: 'wind; 36 indoors; 41.7 -; 44 wind; 47.4 indoors', d2qd: 'indoors; 21.2 breeze; 40.8 -; 44.6 wind; 51.2 indoors', d2qe: 'wind; 21.2 -; 43.2 wind; 51.2 indoors', d2qf: 'indoors; 28.4 -; 31 indoors; 46.6 -; 49 indoors',
    d2r: 'wind', d2s: 'breeze; 13 wind; 41.4 indoors', d2t: 'indoors; 6 breeze; 21 wind', x4: 'breeze embers', d2u: 'indoors; 2.4 indoors candle; 19 blaze; 27.4 indoors candle', d2v: 'wind', d2w: 'wind', d2x: 'wind',
    d2j: 'indoors candle; 18 indoors; 34.6 breeze', d2k: 'breeze; 23.6 indoors', d2y: 'indoors candle',
    x1: 'breeze; 13.8 breeze candle; 24.6 breeze', x6: 'indoors; 13.8 wind; 16.6 breeze; 29.6 wind; 44.6 indoors; 51.4 wind; 56.6 breeze', x7: 'breeze; 36.2 wind; 49.8 breeze', x2: 'indoors candle; 4.4 indoors; 6.9 breeze', x3: 'indoors candle; 30.4 indoors', x8: 'breeze; 9 indoors; 57.8 wind; 62.4 breeze',
    z1: 'breeze candle; 4.4 indoors candle; 28.6 indoors; 41.6 breeze candle', z2: 'indoors; 18.3 -; 23 breeze; 47 wind; 57.6 breeze candle', z3: 'breeze candle; 10.6 indoors candle; 15.2 indoors; 28.2 wind; 45.6 breeze candle', z4: 'breeze candle; 7 breeze; 27.6 wind; 40.4 breeze; 54.4 wind; 60.4 breeze', z5: 'indoors candle; 24.6 indoors; 40.6 wind; 53.4 breeze candle',
    z7: 'wind; 17 breeze; 23.2 wind; 29.4 breeze; 43.2 breeze candle; 51.2 breeze', z6: 'blaze; 16.6 indoors; 19 indoors candle; 31 -; 33.8 wind; 53.6 breeze candle', d2l: 'indoors candle',
    d3a: 'breeze', d3c: 'breeze; 6 indoors candle; 30 breeze', d3d: 'breeze', d3e: 'breeze; 9.7 indoors; 16.6 indoors candle', x5: 'breeze; 8 blaze', d3f: 'indoors candle; 10.8 breeze', d3g: 'indoors candle; 26.6 wind',
    d3h: 'indoors stove; 11.8 -', // "not the slightest breath of wind" (VIII.4)
    d3i: 'breeze', d3j: 'indoors candle', d3k: 'indoors stove; 19.2 indoors candle; 46 breeze', d3l: 'wind', d3n: 'indoors candle; 11.2 -; 42 indoors candle', d3m: 'indoors candle; 9.4 breeze',
    m1: 'indoors candle', m2: 'indoors candle; 22.6 wind; 38.4 indoors candle', m3: 'indoors; 10.8 wind; 36.8 indoors candle; 72.8 wind', m4: 'indoors; 8.2 indoors candle', m6: 'indoors candle; 40 indoors', m7: 'indoors; 26.8 breeze; 36.2 indoors; 47 rain; 55.6 indoors', m8: 'indoors; 41.4 wind; 54.8 indoors', m9: 'indoors; 21.8 wind',
    g1: 'rain; 26 indoors', g2: 'indoors; 18.4 wind', g3: 'breeze; 9.4 indoors', g4: 'wind; 10.8 indoors candle; 55 wind', g5: 'indoors candle',
    n1: 'indoors; 20.2 wind; 51.6 breeze; 77 wind', n2: 'indoors candle', n2b: 'wind; 48.6 indoors candle; 65.6 wind', n4: 'indoors; 14.6 blaze; 18 indoors; 21.6 indoors candle; 31 indoors', n5: 'wind; 6 indoors', n6: 'indoors candle; 41 wind', n7: 'wind; 10 indoors candle', n7b: 'indoors candle', n8: 'wind; 32.6 indoors candle; 46.4 wind', n9: 'indoors candle; 43.2 wind', n10: 'indoors candle; 84 wind candle', n10b: 'indoors candle; 57.4 indoors',
    t2: 'indoors; 36.8 breeze; 58.4 indoors', t2b: 'indoors; 17 wind; 31.6 indoors', t5: 'indoors candle; 25.8 wind; 44.4 indoors candle; 84.2 breeze; 94.8 indoors candle; 105.4 breeze; 122.4 indoors candle', t6: 'indoors candle; 62.4 -; 70 indoors candle; 77.8 -; 89.4 indoors candle',
    e1: 'indoors candle; 20.8 breeze; 28.6 indoors', e2: 'indoors; 14 wind; 32.2 indoors', e3: 'indoors; 96 breeze', e3b: 'breeze; 14.2 indoors candle; 42.8 breeze; 60.4 indoors candle; 78.4 breeze', e3c: 'breeze; 32.4 indoors candle; 48 breeze', e4: 'breeze',
    f2: 'breeze; 37.6 indoors candle', f3: 'indoors candle; 10.2 indoors', f4: 'wind; 33.4 -', f5: 'indoors candle; 17 indoors; 26.4 indoors candle; 42.2 indoors; 48.4 indoors candle; 67.4 wind',
  };

  /* Single noises: name@strength, then the seconds. "blow" falls with the arm that comes down nearest to that second; "hit" is the same noise exactly on it. */
  const HIT = {
    b2: 'page@.7 10.4', b6: 'blow 1.95 2.6; blow@.8 6.6; rustle@.9 7.8', b7: 'slide@.6 9.6', b10: 'page@.5 9.4; thunder 36.6', b14: 'tap@.6 4.5 6.9; knock 12.8 13.3 13.75 13.95 14.15',
    d1p: 'walk@.6 15.9; walk@.4 33.1', d1q: 'stir@.5 23.4', d1d: 'blow@.6 9.45 9.95 10.45; blow@.9 16.85; fall@.7 17.2', d1e: 'blow 24.1; fall@.9 37.05', d1n: 'blow 8.65', d1h: 'blow 4.28; fall@.8 6.4; hit@.55 11.22 11.72 12.22', d1i: 'rustle@.7 17.95',
    d2c: 'tap@.8 3.45; hit@.5 5.35; tap@.8 6.7; hit@.45 8.45 9.45; hit@.5 15.3; tap@.7 16.25', d2d: 'page@.8 21.5', d2e: 'page@.6 5.35; page 13.85; hit@.4 15.71 16.55; page@.5 23.1', d2h: 'tap 1.8 24.6',
    d2qb: 'tap@.8 1 1.9 2.8', d2qc: 'hit@.5 32.5', d2qd: 'stir@.4 22.5; open@.6 31; fall 40.9', d2qe: 'slide@.5 .9 3.4; blow@.5 10.7; blow@.55 11.9 12.9; blow@.6 13.7 14.38; blow@.65 14.96 15.46; blow@.9 26.4 29.2; blow 31.6; open@.6 45.5; blow@.55 47.2', d2qf: 'stir@.9 37.8; stir@.7 41.5',
    d2s: 'tap@.6 2.56', d2t: 'open@.8 20.9', x4: 'tap@.8 9.8; stir@.5 13 17.6', d2u: 'shut@.6 7.26', d2v: 'fall@.8 32.05 32.6; tap@.6 35.5', d2k: 'knock@.7 12 12.45; knock@.8 12.9 13.1 13.3',
    x6: 'tap@.8 9.6; thunder@1.4 29.98; fall@.8 32.85; rustle 37; stir@.5 45.2 49.6', x2: 'hit 1.3 2.2; shot 21.2; slide@.6 25.1', x3: 'blow@.9 12.2; tap 15.48; page@.7 32.4', x8: 'stir@.35 0.6; hit@.7 24.28 25.58; rustle@.8 28.1',
    z1: 'open@.7 15.4; shut@.9 29.4; rustle@.5 47 49.8', z2: 'fall@.8 18.15', z4: 'open@.6 36', z5: 'open@.6 13.6 45', z7: 'shut@.5 34.45 38.25; tap 61.95',
    d3e: 'page@.7 36.65; fall@.9 48.5', x5: 'rustle@.6 4; fall@.7 9; rustle@.9 23.05', d3f: 'page@.7 2', d3g: 'slide@.6 13.6 14.8; blow 22.95', d3h: 'shut@.7 0.4; tap@.6 9.55; knock@.9 39 39.6 40.05 40.3 40.55', d3i: 'blow 17.4',
    d3k: 'shut@.7 0.25; rustle@.5 29.05', d3l: 'blow@.4 1.65 8.5 23; hit@.35 35.16 36.6; page@.5 52.5', d3n: 'stir@.4 12.5',
    m1: 'blow@.4 38.6; shut@.8 70.65', m3: 'rustle@.5 40.2; page@.5 66.8', m6: 'knock@.7 40 40.6 41 41.25 41.5; blow@.8 43.32 44.02; hit@.7 82.3; rustle@.7 88', m7: 'hit@.5 12; blow@.9 18.85; page 31.2', m8: 'page@.6 62.6', m9: 'page@.5 0.6',
    g2: 'tap 29.2; slide@.7 31.7', g4: 'knock@.8 11.8; blow@.9 32.62 33.12; blow 36.5', g5: 'open@.6 20.4; hit@.6 36.8 37.3',
    n1: 'tap@.6 6.32 75.35; blow@.5 73.6', n2: 'tap@.6 55.2; shot@.6 58.2', n2b: 'rustle@.7 74.15', n3: 'tap@.6 11.6 13.75; page 63; page@.7 67.2', n4: 'stir@.5 22.6; shut 72.4', n6: 'page 57',
    n7: 'knock 11.3 11.7; blow@.9 30.62; blow@.6 47; tap 50.85; page@.8 58.3 60.4', n7b: 'tap@.7 5.3; rustle@.6 7.4; knock@.45 27.2 27.5 28; open@.6 28.5; blow 39.2 40.05; blow@.9 40.75 62.75; page@.9 45.8', n8: 'tap 8.85; knock 17.7 18.2 18.7', n9: 'shut@.7 9.6',
    n10: 'tap@.6 60.9; fall@.8 81.86; knock@.6 85 85.4 85.8; knock@.8 86.8 87.2 87.6; knock 88.6 89 89.4; knock@.45 92 92.4 94 94.4', n10b: 'tap@.5 47.1; rustle@.5 61.2 72.4',
    t1: 'stir@.6 0.6 39 73; stir@.5 15 87.2', t1b: 'stir@.5 30.8 67.5; stir@.7 41; stir@.6 86', t2: 'stir@.5 9.2; stir@.6 23', t2b: 'stir@.7 41.8 82.6; stir@.5 101.8', t3: 'stir@.6 63.8; stir@.9 97.2; stir@.7 101.5', t4: 'stir@.5 3 44; stir@.7 83.5 90; stir@.8 97.4; page@.5 22.4 29.3; page@.6 39.4',
    t5: 'stir@.5 49.8; stir 95 98.4; stir@.8 123; stir@.7 127; page@.7 66.9', t6: 'stir@.5 2.6 43; stir@.7 70.2; stir@.9 90; rustle@.6 29.6',
    e2: 'page@.6 19.8', e3: 'bell@.8 100.9', e3b: 'bell 44.6; bell@.8 50.8; bell@.6 57; tap 38.9 82.8; shut@.8 76.3; tap@.5 86.2 87.6', e3c: 'rustle@.7 8.6; tap@.6 13.75', e4: 'stir@.6 56.2 72',
    f2: 'blow@.4 14.1; rustle@.6 66.9', f3: 'page@.6 22.5 74.5', f4: 'page@.6 14.6', f5: 'tap@.5 4.05; slide@.7 8.6; rustle@.4 26.2; tap@.6 38',
  };

  /* ---------- read from the cues ---------- */
  const DOOR = /door|gate$|leaf[AB]|^leaf[LR]|case[LR]$|pane|sash|shut|cover$|roomD$/, DRAPE = /cur[LR]$|port[LR]$|^cdrape|^vheav/, AIR = /sky|dawn|morning|day$|glow|sun|moon|light|night|dark|void|black|fog|mist|smoke|star|ray|beam|cloud|breath|floor|ember|flame|glory|bits/;
  const SHEETS = /^(notes|letter|paper|envelope|form|wire|issue|open|cards?|packB?|own|note|sheet|sheetsB|gospel|bigBook|volume|accounts|pamphlet|packet|steno|parcel|roll|fold)$/;
  const LEGS = ['walkA', 'walkB', 'stride', 'strideB'], of = (o, k) => o[k] || 0;

  function read(id) { // everything one hears in a scene: [second, name, strength, side, and for a walk or a change of room how long it lasts]
    const c = KT.CUES[id], out = [], own = [], blows = []; if (!c) return out;
    const place = (t, x, z) => { const [cx, zoom] = sight(c, t), W = 7.4 / zoom * (1 - z * 0.03); return [clamp(1 + z * 0.045, 0.35, 1.08) * clamp(1 - (Math.abs(x - cx) - W) / 2.5, 0, 1), clamp((x - cx) / W, -1, 1) * 0.6]; }; // fainter in the depth, and past the edge of what is seen
    const add = (t, name, v, x = 0, z = 0, long = 0) => { const [k, side] = place(t, x, z); if (t > 0.05 && t < c.length - 0.05 && k * v > 0.2) out.push(long ? [t, name, v * k, side, long] : [t, name, v * k, side]); };
    for (const a of c.cast) if (!a.pin && !/^insect/.test(a.who)) figure(a, c, add, blows); // an insect makes no noise
    for (const [a, b, who, part] of c.touch || []) if (b - a < 0.45 && part !== 'lips') { const f = c.cast.find(q => q.who === who); if (f) blows.push([(a + b) / 2, f.x || 0, f.z || 0]); }
    scenery(c, add);
    const hits = HIT[id] || [], M = match(hits.filter(h => h[1] === 'blow').map(h => h[0]), blows.sort((p, q) => p[0] - q[0]));
    let n = 0; for (const [t, name, v] of hits) if (name !== 'blow') own.push([t, name === 'hit' ? 'blow' : name, v, 0]); else { const b = M[n++], [k, side] = b ? place(...b) : [1, 0]; own.push([b ? b[0] : t, 'blow', v * k, side]); }
    return calm(out, own);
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
    const P = a.play, heavy = clamp(Math.pow(s / 1.15, 1.6), 0.4, 1.2), walks = [];
    for (let i = 1; i < P.length; i++) {
      const [t0, p] = P[i - 1], [t1, q] = P[i], D = t1 - t0; if (D < 0.045 || a.carry || !seen(t1, q) || !seen(t0, p)) continue;
      const x = (a.x || 0) + of(q, 'x') / 100 * s * face, z = (a.z || 0) + of(q, 'z'), mid = (t0 + t1) / 2, L = legs(q), K = legs(p);
      if (D <= 0.42) for (const h of 'FB') if (of(p, 'arm' + h) >= 115 && of(q, 'arm' + h) >= 30 && of(q, 'arm' + h) <= 112 && of(p, 'arm' + h) - of(q, 'arm' + h) + 0.6 * (of(p, 'fore' + h) - of(q, 'fore' + h)) > 75) blows.push([t1, x, z]);
      const dy = of(q, 'y') - of(p, 'y'), dt = of(q, 'torso') - of(p, 'torso') + of(q, 'lean') - of(p, 'lean');
      if (D <= 0.6 && (L || K)) { // a step, and the steps after it, are one walk
        if (L !== K && !a.ride?.match(/coach|cart|sleigh|horse/)) { const w = walks[walks.length - 1]; if (w && t0 - w[1] < 0.9) w[1] = t1, w[2] = x, w[3] = z; else walks.push([t0, t1, x, z]); }
        if (Math.abs(dt) >= 60) add(mid, 'rustle', 0.6 * heavy, x, z); continue;
      }
      if (Math.abs(dy) > 400) { add(mid - 0.2, 'slide', 0.6, x, z); continue; }
      if (D < 0.95 && of(q, 'y') > -180 && (of(q, 'y') < -135 && dy < -45 || D < 0.6 && dy < -140 || D < 0.45 && dy < -80 && dt < -34)) add(t0 + D * 0.85, 'fall', 0.85 * heavy, x, z);
      else if (Math.abs(dy) >= 38 || Math.abs(dt) >= 34) add(mid, 'rustle', clamp(0.45 + (Math.abs(dy) / 100 + Math.abs(dt) / 90) * 0.3, 0.5, 0.95) * clamp(1.2 - D * 0.22, 0.4, 1) * heavy, x, z); // sits down, stands up, bows
      else if ((q.turn || p.turn || 1) !== (p.turn || 1) && D < 0.7) add(mid, 'rustle', 0.5 * heavy, x, z);
      else if (D < 1.6) { let m = Math.abs(dt) * 1.5; for (const j of ['armF', 'foreF', 'armB', 'foreB']) m += Math.abs(of(q, j) - of(p, j)); if (m / Math.max(0.35, D) > 150) add(mid, 'rustle', clamp(m / 420, 0.25, 0.5) * heavy, x, z); } // a large gesture
    }
    for (const [t0, t1, x, z] of walks) for (let t = t0, v = clamp(0.55 + (t1 - t0) * 0.08, 0.55, 0.8); t === t0 || t1 - t > 1; t += 3.9, v *= 0.75) add(t, 'walk', v * heavy, x, z, clamp(t1 - t, 0.7, 2.6)); // a long way is heard again after a while, a little softer
    for (const k in a.when || {}) if (SHEETS.test(k)) for (const t of a.when[k]) { const q = (P.find(e => e[0] >= t) || P[P.length - 1])[1]; if (seen(t, q)) add(t, 'page', 0.6, (a.x || 0) + of(q, 'x') / 100 * s * face, (a.z || 0) + of(q, 'z')); }
  }

  function scenery(c, add) {
    const fly = [];
    for (const id in c.moves || {}) {
      const K = c.moves[id];
      for (let i = 1; i < K.length; i++) {
        const [t0, a] = K[i - 1], [t1, b] = K[i], D = t1 - t0; if (D < 0.045) continue;
        const w0 = a.w ?? 1, w1 = b.w ?? 1, dy = of(b, 'y') - of(a, 'y'), far = Math.hypot(of(b, 'x') - of(a, 'x'), dy);
        if (Math.abs(of(a, 'x')) < 15 && Math.abs(of(a, 'y')) < 15 && Math.abs(w1 - w0) > 0.1) {
          if (DRAPE.test(id)) add(t0 + 0.1, 'slide', 0.65, of(b, 'x'), -3);
          else if (w0 * w1 < 0 && !/shut/.test(id)) add((t0 + t1) / 2, 'rustle', 0.5, 0, -2);
          else if (DOOR.test(id)) { const k = clamp(Math.abs(w1 - w0) / 0.8, 0.4, 1); if (Math.abs(w1) < Math.abs(w0)) add(t0 + 0.1, 'open', 0.75 * k, 0, -1.5); else add(t1, 'shut', (w1 > 0.9 ? 0.75 : 0.4) * k * (D < 0.2 ? 1.25 : 1), 0, -1.5); } // narrower: it opens; wider: it falls shut at the end
        }
        if (far > 1.6 && D > 0.3 && D < 3.6 && !(AIR.test(id) && far < 11) && Math.abs(of(b, 'x')) < 40) fly.push([t0, t1, id, (of(a, 'x') + of(b, 'x')) / 2, dy, b]);
      }
    }
    fly.sort((p, q) => p[0] - q[0]);
    for (let i = 0, j; i < fly.length; i = j) {
      const [t0, t1] = fly[i]; j = i; while (j < fly.length && fly[j][0] - t0 < 0.45) j++; const G = fly.slice(i, j), solid = G.filter(g => !AIR.test(g[2]));
      if (G.length >= 4) add(t0 + 0.05, 'haul', clamp(0.65 + G.length * 0.03, 0.7, 1), 0, 0, t1 - t0 + 0.2); // a whole room, as long as it moves
      else if (solid.length) { add(t0 + 0.15, 'slide', 0.5 + 0.1 * solid.length, clamp(solid[0][3], -6, 6), -1); for (const g of solid) if (g[4] < -1.5 && Math.abs(of(g[5], 'y')) < 0.5 && g[1] - g[0] < 2) add(g[1], 'tap', 0.7, clamp(g[3], -6, 6), -1); }
    }
  }

  /* Room round every noise. What carries the story is always heard; of the others the more important come first, and one that would crowd them is left out. In the first two seconds the scene itself is still unfolding. */
  const RANK = { fall: 7, haul: 6, shut: 5, open: 4, page: 3, walk: 3, slide: 2, tap: 2, rustle: 1 }, ROOM = { fall: 0.5, shut: 0.8, open: 1.2, haul: 2.6, page: 2.2, slide: 2.2, tap: 1.6, walk: 2.5, rustle: 2.5 }; // in seconds; the small ones get up to twice as much, unevenly, so that they never fall into a beat
  const room = e => ROOM[e[1]] * (RANK[e[1]] < 4 ? 1 + (e[0] * 13.7) % 1 : 1);
  function calm(list, own) {
    const out = own.slice(); list.sort((p, q) => RANK[q[1]] - RANK[p[1]] || q[2] - p[2] || p[0] - q[0]);
    for (const e of list) if ((e[0] > 2 || RANK[e[1]] > 3) && out.every(o => Math.abs(o[0] - e[0]) >= room(e) * (o[1] === 'stir' || o[1] === 'bell' ? 0.4 : 1))) out.push(e);
    return out.sort((p, q) => p[0] - q[0]);
  }

  /* ---------- the tables, unpacked ---------- */
  for (const id in HIT) HIT[id] = HIT[id].split(';').flatMap(s => { const [head, ...T] = s.trim().split(' '), [name, v] = head.split('@'); return T.map(t => [+t, name, +(v || 1)]); }).sort((a, b) => a[0] - b[0]);
  for (const id in AMB) AMB[id] = AMB[id].split(';').map(s => { const m = /^([\d.]+ )?(.*)$/.exec(s.trim()); return [+(m[1] || 0), m[2] === '-' ? '' : m[2]]; });
  const bedAt = (id, t) => { if (!id || id.startsWith('meet-')) return ''; let b = 'indoors'; for (const [at, names] of AMB[id] || []) if (t >= at) b = names; return b; }; // an introduction has none
  const known = new Map(), events = id => { if (!known.has(id)) known.set(id, read(id)); return known.get(id); };
  KT.Score = { AMB, HIT, bedAt, events };
})();
