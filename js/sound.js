/* Sound, off until asked for: paper on a stage in a quiet room, with wind or fire round it. js/sound-paper.js holds the noises, js/sound-score.js says when they are heard, and this is the mixing desk.
   Nothing is fetched before the sound is switched on, and then first what the scene on the stage needs. */
(() => {
  const KT = (window.KT ||= {}), AC = window.AudioContext || window.webkitAudioContext, P = KT.Paper, S = KT.Score, now = () => performance.now() / 1000;

  /* how loud each noise is at strength 1; all takes of one kind are equally loud in their file */
  const LEVEL = { rustle: 0.95, page: 0.92, walk: 0.88, slide: 0.78, tap: 0.84, open: 1, shut: 1.05, blow: 1.4, fall: 1.15, unfold: 1, haul: 0.9, curtain: 0.95, knock: 1.1, shot: 1.65, bell: 0.84, thunder: 1.1 };
  /* the beds. The wind is one sound at three distances: over the snow, on a summer day, and through a wall. The others: [file, level, cut off above so many hertz] */
  const WIND = { wind: [0.5], breeze: [0.17], indoors: [0.2, 420] };
  const BEDS = { candle: ['candle', 0.47], embers: ['hearth', 0.76, 3500], stove: ['hearth', 1.25], blaze: ['blaze', 2.5], rain: ['rain', 1.1] };
  /* how much the paper has to speak up against the loud ones; and which noises need it most, because the wind covers them. Those that are not named are heard anyway */
  const LIFT = { wind: 2.6, rain: 1.9, blaze: 2, breeze: 1.4, stove: 1.4 }, NEED = { shut: 1.9, blow: 1.4, open: 1.2, rustle: 1.15, walk: 1.1, slide: 1.1, page: 1.1, haul: 1, tap: 0.9, fall: 0.9, knock: 0.9 };

  function desk(ctx, ready) { // also used by the tests, with an offline context: await its load() first
    const node = v => { const g = ctx.createGain(); g.gain.value = v; return g; }, join = way => way.reduce((a, b) => (a.connect(b), b)), files = P.library(ctx, ready);
    const air = (sec, power, dull = 0) => { // the echo of a room; dull: how fast its highs die away
      const b = ctx.createBuffer(2, Math.floor(ctx.sampleRate * sec), ctx.sampleRate); for (let c = 0; c < 2; c++) { const x = b.getChannelData(c); for (let i = 0, y = 0; i < x.length; i++) { const u = i / x.length; y += (Math.random() * 2 - 1 - y) * (dull ? 0.5 * Math.pow(1 - u, dull) + 0.04 : 1); x[i] = y * Math.pow(1 - u, power); } } const r = ctx.createConvolver(); r.buffer = b; return r;
    };
    const third = node(1 / 3), master = node(1), lid = ctx.createWaveShaper(); lid.curve = Float32Array.from({ length: 3073 }, (_, i) => { const v = (i - 1536) / 512, a = Math.abs(v); return a < 0.75 ? v : Math.sign(v) * (0.75 + 0.4 * Math.tanh((a - 0.75) / 0.4)); }); join([third, lid, master, ctx.destination]); // nothing louder than a loudspeaker can take
    const sky = node(1), out = ctx.createDynamicsCompressor(); join([sky, out, third]); join([sky, air(2.2, 3.4), node(0.22), out]); // the wind has a wide space to itself, and nothing on the stage pushes it down
    const card = node(1), fire = node(1); join([card, third]); join([fire, third]); join([card, node(0.16), air(0.55, 2.6, 1.5), third]); // paper is close by, in a small warm room; fire is heard as it was recorded, because an echo blurs its crackling

    const bags = {}, beds = new Map(); let blow = null, drawn = null, big = null, lift = 1;
    const draw = ms => { if (!blow) { drawn ||= P.wind(); const got = drawn(ms); if (got) { blow = ctx.createBuffer(1, got.x.length, got.sr); blow.copyToChannel(got.x, 0); drawn = null; } } return !!blow; };
    const pick = name => { const n = P.TAKES[name].length - 1, b = bags[name] ||= []; if (!b.length) { const last = b.last; for (let i = 0; i < n; i++) b.splice(Math.floor(Math.random() * (b.length + 1)), 0, i + 1); if (n > 1 && b[n - 1] === last) b.unshift(b.pop()); } return b.last = b.pop(); }; // every take once before one comes again, and never the same twice running
    function stretch([file, v, cut], t) { // a long recording: pieces of it in any order, each fading into the next, so that nothing comes round
      const { b } = files.get(file), g = node(0), way = [g], live = new Set(), F = 3; let at = t, from = Math.random(), over = false; g.gain.setTargetAtTime(v, t, 0.6);
      if (cut) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 0.5; way.push(f); } join([...way, fire]);
      const UP = Float32Array.from({ length: 33 }, (_, i) => Math.sin(i / 32 * Math.PI / 2)), DOWN = UP.slice().reverse();
      const piece = () => {
        const long = Math.min(b.duration - 0.1, 8 + Math.random() * 6), s = ctx.createBufferSource(), e = node(0); from = (from + 0.618 + Math.random() * 0.1) % 1; at = Math.max(at, ctx.currentTime); s.buffer = b;
        if (live.size) e.gain.setValueCurveAtTime(UP, at, F); else e.gain.setValueAtTime(1, at); e.gain.setValueCurveAtTime(DOWN, at + long - F, F); join([s, e, g]); s.start(at, from * (b.duration - long), long); live.add(s); s.onended = () => { live.delete(s); if (!over) piece(); }; at += long - F;
      };
      do { piece(); } while (live.size < 2 || ctx.length && at < ctx.length / ctx.sampleRate);
      return when => { over = true; g.gain.cancelScheduledValues(when); g.gain.setTargetAtTime(0, when, 0.35); for (const s of live) s.stop(when + 2); };
    }
    return {
      master, draw, files, load: (list = [...P.KEEP, ...Object.keys(P.LONG), 'props', 'thunder']) => (draw(), files.want(list)),
      hit(name, v = 1, at = 0, side = 0, long = 0) { // long: how many seconds of it are wanted, for a walk or a room that moves
        if (name === 'stir') { for (let i = 0; i < 4; i++) this.hit(i ? 'rustle' : 'walk', v * (0.6 + Math.random() * 0.4), at + Math.random() * 1.7, (i % 2 ? 0.7 : -0.7) * (0.4 + Math.random() * 0.6)); return; } // many people move a little
        const T = P.TAKES[name], got = T && files.get(T[0]); if (!got) return;
        const [start, last, top] = T[pick(name)], speed = name === 'bell' ? 1 : Math.pow(2, (Math.random() - 0.5) * 0.12), t = ctx.currentTime, due = t + at - top / speed, late = Math.max(0, t - due), g = node(0), s = ctx.createBufferSource(), a = due + late, level = LEVEL[name] * v * (0.9 + Math.random() * 0.2) * (1 + (lift - 1) * (NEED[name] || 0) * (1.2 - 0.7 * Math.min(1, v))); if (late * speed > last - 0.05) return;
        s.buffer = got.b; s.playbackRate.value = speed; g.gain.setValueAtTime(late ? 0 : level, a); if (late) g.gain.linearRampToValueAtTime(level, a + 0.02); if (long && long < last / speed - 0.3) g.gain.setTargetAtTime(0, a + Math.max(long, 0.3), 0.16);
        const way = [s, g]; if (side && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = side; way.push(p); } join([...way, card]);
        if (name === 'unfold' || name === 'curtain') { big?.gain.cancelScheduledValues(a); big?.gain.setTargetAtTime(0, a, 0.12); big = g; } // whoever leafs through quickly hears only the last one
        s.start(a, got.zero + start + late * speed, last - late * speed);
      },
      loop(names, at = 0) { // the beds to be heard from now on, as one string. One whose recording is not here yet is left out, and begins the next time it is asked for
        const want = names ? names.split(' ') : [], t = ctx.currentTime + at; lift = Math.max(1, ...want.map(n => LIFT[n] || 1));
        for (const [name, stop] of beds) if (!want.includes(name)) { stop(t); beds.delete(name); }
        for (const name of want) if (!beds.has(name)) {
          if (WIND[name]) {
            if (!draw(ctx.length ? 1e9 : 0)) continue; const [v, cut] = WIND[name], s = ctx.createBufferSource(), g = node(0), way = [s, g, sky]; s.buffer = blow; s.loop = true; g.gain.setTargetAtTime(v, t, 0.6); if (cut) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 0.5; way.splice(1, 0, f); }
            join(way); s.start(t, name === 'wind' ? 0 : Math.random() * blow.duration); beds.set(name, when => { g.gain.setTargetAtTime(0, when, 0.35); s.stop(when + 2); });
          } else if (BEDS[name] && files.get(BEDS[name][0])) beds.set(name, stretch(BEDS[name], t));
        }
      },
    };
  }

  /* ---------- in the page ---------- */
  let ctx = null, d = null, on = false, hushed = false, id = null, score = [], next = 0, was = 0, when = 0, veil = [false, -9];
  const level = () => d?.master.gain.setTargetAtTime(on && !hushed ? 0.85 : 0, ctx.currentTime, 0.1), idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 500 }) : f => setTimeout(f, 60);
  const seek = t => { next = score.findIndex(e => e[0] > t); if (next < 0) next = score.length; }, beds = () => { if (on) d.loop(S.bedAt(id, was)); };
  const breathe = () => idle(() => { if (d.draw(5)) beds(); else breathe(); }); // the wind is drawn while the page has nothing else to do
  function open() { // the score of this scene, and the recordings in the order in which it needs them: the large sheet for its opening, or the small paper if it is already under way
    score = id ? S.events(id) : []; const all = id && S.AMB[id] || [[0, S.bedAt(id, 0)]], need = b => b[1].split(' ').flatMap(n => BEDS[n]?.[0] || []);
    d.files.want([...(was ? ['paper'] : []), 'sheet', 'paper', ...need(all[0]), ...score.flatMap(e => P.TAKES[e[1]]?.[0] || []), ...all.flatMap(need), ...P.KEEP]);
  }
  KT.Sound = {
    AMB: S.AMB, HIT: S.HIT, events: S.events, bedAt: S.bedAt, LEVEL, BEDS: { ...WIND, ...BEDS }, desk, available: !!AC, get on() { return on; }, get hushed() { return hushed; },
    toggle() {
      if (!AC) return false;
      if (!ctx) { ctx = new AC(); d = desk(ctx, beds); d.master.gain.value = 0; breathe(); document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else if (on) ctx.resume(); }); }
      on = !on; if (on) { ctx.resume(); open(); seek(was); } else setTimeout(() => { if (!on) ctx.suspend(); }, 2500); level(); d.loop(on ? S.bedAt(id, was) : ''); return on;
    },
    hush(is) { if (is !== hushed) { hushed = is; level(); } }, // while the scene is paused
    scene(to, how) { // how: 'shut' behind the curtain, 'still' where nothing moves. No scene (null): silence
      const same = to === id; id = to; was = next = 0; when = now(); KT.Sound.hush(false); if (!on) return;
      open(); if (id && !same && how !== 'shut') d.hit(how === 'still' ? 'slide' : 'unfold'); d.loop(S.bedAt(id, 0));
    },
    curtain(down) { const t = now(); if (on && (!!down !== veil[0] || t - veil[1] > 3)) d.hit(down ? 'haul' : 'curtain', 1, 0, 0, down ? 1.4 : 0); veil = [!!down, t]; }, // it may be asked for again while it is still on its way
    tick(t) { // t: the clock of the stage, which slows down for a slow reader
      const real = now(), gone = real - when, jump = t < was || t > was + 0.6 + gone, speed = jump || gone < 0.01 ? 0 : Math.min(1.25, (t - was) / gone);
      if (on && id) {
        if (jump) seek(t); // someone has gone back, or on, to another step
        const lag = Math.min(0.25, ctx.outputLatency || 0), until = t + speed * (0.45 + lag); // well ahead, because a soft noise begins before it is at its loudest
        for (; next < score.length && score[next][0] <= until; next++) { const [at, name, v, side, long] = score[next]; if (at > t - 0.3) d.hit(name, v, speed > 0.1 ? (at - t) / speed - lag : 0, side, long); }
        d.loop(S.bedAt(id, t));
      }
      was = t; when = real;
    },
  };
})();
