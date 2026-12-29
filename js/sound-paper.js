/* What there is to hear. The wind is drawn in code; everything else was recorded: paper, card, fire, rain, and a few single noises. Where each recording comes from is written in snd/SOURCES.md.
   A file in snd/ holds several takes one after another. TAKES says where each begins, so that a noise is hardly ever heard twice in the same way. */
(() => {
  const KT = (window.KT ||= {}), TAU = Math.PI * 2;

  /* ---------- the wind ---------- */
  const low = (hz, sr) => { const a = 1 - Math.exp(-TAU * hz / sr); let y = 0; return x => y += (x - y) * a; };
  const high = (hz, sr) => { const l = low(hz, sr); return x => x - l(x); };
  function wind() { // nine seconds of it, a little at a time, so that the picture does not stop: call the answer again until it returns the samples
    const sr = 22050, n = 9 * sr, m = sr >> 2, x = new Float32Array(n + m), a = low(520, sr), b = high(140, sr); let i = 0;
    const blow = t => b(a(Math.random() * 2 - 1)) * (1.1 + 0.6 * Math.sin(TAU * t / 9) + 0.35 * Math.sin(TAU * t / 4.5 + 1));
    return (ms = 1e9) => {
      for (const end = performance.now() + ms; i < n + m;) { for (const to = Math.min(n + m, i + 2048); i < to; i++) x[i] = blow(i / sr); if (performance.now() > end) return null; }
      for (let j = 0; j < m; j++) x[j] = x[j] * (j / m) + x[n + j] * (1 - j / m); // the end runs into the beginning
      return { x: x.subarray(0, n), sr };
    };
  }

  /* ---------- the recordings ---------- */
  /* noise: file, then for each take [second in the file, seconds it lasts, seconds from its beginning to the moment that is meant to fall on time] */
  const TAKES = {
    rustle: ['paper', [0.15, 0.72, 0.3], [0.968, 0.53, 0.139], [1.6, 0.67, 0.3], [2.373, 0.6, 0.3], [3.069, 0.64, 0.3], [3.813, 0.62, 0.3], [4.534, 0.64, 0.3], [5.272, 1.39, 0.3], [6.759, 1.21, 0.188], [8.064, 0.79, 0.235], [8.951, 0.54, 0.3], [9.591, 0.73, 0.3], [10.418, 0.46, 0.162], [10.975, 0.54, 0.174]],
    page: ['paper', [11.611, 1.04, 0.35], [12.75, 1.02, 0.35], [13.868, 1.04, 0.35], [15.005, 1, 0.35], [16.105, 0.9, 0.35], [17.101, 1.21, 0.35], [18.409, 0.68, 0.298]],
    walk: ['paper', [19.185, 2.03, 0.2], [21.319, 1.85, 0.2], [23.272, 2.13, 0.2], [25.501, 2.11, 0.2], [27.714, 2.23, 0.2], [30.044, 1.74, 0.2], [31.888, 1.72, 0.2]],
    slide: ['paper', [33.705, 1.36, 0.12], [35.168, 0.98, 0.12], [36.247, 1.41, 0.12], [37.758, 1.5, 0.12], [39.353, 1.32, 0.075]],
    tap: ['paper', [40.77, 0.27, 0.065], [41.137, 0.25, 0.073], [41.485, 0.29, 0.105], [41.879, 0.39, 0.147], [42.372, 0.36, 0.077]],
    unfold: ['sheet', [0.15, 3.43, 0], [3.68, 2.88, 0], [6.66, 3.64, 0], [10.4, 3.05, 0], [13.549, 2.53, 0], [16.179, 2.35, 0]],
    haul: ['sheet', [18.626, 2.64, 0.2], [21.367, 2.11, 0.2], [23.575, 2.2, 0.2], [25.877, 2.06, 0.2]],
    curtain: ['sheet', [28.033, 2.53, 0], [30.658, 2.37, 0]],
    open: ['card', [0.15, 0.71, 0.12], [0.96, 0.72, 0.12], [1.779, 1.23, 0.12], [3.108, 1.54, 0.12], [4.747, 1.56, 0.12]],
    shut: ['card', [6.403, 0.39, 0.03], [6.896, 0.52, 0.072], [7.516, 0.42, 0.207], [8.037, 0.48, 0.057], [8.613, 0.55, 0.061]],
    blow: ['card', [9.261, 0.27, 0.035], [9.632, 0.37, 0.057], [10.102, 0.35, 0.107], [10.551, 0.37, 0.095], [11.021, 0.23, 0.039], [11.348, 0.38, 0.114], [11.823, 0.59, 0.215]],
    fall: ['card', [12.517, 0.7, 0.259], [13.314, 0.43, 0.14], [13.841, 0.27, 0.042], [14.212, 0.69, 0.348], [15.002, 0.61, 0.044]],
    knock: ['props', [0.15, 0.27, 0.036], [0.515, 0.31, 0.038], [0.923, 0.67, 0.031], [1.691, 0.28, 0.023], [2.066, 0.29, 0.025], [2.46, 0.63, 0.024]],
    shot: ['props', [3.188, 1, 0.061], [4.285, 1, 0.066]],
    bell: ['props', [5.383, 8.45, 0.262]],
    thunder: ['thunder', [0.15, 8.38, 0], [8.633, 8.07, 0]],
  };
  const LONG = { candle: 1, hearth: 1, blaze: 1, rain: 1 }, KEEP = ['sheet', 'paper', 'card', 'candle']; // one long recording each, for the beds; and the files that are needed again and again

  /* ---------- reading the files ---------- */
  const RATE = 32000; // enough for what is in them, and a third less to hold than 48000
  function zero(b) { // a file of takes starts with a click. All seconds are counted from it, because every decoder puts its own bit of silence in front
    const x = b.getChannelData(0), n = Math.min(x.length, Math.round(0.25 * b.sampleRate)); let top = 0, i = 0; for (let j = 0; j < n; j++) top = Math.max(top, Math.abs(x[j])); while (i < n && Math.abs(x[i]) < top / 2) i++; return i / b.sampleRate;
  }
  function library(ctx, ready = () => {}) { // the files, read one at a time in the order they are asked for. One that cannot be read is left out: its noises are simply not heard
    const have = new Map(), tries = new Map(); let queue = [], busy = false, done = null;
    const decode = data => new Promise((yes, no) => { let c = ctx; try { c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, RATE); } catch { /* an old browser: at the rate of the loudspeaker then */ } c.decodeAudioData(data, yes, no)?.catch(no); });
    const due = n => { const [k, at] = tries.get(n) || [0, 0]; return !have.has(n) && k < 4 && (!k || performance.now() - at > k * 8000); };
    async function read() {
      for (let n; (n = queue.find(due));) {
        try { const r = await fetch(`snd/${n}.mp3`, { signal: AbortSignal.timeout?.(90000) }); if (!r.ok) throw 0; const b = await decode(await r.arrayBuffer()); have.set(n, { b, zero: LONG[n] ? 0 : zero(b) }); tries.delete(n); } catch { tries.set(n, [(tries.get(n)?.[0] || 0) + 1, performance.now()]); }
        if (have.has(n)) ready(n);
      }
    }
    return {
      get: n => have.get(n),
      want(list) { queue = [...new Set(list)]; for (const n of have.keys()) if (!KEEP.includes(n) && !queue.includes(n)) have.delete(n); if (!busy) { busy = true; done = read().finally(() => { busy = false; }); } return done; }, // the big ones are let go when the scene has no use for them
    };
  }
  KT.Paper = { TAKES, LONG, KEEP, wind, library };
})();
