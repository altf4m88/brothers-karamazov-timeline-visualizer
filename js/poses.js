/* A shorthand for directing: named poses, lights, and one-line casting.
     P('sit', 'talk', { head: 6 })                 poses laid over each other, later ones win
     A('dmitri', -2, -3, { size: 1.2, face: -1 }, [0, 'stand'], [2, 'plead'])      one actor */
(() => {
  const KT = (window.KT ||= {});
  const POSE = {
    stand: { armF: 6, foreF: 14, armB: -4, foreB: 16 },
    folded: { armF: -30, foreF: 142, armB: -44, foreB: 138 },
    holds: { armF: -14, foreF: 104, armB: -8, foreB: 108 }, // something in his hands, close before him
    talk: { armF: 40, foreF: 60, handF: 14, armB: 8, foreB: 34 },
    talk2: { armF: 62, foreF: 30, handF: -8, armB: 22, foreB: 52 },
    plead: { armF: 64, foreF: 46, handF: 12, armB: 76, foreB: 38, handB: 12, torso: -10, head: 6 },
    point: { armF: 86, foreF: 4 },
    beckon: { armF: 54, foreF: 72, handF: 30 },
    raise: { armF: 150, foreF: 14 },
    rejoice: { armF: 146, foreF: 18, armB: 162, foreB: 10, head: 14, torso: 4 },
    behind: { armF: -30, foreF: 34, armB: -26, foreB: 40 },
    hip: { armF: -36, foreF: 92, armB: -6, foreB: 20 },
    heart: { armF: 26, foreF: 122, handF: 8 },
    hideFace: { armF: 66, foreF: 126, armB: 62, foreB: 124, head: -20, torso: -8 },
    headInHands: { armF: 58, foreF: 118, armB: 54, foreB: 122, head: -26, torso: -20 },
    pray: { armF: 36, foreF: 98, armB: 40, foreB: 94, head: -14 },
    bowed: { torso: -30, head: -14, armF: 24, foreF: 20, armB: 18, foreB: 20 },
    listen: { torso: -8, head: -5 },
    lookUp: { torso: 9, head: 26 }, lookDown: { head: -24, torso: -5 },
    recoil: { torso: 14, head: 6, armF: 58, foreF: 70, armB: 66, foreB: 60 },
    hold: { armF: 34, foreF: 74, armB: 38, foreB: 66 }, // both hands in front, carrying
    offer: { armF: 72, foreF: 14, handF: 10 },
    strike: { armF: 158, foreF: 58, torso: 8, head: -4, armB: 40, foreB: 40 },
    struck: { armF: 40, foreF: 30, torso: -24, head: -16 },
    wave: { armF: 132, foreF: 44, handF: 16 },
    write: { armF: 40, foreF: 58, handF: -10, armB: 34, foreB: 62, torso: -12, head: -16 },
    walkA: { thF: 24, shF: -8, thB: -20, shB: -22, skU: 9, skL: -10, armF: -18, foreF: 16, armB: 22, foreB: 22, torso: -4 },
    walkB: { thF: -18, shF: -24, thB: 24, shB: -8, skU: -4, skL: -4, armF: 22, foreF: 20, armB: -18, foreB: 14, torso: -4 },
    stride: { thF: 34, shF: -10, thB: -28, shB: -20, skU: 12, skL: -14, torso: -8, armF: 26, foreF: 40, armB: -22, foreB: 26 },
    strideB: { thF: -28, shF: -20, thB: 34, shB: -10, skU: -10, skL: -6, torso: -8, armF: -22, foreF: 30, armB: 26, foreB: 40 },
    bar: { armF: 95, foreF: 3, armB: -92, foreB: -3, torso: 3, head: 5, thF: 15, thB: -15, skU: 3, skL: -3 }, // arms stretched wide
    sit: { y: -96, thF: 86, shF: -86, thB: 80, shB: -80, tails: 66, skU: 82, skL: -84, torso: 3, armF: 26, foreF: 50, armB: 20, foreB: 48 },
    lap: { armF: -20, foreF: 90, armB: -16, foreB: 92 }, // hands on his own knees, for people who sit close together
    kneel: { y: -98, thF: 8, shF: -98, thB: 2, shB: -92, skU: 8, skL: -98, tails: 4 },
    kneelLow: { y: -92, torso: -101, head: -6, skU: 40, skL: -128, thF: 40, shF: -130, thB: 36, shB: -126, tails: 30, armF: 78, foreF: 96, armB: 70, foreB: 100 },
    astride: { thF: 52, shF: -60, thB: 52, shB: -60, tails: 40, armF: 30, foreF: 62, armB: 22, foreB: 58 }, // in the saddle: the thigh lies along the horse, the foot is in the stirrup; hide thB, the horse is in front of it
    onBack: { lean: 86, y: -168, armF: 20, foreF: 16, armB: -30, foreB: 20, thF: 4, shF: -8, thB: -4, shB: -6, head: -4 },
    onSide: { lean: -84, y: -166, armF: 60, foreF: 40, armB: 70, foreB: 50, thF: 34, shF: -40, thB: 16, shB: -30, skU: 24, skL: -34, head: 8 },
    asleep: { lean: 84, y: -168, armF: 12, foreF: 150, armB: 8, foreB: 14, head: 6 },
    limp: { torso: -8, head: -24, armF: 12, foreF: 6, armB: 6, foreB: 4 },
  };
  const P = (...a) => Object.assign({}, ...a.map(p => typeof p === 'string' ? (POSE[p] || (() => { throw new Error('no pose ' + p); })()) : p));
  const A = (who, x, z, o, ...play) => ({ who, x, z, size: 1.2, ...o, play: stepped(play.map(([t, ...p]) => [t, P(...p.filter(q => !Array.isArray(q))), ...(p.find(Array.isArray) || [])]), who, o.size ?? 1.2, o) });
  /* walk from x0 to x1 (local hundredths, in the direction the puppet faces) between two times, then settle */
  function walk(t0, t1, d0, d1, base = {}) {
    const go = (u, ...p) => [t0 + (t1 - t0) * u, ...p, { x: d0 + (d1 - d0) * u }], keep = Object.fromEntries(ARMS.filter(j => j in base).map(j => [j, base[j]])), { keys, ...way } = gait('walk', t1 - t0, Math.abs(d1 - d0) / 100, 1, (d1 - d0) * (base.turn ?? 1) < 0);
    return [go(0, 'stand', base), ...keys.map(([u, q, foot]) => go(u, base, q, keep, [1, foot])), go(1, 'stand', base, [1, , way])];
  }
  /* One actor directed by places on the stage (its own x). Keys, in order:
       [second, place, ...poses]                     there at that second
       ['walk' | 'run', second, place, ...poses]     steps from the last place, arriving then; 'walk+' and 'run+' keep the arms of the pose on the way
       ['borne', second, place, ...poses]            carried there, in that pose, in step with the people who walk
       ['trot' | 'leap', second, place, ...poses]    a dog, trotting or in leaps
     He turns the way he goes. `turn` (1 right, -1 left), `z` (depth, added to the actor's own) and `h` (the height of the ground: a step, a bridge, a slope) hold until the next change. */
  /* How big the children are beside the grown-ups, whose size runs from 1.1 to 1.3: Ilyusha, "an undersized weakly" boy of nine, comes up to his father's shoulder; Kolya, whose great grief is "his being so short", stays below every man. */
  const GROWN = { ilyusha: 0.8, ilyushaBread: 0.8, ilyushaToy: 0.8, ilyushaBed: 0.8, ilyushaShade: 0.92, misha: 0.9, zosimaBoy: 0.84, nastya: 0.87, kostya: 0.87, ivanBoy: 0.88, alyoshaBoy: 0.9, lyuba: 0.92, fedya: 0.86, lyosha: 0.85, sevChildB: 0.92, serfBoy: 0.84, girlFive: 0.74, girlSeven: 0.84, girlHoop: 0.8, boyYard: 0.78, richardTot: 0.78, richardLad: 0.94, jobGirl: 0.84, jobBoy: 0.8, kBoy: 0.8, kGirl: 0.76, facBoy: 0.84, facGirl: 0.82, facBoyB: 0.8, facGirlB: 0.78 };
  const grown = who => GROWN[who] ?? (/^(boy|room|kolya|kartashov)/.test(who) ? 0.86 : 1);
  /* How people get about: how many steps to a way, how fast, and what arms and back do with them. The feet themselves are in feet.js. A step is as long as the way asks for and as the legs allow: nobody skates, and nobody treads on the spot.
     beat, quick, slow: seconds a step takes, if it can, at the least and at the most; short, long: between these lengths the beat is kept; reach: a full stride; stand: for how much of a step the foot is on the ground before the body is over it. All of it for legs of length 1. */
  const GAIT = {
    walk: { beat: 0.42, quick: 0.26, slow: 0.7, short: 0.6, long: 1.95, reach: 1.9, stand: 0.6, arms: ['walkA', 'walkB'], foot: 1 },
    run: { beat: 0.24, quick: 0.16, slow: 0.34, short: 1, long: 2.7, reach: 2.5, stand: 0.36, arms: ['stride', 'strideB'], foot: 2 },
  };
  const LEGS = ['thF', 'shF', 'thB', 'shB', 'skU', 'skL'], SWING = ['armF', 'foreF', 'armB', 'foreB'], ARMS = ['torso', 'head', 'armF', 'foreF', 'handF', 'armB', 'foreB', 'handB'];
  const REST = KT.REST, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), limbs = {};
  const legOf = who => limbs[who = who.split('#')[0]] ??= (() => { const d = KT.CAST[who]?.(); return !d || d.rig === 'beast' || d.rig === 'dog' ? 0 : d.leg ?? 1; })(); // 0: it has no legs, or not two
  /* a way in steps. keys: [share of the time, pose, foot], foot 1 (walking) or 2 (running) where one comes down, else 0; n steps; lead: the foot that goes first. side: whose turn it is; back: he steps backwards */
  function gait(how, seconds, far, side, back) {
    let g = GAIT[how], n = Math.max(1, Math.round(seconds / g.beat)); const spot = far < 0.02; // on the spot: then it is the scenery that goes by
    if (!spot && far / n > g.long) n = Math.max(n, Math.min(Math.ceil(far / g.long), Math.floor(seconds / g.quick)));
    else if (!spot && far / n < g.short) n = Math.max(1, Math.min(n, Math.max(Math.round(far / g.short), Math.ceil(seconds / g.slow))));
    if (far / n > g.long * 1.05) g = GAIT.run; // so long a step is taken at a run
    const f = spot ? 1 : clamp(far / n / g.reach, 0.14, 1.12), up = clamp(0.3 + 0.9 * f, 0.3, 1), keys = [];
    const spread = i => { const w = POSE[g.arms[(side + i) % 2]], o = { y: 0 }; for (const j of LEGS) o[j] = REST[j]; for (const j of SWING) o[j] = POSE.stand[j] + ((w[j] ?? POSE.stand[j]) - POSE.stand[j]) * up; o.torso = (w.torso || 0) * Math.min(1, f + 0.2); return o; }; // the arm goes forward with the other leg
    for (let i = 1; i <= n; i++) {
      if (i > 1) { const a = spread(i - 1), b = spread(i), o = {}; for (const j in a) o[j] = (a[j] + b[j]) / 2; keys.push([(i - g.stand - 0.5) / n, o, 0]); }
      keys.push([(i - g.stand) / n, spread(i), g.foot]);
    }
    return { keys, n, foot: g.foot, lead: (side % 2 === 0) !== !!back ? 'F' : 'B', back: !!back };
  }
  const of = (p, j) => p[j] ?? REST[j], soft = k => (k = clamp(k, 0, 1)) * k * (3 - 2 * k);
  const upright = p => Math.abs(of(p, 'thF')) < 13 && Math.abs(of(p, 'thB')) < 13 && Math.abs(of(p, 'shF')) < 20 && Math.abs(of(p, 'shB')) < 20 && Math.abs(of(p, 'lean')) < 25;
  /* Whoever stands, and is to stand somewhere else at his next key, takes a step or two on the way, while the rest of him does what the two keys say. Not those who are taken along by something: a horse, a hand, a cart; glides: true, or the spans of seconds in which the ground moves with him. */
  function stepped(play, who, size, o) {
    const leg = legOf(who); if (!leg || o.ride || o.jog || o.pin || o.carry || o.glides === true || /^(insect|centipede)/.test(who)) return play;
    const taken = (t0, t1) => (o.glides || []).some(([a, b]) => t0 > a - 0.02 && t1 < b + 0.02);
    const out = [play[0]]; let side = 0;
    for (let i = 1; i < play.length; i++) {
      const [t0, a, , , , g0] = play[i - 1], [t1, b, flow, , , g1] = play[i], dx = of(b, 'x') - of(a, 'x'), far = Math.hypot(dx / 100, (of(b, 'z') - of(a, 'z')) / size) / leg, D = t1 - t0;
      if (!flow && far > 0.3 && !taken(t0, t1) && D > 0.11 && D < 9 && Math.abs(of(a, 'y') - of(b, 'y')) < 16 && upright(a) && upright(b)) {
        const T = Math.min(D, Math.max(1, Math.round(far / 0.7)) * 0.75), how = far / T > 3.4 ? 'run' : 'walk', { keys, ...way } = gait(how, T, far, side, dx * of(b, 'turn') < 0); side = (side + way.n) % 2; way.far = far * leg;
        const mix = u => { const o = {}, k = soft(u * T / D); for (const j in REST) o[j] = of(a, j) + (of(b, j) - of(a, j)) * k; o.x = of(a, 'x') + dx * u; o.z = of(a, 'z') + (of(b, 'z') - of(a, 'z')) * u; o.turn = of(b, 'turn'); return o; };
        const floor = u => g0 == null ? undefined : g0 + (g1 - g0) * soft(u * T / D);
        for (const [u, q, foot] of keys) { const m = mix(u); for (const j of LEGS) m[j] = q[j]; out.push([t0 + T * u, m, 1, foot, , floor(u)]); }
        if (T < D - 0.1) out.push([t0 + T, mix(1), 1, , way, floor(1)], [t1, b, 0, , , g1]); else out.push([t1, b, 1, , way, g1]);
      } else out.push(play[i]);
    }
    return out;
  }
  /* An arm is a strip of paper on a wire: however close together two keys stand, it never turns by more than TOP degrees a second. It sets out a little sooner, and arrives a little later.
     calm(play): where that is needed, [{ joint, from, to, a, b, reach }], a and b: the first and the last key that count (a jump, or a wait under the stage, parts what comes before from what comes after).
     calmed(play, span, t): the angle at that second, half-way between the slowest way of being early and the slowest way of being late. */
  const TOP = 800, JUMP = 0.045, HINGES = ['armF', 'foreF', 'armB', 'foreB'], GRID = 0.01;
  function calm(play) {
    const under = p => (p.y || 0) < -1900, same = (p, q) => Object.entries({ x: 9, y: 9, z: 0.5, turn: 0.5 }).every(([j, d]) => Math.abs(of(p, j) - of(q, j)) < d), out = []; let a = 0;
    for (let i = 1; i <= play.length; i++) {
      if (i < play.length && under(play[i][1]) === under(play[i - 1][1]) && (play[i][0] - play[i - 1][0] >= JUMP || same(play[i][1], play[i - 1][1]))) continue;
      for (const joint of HINGES) {
        const at = n => of(play[n][1], joint); let spans = [];
        for (let n = a + 1; n < i; n++) { const turn = Math.abs(at(n) - at(n - 1)); if (turn * (play[n][2] ? 1.175 : 1.5) > TOP * (play[n][0] - play[n - 1][0])) spans.push([n - 1, n]); }
        const wide = ([p, q]) => { let lo = 1e9, hi = -1e9; for (let n = p; n <= q; n++) { lo = Math.min(lo, at(n)); hi = Math.max(hi, at(n)); } return (hi - lo) / TOP; };
        for (let n = 1; n < spans.length;) { const [u, v] = [spans[n - 1], spans[n]]; if (play[u[1]][0] + wide(u) >= play[v[0]][0] - wide(v)) { spans.splice(n - 1, 2, [u[0], v[1]]); n = Math.max(1, n - 1); } else n++; } // two that touch are one
        for (const [p, q] of spans) { const reach = wide([p, q]); out.push({ joint, a, b: i - 1, reach, from: Math.max(play[a][0], play[p][0] - reach), to: Math.min(play[i - 1][0], play[q][0] + reach) }); }
      }
      a = i;
    }
    return out;
  }
  function calmed(play, { joint, a, b, reach }, t) {
    const at = s => { if (s <= play[a][0]) return of(play[a][1], joint); let n = a + 1; while (n < b && s >= play[n][0]) n++; if (n > b || s >= play[n][0]) return of(play[b][1], joint); const d = play[n][0] - play[n - 1][0], k = d < JUMP ? 0 : (s - play[n - 1][0]) / d, e = play[n][2] ? k + (soft(k) - k) * 0.35 : soft(k), v = of(play[n - 1][1], joint); return v + (of(play[n][1], joint) - v) * e; };
    let low = at(t), high = low; const lo = Math.max(play[a][0], t - reach), hi = Math.min(play[b][0], t + reach);
    for (let s = Math.ceil(lo / GRID) * GRID; s <= hi; s += GRID) { const v = at(s), d = TOP * Math.abs(t - s); if (v + d < low) low = v + d; if (v - d > high) high = v - d; }
    return (low + high) / 2;
  }
  const STEPS = { walk: 0.42, run: 0.22, borne: 0.42 };
  function M(who, z, o, ...keys) {
    const size = +((o.size ?? 1.2) * grown(who.split('#')[0])).toFixed(3), keyed = []; let t = 0, x = 0, turn = 1, dz = 0, dh = 0, side = 1;
    const put = (T, X, { h, ...p }, flow, foot, way) => { keyed.push([T, { ...p, y: (p.y || 0) + dh / size * 100, x: X / size * 100, turn, z: dz }, flow, foot, way, dh / size * 100]); t = T; x = X; }; // a key of a play: [second, pose, flows on evenly, foot (only in the middle of a way), the way that ends here, how high the ground is]
    for (const k of keys) {
      if (typeof k[0] === 'number') { const p = P(...k.slice(2)); const first = keyed.length && (p.turn ?? turn) !== turn && k[0] - t > 0.45; dz = p.z ?? dz; if (first) put(k[0] - 0.3, k[1], p); turn = p.turn ?? turn; dh = p.h ?? dh; put(k[0], k[1], p); continue; } // he turns quickly, at the end
      const [name, T, X, ...ps] = k, p = P(...ps), how = name.replace('+', ''), t0 = t, x0 = x, z0 = dz, z1 = p.z ?? dz, h0 = dh, h1 = p.h ?? dh, keep = name.endsWith('+') ? Object.fromEntries(ARMS.filter(j => j in p).map(j => [j, p[j]])) : {};
      turn = p.turn ?? (X < x0 ? -1 : X > x0 ? 1 : turn);
      const go = (u, q, foot, way) => { dz = z0 + (z1 - z0) * u; dh = h0 + (h1 - h0) * u; put(t0 + (T - t0) * u, x0 + (X - x0) * u, q, 1, foot, way); }, leg = legOf(who) || 1, far = Math.hypot(X - x0, z1 - z0) / size;
      if (how === 'borne') { const n = Math.max(2, Math.round((T - t0) / STEPS.borne)); for (let i = 1; i <= n; i++) go(i / n, p, undefined, 'borne'); continue; }
      if (how === 'leap') { go(1, p, undefined, { n: Math.max(1, Math.min(Math.round(Math.max((T - t0) / 0.4, far / 3)), Math.floor((T - t0) / 0.28))), leap: 1 }); continue; }
      if (how === 'trot') { const n = Math.max(1, Math.round((T - t0) / clamp(0.45 * (T - t0) / Math.max(0.01, far), 0.19, 0.3))); go(1, p, undefined, { n, side }); side = (side + n) % 2; continue; }
      const { keys: steps, ...way } = gait(how, T - t0, far / leg, side, (X - x0) * turn < 0); side = (side + way.n) % 2; way.far = far; // the other leg goes on where this one stops
      const a = { ...keyed[keyed.length - 1]?.[1] }, D = T - t0, on = upright(a) && Math.abs((a.y || 0) - h0 / size * 100) < 20, off = upright(p) && Math.abs(p.y || 0) < 20, faced = a.turn ?? turn, now = turn; a.y = (a.y || 0) - h0 / size * 100;
      for (const [u, q, foot] of steps) {
        if ((!on && u * D < 0.34) || (!off && (1 - u) * D < 0.34)) continue; // he gets up first, and goes down at the end
        const o = { ...q, ...keep }, w = Math.min(1, u * D / 0.45, (1 - u) * D / 0.45), k = soft(u); // the arms, the head and the back pass from what he did before into the walk, and out of it into what he does next
        for (const j in REST) if (!LEGS.includes(j) && j !== 'x' && j !== 'z' && j !== 'turn') { const r = of(a, j) + (of(p, j) - of(a, j)) * k; o[j] = r + ((o[j] ?? REST[j]) - r) * w; }
        turn = faced + (now - faced) * soft(u * D / 0.36); go(u, o, foot);
      }
      turn = now; go(1, p, undefined, way);
    }
    const play = stepped(keyed, who, size, o);
    /* the bandaged finger is on his left hand: the far one when he faces right, the near one when he faces left */
    if (BITTEN.includes(who)) {
      const near = [], far = [0]; let last = 1;
      play.forEach(([T, p], i) => { const to = p.turn < 0 ? -1 : 1; if (to === last) return; const at = i ? +((play[i - 1][0] + T) / 2).toFixed(2) : 0; (last > 0 ? near : far).push(at); (last > 0 ? far : near).push(at); last = to; });
      const when = { held: [99], biteB: [99], wrapF: near.length ? near : [99], wrapB: far, ...o.when }, red = o.when && 'soak' in o.when; delete when.soak;
      o = { ...o, when: { ...when, soakF: red ? later(when.wrapF, o.when.soak) : [99], soakB: red ? later(when.wrapB, o.when.soak) : [99] } }; // soak: the second from which the blood comes through
    }
    return { who, x: 0, z, ...o, size, play };
  }
  const BITTEN = ['alyoshaWrap', 'alyoshaLetter', 'alyoshaSip', 'alyoshaTaper', 'alyoshaIrons', 'alyoshaLantern'];
  const later = (w, t) => { const on = w.filter(x => x <= t).length % 2 === 1; return [...(on ? [t] : []), ...w.filter(x => x > t)]; };
  /* for M: two poses in turn at one place, a step apart */
  const beat = (t0, t1, step, X, a, b) => { const o = []; for (let t = t0, i = 0; t <= t1 + 0.001; t += step, i++) o.push([+t.toFixed(3), X, ...(i % 2 ? b : a)]); return o; };
  /* the same keys, moving evenly into the depth of the stage from z0 to z1 */
  const deep = (keys, z0, z1) => keys.map((k, i) => [...k, { z: z0 + (z1 - z0) * i / (keys.length - 1) }]);
  /* a carriage rolls along: keys are [second, distance], R the two wheels, ids whatever else goes with it */
  const drive = (keys, R, ids = ['coachBack', 'coach', 'horse']) => Object.fromEntries([...ids.map(k => [k, keys.map(([t, x]) => [t, { x }])]), ...['wheelA', 'wheelB'].map((k, i) => [k, keys.map(([t, x]) => [t, { x, r: -x / R[i] }])])]);
  /* several flats that move as one: a front room hauled up, a cloth let down */
  const lift = (ids, ...keys) => Object.fromEntries(ids.map(k => [k, keys]));
  /* Rooms that follow one another like the cars of a paternoster: the old one goes up, the new one comes out of the floor right behind it.
     Each: [ids, floor id, second it comes (0: there from the start), second it goes (0: stays), { doors: { id: [[second, width], ...] }, drop: true when it comes from above, again: second at which it is let down once more }]. */
  const RISE = 12.6, TRIP = 1.4;
  const rooms = (...list) => { const o = {}; for (const [ids, floor, came, went, { doors = {}, again, drop } = {}] of list) {
    const from = low => [...(came ? drop ? [[0, 30], [came - 0.01, 30], [came, RISE], [came + TRIP, 0]] : [[0, -30], [came - 0.01, -30], [came, low], [came + TRIP, 0]] : [[0, 0]]), ...(went ? [[went, 0], [went + TRIP, RISE], [went + TRIP + 0.01, 30]] : []), ...(again ? [[again - 0.01, 30], [again, RISE], [again + TRIP, 0]] : [])];
    const y = from(-RISE), tall = from(-18); // a sky is taller than the stage: it starts further down, or its upper third would be there at once
    for (const id of ids) if (!doors[id]) o[id] = (/sky$/.test(id) ? tall : y).map(([t, v]) => [t, { y: v }]);
    for (const id in doors) { const w = doors[id], at = t => { let v = w[0][1]; for (const [T, W] of w) if (T <= t) v = W; return v; }; o[id] = [...y.map(([t, v]) => [t, { y: v, w: at(t) }]), ...w.filter(([T]) => !y.some(([t]) => t === T)).map(([T, W]) => { let v = y[0][1]; for (const [t, Y] of y) if (t <= T) v = Y; return [T, { y: v, w: W }]; })].sort((a, b) => a[0] - b[0]); }
    if (floor) o[floor] = [...(came ? [[0, { y: -6 }], [came + (drop ? TRIP - 0.41 : 0), { y: -6 }], [came + (drop ? TRIP - 0.4 : 0.01), {}]] : [[0, {}]]), ...(went ? [[went, {}], [went + 0.01, { y: -6 }]] : []), ...(again ? [[again + TRIP - 0.41, { y: -6 }], [again + TRIP - 0.4, {}]] : [])];
  } return o; };
  /* a floor that goes by under the people, together with the scenery: [second, how far], ... */
  const roll = (moves, id, ...xs) => { const at = (l, t) => { let v = l[0][1]; for (const [T, V] of l) if (T <= t) v = V; return v; }, own = moves[id] || [[0, {}]]; moves[id] = [...own.map(([t, v]) => [t, { ...v, x: at(xs, t) }]), ...xs.map(([t, x]) => [t, { ...at(own, t), x }])].sort((a, b) => a[0] - b[0]); return moves; };
  /* more keys for rooms that are already moved by rooms(): they rise a little, or sink, while they are in use */
  const also = (moves, ids, ...keys) => { for (const id of ids) moves[id] = [...(moves[id] || [[0, {}]]), ...keys.map(([t, v]) => [t, { ...v }])].sort((a, b) => a[0] - b[0]); return moves; };
  const GOLD = [1, 0.72, 0.34], DAY = [1, 0.97, 0.9], COLD = [0.74, 0.83, 1], DAWN = [1, 0.8, 0.74], DUSK = [1, 0.62, 0.36], SNOWY = [0.93, 0.96, 1];
  const L = {
    lamp: (at, k = 1.6, reach = 3.4, o = {}) => ({ at, k, reach, color: GOLD, flicker: 0.07, ...o }),
    fill: (k = 0.5, color = DAY, at = [-5, 8, 7], reach = 12, o = {}) => ({ at, k, reach, color, ...o }),
    side: (k = 1.1, color = DAY, at = [-8, 7, 1], reach = 9, o = {}) => ({ at, k, reach, color, ...o }),
    night: [0.78, 0.85, 1, 0.09], dim: [1, 0.92, 0.82, 0.12], room: [1, 0.95, 0.88, 0.18], day: [1, 0.98, 0.94, 0.26], grey: [0.92, 0.95, 1, 0.26],
  };
  Object.assign(KT, { POSE, P, A, M, calm, calmed, beat, walk, deep, drive, lift, rooms, also, roll, RISE, TRIP, L, HUES: { GOLD, DAY, COLD, DAWN, DUSK, SNOWY } });
})();
