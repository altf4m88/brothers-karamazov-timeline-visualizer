/* The noises themselves. Each is drawn in code as a short sample, like the pictures: nothing is downloaded.
   Paper: a creased sheet gives way facet by facet; every facet is one click of about a millisecond, and their strengths follow a power law (Houle and Sethna, 1996).
   Fire: flames lapping, gas hissing, wood crackling (Andy Farnell, Designing Sound). Steps: heel and toe, a few grains each (Perry Cook, 2002). Strings: Karplus and Strong, 1983. */
(() => {
  const KT = (window.KT ||= {}), TAU = Math.PI * 2, SR = 44100;

  /* ---------- tools ---------- */
  const dice = seed => { let s = Math.imul(seed + 1, 2654435761) || 1; for (let i = 0; i < 3; i++) s ^= s << 13, s ^= s >>> 17, s ^= s << 5; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; };
  const low = (hz, sr = SR) => { const a = 1 - Math.exp(-TAU * hz / sr); let y = 0; return x => y += (x - y) * a; };
  const high = (hz, sr = SR) => { const l = low(hz, sr); return x => x - l(x); };
  const swell = (a = 0.3, p = 1) => u => { if (u <= 0 || u >= 1) return 0; const k = u < a ? Math.sin(u / a * Math.PI / 2) : Math.cos((u - a) / (1 - a) * Math.PI / 2); return u < a ? Math.pow(k, p) : k * k; }; // rises until a, then dies away
  const wait = r => -Math.log(1 - r() * 0.9999);

  function ring(x, i, amp, hz, T) { // one damped tone; T in samples
    const e = Math.exp(-1 / T), w = TAU * hz / SR, c = 2 * e * Math.cos(w), d = e * e;
    for (let j = i + 1, p = 0, q = amp * e * Math.sin(w), end = Math.min(x.length, i + T * 7); j < end; j++) { x[j] += q; const y = c * q - d * p; p = q; q = y; }
  }
  function snap(x, at, amp, hz, ms, r) { // one facet snapping over
    const i = Math.max(0, Math.round(at * SR)), T = ms * SR / 1000, k = 1.8 + r() * 0.5;
    ring(x, i, amp, Math.min(18000, hz), T); if (hz * k < 18500) ring(x, i, amp * 0.7, hz * k, T * 0.7); if (hz * k * 2 < 18500) ring(x, i, amp * 0.45, hz * k * 2, T * 0.5);
  }
  const might = r => { const m = Math.pow(10, -1.5); return Math.sqrt(Math.pow(1 - r() * (1 - m), -2) / 1000); }; // energies as E to the power -1.5, over three decades
  function crackle(x, from, to, n, amp, env, hz, ms, r, body = 0) { // facets go in small avalanches; the strong ones shake the whole sheet
    for (let k = 0; k < n;) {
      let u; do u = r(); while (r() > env(u));
      for (let t = from + u * (to - from), m = 1 + Math.floor(wait(r) * 3); m > 0 && k < n; m--, k++, t += wait(r) * 0.007) {
        const a = might(r); snap(x, t, amp * a, hz * Math.pow(2, (r() - 0.5) * 2.2), ms * (0.5 + r()), r);
        if (body && a > 0.12) ring(x, Math.max(0, Math.round(t * SR)), amp * a * 0.36, body * (0.75 + r() * 0.6), (3 + r() * 4) * SR / 1000);
      }
    }
  }
  function rub(x, from, to, amp, env, lo, hi, grain, r) { // sheet on sheet: rough noise, 12 dB an octave below lo and above hi
    const A = 1 - Math.exp(-TAU * lo / SR), B = 1 - Math.exp(-TAU * hi / SR), G = 1 - Math.exp(-TAU * grain * 4 / SR), K = 1.2 / G, i0 = Math.max(0, Math.round(from * SR)), n = Math.min(x.length - i0, Math.round((to - from) * SR));
    for (let i = 0, a = 0, a2 = 0, b = 0, c = 0, g = 0, h = 0, e = 0, e1 = 0, d = 0; i < n; i++) {
      if (!(i & 3)) { g += (r() * 2 - 1 - g) * G; h += (g - h) * G; e1 = amp * env(i / n) * (0.25 + Math.min(5, h * h * K * 6)); d = (e1 - e) / 4; }
      e += d; let w = r() * 2 - 1; a += (w - a) * A; w -= a; a2 += (w - a2) * A; w -= a2; b += (w - b) * B; c += (b - c) * B; x[i0 + i] += c * e;
    }
  }
  function tap(x, at, amp, hz, ms, bright, r) { // a card edge meeting the boards
    const i = Math.max(0, Math.round(at * SR)), M = [1, 1.62, 2.41, 3.87, 5.9];
    for (let m = 0; m < 5; m++) ring(x, i, amp * [1, 0.8, 0.65, 0.5, 0.36][m], Math.min(18000, hz * M[m] * (0.93 + r() * 0.14)), ms * [1, 0.8, 0.6, 0.45, 0.3][m] * SR / 1000);
    for (let j = 0, l = 0, n = SR * 0.03, e = 1, f = 0.3; j < n && i + j < x.length; j++, e *= 0.98, f *= 0.9955) { l += (r() * 2 - 1 - l) * 0.62; x[i + j] += l * amp * bright * (e + f) * Math.min(1, j / 8); }
  }
  function puff(x, at, amp, hz, ms, r) { // the air under a falling sheet
    const i = Math.max(0, Math.round(at * SR)), a = low(hz), b = low(hz), h = high(90), T = ms * SR / 1000, k = Math.sqrt(SR / hz);
    for (let j = 0; j < T * 7 && i + j < x.length; j++) x[i + j] += h(b(a(r() * 2 - 1))) * k * amp * Math.exp(-j / T) * Math.min(1, j / (T * 0.12));
  }

  const fade = (x, part) => { for (let i = 0, n = Math.round(x.length / part); i < n; i++) x[x.length - 1 - i] *= Math.sin(i / n * Math.PI / 2); };
  function panel(x, t, v, f, r) { // one stiff sheet standing up and hitting its stop
    rub(x, t - 0.17, t + 0.02, 0.55 * v, swell(0.88, 2.2), 450, 4300, 24, r); crackle(x, t - 0.15, t, 24, 1.1 * v, swell(0.85, 1.6), 1700, 1.5, r, 280);
    ring(x, Math.round(t * SR), 0.16 * v, f * 0.6, 0.03 * SR); puff(x, t - 0.006, 0.16 * v, 280, 26, r); tap(x, t, 0.46 * v, f, 14, 1.2, r); tap(x, t + 0.011 + r() * 0.016, 0.24 * v, f * 1.4, 9, 1.1, r); crackle(x, t, t + 0.12, 9, 0.6 * v, swell(0.05), 2000, 1.3, r, 300);
  }
  /* ---------- paper ---------- each: [seconds, variants, a lid on the sharpest peaks, (samples, dice) => draws one] */
  const PAPER = {
    step: [0.3, 12, 0.45, (x, r) => { // a card foot: heel, then toe, and the sheet that follows it
      const f = 300 + r() * 130, gap = 0.055 + r() * 0.03;
      tap(x, 0.004, 0.4, f, 6 + r() * 3, 1 + r() * 0.5, r); tap(x, 0.004 + gap, 0.2 + r() * 0.1, f * 1.3, 5 + r() * 2, 1.1 + r() * 0.6, r);
      rub(x, 0.01, 0.13 + r() * 0.07, 0.32, swell(0.35), 900, 7000, 45, r); crackle(x, 0.01, 0.2, 14, 0.7, swell(0.4), 2600, 0.9, r);
    }],
    turn: [0.32, 8, 0.6, (x, r) => { // a card flicked round
      const t = 0.12 + r() * 0.06; rub(x, 0, t + 0.04, 0.75, swell(0.75, 1.3), 1000, 7500, 60, r); crackle(x, 0, t, 22, 0.6, swell(0.7), 3200, 0.8, r);
      snap(x, t, 0.7, 1700 + r() * 900, 1.4, r); tap(x, t, 0.22, 420 + r() * 160, 5, 1.2, r); crackle(x, t, t + 0.1, 8, 0.4, swell(0.05), 3000, 0.9, r);
    }],
    fold: [0.75, 8, 0.7, (x, r) => { // a sheet folding: kneeling, sitting, rising
      const T = 0.42 + r() * 0.2; rub(x, 0, T, 0.5, swell(0.35 + r() * 0.2), 550, 5000, 34, r); crackle(x, 0.02, T, 130, 1.3, swell(0.4), 2300, 1, r, 420); tap(x, T * 0.88, 0.16, 300 + r() * 90, 7, 0.8, r);
    }],
    fall: [1, 6, 0.8, (x, r) => { // a figure going down flat
      const t = 0.16 + r() * 0.04; rub(x, 0, t, 0.4, swell(0.85), 550, 5000, 40, r); crackle(x, 0, t, 30, 0.8, swell(0.8), 2300, 1.1, r, 400);
      puff(x, t - 0.02, 0.32, 260, 34, r); tap(x, t, 0.6, 165 + r() * 40, 16, 1.2, r); tap(x, t + 0.03 + r() * 0.02, 0.4, 230 + r() * 60, 11, 1.1, r); tap(x, t + 0.11 + r() * 0.05, 0.2, 280, 8, 1, r);
      crackle(x, t, t + 0.6, 90, 1, swell(0.04), 2300, 1.1, r, 380); rub(x, t, t + 0.45, 0.4, swell(0.06), 500, 5000, 32, r);
    }],
    bend: [0.95, 6, 0.8, (x, r) => { // a stiff sheet bent: a door opening
      const T = 0.52 + r() * 0.2; crackle(x, 0, T, 90, 1.6, swell(0.35), 1500, 1.5, r, 330); rub(x, 0, T, 0.24, swell(0.4), 450, 4000, 26, r);
      for (let t = 0.03, k = 0; t < T; t += 0.018 + r() * 0.05, k++) { const u = t / T; snap(x, t, (0.2 + 0.3 * r()) * swell(0.4)(u), (800 + r() * 500) * (1 + 0.6 * u), 2, r); }
    }],
    flap: [0.7, 6, 0.9, (x, r) => { // a card shut against its frame: a door closing
      const t = 0.12 + r() * 0.03; rub(x, 0, t + 0.02, 0.36, swell(0.85, 1.5), 500, 5000, 40, r); crackle(x, 0, t, 16, 0.6, swell(0.8), 2000, 1.2, r, 350);
      puff(x, t - 0.012, 0.3, 300, 22, r); tap(x, t, 0.6, 235 + r() * 60, 13, 1.4, r); tap(x, t + 0.014 + r() * 0.012, 0.42, 350 + r() * 80, 9, 1.3, r); crackle(x, t, t + 0.25, 34, 0.9, swell(0.03), 2100, 1.2, r, 350); rub(x, t, t + 0.2, 0.3, swell(0.05), 500, 5000, 40, r);
    }],
    crisp: [0.7, 8, 0.7, (x, r) => { // thin paper: letters, notes, envelopes
      const T = 0.36 + r() * 0.2, n = 2 + Math.floor(r() * 2); for (let k = 0; k < n; k++) { const a = T * k / n, b = a + T / n * (0.9 + r() * 0.5); rub(x, a, b, 0.55, swell(0.3 + r() * 0.3), 1300, 9000, 70, r); crackle(x, a, b, 70, 1.2, swell(0.35), 3000, 0.8, r); }
    }],
    clap: [0.6, 6, 1.1, (x, r) => { // two cards struck together: a blow
      const t = 0.03; rub(x, 0, t, 0.4, swell(0.9, 2), 600, 6000, 60, r); snap(x, t, 1, 1200 + r() * 300, 2.2, r); tap(x, t, 0.8, 330 + r() * 90, 12, 2, r); tap(x, t + 0.004, 0.5, 640 + r() * 120, 7, 1.4, r); puff(x, t, 0.3, 320, 16, r);
      crackle(x, t, t + 0.3, 50, 1, swell(0.03), 2500, 1, r, 420); rub(x, t, t + 0.16, 0.4, swell(0.04), 600, 6000, 50, r);
    }],
    tap: [0.3, 8, 0.55, (x, r) => { // something small set down
      tap(x, 0.003, 0.45, 330 + r() * 170, 7 + r() * 4, 1.2 + r() * 0.5, r); if (r() < 0.6) tap(x, 0.02 + r() * 0.03, 0.2, 480 + r() * 160, 5, 1.2, r); crackle(x, 0, 0.12, 10, 0.5, swell(0.08), 2600, 0.9, r);
    }],
    slide: [1.1, 6, 0.6, (x, r) => { // one sheet drawn across another
      const T = 0.6 + r() * 0.35; rub(x, 0, T, 0.6, swell(0.3 + r() * 0.3), 500, 5000, 24, r); crackle(x, 0, T, 50, 0.8, swell(0.4), 2300, 1, r, 380); tap(x, T * 0.95, 0.14, 320, 7, 0.9, r);
    }],
    sleeve: [0.5, 8, 0.5, (x, r) => { // an arm moving: hardly more than a breath of paper
      const T = 0.24 + r() * 0.18; rub(x, 0, T, 0.5, swell(0.35 + r() * 0.25), 900, 6500, 36, r); crackle(x, 0.02, T, 14, 0.5, swell(0.4), 2600, 0.9, r);
    }],
    unfold: [2.9, 5, 1.1, (x, r) => { // a set opening like a pop-up book: the old sheets fold away, the new ones stand up one behind the other, the figures are let down
      rub(x, 0, 0.75, 0.16, swell(0.4), 450, 4000, 14, r); for (const [t, v] of [[0.02, 0.8], [0.24 + r() * 0.05, 0.65], [0.44 + r() * 0.06, 0.5]]) { rub(x, t, t + 0.24, 0.42 * v, swell(0.2), 450, 4000, 24, r); crackle(x, t, t + 0.2, 34, 1.2 * v, swell(0.2), 1800, 1.4, r, 290); }
      const n = 4 + Math.floor(r() * 3), O = Array.from({ length: n }, r); for (let k = 0; k < n; k++) panel(x, 0.8 + 0.66 * (k + 0.5 * O[k]) / (n - 0.5), 0.55 + 0.45 * O[(k + 2) % n], 175 + 110 * O[(k + 1) % n], r);
      for (let k = 0; k < 3; k++) tap(x, 1.5 + k * 0.13 + r() * 0.06, 0.1 - k * 0.025, 240 + r() * 90, 9, 0.9, r); // they rock a little
      rub(x, 1.62, 2.3, 0.14, swell(0.45), 700, 6000, 22, r); crackle(x, 1.6, 2.6, 40, 0.7, swell(0.35), 2400, 1, r, 380); for (let k = 0; k < 3; k++) tap(x, 1.93 + k * 0.06 + r() * 0.05, 0.13 + r() * 0.06, 330 + r() * 120, 7, 1.3, r);
    }],
    haul: [1.9, 5, 0.9, (x, r) => { // one room drawn away and another let in, before our eyes
      const T = 1.3; rub(x, 0, T, 0.3, swell(0.5), 450, 4000, 11, r); crackle(x, 0, T, 90, 1.1, swell(0.5), 1800, 1.3, r, 280);
      for (let k = 0, n = 3 + Math.floor(r() * 2); k < n; k++) panel(x, T - 0.26 + (k + r() * 0.5) * 0.12, 0.4 + r() * 0.4, 190 + r() * 110, r); crackle(x, T, T + 0.4, 20, 0.6, swell(0.1), 2200, 1.1, r, 330);
    }],
    curtain: [3.1, 2, 1, (x, r) => { // the big sheet in front, gathered up fold by fold
      rub(x, 0, 2.7, 0.2, swell(0.4), 400, 3400, 9, r);
      for (let t = 0.05; t < 2.45;) { const v = (0.6 + 0.4 * r()) * Math.sqrt(swell(0.4)(0.06 + t / 2.8)); rub(x, t, t + 0.24, 0.62 * v, swell(0.25), 420, 3900, 24, r); crackle(x, t, t + 0.2, 34, 1.4 * v, swell(0.2), 1650, 1.5, r, 260); puff(x, t + 0.01, 0.16 * v, 260, 34, r); t += 0.17 + r() * 0.05 + 0.03 * t; }
      tap(x, 2.62, 0.24, 180, 15, 0.9, r); crackle(x, 2.6, 3, 16, 0.5, swell(0.1), 2000, 1.2, r, 300);
    }],
    stir: [2.4, 4, 0.7, (x, r) => { // a full house shifting its papers, sheet after sheet, some way off
      const y = new Float32Array(x.length), n = 13; rub(y, 0, 2.2, 0.05, swell(0.25), 550, 4600, 8, r);
      for (let k = 0; k < n; k++) { const t = 1.8 * Math.pow((k + r()) / n, 1.2), T = 0.12 + r() * 0.24, v = (0.18 + 0.82 * r() * r()) * (1 - 0.45 * t / 1.8); rub(y, t, t + T, 0.5 * v, swell(0.3 + r() * 0.3), 600, 5200, 30, r); crackle(y, t, t + T, 30, 1.6 * v, swell(0.4), 2300, 1, r, 380); if (r() < 0.45) tap(y, t + T * 0.8, 0.2 * v, 260 + r() * 200, 8, 0.9, r); }
      const a = low(4200), b = low(6000); for (let i = 0; i < x.length; i++) x[i] = b(a(y[i])) * 1.5;
    }],
  };

  /* ---------- what is neither paper nor alive, and carries the story ---------- */
  const OTHER = {
    knock: [0.35, 6, 0.9, (x, r) => { const f = 205 + r() * 14; tap(x, 0.003, 0.7, f, 15, 1.2, r); tap(x, 0.0045, 0.75, f * 2.3, 9, 0.8, r); puff(x, 0.002, 0.2, 300, 16, r); }], // knuckles on a door
    shot: [1.7, 2, 1.4, (x, r) => { const t = 0.004; snap(x, t, 2.6, 1900, 0.9, r); puff(x, t, 1.5, 4200, 13, r); puff(x, t, 0.9, 420, 60, r); puff(x, t + 0.03, 0.3, 900, 190, r); for (let k = 0; k < 5; k++) puff(x, t + 0.09 + r() * 0.4, 0.2 * r(), 700, 90, r); }],
    glass: [1.3, 3, 1.3, (x, r) => { // a pane or a bottle going to pieces
      rub(x, 0, 0.05, 1.6, swell(0.05), 2500, 14000, 200, r); tap(x, 0.002, 0.4, 520, 9, 1.4, r);
      for (let k = 0; k < 64; k++) { const t = k < 34 ? r() * 0.06 : 0.03 + wait(r) * 0.2, f = 2300 * Math.pow(4.6, r()), T = (0.008 + 0.06 * r() * r()) * SR, a = 0.75 * might(r) + 0.05, i = Math.round(t * SR); ring(x, i, a, f, T); ring(x, i, a * 0.6, Math.min(17000, f * (1.5 + r() * 0.4)), T * 0.6); }
    }],
    clink: [1, 4, 0.8, (x, r) => { // two glasses touching, sometimes twice; a rim rings in modes that go up nearly as the squares
      const F = [1150 + r() * 350, 1700 + r() * 450]; for (const [t, v] of r() < 0.5 ? [[0.002, 1], [0.04 + r() * 0.03, 0.4]] : [[0.002, 1]]) {
        for (const f of F) for (const [k, a, T] of [[1, 0.1, 0.17], [2.32, 0.24, 0.11], [4.25, 0.26, 0.06], [6.63, 0.18, 0.03], [9.38, 0.1, 0.014]]) if (f * k < 18000) ring(x, Math.round(t * SR), a * v * (0.6 + 0.8 * r()), f * k * (0.985 + 0.03 * r()), T * SR);
        rub(x, t, t + 0.005, 0.5 * v, swell(0.1), 2500, 13000, 400, r);
      }
    }],
    handbell: [2.6, 3, 1.2, (x, r) => { // the President's, shaken; it goes on ringing when the hand has stopped
      for (let k = 0; k < 9; k++) { const i = Math.round((0.015 + k * 0.135 + r() * 0.022) * SR), v = (0.62 + 0.38 * r()) * (k % 2 ? 0.8 : 1); for (const [f, a, T] of [[1980, 0.16, 0.5], [1989, 0.1, 0.42], [4730, 0.2, 0.2], [5120, 0.12, 0.14], [8650, 0.14, 0.06], [12300, 0.07, 0.025]]) ring(x, i, a * v * (0.8 + 0.4 * r()), f, T * SR); rub(x, i / SR, i / SR + 0.004, 0.35 * v, swell(0.1), 2500, 12000, 400, r); }
      fade(x, 4);
    }],
  };
  const HALF = { // the slow deep ones, at half the rate: every frequency is written double
    bell: [7, 2, 2, (x, r) => { // hum, prime, tierce, quint, nominal and what lies above them; every one is two tones a hair apart, so it beats
      for (const [k, a, T] of [[0.5, 0.3, 3.4], [1, 0.45, 2.2], [1.19, 0.5, 1.7], [1.5, 0.2, 1], [2, 0.8, 1.5], [2.52, 0.3, 0.8], [2.67, 0.24, 0.7], [3.01, 0.62, 1], [4.17, 0.46, 0.7], [5.42, 0.32, 0.45], [6.79, 0.22, 0.3], [8.2, 0.14, 0.2]]) for (const [d, v] of [[-1, 1], [1, 0.3]]) ring(x, 20 + Math.floor(r() * 12), a * v * 0.16, 2 * (318 * k + d * (0.25 + 0.3 * r())), T * SR / 2);
      rub(x, 0, 0.03, 0.14, swell(0.1), 1600, 12000, 200, r); fade(x, 2);
    }],
    thunder: [5, 2, 2, (x, r) => { // a crack, then the rest of the lightning, arriving from further and further off: lower, slower, fainter
      for (let k = 0; k < 9; k++) snap(x, 2 * (0.015 + r() * 0.09), 0.5 * r(), 2 * (900 + r() * 1400), 3, r);
      for (let k = 0; k < 3; k++) { const t = 0.02 + k * 0.055, v = 1 - k * 0.2; puff(x, t * 2, 0.62 * v, 2 * (105 + 60 * r()), 2 * (120 + 170 * r()), r); puff(x, t * 2, 0.55 * v, 2 * (560 + 500 * r()), 2 * (45 + 70 * r()), r); }
      for (let k = 0; k < 9; k++) { const t = 0.12 + 3 * Math.pow((k + r()) / 9, 1.15), T = 0.5 + r() * 0.9, far = Math.exp(-t * 0.55); rub(x, 2 * t, 2 * (t + T), (0.5 + 0.7 * r()) * (0.25 + 0.95 * far), swell(0.22 + 0.2 * r()), 2 * 32, 2 * (110 + 520 * far * far), 2 * 7, r); }
      fade(x, 2);
    }],
  };
  /* ---------- beds: [seconds, sample rate, maker, evened out to this mean level]; each runs back into its own beginning ---------- */
  const bedOf = (x, n) => { for (let i = n; i < x.length; i++) x[i - n] += x[i]; return x.subarray(0, n); };
  const BED = {
    wind: [9, 22050, () => { const a = low(520, 22050), b = high(140, 22050); return t => b(a(Math.random() * 2 - 1)) * (1.1 + 0.6 * Math.sin(TAU * t / 9) + 0.35 * Math.sin(TAU * t / 4.5 + 1)); }],
    flame: [7, 22050, () => { // one small flame. A flame puffs about 1.5 / sqrt(its width in metres) times a second: a candle some twelve times, a hearth three, a house once
      const q = () => Math.random() * 2 - 1, a = low(560, 22050), a2 = low(800, 22050), b = high(190, 22050), c = low(12, 22050), d = low(12, 22050), e = low(1.3, 22050); return () => { const u = d(c(q())) * 75, g = 1 + e(q()) * 42; return b(a2(a(q()))) * (0.22 + Math.min(2, u * u)) * Math.min(1.9, Math.max(0.12, g)); }; }, 0.1],
    roar: [9, 22050, () => { // many flames together
      const q = () => Math.random() * 2 - 1, a = low(190, 22050), a2 = low(190, 22050), b = high(38, 22050), m = low(1100, 22050), m2 = high(260, 22050), h = high(2400, 22050), c = low(3, 22050), d = low(3, 22050), c2 = low(5, 22050), d2 = low(5, 22050);
      return () => { const u = d(c(q())) * 150, v = d2(c2(q())) * 120, k = 0.45 + Math.min(2.6, u * u * 0.6), j = 0.4 + Math.min(3, v * v * 0.6); return b(a2(a(q()))) * 3 * k + m2(m(q())) * 0.62 * (k * 0.5 + j * 0.5) + h(q()) * 0.05 * j; }; }, 0.2],
  };
  const ROUND = { // [seconds, draws into the samples]
    spit: [13, (x, r) => { for (let k = 0; k < 9; k++) { const t = 13 * (k + r()) / 9; snap(x, t, 0.12 + 0.5 * might(r), 1800 + r() * 2600, 0.8 + r(), r); if (r() < 0.3) crackle(x, t, t + 0.09, 6, 0.4, swell(0.2), 2600, 0.9, r); } }],
    embers: [11, (x, r) => { // wood: lone ticks, and now and then a run of them
      for (let k = 0; k < 44; k++) snap(x, 11 * (k + r()) / 44, 0.7 * might(r), 1800 + r() * 4500, 0.7 + r(), r);
      for (let k = 0; k < 13; k++) { const t = 11 * (k + r()) / 13; crackle(x, t, t + 0.08 + r() * 0.4, 5 + Math.floor(r() * 16), 1.1, swell(0.1), 2900, 1.1, r, 520); if (r() < 0.4) { snap(x, t, 0.8, 1100 + r() * 700, 2.2, r); puff(x, t, 0.2, 600, 10, r); } }
    }],
    rain: [6, (x, r) => { rub(x, 0, 6.2, 0.16, u => Math.min(1, u * 31, (1 - u) * 31), 700, 5200, 60, r); for (let k = 0; k < 2300; k++) snap(x, 6 * r(), 0.75 * might(r), 1500 * Math.pow(4, r()), 0.6 + r() * 0.7, r); }],
    train: [5.6, (x, r) => { // the joints of the rails
      for (let k = 0; k < 4; k++) for (const [d, v] of [[0.1, 1], [0.27, 0.75]]) { const t = k * 1.4 + d; tap(x, t, 0.34 * v, 175 + r() * 20, 34, 0.5, r); tap(x, t + 0.012, 0.2 * v, 520 + r() * 60, 12, 0.6, r); puff(x, t, 0.3 * v, 320, 50, r); }
      const a = low(210), b = low(420), c = low(1400), d = high(500), q = 0.2 * SR, n = 5.6 * SR; for (let i = 0; i < n + q; i++) { const g = Math.min(1, i / q, (n + q - i) / q), s = 0.75 + 0.25 * Math.sin(TAU * i / SR / 1.4 + 1); x[i] += (b(a(r() * 2 - 1)) * 2.6 + d(c(r() * 2 - 1)) * 0.16 * s) * g * 0.5; }
    }],
    press: [5.6, (x, r) => { for (let k = 0; k < 4; k++) { const t = k * 1.4; tap(x, t + 0.06, 0.6, 118 + r() * 10, 34, 0.7, r); puff(x, t + 0.06, 0.3, 260, 40, r); tap(x, t + 0.1, 0.24, 330, 10, 1, r); rub(x, t + 0.36, t + 0.66, 0.42, swell(0.6), 600, 5200, 26, r); crackle(x, t + 0.4, t + 0.7, 26, 0.9, swell(0.6), 2300, 1, r, 380); tap(x, t + 0.74, 0.34, 210 + r() * 12, 18, 0.8, r); rub(x, t + 0.94, t + 1.16, 0.34, swell(0.7), 700, 6000, 40, r); tap(x, t + 1.15, 0.16, 420, 7, 1.2, r); } }], // a sheet in, a sheet out
    clock: [2, (x, r) => { for (const [t, f] of [[0.05, 1], [1.05, 0.84]]) for (const [d, v] of [[0, 0.5], [0.007, 1], [0.021, 0.35]]) { const i = Math.round((t + d) * SR); ring(x, i, 0.22 * v, 2350 * f, 0.0035 * SR); ring(x, i, 0.15 * v, 4100 * f, 0.002 * SR); ring(x, i, 0.2 * v, 690 * f, 0.007 * SR); } }],
    harness: [6.72, (x, r) => { // card hooves at a trot, and small bells on the collar: many light collisions, each in the same five places of the spectrum (Cook)
      const B = Array.from({ length: 16 }, () => 0.87 + 0.27 * r());
      for (let k = 0; k < 16; k++) {
        const t = k * 0.42 + 0.02; for (let j = 0, m = k % 2 ? 13 : 22; j < m; j++) { const i = Math.round((t + Math.min(0.36, wait(r) * 0.06)) * SR), b = B[Math.floor(r() * 16)], v = 0.012 + 0.22 * might(r); for (const [f, a, T] of [[2500, 1, 0.03], [5300, 1, 0.02], [6500, 1, 0.015], [8300, 0.5, 0.01], [9800, 0.3, 0.008]]) ring(x, i, a * v * (0.4 + 1.2 * r()), f * b, T * SR); }
        for (const [d, v] of [[0, 1], [0.13, 0.6], [0.21, 0.8]]) tap(x, t + d + r() * 0.008, 0.16 * v, 270 + r() * 90, 8, 0.9, r);
      }
    }],
    zither: [7.2, (x, r) => { // "fiddles and zithers" (VIII.8): a little dance tune of our own
      const B = 0.225, hz = n => 220 * Math.pow(2, n / 12), T = [12, 15, 19, 19, 17, 15, 14, 15, 17, 17, 20, 19, 17, 15, 14, null, 19, 19, 17, 15, 14, 15, 17, 14, 15, 12, 14, 11, 12, 12, 12, null], G = [0, -5, 0, -5, -7, 0, -5, -1, 0, -5, -1, -5, -7, -5, 0, 0];
      const say = (t, n, v, sec) => string(x, t + r() * 0.012, hz(n), v * (0.85 + 0.3 * r()), sec, r);
      for (let i = 0; i < 32; i++) { if (T[i] != null) say(i * B, T[i], 0.34, 1.1); if (i % 2) { say(i * B, G[i >> 1], 0.12, 0.4); say(i * B + 0.012, G[i >> 1] + (i >> 1 === 1 ? 4 : 3), 0.1, 0.4); } else say(i * B, G[i >> 1] - 12, 0.32, 1.3); }
    }],
  };
  function string(x, at, hz, amp, sec, r) { // a plucked string: a burst of noise going round and round, a little duller each time
    const p = SR / hz - 0.5, n = Math.floor(p), f = p - n, c = (1 - f) / (1 + f), L = new Float32Array(n), i0 = Math.round(at * SR), loss = Math.pow(0.001, 1 / (hz * sec * 1.6)), pick = Math.max(1, Math.round(n * 0.13));
    for (let i = 0, y = 0; i < n; i++) { y += (r() * 2 - 1 - y) * 0.55; L[i] = y; } for (let i = n - 1; i >= pick; i--) L[i] -= L[i - pick] * 0.9;
    for (let i = 0, j = 0, l = 0, a = 0, u = 0, end = Math.min(x.length - i0, Math.round(sec * SR)); i < end; i++) { const y = L[j], m = (y + l) * 0.5 * loss; l = y; const q = c * m + u - c * a; u = m; a = q; L[j] = q; if (++j === n) j = 0; x[i0 + i] += y * amp * Math.min(1, (end - i) / 900); }
  }
  const seed = (name, k) => dice(k * 97 + name.length * 13 + name.charCodeAt(0) * 7 + name.charCodeAt(1));
  function draw(name, k = 0) { // the samples and their rate
    const o = PAPER[name] || OTHER[name] || HALF[name], sr = HALF[name] ? SR / 2 : SR; if (o) { const x = new Float32Array(Math.round(o[0] * sr)), lid = o[2]; o[3](x, seed(name, k)); for (let i = 0; i < x.length; i++) x[i] = lid * Math.tanh(x[i] / lid); return { x, sr }; }
    if (ROUND[name]) { const [sec, f] = ROUND[name], x = new Float32Array(Math.round((sec + 1.5) * SR)); f(x, seed(name, k)); return { x: bedOf(x, Math.round(sec * SR)), sr: SR }; }
    return begin(name)();
  }
  function begin(name, k = 0) { // the long beds, a little at a time, so that the picture does not stop: call it again until it answers
    if (!BED[name]) return () => draw(name, k);
    const [sec, sr, f, even] = BED[name], g = f(), n = Math.round(sec * sr), m = sr >> 2, x = new Float32Array(n + m); let i = 0;
    return (ms = 1e9) => {
      for (const end = performance.now() + ms; i < n + m;) { for (const to = Math.min(n + m, i + 2048); i < to; i++) x[i] = g(i / sr); if (performance.now() > end) return null; }
      for (let j = 0; j < m; j++) x[j] = x[j] * (j / m) + x[n + j] * (1 - j / m); // the end runs into the beginning
      const y = x.subarray(0, n); if (even) { let e = 0; for (const v of y) e += v * v; e = even / Math.sqrt(e / n); for (let j = 0; j < n; j++) y[j] *= e; } return { x: y, sr };
    };
  }
  const kinds = name => (PAPER[name] || OTHER[name] || HALF[name])?.[1] || (ROUND[name] || BED[name] ? 1 : 0); // how many there are of one noise
  KT.Paper = { PAPER, OTHER, HALF, BED, ROUND, draw, begin, kinds };
})();
