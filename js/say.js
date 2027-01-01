/* The clock of the text under the stage. KT.SAY[id] = [[second, words, halt], ...] (say-1.js to say-6.js): each step comes at its second of the scene and tells what is done there, and why.
   No step goes before it could be read. Where it holds more to read than the scene has seconds, the puppets stand still for a moment: at the calmest second of the step, never in the middle of a stride, and as early as they can, so that one reads first and then sees it done. Where that second is in the dark between two pictures, a better one is given by hand (halt). */
(() => {
  const KT = window.KT, SAY = (KT.SAY ||= {}), made = {}, lines = Object.fromEntries([...KT.EVENTS, ...KT.MEET].map(e => [e.id, e.line]));
  const reading = t => 1.2 + t.length / 15; // seconds: slow enough for someone who also watches the stage
  const STILL = 4, SLOWEST = 0.8; // how long everyone may stand still before the playing itself gets slower, and how much slower
  const BRAKE = 0.15; // the clock does not stop dead: seconds it runs on
  const CALM = 1.4, BUSY = 5; // a head turns, a hand moves; somebody walks
  /* A short scene holds as many movements as a long one. It is played slower, so that each can be seen. */
  const pace = cue => cue.pace ?? (cue.before ? 0.75 : Math.min(1, 0.56 + Math.max(0, cue.length - 8) * 0.0125)); // 9 s take 16, 14 take 22, 25 take 32; from 43 on as written

  /* How much moves on the stage, in slices of a twentieth of a second. A step, a fall or a wall that goes up counts for much, an arm for less. */
  function stir(cue) {
    const N = Math.ceil(cue.length * 20) + 4, m = new Float32Array(N);
    const add = (t0, t1, much, flow, on) => { const d = t1 - t0; if (d < 0.05 || much < 0.01) return; for (let i = Math.max(0, Math.ceil(t0 * 20)); i < N && i <= t1 * 20; i++) { const t = i / 20; if (on && (t < on[0] || t >= on[1])) continue; const u = (t - t0) / d, v = 6 * u * (1 - u); m[i] += much / d * (flow ? 0.65 + 0.35 * v : v); } };
    for (const a of cue.cast) for (let i = 1; i < a.play.length; i++) {
      const [t0, p, , step] = a.play[i - 1], [t1, q, flow, foot, way] = a.play[i]; if ((p.y || 0) < -1900 || (q.y || 0) < -1900) continue; let much = step !== undefined || foot !== undefined ? 1.4 : way?.n ? 2 * way.n : 0; // the legs of somebody on his way (feet.js); a dog has his whole way in one piece
      for (const j of new Set([...Object.keys(p), ...Object.keys(q)])) { const d = Math.abs((q[j] || 0) - (p[j] || 0)); much += j === 'x' || j === 'y' ? d * a.size * 0.03 : j === 'z' || j === 'turn' ? d : d / 60; } // whoever turns round is a card seen edge-on for a moment: nobody may stop there
      add(t0, t1, much, flow, a.on);
    }
    for (const l of Object.values(cue.moves || {})) for (let i = 1; i < l.length; i++) { const [t0, p] = l[i - 1], [t1, q] = l[i]; add(t0, t1, 2 * (Math.abs((q.x || 0) - (p.x || 0)) + Math.abs((q.y || 0) - (p.y || 0)) + Math.abs((q.w ?? 1) - (p.w ?? 1)))); }
    return m;
  }
  function calmest(m, from, to) { let best = from, least = 1e9; for (let i = Math.ceil(from * 20); i <= to * 20; i++) { const v = Math.max(m[i], (m[i] + m[i + 1]) / 2); if (v < CALM) return i / 20; if (v < least) { least = v; best = i / 20; } } return best; }

  KT.said = id => (SAY[id] || [[0, lines[id]]]).map(s => s[1]);
  KT.steps = id => made[id] ||= (() => {
    const cue = KT.CUES[id], l = SAY[id] || [[0, lines[id]]], base = pace(cue), m = stir(cue);
    return l.map(([at, text, halt], i) => {
      const last = i === l.length - 1, end = last ? cue.length : l[i + 1][0], span = end - at, read = reading(text); let rate = base, wait = last ? 0 : Math.max(0, read - span / rate); // the last words stay, and so does the last picture
      if (wait > STILL) { rate = Math.max(SLOWEST * base, Math.min(base, span / (read - STILL))); wait = Math.max(0, read - span / rate); }
      let stop = calmest(m, Math.min(end, i ? at + BRAKE * rate : at), Math.max(at, end - 0.1));
      if (!i && m[Math.round(stop * 20)] > CALM) stop = 0; // before they begin, everyone stands still
      stop = halt ?? stop;
      if (wait && stop && m[Math.round(stop * 20)] > BUSY) { rate = Math.max(0.68 * base, Math.min(rate, span / read)); wait = Math.max(0, read - span / rate); } // nobody can stop here: better a little slower, and a shorter halt
      return { at, end, text, read, rate, wait, stop, stir: stop && m[Math.round(stop * 20)], total: wait + span / rate }; // rate: seconds of the scene in a second; stop: where everyone waits, and for how long; total: until the next step comes
    });
  })();
  Object.assign(KT, { BRAKE, stir });
})();
