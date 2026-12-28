/* Sound, off until asked for. Every noise is drawn in code as a short sample, like the pictures: nothing is downloaded. */
(() => {
  const KT = (window.KT ||= {}), AC = window.AudioContext || window.webkitAudioContext, SR = 22050, TAU = Math.PI * 2;

  /* Each maker returns a function of time (seconds) giving one sample. */
  const rnd = () => Math.random() * 2 - 1;
  const low = hz => { const a = 1 - Math.exp(-TAU * hz / SR); let y = 0; return x => y += (x - y) * a; };
  const high = hz => { const l = low(hz); return x => x - l(x); };
  const band = (a, b) => { const l = low(b), h = high(a); return x => h(l(x)); };
  const hit = (t, at, decay) => t < at ? 0 : Math.exp(-(t - at) * decay) * Math.min(1, (t - at) * 900);
  const thump = (f0, f1, d) => { const n = low(500); return (t, at) => { const q = t - at; return q < 0 ? 0 : (Math.sin(TAU * (f1 * q + (f0 - f1) / 26 * (1 - Math.exp(-26 * q)))) + n(rnd()) * 1.6 * Math.exp(-q * 45)) * Math.exp(-q * d); }; };
  const chain = (list, one) => t => { let y = 0; for (const [at, v] of list) if (t >= at && t < at + 1) y += one(t, at) * v; return y; };
  const spread = (n, sec, seed) => { const r = KT.seeded(seed); return Array.from({ length: n }, () => [r() * sec, 0.35 + r() * 0.65, r()]); };
  const chimes = (t, at, fs, decay) => { const q = t - at; if (q < 0 || q > 0.6) return 0; let y = 0; for (const f of fs) y += Math.sin(TAU * f * q) * Math.exp(-q * decay * (f / fs[0])); return y / fs.length * Math.min(1, q * 1200); };

  const ONCE = {
    thud: [0.7, () => { const a = thump(130, 46, 8); return t => a(t, 0) * 0.8; }],
    knock: [0.2, () => { const a = thump(420, 210, 34), b = band(500, 1800); return t => a(t, 0) * 0.5 + b(rnd()) * hit(t, 0, 90) * 1.2; }],
    slap: [0.25, () => { const b = band(700, 4200); return t => b(rnd()) * hit(t, 0, 42) * 1.3; }],
    slam: [0.6, () => { const a = thump(170, 70, 13), b = band(300, 2600); return t => a(t, 0) * 0.7 + b(rnd()) * hit(t, 0, 28) * 0.9; }],
    shot: [1.6, () => { const l = low(900), c = high(800); return t => l(rnd()) * hit(t, 0, 4.2) * 1.9 + c(rnd()) * hit(t, 0, 60) * 0.7; }],
    glass: [0.9, () => { const s = spread(16, 0.32, 5).map(([a, v, r]) => [a * a * 3, v, 2400 + r * 5200]), h = high(3000); return t => { let y = h(rnd()) * hit(t, 0, 50) * 0.6; for (const [a, v, f] of s) y += chimes(t, a, [f, f * 1.47], 16) * v * 0.34; return y; }; }],
    thunder: [4.4, () => { const l = low(150), m = low(600), c = high(500); return t => c(rnd()) * hit(t, 0, 22) * 0.6 + m(rnd()) * hit(t, 0.02, 5) * 1.3 + l(rnd()) * (hit(t, 0.1, 1.1) + 0.7 * hit(t, 0.9, 1.4) + 0.5 * hit(t, 1.9, 1.3)) * 3.4; }],
    rustle: [0.5, () => { const h = high(2600), e = spread(7, 0.36, 9); return t => { let k = 0; for (const [a, v] of e) k += hit(t, a, 38) * v; return h(rnd()) * k * 0.45; }; }],
    creak: [0.9, () => { let ph = 0; return t => { ph += (70 + 60 * Math.sin(t * 5) + 90 * t) / SR; const s = (ph % 1) < 0.1 ? 1 : 0; return s * 0.34 * Math.sin(t / 0.9 * Math.PI); }; }],
    whistle: [0.5, () => { let ph = 0; const b = band(1500, 4200); return t => { const f = 1750 + 620 * Math.min(1, t / 0.16) - (t > 0.24 ? 420 * Math.min(1, (t - 0.24) / 0.2) : 0); ph += f / SR; const e = Math.min(1, t * 40) * Math.min(1, Math.max(0, (0.46 - t) * 14)); return (Math.sin(TAU * ph) * 0.42 + b(rnd()) * 0.12) * e; }; }],
    chime: [1.8, () => t => (Math.sin(TAU * 660 * t) * Math.exp(-t * 3.2) + 0.5 * Math.sin(TAU * 1325 * t) * Math.exp(-t * 5) + 0.25 * Math.sin(TAU * 2790 * t) * Math.exp(-t * 9)) * 0.34 * Math.min(1, t * 400) * Math.min(1, (1.8 - t) * 5)],
    handbell: [1.5, () => { const r = KT.seeded(12), k = Array.from({ length: 9 }, (_, i) => [0.02 + i * 0.135 + r() * 0.02, 0.7 + r() * 0.3]); return t => { let y = 0; for (const [a, v] of k) y += chimes(t, a, [1870, 3110, 4590], 11) * v; return y * 0.5 * Math.min(1, (1.5 - t) * 8); }; }], // the President's
    laugh: [2.2, () => { // six people in a full court
      const r = KT.seeded(33), V = Array.from({ length: 6 }, () => ({ f: 125 + r() * 150, at: r() * 0.5, rate: 4.6 + r() * 1.4, n: 4 + Math.floor(r() * 3), a: band(560, 980), b: band(1150, 1700), ph: r() }));
      return t => { let y = 0; for (const v of V) { const q = (t - v.at) * v.rate, i = Math.floor(q); if (q < 0 || i >= v.n) continue; const u = q - i, e = u < 0.55 ? Math.sin(u / 0.55 * Math.PI) : 0; v.ph += v.f * (1.15 - i * 0.05) / SR; const x = ((v.ph % 1) * 2 - 1 + rnd() * 0.5) * e; y += (v.a(x) + 0.6 * v.b(x)) * (1 - i / v.n * 0.6); } return y * 0.3; };
    }],
    scenery: [1.7, () => { const b = band(160, 1100), a = thump(260, 120, 26), n = [[0.92, 0.7], [1.1, 0.45], [1.24, 0.9]]; const k = chain(n, a); return t => b(rnd()) * 0.42 * Math.pow(Math.sin(Math.min(1, t / 1.3) * Math.PI), 2) * (0.75 + 0.25 * Math.sin(t * 46)) + k(t) * 0.5; }],
    curtain: [3, () => { const b = band(120, 1500); return t => b(rnd()) * 0.5 * Math.pow(Math.sin(Math.min(1, t / 2.8) * Math.PI), 1.4) * (0.7 + 0.3 * Math.sin(t * 13)); }],
    splash: [0.8, () => { const b = band(500, 3600), l = low(900); return t => b(rnd()) * hit(t, 0, 13) * 0.55 + l(rnd()) * hit(t, 0.02, 9) * 0.9 + Math.sin(TAU * (240 * t + 620 * t * t)) * hit(t, 0.09, 15) * 0.3; }],
    bell: [6.5, () => { const P = [[0.5, 0.5, 0.45], [1, 1, 0.62], [1.19, 0.55, 0.8], [1.5, 0.32, 0.95], [2, 0.45, 1.2], [2.51, 0.2, 1.6], [2.99, 0.14, 2], [4.07, 0.08, 2.8]].map(([r, a, d]) => [TAU * 174 * r, a, d]); return t => { let y = 0; for (const [w, a, d] of P) y += Math.sin(w * t) * a * Math.exp(-t * d); return y * 0.24 * Math.min(1, t * 260) * Math.min(1, (6.5 - t) * 2); }; }],
  };
  const LOOP = {
    wind: [9, 0.5, () => { const a = low(520), b = high(140); return t => b(a(rnd())) * (1.1 + 0.6 * Math.sin(TAU * t / 9) + 0.35 * Math.sin(TAU * t / 4.5 + 1)); }],
    rain: [5, 0.34, () => { const b = band(900, 6500), d = spread(90, 5, 3), p = high(1800); let i = 0; d.sort((x, y) => x[0] - y[0]); return t => { while (i < d.length - 1 && d[i + 1][0] < t) i++; return b(rnd()) * 0.42 + p(rnd()) * hit(t, d[i][0], 160) * 0.5 * d[i][1]; }; }],
    fire: [6, 0.5, () => { const l = low(210), c = band(900, 5000), d = spread(46, 6, 8).sort((x, y) => x[0] - y[0]); let i = 0; return t => { while (i < d.length - 1 && d[i + 1][0] < t) i++; return l(rnd()) * 0.9 + c(rnd()) * hit(t, d[i][0], 120 + d[i][2] * 160) * d[i][1] * 1.3; }; }],
    birds: [7, 0.16, () => { const d = spread(15, 6.6, 21); return t => { let y = 0; for (const [a, v, r] of d) { const q = t - a; if (q < 0 || q > 0.42) continue; const n = (q * (7 + r * 7)) % 1, f = 2600 + r * 1900 + Math.sin(n * Math.PI) * (500 + r * 700); y += Math.sin(TAU * f * q) * Math.pow(Math.sin(n * Math.PI), 2) * Math.sin(q / 0.42 * Math.PI) * v; } return y * 0.5; }; }],
    crickets: [5, 0.1, () => t => { const s = (x, f, rate, on) => { const n = (x * rate) % 1; return n < on ? Math.sin(TAU * f * x) * Math.pow(Math.sin(n / on * Math.PI), 2) * (0.6 + 0.4 * Math.sin(TAU * x * 31)) : 0; }; return s(t, 4150, 2.4, 0.5) * 0.5 + s(t + 0.17, 4480, 1.8, 0.45) * 0.35; }],
    drip: [7, 0.4, () => { const d = [[0.6, 0.9, 620], [2.9, 0.6, 780], [4.4, 1, 560], [6.1, 0.5, 830]]; return t => { let y = 0; for (const [a, v, f] of d) { const q = t - a; if (q > 0 && q < 0.4) y += Math.sin(TAU * (f * q + 900 * q * q)) * Math.exp(-q * 22) * v; } return y * 0.6; }; }],
    troika: [3.36, 0.4, () => { const J = [], H = []; for (let i = 0; i < 8; i++) { J.push([i * 0.42 + 0.01, 1]); if (i % 2 === 0) J.push([i * 0.42 + 0.18, 0.6]); H.push([i * 0.42, 0.9], [i * 0.42 + 0.13, 0.6], [i * 0.42 + 0.21, 0.75]); } const h = thump(150, 80, 30), hoof = chain(H, h); return t => { let y = 0; for (const [a, v] of J) if (t >= a && t < a + 0.3) y += chimes(t, a, [2350, 3120, 4080, 5300], 15) * v; return y * 0.42 + hoof(t) * 0.34; }; }],
    band: [7.2, 0.3, () => { // "fiddles and zithers" (VIII.8): a little dance tune of our own
      const B = 0.225, hz = n => 220 * Math.pow(2, n / 12), T = [12, 15, 19, 19, 17, 15, 14, 15, 17, 17, 20, 19, 17, 15, 14, null, 19, 19, 17, 15, 14, 15, 17, 14, 15, 12, 14, 11, 12, 12, 12, null], G = [0, -5, 0, -5, -7, 0, -5, -1, 0, -5, -1, -5, -7, -5, 0, 0];
      const pluck = (q, f, d) => (Math.sin(TAU * f * q) + 0.5 * Math.sin(TAU * f * 2 * q) * Math.exp(-q * 5) + 0.3 * Math.sin(TAU * f * 3 * q) * Math.exp(-q * 9)) * Math.exp(-q * d) * Math.min(1, q * 700), bow = (q, f, len) => { let y = 0; for (let h = 1; h < 6; h++) y += Math.sin(TAU * f * h * q + 0.05 * h * Math.sin(TAU * 5.6 * q)) / h; return y * Math.min(1, q * 26) * Math.min(1, Math.max(0, (len - q) * 22)); };
      return t => { const i = Math.floor(t / B) % 32, k = Math.floor(t / (2 * B)) % 16; let y = 0; for (const j of [i, i - 1]) if (j >= 0 && T[j] != null) y += pluck(t - Math.floor(t / B) * B + (i - j) * B, hz(T[j]), 7) * 0.5; if (T[i] != null) y += bow(t % B, hz(T[i]), B) * 0.2; y += pluck(t % (2 * B), hz(G[k] - 12), 5) * 0.55 + (Math.floor(t / B) % 2 ? pluck(t % B, hz(G[k]), 14) + pluck(t % B, hz(G[k] + 3), 14) : 0) * 0.2; return y * 0.5; };
    }],
    train: [2.8, 0.55, () => { const l = low(170), c = chain([[0.1, 1], [0.26, 0.7], [1.5, 1], [1.66, 0.7]], thump(230, 110, 24)); return t => l(rnd()) * 1.1 + c(t) * 0.42; }],
    press: [1.4, 0.5, () => { const a = chain([[0.05, 1], [0.7, 0.55]], thump(190, 62, 11)), b = band(300, 1600); return t => a(t) * 0.7 + b(rnd()) * 0.14 * Math.max(0, Math.sin(TAU * t / 1.4 - 1)); }],
    crowd: [8, 0.26, () => { // people talking under their breath: nine voices without words
      const r = KT.seeded(71), l = band(250, 900), V = Array.from({ length: 9 }, () => ({ f: 95 + r() * 130, ph: r(), a: band(300 + r() * 160, 620 + r() * 200), b: band(950 + r() * 500, 1700 + r() * 600), rate: 3.4 + r() * 1.8, off: r() * 9, gate: Array.from({ length: 64 }, () => r() < 0.3 ? 0 : 0.35 + r() * 0.65) }));
      return t => { let y = l(rnd()) * 0.25; for (const v of V) { const q = t * v.rate + v.off, i = Math.floor(q), e = v.gate[i % 64] * Math.sin((q - i) * Math.PI); v.ph += v.f * (1 + 0.05 * Math.sin(t * 1.7 + v.off)) / SR; const x = (((v.ph % 1) * 2 - 1) * 0.7 + rnd() * 0.5) * e; y += v.a(x) + 0.45 * v.b(x); } return y * 0.22; };
    }],
    applause: [5, 0.34, () => { const r = KT.seeded(5), d = Array.from({ length: 620 }, () => [r() * 5.3, 0.3 + r() * 0.7]).sort((x, y) => x[0] - y[0]), b = band(750, 4200), c = band(300, 900); let i = 0, e = 0; return t => { while (i < d.length && d[i][0] <= t) e += d[i++][1]; e *= 0.9935; return (b(rnd()) + c(rnd()) * 0.5) * e * 0.7; }; }],
    room: [6, 0.2, () => { const c = [[0.02, 1], [1.02, 0.7], [2.02, 1], [3.02, 0.7], [4.02, 1], [5.02, 0.7]], b = band(1400, 4200); return t => { let k = 0; for (const [a, v] of c) k += hit(t, a, 130) * v; return b(rnd()) * k * 0.55; }; }], // a clock
  };

  /* What is heard, and when. Times are seconds into the scene and follow the acting in the cues. */
  const AMB = { b1: 'crickets', b3: 'crickets', b10: 'rain', b12: 'fire', d1c: 'room', d1e: 'birds', d1j: 'crickets', d2a: 'birds', d2c: 'birds', d2f: 'room', d2h: 'birds', d2i: [[0, 'room'], [10.8, 'birds'], [30.4, 'room']], d2p: 'crickets', d2q: [[0, 'room'], [2.6, 'wind'], [18.4, 'birds'], [37.6, 'room']], d2qb: [[0, 'fire'], [18.8, null], [28.6, 'fire'], [39.6, 'room']], d2qc: [[0, 'wind'], [36, 'crickets'], [41.7, null], [44, 'wind'], [47.4, 'room']], d2qd: [[0, 'drip'], [21.2, 'crowd'], [40.8, null], [44.6, 'wind'], [48.6, 'room']], d2qe: [[0, 'wind'], [13.4, null], [36.4, 'wind'], [43.6, 'room']], d2qf: [[0, 'room'], [28.4, null], [37.8, 'applause'], [46.6, null], [49, 'room']], d2r: 'wind', d2s: [[0, 'birds'], [13, 'wind'], [38, 'room']], d2t: [[0, 'room'], [6, 'birds'], [21, 'wind']], d2u: [[0, 'drip'], [19, 'fire'], [27.4, 'drip']], d2v: 'wind', d2w: 'wind', d2x: [[0, 'wind'], [21.6, 'band'], [27.4, 'wind'], [33.2, 'band'], [39.6, 'wind']], d2j: [[0, 'drip'], [19, 'room'], [34.6, 'crickets']], d2y: 'room', d1p: [[0, 'birds'], [14, 'room'], [35.6, 'birds']], d1q: [[0, 'birds'], [7.2, 'wind'], [14.2, 'birds'], [18, null], [22.9, 'applause'], [27.4, null], [35.2, 'room']], x6: [[0, null], [13.8, 'wind'], [16.6, 'birds'], [29.6, 'wind'], [44.6, 'crowd'], [51.4, 'wind'], [56.6, 'birds'], [66.6, 'crickets']], x7: [[0, 'crickets'], [8.4, 'birds'], [13.4, 'crickets'], [36.2, 'wind'], [49.8, 'crickets'], [64, 'birds']], x8: [[0, 'crowd'], [9, 'room'], [22.4, null], [28.8, 'room'], [57.8, 'wind'], [62.4, 'birds']], z1: [[0, 'crickets'], [4.4, null], [28.6, 'drip'], [41.6, 'crickets']], z2: [[0, 'press'], [18.3, null], [23, 'birds'], [47, 'wind'], [57.6, 'crickets']], z3: [[0, 'crickets'], [10.6, 'room'], [15.2, null], [28.2, 'wind'], [45.6, 'crickets']], z4: [[0, 'crickets'], [7, 'birds'], [27.6, 'wind'], [40.4, null], [43.6, 'birds'], [54.4, 'wind'], [60.4, 'birds']], z5: [[0, 'room'], [24.6, null], [40.6, 'wind'], [53.4, 'crickets']], z7: [[0, 'wind'], [17, 'crickets'], [23.2, 'wind'], [29.4, 'crickets']], z6: [[0, 'crickets'], [10.8, 'fire'], [16.4, null], [18.8, 'room'], [31, null], [33.8, 'wind'], [53.6, 'crickets']], d3n: [[0, 'crickets'], [10.9, 'crowd'], [33.8, null], [41.6, 'crickets']], d2k: 'crickets', d3a: 'birds', d3c: 'room', d3f: 'crickets', d3h: 'crickets', d3i: 'crickets', d3l: [[0, 'troika'], [37.6, 'crickets']], d3m: 'crickets', m1: [[61.2, 'band']], m2: [[0, 'band'], [22.6, 'wind'], [38.4, 'band'], [70.6, null], [84.4, 'band']], m4: [[3, 'room']], m3: [[0, 'room'], [10.8, 'wind'], [36.8, 'room'], [72.8, 'troika']], m6: 'room', m7: [[0, 'room'], [26.8, 'crickets'], [36.2, 'room'], [47, 'rain'], [55.6, 'room']], m5: 'train', m8: [[0, 'room'], [41.4, 'wind'], [54.8, 'room']], m9: [[0, 'room'], [21.8, 'wind'], [36.4, 'troika'], [40.6, 'wind']], d3j: 'room', g1: [[0, 'rain'], [26, 'room']], g5: 'room', n1: [[0, 'room'], [20.2, 'wind'], [51.6, 'birds'], [61.2, null], [77, 'wind']], n2: 'room', n2b: [[0, 'wind'], [48.6, 'room'], [65.6, 'wind']], n5: [[0, 'wind'], [6, 'room'], [41.4, 'drip'], [55.4, 'room']], n6: [[0, 'room'], [41, 'wind']], n7: [[0, 'wind'], [10, 'room']], n8: [[0, 'wind'], [32, 'room'], [46.4, 'wind']], n9: [[0, 'room'], [43.2, 'wind']], n10: [[0, 'room'], [84, 'wind']], e1: [[0, 'room'], [20.8, 'birds'], [28.6, 'room']], e4: [[0, null], [56, 'crowd'], [59, null], [71.6, 'crowd'], [74.6, null], [78.8, 'birds']], f1: [[0, 'room'], [63.8, null]], f2: [[0, 'troika'], [9.2, 'crickets'], [13.9, 'troika'], [19.7, 'birds'], [37.6, null], [62.6, 'crickets']], f3: [[0, 'room'], [25.8, 'press'], [43.4, 'room'], [64.8, 'press'], [71.6, 'room']], f5: [[0, 'room'], [16.8, null], [18.4, 'room'], [67.3, null], [71, 'wind']], x1: 'birds', x4: 'fire', x5: 'fire', g2: [[0, 'room'], [18.4, 'train'], [20.6, 'wind']], g3: [[0, 'birds'], [9.4, 'room']], g4: [[0, 'wind'], [10.8, 'room'], [55, 'wind']], n3: 'room', n4: 'room', n7b: 'room', n10b: 'room', t1: [[0, 'crowd'], [13.6, null], [19.4, 'crowd'], [22, 'room'], [30.8, 'crowd'], [37, 'room'], [64.4, 'crowd'], [69.4, 'room'], [79, 'crowd']], t1b: [[0, 'room'], [30.6, 'crowd'], [33, 'room'], [39.4, 'crowd'], [45, 'room'], [50.2, 'crowd'], [51.4, 'room'], [66.8, 'applause'], [69.2, 'room'], [84.6, 'crowd'], [90.4, 'room'], [100.4, 'crowd']], t2: [[0, 'room'], [8.8, 'crowd'], [13.2, 'room'], [22.6, 'crowd'], [27.6, 'room'], [36.8, 'birds'], [58.4, 'room']], t2b: [[0, 'room'], [17, 'crickets'], [31.6, 'room'], [41.6, 'crowd'], [45.4, 'room'], [82.4, 'crowd'], [85.4, 'room'], [94.4, 'crowd'], [96.8, 'room'], [101.6, 'crowd'], [105, 'room']], t3: [[0, 'room'], [59.2, 'crowd'], [61.8, 'room'], [63.6, 'crowd'], [67, 'room'], [97, 'crowd']], t4: [[0, 'crowd'], [6.4, 'room'], [8.8, 'crowd'], [13, 'room'], [43.8, 'crowd'], [46.8, 'room'], [82.6, 'crowd'], [100.6, 'room'], [105.8, 'crowd']], t5: [[0, 'room'], [16.8, 'troika'], [35.4, 'room'], [40.6, 'crowd'], [45, 'room'], [66.2, 'birds'], [76.8, 'applause'], [84.6, 'room'], [87.4, 'birds'], [104.4, 'applause']], t6: [[0, 'room'], [2.4, 'crowd'], [8.4, 'room'], [10.4, 'crowd'], [13, 'room'], [39.4, 'crowd'], [54, 'room'], [62.4, null], [70, 'crowd'], [77.8, null], [89.4, 'crowd']], e2: [[0, 'room'], [14, 'wind'], [32.2, 'room']], e3: [[0, 'room'], [96, null]], e3b: [[0, null], [14.2, 'room'], [42.8, null], [100.6, 'birds']], e3c: [[0, null], [10.8, 'birds'], [14.8, null], [32.4, 'room'], [48, null]], f4: [[0, 'crickets'], [33.4, null]] }; // or [[from second, name], ...]
  const bedAt = (id, t) => { const a = AMB[id]; if (!Array.isArray(a)) return a || null; let b = null; for (const [at, name] of a) if (t >= at) b = name; return b; };
  const HIT = {
    b2: [[8.9, 'rustle', 0.5], [10.4, 'rustle', 0.7]], b4: [[4.7, 'bell', 0.6]], b6: [[1.95, 'slap'], [2.6, 'slap'], [6.6, 'slap', 0.8], [7.8, 'rustle', 0.6], [11.58, 'slam', 0.5]], b10: [[6.72, 'thunder']], d1a: [[0.2, 'bell', 0.6], [28.8, 'thud', 0.4]], d1d: [[9.43, 'thud'], [9.93, 'thud'], [10.43, 'thud'], [16.85, 'thud', 0.7]], d1h: [[1.95, 'slam', 0.45], [4.28, 'slap'], [4.72, 'thud'], [5.28, 'slam'], [6.4, 'glass'], [10.7, 'thud'], [11.22, 'thud', 0.5], [11.72, 'thud', 0.5], [12.22, 'thud', 0.5]],
    d2c: [[3.45, 'knock', 0.5], [4.45, 'thud', 0.3], [5.35, 'thud', 0.5], [6.65, 'knock', 0.7], [6.75, 'thud', 0.4], [6.85, 'knock', 0.4], [8.45, 'thud', 0.5], [9.45, 'thud', 0.6], [9.55, 'knock', 0.4], [15.3, 'thud', 0.6], [16.25, 'knock', 0.6]], d2l: [[22.8, 'bell'], [26.6, 'bell', 0.7]], d3b: [[1.75, 'thud', 0.7], [2.1, 'thud', 0.8], [2.45, 'thud', 0.8], [2.85, 'thud']], d3c: [[0.3, 'bell', 0.6], [15.55, 'slam', 0.8], [34.4, 'thud', 0.7], [37.1, 'bell', 0.7]], d3h: [[0.45, 'slam', 0.6], [8.8, 'creak', 0.7], [9.55, 'rustle', 0.5], [39, 'knock', 0.8], [39.6, 'knock', 0.8], [40.05, 'knock', 0.8], [40.3, 'knock', 0.8], [40.55, 'knock', 0.8], [42.1, 'creak', 0.8]], d3i: [[0.65, 'creak', 0.8], [17.42, 'thud', 0.8], [17.95, 'thud'], [20.72, 'thud', 0.4]],
    m1: [[9.9, 'rustle', 0.5], [20.3, 'glass', 0.35], [22.3, 'glass', 0.4], [24.1, 'glass', 0.4], [28.2, 'thud', 0.6], [38.4, 'slap', 0.8], [40.5, 'creak', 0.7], [47, 'rustle', 0.4], [70.3, 'thud', 0.8], [75.35, 'slam'], [76, 'knock', 0.4]], m2: [[3.3, 'rustle', 0.4], [14.8, 'slap', 0.45], [15.22, 'slap', 0.45], [15.64, 'slap', 0.45], [16.06, 'slap', 0.45], [16.48, 'slap', 0.45], [16.9, 'slap', 0.45], [17.32, 'slap', 0.45], [17.74, 'slap', 0.45], [22.2, 'creak', 0.5], [59.3, 'glass', 0.4], [64.3, 'knock', 0.8], [64.7, 'knock', 0.8], [65.1, 'knock', 0.8], [70.6, 'thud', 0.4], [84, 'slam', 0.5]], m3: [[1.9, 'creak', 0.7], [2.5, 'thud', 0.25], [3.2, 'thud', 0.25], [3.8, 'thud', 0.25], [9.4, 'creak', 0.6], [32.5, 'thud', 0.3], [39.1, 'rustle', 0.3], [40.6, 'rustle', 0.3], [55.1, 'rustle', 0.4], [66.8, 'rustle', 0.4], [74.6, 'bell', 0.3]],
    g2: [[17.5, 'whistle', 0.6], [28.2, 'bell', 0.6], [29.2, 'thud', 0.5], [31, 'bell', 0.6], [31.8, 'thud', 0.5]], g4: [[11.8, 'knock', 0.8], [12.4, 'creak', 0.6], [15, 'creak', 0.6], [32.6, 'slam'], [33.1, 'thud', 0.7], [36.5, 'slap']], n4: [[1.9, 'creak', 0.6], [4.2, 'creak', 0.6], [22.7, 'thunder', 0.3], [27.9, 'slam', 0.4], [67.7, 'creak', 0.6], [72.4, 'slam'], [73.1, 'knock', 0.7], [78, 'creak', 0.6], [79.45, 'slam'], [83.2, 'creak', 0.6]], n6: [[5.7, 'slam', 0.6], [16.2, 'rustle'], [34.8, 'rustle'], [39.6, 'rustle'], [56.9, 'rustle'], [57.4, 'rustle']], n7: [[5.3, 'thud'], [11.3, 'knock'], [11.7, 'knock'], [12.4, 'creak', 0.6], [14.6, 'creak', 0.6], [19.4, 'creak', 0.6], [30.62, 'thud', 0.8], [50.85, 'thud', 0.9], [55, 'rustle'], [58.3, 'rustle'], [60.4, 'rustle']], n8: [[8.9, 'thud', 0.7], [17.7, 'knock'], [18.2, 'knock'], [18.7, 'knock'], [18.95, 'creak', 0.6], [24.1, 'creak', 0.6], [36.4, 'rustle'], [37, 'creak', 0.6], [40.7, 'rustle'], [44.3, 'creak', 0.6], [60.3, 'bell', 0.6], [60.9, 'bell', 0.6]], n9: [[1.5, 'creak', 0.6], [9.6, 'slam', 0.6], [13.1, 'slam', 0.8], [43, 'creak', 0.7]], n10: [[0.5, 'creak', 0.6], [2.5, 'slam', 0.5], [7.5, 'creak', 0.6], [13.7, 'slam', 0.5], [38.2, 'rustle', 0.6], [60.9, 'slap', 0.6], [81.35, 'rustle', 0.5], [81.86, 'glass'], [85, 'knock'], [85.4, 'knock'], [85.8, 'knock'], [86.8, 'knock'], [87.2, 'knock'], [87.6, 'knock'], [88.6, 'knock'], [89, 'knock'], [89.4, 'knock'], [92, 'knock', 0.3], [92.4, 'knock', 0.3], [94, 'knock', 0.3], [94.4, 'knock', 0.3], [97.2, 'creak', 0.6], [103.5, 'creak', 0.6]], t3: [[49.4, 'rustle'], [53.6, 'rustle', 0.6], [56.8, 'rustle', 0.5], [97.6, 'handbell', 0.6], [99.1, 'handbell', 0.6], [99.95, 'thud'], [100.6, 'thud', 0.7]], t4: [[0.1, 'handbell', 0.6], [13.3, 'rustle'], [22.4, 'rustle', 0.5], [29.6, 'rustle', 0.5], [39.4, 'rustle', 0.6], [85.1, 'thud'], [97.2, 'handbell', 0.7], [98.9, 'handbell', 0.7], [108.3, 'rustle', 0.5]], t6: [[6.2, 'handbell', 0.7], [10.8, 'laugh', 0.5], [29.75, 'thud', 0.4], [54.1, 'handbell', 0.9], [55.5, 'handbell', 0.7]], e1: [[12.05, 'creak', 0.5], [34.4, 'bell', 0.35]], f1: [[0.6, 'creak', 0.3], [1.8, 'creak', 0.3], [3, 'creak', 0.3], [4.2, 'creak', 0.3], [5.4, 'creak', 0.3], [9.1, 'creak', 0.6], [12.7, 'rustle', 0.4], [29.9, 'rustle', 0.3], [33.9, 'rustle', 0.35], [47.9, 'slam', 0.3], [52.4, 'thud', 0.4], [52.8, 'thud', 0.35], [75.8, 'bell', 0.35]], f5: [[3.5, 'knock', 0.4], [4.05, 'knock', 0.25], [7.3, 'thud', 0.3], [8.45, 'creak', 0.7], [9.15, 'creak', 0.7], [9.75, 'creak', 0.8], [26.2, 'rustle', 0.35], [33.6, 'rustle', 0.4], [38, 'thud', 0.3], [49.9, 'creak', 0.5], [59.1, 'creak', 0.4], [59.6, 'slam', 0.2], [61, 'creak', 0.5], [62.6, 'thud', 0.25], [63.4, 'thud', 0.2], [64.2, 'thud', 0.2]], x2: [[1.3, 'slap'], [2.2, 'slap'], [7, 'creak', 0.6], [14.8, 'thud', 0.4], [21.2, 'shot'], [25.1, 'rustle', 0.6]], x5: [[4, 'rustle', 0.5], [9.1, 'thud', 0.6], [23.08, 'creak', 0.8]],
    d1c: [[0.6, 'thud', 0.4], [1.2, 'thud', 0.4]],
    b3: [[2.82, 'thud', 0.4], [5.75, 'creak', 0.4], [10.02, 'creak']],
    b7: [[1.02, 'creak'], [9.95, 'rustle', 0.35], [12.35, 'creak'], [17.2, 'rustle', 0.5]],
    b14: [[4.5, 'thud', 0.35], [4.9, 'thud', 0.35], [5.3, 'thud', 0.35], [5.7, 'thud', 0.35], [6.9, 'thud', 0.45], [12.8, 'knock'], [13.3, 'knock'], [13.75, 'knock'], [13.95, 'knock'], [14.15, 'knock']],
    d1e: [[12.6, 'thud']],
    d1i: [[2.5, 'rustle', 0.4], [17.95, 'rustle', 0.6]],
    b13: [[0.8, 'slam', 0.8]],
    d2a: [[5.75, 'slam', 0.6], [9, 'creak', 0.5], [10.2, 'thud', 0.4]],
    d2b: [[14.9, 'creak'], [15.25, 'glass'], [16.6, 'creak', 0.6], [22.05, 'creak'], [22.5, 'glass']],
    d2d: [[18.1, 'rustle', 0.5], [18.9, 'rustle', 0.4], [20.3, 'rustle', 0.5], [21.55, 'rustle', 0.7], [23.1, 'rustle', 0.4]],
    d2e: [[5.35, 'rustle', 0.6], [13.8, 'rustle'], [14.05, 'rustle'], [15.71, 'thud', 0.35], [16.13, 'thud', 0.35], [16.55, 'thud', 0.35], [16.97, 'thud', 0.35]],
    d2g: [[0.45, 'creak', 0.5], [2.45, 'thud', 0.3], [11.45, 'creak', 0.5], [12.7, 'thud', 0.3], [25.75, 'creak', 0.6]],
    d2h: [[1.9, 'thud', 0.4], [13.45, 'rustle', 0.7], [24.7, 'thud', 0.4]],
    d2i: [[7.1, 'glass', 0.5]],
    d2q: [[12.0, 'creak', 0.4]],
    d2qb: [[39.6, 'rustle', 0.4]],
    d2qc: [[18.5, 'rustle', 0.4], [32.5, 'thud', 0.4], [47.6, 'rustle', 0.4]],
    d2qd: [[31.0, 'creak', 0.6], [38.8, 'creak', 0.5], [40.9, 'slam', 1], [48.6, 'rustle', 0.5], [50.6, 'rustle', 0.4], [52.6, 'rustle', 0.4]],
    d2qe: [[2.6, 'creak', 0.4], [6.86, 'slap', 0.5], [7.86, 'slap', 0.5], [8.76, 'slap', 0.55], [18.94, 'slap', 0.9], [21.74, 'slap', 0.9], [24.14, 'slap', 1], [39.0, 'creak', 0.7], [41.0, 'creak', 0.7], [43.2, 'rustle', 0.4]],
    d2qf: [[9.5, 'creak', 0.6], [16.0, 'slam', 0.4], [22.8, 'thud', 0.25], [54.6, 'rustle', 0.4]],
    d2r: [[5.4, 'slam', 0.4]],
    d2s: [[2.56, 'thud', 0.3], [14.9, 'thud', 0.12], [15.3, 'thud', 0.16], [15.7, 'thud', 0.2], [16.1, 'thud', 0.22], [16.5, 'thud', 0.22], [16.9, 'thud', 0.2], [17.3, 'thud', 0.14]],
    d2t: [[20.9, 'creak', 0.6]],
    d2u: [[2.2, 'creak', 0.8], [7.3, 'slam', 0.6]],
    d2v: [[32.2, 'thud', 0.8], [32.6, 'thud'], [35.5, 'thud', 0.4]],
    d2j: [[12.2, 'creak', 0.8]],
    d2k: [[12, 'knock', 0.6], [12.45, 'knock', 0.6], [12.9, 'knock', 0.7], [13.1, 'knock', 0.7], [13.3, 'knock', 0.7], [25.6, 'creak', 0.4]],
    d3a: [[13.7, 'creak', 0.5]],
    d1p: [[15.92, 'thud', 0.22], [16.24, 'thud', 0.22], [16.57, 'thud', 0.22], [16.9, 'thud', 0.22], [17.23, 'thud', 0.22], [17.56, 'thud', 0.22], [17.89, 'thud', 0.22], [18.22, 'thud', 0.22], [18.54, 'thud', 0.22], [18.87, 'thud', 0.22], [19.2, 'thud', 0.22], [19.53, 'thud', 0.22], [19.86, 'thud', 0.22], [20.19, 'thud', 0.22], [21.8, 'thud', 0.3], [33.09, 'thud', 0.16], [33.29, 'thud', 0.16], [33.49, 'thud', 0.16], [33.69, 'thud', 0.16], [33.89, 'thud', 0.16], [34.09, 'thud', 0.16], [34.29, 'thud', 0.16], [34.49, 'thud', 0.16]],
    d1q: [[18.6, 'creak', 0.4], [49.4, 'thud', 0.2]],
    x6: [[0.5, 'bell', 0.4], [9.6, 'thud', 0.45], [29.98, 'thunder', 0.9], [31.32, 'thunder', 0.7], [33, 'thud', 0.6], [37.3, 'rustle', 1], [38.1, 'thud', 0.5], [45.2, 'laugh', 0.3], [49.6, 'laugh', 0.3]],
    x7: [[2.95, 'splash', 0.5], [9.4, 'whistle', 0.35], [10.6, 'whistle', 0.3], [58, 'splash', 0.4]],
    x8: [[3.3, 'thud', 0.2], [24.28, 'slap', 0.8], [25.58, 'slap', 0.8], [28.4, 'thud', 0.4]],
    z1: [[5.4, 'thud', 0.4], [6.75, 'thud', 0.4], [8.1, 'thud', 0.45], [9.45, 'thud', 0.45], [10.8, 'thud', 0.5], [12.15, 'thud', 0.5], [15, 'creak', 0.6], [16, 'creak', 0.6], [29.5, 'slam', 0.6], [47, 'rustle', 0.6], [48.4, 'rustle', 0.6], [49.8, 'rustle', 0.6], [51.2, 'rustle', 0.6]],
    z2: [[18.3, 'thud', 0.7], [26.0, 'thud', 0.14], [27.4, 'thud', 0.14], [28.8, 'thud', 0.14], [30.2, 'thud', 0.14], [31.6, 'thud', 0.14]],
    z3: [[4.4, 'bell', 0.35], [7.2, 'bell', 0.3], [47.8, 'bell', 0.25]],
    z4: [[33.2, 'splash', 0.35], [36.1, 'creak', 0.6], [36.2, 'splash', 0.6]],
    z5: [[13.6, 'creak', 0.6], [26.4, 'knock', 0.5], [33.2, 'thud', 0.4], [36.6, 'thud', 0.35], [45, 'creak', 0.6], [49.6, 'creak', 0.5], [57.2, 'thud', 0.3], [58.4, 'knock', 0.4]],
    z7: [[32.8, 'thud', 0.3], [34.6, 'slam', 0.35], [38.4, 'slam', 0.35], [43.2, 'thud', 0.35], [61.95, 'thud', 0.7], [62.35, 'thud', 0.35]],
    z6: [[21.4, 'thud', 0.25], [38.2, 'thunder', 0.25], [56.2, 'bell', 0.4]],
    x4: [[5.4, 'bell', 0.5], [6.9, 'bell', 0.5], [8.4, 'bell', 0.5], [9.8, 'thud', 0.4]],
    x1: [[10.4, 'bell', 0.45], [11.9, 'bell', 0.45], [27, 'thud', 0.2]],
    x3: [[9.62, 'thud', 0.8], [9.76, 'glass', 0.5], [13.1, 'thud', 0.6], [14.2, 'creak', 0.5], [15.55, 'slam', 0.6], [18.3, 'creak', 0.7], [27.3, 'slam', 0.5], [29.8, 'rustle', 0.6], [31.7, 'glass', 0.4]],
    d3e: [[16.45, 'knock', 0.3], [24.1, 'knock', 0.3], [36.65, 'rustle', 0.6], [48.55, 'glass']],
    d3f: [[2.05, 'rustle', 0.6], [11.6, 'creak', 0.4], [13.15, 'creak', 0.7], [18.72, 'slam', 0.8], [32.8, 'creak', 0.6]],
    d3n: [[0.8, 'creak', 0.5], [2.7, 'thud', 0.25], [43.6, 'rustle', 0.3]],
    d3m: [[8.1, 'creak', 0.5], [18.5, 'thud', 0.4]],
    d2f: [[18, 'creak', 0.7], [34.55, 'slam', 0.6], [36.05, 'creak', 0.7]],
    d3d: [[1.2, 'creak', 0.6], [12.5, 'creak', 0.7], [18.3, 'creak', 0.6], [21.75, 'creak', 0.6]],
    d3g: [[13.6, 'creak', 0.5], [14.2, 'creak', 0.5], [14.8, 'creak', 0.5], [23, 'slam', 0.8], [31.8, 'creak', 0.6]],
    d3k: [[0.3, 'slam', 0.7], [17.6, 'creak', 0.6], [47.6, 'glass', 0.35], [52, 'thud', 0.4]],
    d3l: [[1.65, 'slap', 0.6], [8.5, 'slap', 0.6], [23, 'slap', 0.6], [39.75, 'thud', 0.6], [47, 'rustle', 0.5]],
    m4: [[0.6, 'bell', 0.25], [17.4, 'thud', 0.7], [26, 'rustle', 0.4], [32.7, 'thud', 0.5], [37.4, 'thud', 0.5], [57.6, 'thud', 0.4]],
    d3j: [[3, 'creak', 0.4], [22.8, 'rustle', 0.5], [29.4, 'rustle', 0.6]],
    m6: [[33, 'knock', 0.6], [33.6, 'knock', 0.6], [34, 'knock', 0.6], [34.25, 'knock', 0.6], [34.5, 'knock', 0.6], [38.6, 'rustle', 0.6], [43.6, 'rustle', 0.5], [45.2, 'rustle', 0.4], [47, 'rustle', 0.5], [65.3, 'rustle', 0.5], [72.6, 'rustle', 0.3], [75.3, 'thud', 0.6], [77.2, 'rustle', 0.5], [81, 'thud', 0.5]],
    m7: [[12, 'slap', 0.6], [18.85, 'thud', 0.8], [23.3, 'slap', 0.35], [31, 'rustle', 0.6], [31.5, 'rustle', 0.8], [31.85, 'rustle', 0.6], [51.2, 'slap', 0.4], [58.8, 'glass', 0.3], [61.7, 'glass', 0.35]],
    m8: [[1.95, 'rustle', 0.5], [2.55, 'rustle', 0.5], [24.9, 'creak', 0.3], [40, 'creak', 0.5], [62.4, 'rustle', 0.4], [63.2, 'rustle', 0.4]],
    m9: [[0.6, 'rustle', 0.5], [2.2, 'rustle', 0.35], [27, 'creak', 0.5], [33.55, 'thud', 0.7], [36.3, 'bell', 0.5]],
    n1: [[0.1, 'chime', 0.5], [1, 'chime', 0.4], [2.32, 'whistle', 0.5], [6.32, 'knock', 0.3], [13.2, 'thud', 0.35], [14.98, 'whistle', 0.5], [22.4, 'whistle', 0.5], [22.72, 'whistle', 0.4], [73.58, 'thud', 0.4], [75.35, 'knock', 0.4], [85.6, 'thud', 0.35]],
    n2: [[2.9, 'creak', 0.4], [25.4, 'creak', 0.4], [25.66, 'whistle', 0.5], [29.6, 'slap', 0.25], [29.94, 'slap', 0.25], [30.28, 'slap', 0.25], [30.62, 'slap', 0.25], [30.96, 'slap', 0.25], [33.55, 'thud', 0.35], [41.4, 'slap', 0.25], [41.74, 'slap', 0.25], [42.08, 'slap', 0.25], [55.2, 'knock', 0.3], [58.2, 'shot', 0.8], [84.7, 'rustle', 0.6]],
    n2b: [[11.7, 'creak', 0.5], [35.04, 'thud', 0.5], [35.52, 'thud', 0.55], [36, 'thud', 0.55], [41.3, 'creak', 0.5], [74.15, 'thud', 0.55], [81.75, 'thud', 0.45]],
    g3: [[11, 'creak', 0.6], [12.4, 'slam', 0.5], [19.3, 'creak', 0.6], [28.1, 'creak', 0.6], [53, 'creak', 0.6]],
    g5: [[20.4, 'creak', 0.6], [24.7, 'rustle'], [29.9, 'glass', 0.5], [36.8, 'thud', 0.8], [37.3, 'thud', 0.7]],
    n3: [[4.3, 'rustle'], [11.6, 'knock', 0.6], [14, 'thud', 0.7], [14.5, 'thud', 0.7], [15, 'thud', 0.7], [21.4, 'rustle'], [24, 'rustle'], [63, 'rustle'], [67.2, 'rustle']],
    n5: [[2.5, 'bell', 0.6], [3.6, 'creak', 0.6], [7.3, 'creak', 0.6], [18.8, 'slam', 0.7], [41.9, 'knock', 0.45], [42.82, 'knock', 0.45], [43.74, 'knock', 0.45], [44.66, 'knock', 0.45], [45.58, 'knock', 0.45], [46.5, 'knock', 0.45], [47.42, 'knock', 0.45], [48.34, 'knock', 0.45], [87, 'creak', 0.6], [102.8, 'slam', 0.8]],
    n7b: [[5.3, 'thud', 0.6], [7.4, 'rustle'], [8.8, 'rustle'], [27.2, 'knock', 0.35], [27.5, 'knock', 0.35], [28, 'knock', 0.35], [28.5, 'creak', 0.6], [39.2, 'thud'], [40.05, 'thud'], [40.75, 'thud'], [45.8, 'rustle', 0.7], [62.75, 'thud', 0.9], [77.6, 'rustle'], [93.1, 'creak', 0.6], [94.6, 'slam', 0.6]],
    n10b: [[2.2, 'slam', 0.6], [31.2, 'rustle', 0.6], [47.6, 'slap', 0.6], [53, 'thud', 0.5], [61.2, 'rustle', 0.6], [72.4, 'rustle', 0.6]],
    t1b: [[30.8, 'laugh', 0.35], [39.6, 'laugh', 0.7], [42.2, 'laugh', 0.6], [84.6, 'thud', 0.6], [85, 'laugh', 0.7], [87.6, 'laugh', 0.5], [100.8, 'laugh', 0.4]],
    t2: [[9.4, 'laugh', 0.35], [23, 'laugh', 0.5], [60.4, 'creak', 0.5]],
    t2b: [[63, 'rustle', 0.5]],
    t5: [[49.8, 'laugh', 0.4], [57.9, 'rustle'], [59.9, 'rustle', 0.6], [77.2, 'handbell'], [78.8, 'handbell'], [80.4, 'handbell'], [82, 'handbell', 0.8]],
    e2: [[4, 'creak', 0.5], [13.4, 'creak', 0.5], [19.8, 'rustle', 0.5], [31.5, 'creak', 0.5], [68.8, 'creak', 0.5]],
    e3: [[2, 'creak', 0.5], [4.3, 'creak', 0.5], [52.4, 'creak', 0.6], [100.9, 'bell', 0.5], [101.94, 'bell', 0.5], [102.98, 'bell', 0.5], [104.02, 'bell', 0.5], [105.06, 'bell', 0.5]],
    e3b: [[29.3, 'rustle', 0.35], [36.1, 'creak', 0.4], [38.9, 'thud', 0.3], [44.6, 'bell', 0.6], [46.16, 'bell', 0.6], [47.72, 'bell', 0.6], [49.28, 'bell', 0.6], [50.84, 'bell', 0.6], [52.4, 'bell', 0.6], [53.96, 'bell', 0.35], [55.52, 'bell', 0.35], [57.08, 'bell', 0.35], [58.64, 'bell', 0.35], [61.8, 'thud', 0.35], [63, 'knock', 0.5], [76.4, 'thud', 0.6], [82.8, 'thud', 0.4], [86.2, 'thud', 0.3], [86.9, 'thud', 0.3], [87.6, 'thud', 0.3], [88.3, 'thud', 0.3]],
    e3c: [[8.6, 'rustle', 0.5], [13.75, 'thud', 0.3], [20.45, 'thud', 0.6], [40.1, 'thud', 0.5]],
    f2: [[14.1, 'slap', 0.5], [17.2, 'bell', 0.45], [19, 'bell', 0.55], [20.8, 'bell', 0.6], [27.1, 'creak', 0.6], [35.8, 'creak', 0.5], [36.35, 'slam', 0.25], [41.25, 'rustle', 0.3], [44, 'creak', 0.45], [53.8, 'thud', 0.4], [66.9, 'thud', 0.35]],
    f3: [[10.6, 'creak', 0.5], [22.5, 'rustle', 0.5], [23.8, 'creak', 0.5], [27.4, 'knock', 0.35], [27.96, 'knock', 0.35], [29.47, 'knock', 0.35], [30.03, 'knock', 0.35], [30.59, 'knock', 0.35], [32.1, 'knock', 0.35], [32.66, 'knock', 0.35], [33.22, 'knock', 0.35], [33.78, 'knock', 0.35], [34.34, 'knock', 0.35], [36.14, 'knock', 0.35], [38.6, 'knock', 0.35], [41.06, 'knock', 0.35], [41.62, 'knock', 0.35], [66, 'knock', 0.4], [66.8, 'knock', 0.4], [67.8, 'knock', 0.4], [74.4, 'rustle', 0.4], [75.4, 'rustle', 0.35]],
    f4: [[14.6, 'thud', 0.3], [15.6, 'knock', 0.22], [16.1, 'knock', 0.22], [16.6, 'knock', 0.22], [17.1, 'knock', 0.22], [17.6, 'knock', 0.22], [18.1, 'knock', 0.22], [18.6, 'knock', 0.22], [19.1, 'knock', 0.22], [19.6, 'knock', 0.22], [20.1, 'knock', 0.22], [20.6, 'knock', 0.22], [21.1, 'knock', 0.22], [21.6, 'knock', 0.22], [26.5, 'rustle', 0.3]],
  };
  for (const m of KT.MEET || []) HIT[m.id] = m.id === 'meet-now' ? [1.2, 2.3, 3.4, 4.5, 6.1, 7.4].map(t => [t, 'rustle', 0.7]) : [1.5, 2.9, 4.3].map(t => [t, 'thud', 0.35]); // ribbons drawn; things let down on their cords

  function desk(ctx) { // the mixing desk; also used by the test with an offline context
    const made = new Map(), out = ctx.createDynamicsCompressor(), bus = ctx.createGain(), wet = ctx.createGain(), room = ctx.createConvolver(), master = ctx.createGain();
    const imp = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.2), ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = imp.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = rnd() * Math.pow(1 - i / d.length, 3.4); }
    room.buffer = imp; wet.gain.value = 0.22; bus.connect(out); bus.connect(room); room.connect(wet); wet.connect(out); out.connect(master); master.connect(ctx.destination);
    const sample = name => {
      if (made.has(name)) return made.get(name);
      const loop = !!LOOP[name], sec = (LOOP[name] || ONCE[name])[0], f = (loop ? LOOP[name][2] : ONCE[name][1])(), n = Math.floor(sec * SR), x = loop ? Math.floor(SR * 0.25) : 0, raw = new Float32Array(n + x);
      for (let i = 0; i < n + x; i++) raw[i] = f(i / SR);
      for (let i = 0; i < x; i++) raw[i] = raw[i] * (i / x) + raw[n + i] * (1 - i / x); // the end runs into the beginning
      const b = ctx.createBuffer(1, n, SR); b.copyToChannel(raw.subarray(0, n), 0); made.set(name, b); return b;
    };
    let bed = null;
    return {
      master,
      hit(name, vel = 1, at = 0) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = sample(name); g.gain.value = 0.7 * vel; s.connect(g); g.connect(bus); s.start(ctx.currentTime + at); },
      loop(name) {
        if (bed?.name === name) return; const t = ctx.currentTime;
        if (bed) { bed.g.gain.setTargetAtTime(0, t, 0.35); bed.s.stop(t + 2); bed = null; }
        if (!name) return;
        const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = sample(name); s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(LOOP[name][1], t, 0.6); s.connect(g); g.connect(bus); s.start(); bed = { name, s, g };
      },
    };
  }

  let ctx = null, d = null, on = false, hushed = false, now = { id: null, t: 0 };
  const level = () => d?.master.gain.setTargetAtTime(on && !hushed ? 0.85 : 0, ctx.currentTime, 0.1);
  KT.Sound = {
    AMB, HIT, bedAt, desk, available: !!AC, get on() { return on; }, get hushed() { return hushed; },
    toggle() {
      if (!AC) return false;
      if (!ctx) { ctx = new AC(); d = desk(ctx); d.master.gain.value = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); }); }
      on = !on; if (on) ctx.resume(); level(); d.loop(on ? bedAt(now.id, now.t) : null); return on;
    },
    hush(is) { if (is !== hushed) { hushed = is; level(); } }, // while the scene is paused
    scene(id, quiet) { const same = id === now.id; now = { id, t: 0 }; KT.Sound.hush(false); if (!on) return; if (id && !same && !quiet) d.hit('scenery', 0.5); d.loop(bedAt(id, 0)); },
    curtain() { if (on) d.hit('curtain', 0.7); },
    tick(t) { if (t < now.t || t > now.t + 1.5) now.t = t; // someone has gone back, or on, to another step
      if (on && now.id) { for (const [at, name, vel] of HIT[now.id] || []) if (at > now.t && at <= t) d.hit(name, vel); if (Array.isArray(AMB[now.id])) d.loop(bedAt(now.id, t)); } now.t = t; },
  };
})();
