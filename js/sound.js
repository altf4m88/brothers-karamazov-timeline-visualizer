/* Sound, off until asked for: paper on a stage, with wind and fire round it. Nothing is downloaded: js/sound-paper.js draws the noises, js/sound-score.js says when they are heard, and this is the mixing desk. */
(() => {
  const KT = (window.KT ||= {}), AC = window.AudioContext || window.webkitAudioContext, P = KT.Paper, S = KT.Score, now = () => performance.now() / 1000;

  /* how loud each noise is at strength 1 */
  const LEVEL = { step: 0.62, turn: 0.26, fold: 0.41, sleeve: 0.21, fall: 1.1, bend: 0.64, flap: 1.1, crisp: 0.46, clap: 2.3, tap: 1.2, slide: 0.3, unfold: 1.15, haul: 0.78, curtain: 0.82, stir: 0.89, knock: 1.47, shot: 1.9, glass: 0.66, clink: 0.22, handbell: 0.33, bell: 0.71, thunder: 0.87 };
  /* every bed is made of layers: [sample, level, speed, cut off above so many hertz] */
  const BEDS = {
    wind: [['wind', 0.5]], breeze: [['wind', 0.17]], indoors: [['wind', 0.2, 1, 420]], // the same wind: over the snow, on a summer day, and through a wall
    candle: [['flame', 0.23], ['spit', 0.45]], stove: [['roar', 0.21], ['embers', 0.7]], blaze: [['roar', 0.44, 0.72], ['roar', 0.44, 1.13], ['embers', 1.2], ['embers', 1, 0.8]], embers: [['embers', 0.45]],
    rain: [['rain', 1]], train: [['train', 0.9]], press: [['press', 0.75]], clock: [['clock', 0.7]], harness: [['harness', 0.65]], zither: [['zither', 0.6]], far: [['zither', 0.5, 1, 500]],
  };
  const LOUD = /wind|rain|train|press|blaze|harness|zither/, SMALL = /step|turn|fold|sleeve|slide|crisp|tap/; // against these the paper has to speak up, and the small noises most of all

  function desk(ctx) { // also used by the tests, with an offline context
    const node = v => { const g = ctx.createGain(); g.gain.value = v; return g; }, bus = node(1), card = node(1), near = node(0.4), wet = node(0.22), third = node(1 / 3), master = node(1), room = ctx.createConvolver(), out = ctx.createDynamicsCompressor(), lid = ctx.createWaveShaper();
    const hall = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.2), ctx.sampleRate); for (let c = 0; c < 2; c++) { const x = hall.getChannelData(c); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3.4); } room.buffer = hall;
    lid.curve = Float32Array.from({ length: 3073 }, (_, i) => { const v = (i - 1536) / 512, a = Math.abs(v); return a < 0.75 ? v : Math.sign(v) * (0.75 + 0.4 * Math.tanh((a - 0.75) / 0.4)); }); // nothing louder than a loudspeaker can take
    for (const way of [[bus, out], [bus, room], [card, out], [card, near, room], [room, wet, out], [out, third, lid, master, ctx.destination]]) way.reduce((a, b) => (a.connect(b), b)); // wind, fire and bells fill the hall; paper is close by

    const made = new Map(), begun = new Map(), last = {}, beds = new Map(); let voices = [], big = null, loud = false;
    function make(name, k = 0, ms) { // one sample; with ms only a little at a time, and null until it is ready
      const key = name + k; if (made.has(key)) return made.get(key); if (!begun.has(key)) begun.set(key, P.begin(name, k)); const got = begun.get(key)(ms); if (!got) return null;
      const b = ctx.createBuffer(1, got.x.length, got.sr); b.copyToChannel(got.x, 0); made.set(key, b); begun.delete(key); return b;
    }
    const play = (name, k, speed) => { const s = ctx.createBufferSource(); s.buffer = make(name, k); s.playbackRate.value = speed; return s; };
    return {
      master, make, has: (name, k) => made.has(name + k),
      hit(name, v = 1, at = 0, side = 0) {
        const n = P.kinds(name), paper = !!P.PAPER[name], t = ctx.currentTime + Math.max(0, at); voices = voices.filter(q => q[1] > ctx.currentTime); if (!n || paper && voices.filter(q => q[0] <= t && q[1] > t).length > 23) return;
        let k = Math.floor(Math.random() * n); if (n > 1 && k === last[name]) k = (k + 1) % n; last[name] = k; // never the same one twice running
        const s = play(name, k, paper ? Math.pow(2, (Math.random() - 0.5) * 0.2) : 1), g = node(LEVEL[name] * v * (paper ? 0.88 + Math.random() * 0.24 : 1) * (loud && SMALL.test(name) ? 1.35 : 1)), way = [s, g]; if (side && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = side; way.push(p); }
        [...way, paper ? card : bus].reduce((a, b) => (a.connect(b), b)); if (name === 'unfold' || name === 'curtain') { big?.gain.setTargetAtTime(0, t, 0.06); big = g; } // whoever leafs through quickly hears only the last one
        voices.push([t, t + s.buffer.duration]); s.start(t);
      },
      loop(names, at = 0) { // the beds to be heard from now on, as one string
        const want = names ? names.split(' ') : [], t = ctx.currentTime + at; loud = LOUD.test(names); card.gain.setTargetAtTime(loud ? 1.45 : 1, t, 0.6);
        for (const [name, L] of beds) if (!want.includes(name)) { for (const [s, g] of L) { g.gain.setTargetAtTime(0, t, 0.35); s.stop(t + 2); } beds.delete(name); }
        for (const name of want) if (!beds.has(name)) beds.set(name, BEDS[name].map(([from, v, speed = 1, cut]) => {
          const s = play(from, 0, speed), g = node(0), way = [s, g, bus]; s.loop = true; g.gain.setTargetAtTime(v, t, 0.6); if (cut) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 0.5; way.splice(1, 0, f); }
          way.reduce((a, b) => (a.connect(b), b)); s.start(t, name === 'wind' ? 0 : Math.random() * s.buffer.duration); return [s, g];
        }));
      },
    };
  }

  /* ---------- in the page ---------- */
  let ctx = null, d = null, on = false, hushed = false, id = null, score = [], next = 0, was = 0, when = 0, todo = [], busy = false, veil = [false, -9];
  const level = () => d?.master.gain.setTargetAtTime(on && !hushed ? 0.85 : 0, ctx.currentTime, 0.1), idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 500 }) : f => setTimeout(f, 60);
  const seek = t => { next = score.findIndex(e => e[0] > t); if (next < 0) next = score.length; };
  function prepare() { // noises are drawn one at a time, while the page has nothing else to do
    while (todo.length && d.has(...todo[0])) todo.shift(); if (!on || busy || !todo.length) return;
    busy = true; idle(() => { busy = false; if (on && todo.length) d.make(...todo[0], 5); prepare(); });
  }
  function open() { // the score of this scene; first what it needs is drawn, then everything made of paper
    score = id ? S.events(id) : []; const beds = id ? (S.AMB[id] || [[0, S.bedAt(id, 0)]]).flatMap(b => b[1].split(' ')) : [];
    todo = [...new Set(['unfold', 'curtain', ...score.map(e => e[1]), ...Object.keys(P.PAPER)])].flatMap(n => Array.from({ length: P.kinds(n) }, (_, k) => [n, k])); todo.splice(5, 0, ...[...beds, 'wind', 'candle', 'stove'].flatMap(b => (BEDS[b] || []).map(l => [l[0], 0]))); prepare();
  }
  KT.Sound = {
    AMB: S.AMB, HIT: S.HIT, events: S.events, bedAt: S.bedAt, LEVEL, BEDS, desk, available: !!AC, get on() { return on; }, get hushed() { return hushed; },
    toggle() {
      if (!AC) return false;
      if (!ctx) { ctx = new AC(); d = desk(ctx); d.master.gain.value = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); }); }
      on = !on; if (on) { ctx.resume(); open(); seek(was); } else setTimeout(() => { if (!on) ctx.suspend(); }, 2500); level(); d.loop(on ? S.bedAt(id, was) : ''); return on;
    },
    hush(is) { if (is !== hushed) { hushed = is; level(); } }, // while the scene is paused
    scene(to, how) { // how: 'shut' behind the curtain, 'still' where nothing moves
      const same = to === id; id = to; was = next = 0; when = now(); KT.Sound.hush(false); if (!on) return;
      if (id && !same && how !== 'shut') d.hit(how === 'still' ? 'slide' : 'unfold'); d.loop(S.bedAt(id, 0)); open();
    },
    curtain(down) { const t = now(); if (on && (!!down !== veil[0] || t - veil[1] > 3)) d.hit(down ? 'haul' : 'curtain'); veil = [!!down, t]; }, // it may be asked for again while it is still on its way
    tick(t) { // t: the clock of the stage, which slows down for a slow reader
      const real = now(), gone = real - when, jump = t < was || t > was + 0.6 + gone, speed = jump || gone < 0.01 ? 0 : Math.min(1.25, (t - was) / gone);
      if (on && id) {
        if (jump) seek(t); // someone has gone back, or on, to another step
        const lag = Math.min(0.25, ctx.outputLatency || 0), until = t + speed * (0.13 + lag); // a little ahead, so that it falls on the second
        for (; next < score.length && score[next][0] <= until; next++) { const [at, name, v, side] = score[next]; if (at > t - 0.3) d.hit(name, v, speed > 0.1 ? (at - t) / speed - lag : 0, side); }
        d.loop(S.bedAt(id, t));
      }
      was = t; when = real;
    },
  };
})();
