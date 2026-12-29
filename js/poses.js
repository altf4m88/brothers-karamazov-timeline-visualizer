/* A shorthand for directing: named poses, lights, and one-line casting.
     P('sit', 'talk', { head: 6 })                 poses laid over each other, later ones win
     A('dmitri', -2, -3, { size: 1.2, face: -1 }, [0, 'stand'], [2, 'plead'])      one actor */
(() => {
  const KT = (window.KT ||= {});
  const POSE = {
    stand: { armF: 6, foreF: 14, armB: -4, foreB: 16 },
    folded: { armF: -14, foreF: 104, armB: -8, foreB: 108 },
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
    asleep: { lean: 84, y: -168, armF: 50, foreF: 70, armB: 20, foreB: 40, head: 6 },
    limp: { torso: -8, head: -24, armF: 12, foreF: 6, armB: 6, foreB: 4 },
  };
  const P = (...a) => Object.assign({}, ...a.map(p => typeof p === 'string' ? (POSE[p] || (() => { throw new Error('no pose ' + p); })()) : p));
  const A = (who, x, z, o, ...play) => ({ who, x, z, size: 1.2, ...o, play: play.map(([t, ...p]) => [t, P(...p)]) });
  /* walk from x0 to x1 (local hundredths, in the direction the puppet faces) between two times, then settle */
  function walk(t0, t1, d0, d1, base = {}, step = 0.42) {
    const out = [], n = Math.max(2, Math.round((t1 - t0) / step));
    for (let i = 0; i <= n; i++) out.push([t0 + (t1 - t0) * i / n, i === 0 || i === n ? 'stand' : i % 2 ? 'walkA' : 'walkB', base, { x: d0 + (d1 - d0) * i / n, y: i % 2 ? 3 : 0 }]);
    return out;
  }
  /* One actor directed by places on the stage (its own x). Keys, in order:
       [second, place, ...poses]                     there at that second
       ['walk' | 'run', second, place, ...poses]     steps from the last place, arriving then; 'walk+' and 'run+' keep the arms of the pose on the way
       ['borne', second, place, ...poses]            carried there, in that pose, in step with the people who walk
     He turns the way he goes. `turn` (1 right, -1 left), `z` (depth, added to the actor's own) and `h` (the height of the ground: a step, a bridge, a slope) hold until the next change. */
  /* How big the children are beside the grown-ups, whose size runs from 1.1 to 1.3: Ilyusha, "an undersized weakly" boy of nine, comes up to his father's shoulder; Kolya, whose great grief is "his being so short", stays below every man. */
  const GROWN = { ilyusha: 0.8, ilyushaBread: 0.8, ilyushaToy: 0.8, ilyushaBed: 0.8, ilyushaShade: 0.92, misha: 0.9, zosimaBoy: 0.84, nastya: 0.87, kostya: 0.87, ivanBoy: 0.88, alyoshaBoy: 0.9, lyuba: 0.92, fedya: 0.86, lyosha: 0.85, sevChildB: 0.92, serfBoy: 0.84, girlFive: 0.74, girlSeven: 0.84, girlHoop: 0.8, boyYard: 0.78, richardTot: 0.78, richardLad: 0.94, jobGirl: 0.84, jobBoy: 0.8, kBoy: 0.8, kGirl: 0.76, facBoy: 0.84, facGirl: 0.82, facBoyB: 0.8, facGirlB: 0.78 };
  const grown = who => GROWN[who] ?? (/^(boy|room|kolya|kartashov)/.test(who) ? 0.86 : 1);
  const STEPS = { walk: [0.42, 'walkA', 'walkB'], run: [0.22, 'stride', 'strideB'], borne: [0.42] }, ARMS = ['torso', 'head', 'armF', 'foreF', 'handF', 'armB', 'foreB', 'handB'];
  function M(who, z, o, ...keys) {
    const size = +((o.size ?? 1.2) * grown(who.split('#')[0])).toFixed(3), play = []; let t = 0, x = 0, turn = 1, dz = 0, dh = 0;
    const put = (T, X, { h, ...p }, flow) => { play.push([T, { ...p, y: (p.y || 0) + dh / size * 100, x: X / size * 100, turn, z: dz }, flow]); t = T; x = X; };
    for (const k of keys) {
      if (typeof k[0] === 'number') { const p = P(...k.slice(2)); const first = play.length && (p.turn ?? turn) !== turn && k[0] - t > 0.45; dz = p.z ?? dz; if (first) put(k[0] - 0.3, k[1], p); turn = p.turn ?? turn; dh = p.h ?? dh; put(k[0], k[1], p); continue; } // he turns quickly, at the end
      const [how, T, X, ...ps] = k, p = P(...ps), [beat, a, b] = STEPS[how.replace('+', '')], n = Math.max(2, Math.round((T - t) / beat)), t0 = t, x0 = x, z0 = dz, z1 = p.z ?? dz, h0 = dh, h1 = p.h ?? dh, keep = how.endsWith('+') ? Object.fromEntries(ARMS.filter(j => j in p).map(j => [j, p[j]])) : {};
      turn = p.turn ?? (X < x0 ? -1 : X > x0 ? 1 : turn);
      for (let i = 1; i <= n; i++) { dz = z0 + (z1 - z0) * i / n; dh = h0 + (h1 - h0) * i / n; put(t0 + (T - t0) * i / n, x0 + (X - x0) * i / n, i < n && a ? P(i % 2 ? a : b, keep, { y: i % 2 ? 4 : 0 }) : p, 1); }
    }
    /* the bandaged finger is on his left hand: the far one when he faces right, the near one when he faces left */
    if (BITTEN.includes(who)) {
      const near = [], far = [0]; let last = 1;
      play.forEach(([T, p], i) => { if (p.turn === last) return; const at = i ? +((play[i - 1][0] + T) / 2).toFixed(2) : 0; (last > 0 ? near : far).push(at); (last > 0 ? far : near).push(at); last = p.turn; });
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
  /* more keys for rooms that are already moved by rooms(): they rise a little, or sink, while they are in use */
  const also = (moves, ids, ...keys) => { for (const id of ids) moves[id] = [...(moves[id] || [[0, {}]]), ...keys.map(([t, v]) => [t, { ...v }])].sort((a, b) => a[0] - b[0]); return moves; };
  const GOLD = [1, 0.72, 0.34], DAY = [1, 0.97, 0.9], COLD = [0.74, 0.83, 1], DAWN = [1, 0.8, 0.74], DUSK = [1, 0.62, 0.36], SNOWY = [0.93, 0.96, 1];
  const L = {
    lamp: (at, k = 1.6, reach = 3.4, o = {}) => ({ at, k, reach, color: GOLD, flicker: 0.07, ...o }),
    fill: (k = 0.5, color = DAY, at = [-5, 8, 7], reach = 12, o = {}) => ({ at, k, reach, color, ...o }),
    side: (k = 1.1, color = DAY, at = [-8, 7, 1], reach = 9, o = {}) => ({ at, k, reach, color, ...o }),
    night: [0.78, 0.85, 1, 0.09], dim: [1, 0.92, 0.82, 0.12], room: [1, 0.95, 0.88, 0.18], day: [1, 0.98, 0.94, 0.26], grey: [0.92, 0.95, 1, 0.26],
  };
  Object.assign(KT, { POSE, P, A, M, beat, walk, deep, drive, lift, rooms, also, RISE, TRIP, L, HUES: { GOLD, DAY, COLD, DAWN, DUSK, SNOWY } });
})();
