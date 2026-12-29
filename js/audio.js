// sound: the songs are ready-made loops in music/, the effects are played live by a small synth
const Sound = window.Sound = {};
{
  const frozen = new Set(); let ac = null, out = null, music = null, fxBus = null, cur = null, want = null, turn = 0, coming = null; const ready = new Map(); let muted = false; try { muted = localStorage.getItem('table-for-3-mute') === '1'; } catch { }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  Sound.isMuted = () => muted;
  Sound.wake = () => { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createGain(); out.gain.value = muted ? 0 : .9; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 6; lim.attack.value = .003; lim.release.value = .12; out.connect(lim).connect(ac.destination); music = ac.createGain(); music.gain.value = .62; music.connect(out); fxBus = ac.createGain(); fxBus.gain.value = .8; fxBus.connect(out); Sound.ac = ac; }
    if (ac.state !== 'running' && !frozen.size) ac.resume?.().catch(() => { }); if (want && !cur && coming !== want) Sound.play(want); };
  Sound.mute = on => { muted = on ?? !muted; try { localStorage.setItem('table-for-3-mute', muted ? '1' : '0'); } catch { } if (out) out.gain.setTargetAtTime(muted ? 0 : .9, ac.currentTime, .02); };
  Sound.freeze = (why, on) => { on ? frozen.add(why) : frozen.delete(why); if (!ac) return; (frozen.size ? ac.suspend() : ac.resume()).catch(() => { }); };   // stops the clock of the song as well
  Sound.duck = on => music?.gain.setTargetAtTime(on ? .12 : .62, ac.currentTime, .05);

  // ---- voices for the effects
  const noiseOf = new WeakMap(), waves = new WeakMap();
  const noise = a => { let b = noiseOf.get(a); if (!b) { b = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = b.getChannelData(0); let s = 1; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823 - 1; } noiseOf.set(a, b); } return b; };
  const pulse = (a, duty) => { let m = waves.get(a); if (!m) waves.set(a, m = {}); if (!m[duty]) { const n = 24, re = new Float32Array(n), im = new Float32Array(n); for (let k = 1; k < n; k++) re[k] = 2 / (k * Math.PI) * Math.sin(Math.PI * k * duty); m[duty] = a.createPeriodicWave(re, im); } return m[duty]; };
  const env = (a, t, d, v, at = .004, rel = .05, sus = .7, dec = .12) => { const g = a.createGain(), p = g.gain, e = t + Math.max(d, at + .01); p.setValueAtTime(0, t); p.linearRampToValueAtTime(v, t + at); p.setTargetAtTime(v * sus, t + at, dec); p.setTargetAtTime(.0001, e, rel); return [g, e + rel * 6]; };
  const osc = (a, type, f, t, e, to, det = 0) => { const o = a.createOscillator(); if (typeof type === 'number') o.setPeriodicWave(pulse(a, type)); else o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = det; o.connect(to); o.start(t); o.stop(e); return o; };
  const filt = (a, type, f, q, to) => { const b = a.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  const hiss = (a, t, d, v, type, f, q, to) => { const s = a.createBufferSource(); s.buffer = noise(a); s.loop = true; const [g, e] = env(a, t, .001, v, .001, d, 1); s.connect(filt(a, type, f, q, g)); g.connect(to); s.start(t, (f * 7 % 97) / 100); s.stop(e); };
  const V = {
    brass(a, to, t, d, m, v) { const [g, e] = env(a, t, d * .9, v * .3, .02, .05, .8); const f = filt(a, 'lowpass', 900, 1, g); f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(2600, t + .05); f.frequency.setTargetAtTime(1500, t + .05, .12); g.connect(to); osc(a, 'sawtooth', hz(m), t, e, f, -6); osc(a, 'sawtooth', hz(m), t, e, f, 6); },
    pluck(a, to, t, d, m, v) { const [g, e] = env(a, t, .05, v * .26, .002, .09, .5, .05); g.connect(to); osc(a, .125, hz(m), t, e, g); },
    bell(a, to, t, d, m, v) { const [g, e] = env(a, t, .02, v * .26, .002, .26, .8, .1); g.connect(to); const o = osc(a, 'sine', hz(m), t, e, g), k = a.createGain(); k.gain.setValueAtTime(hz(m) * 2.4, t); k.gain.setTargetAtTime(0, t, .12); k.connect(o.frequency); osc(a, 'sine', hz(m) * 3.5, t, e, k); },
    kick(a, to, t, d, m, v) { const [g, e] = env(a, t, .06, v * .85, .001, .05, .8); g.connect(to); const o = osc(a, 'sine', 160, t, e, g); o.frequency.setTargetAtTime(46, t, .028); hiss(a, t, .006, v * .25, 'lowpass', 3000, 1, to); },
    rim(a, to, t, d, m, v) { const [g, e] = env(a, t, .008, v * .4, .001, .014, .5); g.connect(to); osc(a, 'square', 1700, t, e, g); },
  };

  // ---- songs. [seconds, does it loop]; a loop's file holds .1 s of its end before the start and .3 s of its start after the end, so that the seam is never heard
  const LEN = {title: [17.14284, 1], select: [6.4, 1], streets: [25.6, 1], train: [12.8, 1], dinner: [15.23809, 1], check: [6.4, 1], climb: [24.0, 1], finale: [19.2, 1], sing: [29.325, 0], clear: [4.4, 0], late: [6.0, 0]}, PRE = .1, LOUD = 1.45;
  // the karaoke tune: 128 beats to the minute, two bars of count-in, twelve bars to sing. The stage reads this same list: [beat, lane]
  { const T = [ // beat within the part, lane, note, beats
        [0, 0, 72], [1, 1, 76], [2, 2, 79, 2], [4, 1, 77], [5, 0, 76], [6, 1, 74, 2], [8, 0, 72], [9, 1, 76], [10, 2, 81, 1.5], [11.5, 2, 79, .5], [12, 1, 76], [13, 0, 74], [14, 0, 72, 2],
        [16, 1, 77], [16.5, 1, 77, .5], [17, 2, 81], [18, 2, 84, 2], [20, 1, 83], [20.5, 1, 83, .5], [21, 2, 86], [22, 0, 79, 2], [24, 0, 76], [25, 1, 79], [26, 2, 84], [27, 1, 83], [28, 0, 81], [29, 1, 83], [30, 2, 86, 2],
        [32, 2, 88], [32.5, 1, 86, .5], [33, 0, 84], [34, 1, 81, 1], [35, 0, 79], [36, 2, 86], [36.5, 1, 84, .5], [37, 0, 83], [38, 1, 79, 1], [39, 2, 83], [40, 0, 81], [40.5, 1, 83, .5], [41, 2, 84], [42, 0, 81], [42.5, 1, 83, .5], [43, 2, 84], [44, 0, 83], [45, 1, 86], [46, 2, 91, 2]];
      Sound.SING = T.map(([b, l, m]) => [b + 8, l, m]); Sound.SINGBPM = 128; }
  const load = async name => { const [len, loop] = LEN[name], r = await fetch('music/' + name + '.mp3'); if (!r.ok) throw 0; const raw = await r.arrayBuffer(), buf = await new Promise((ok, no) => { const p = ac.decodeAudioData(raw, ok, no); p?.catch?.(no); }); let skip = 0; if (!loop) { const d = buf.getChannelData(0), e = buf.getChannelData(buf.numberOfChannels - 1), end = buf.sampleRate * .3; let i = 0; while (i < end && Math.abs(d[i]) < .07 && Math.abs(e[i]) < .07) i++; skip = i < end ? i / buf.sampleRate : 0; } return { buf, loop: !!loop, len, skip }; };   // skip: the silence that some browsers leave in front of an mp3
  Sound.prep = name => { if (!ac || !LEN[name]) return null; if (!ready.has(name)) ready.set(name, load(name).catch(() => { ready.delete(name); return null; })); return ready.get(name); };
  // one song at a time: each play or stop takes a new turn, and a song that finishes loading after its turn has passed is never started
  Sound.stop = (fade = .06) => { turn++; want = coming = null; if (cur) { const { s, g } = cur; g.gain.setTargetAtTime(0, ac.currentTime, fade / 3); s.stop(ac.currentTime + fade * 2); cur = null; } };
  Sound.play = async (name, then) => { if (want === name && cur) return; Sound.stop(); want = name; if (!ac) return; const mine = turn; coming = name; const r = await Sound.prep(name); if (mine !== turn) return; coming = null; if (!r) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = r.buf; if (r.loop) { s.loop = true; s.loopStart = PRE; s.loopEnd = PRE + r.len; } g.gain.value = LOUD; s.connect(g).connect(music); const at = ac.currentTime + .05; s.start(at, r.loop ? PRE : r.skip); cur = { s, g, at, name }; then?.(at); };
  Sound.at = () => cur ? ac.currentTime - cur.at - Math.min(.12, ac.outputLatency || ac.baseLatency || 0) : null;   // seconds into the song, as heard
  Sound.now = () => cur?.name;

  // ---- effects
  const FX = {
    jump(t, o) { const [g, e] = env(ac, t, .1, .22, .003, .03); g.connect(o); const q = osc(ac, .5, 260, t, e, g); q.frequency.exponentialRampToValueAtTime(620, t + .12); }, jump2(t, o) { const [g, e] = env(ac, t, .12, .22, .003, .03); g.connect(o); const q = osc(ac, .25, 420, t, e, g); q.frequency.exponentialRampToValueAtTime(980, t + .13); },
    land(t, o) { hiss(ac, t, .02, .2, 'lowpass', 700, 1, o); }, apple(t, o, k = 0) { [76, 80, 83].forEach((m, i) => V.pluck(ac, o, t + i * .035, .05, m + k, .7)); }, gold(t, o) { [72, 76, 79, 84, 88, 91].forEach((m, i) => { V.bell(ac, o, t + i * .07, .2, m, .8); V.pluck(ac, o, t + i * .07, .05, m, .5); }); },
    hurt(t, o) { const [g, e] = env(ac, t, .2, .32, .002, .05); g.connect(o); const q = osc(ac, 'square', 300, t, e, g); q.frequency.exponentialRampToValueAtTime(70, t + .24); hiss(ac, t, .07, .35, 'bandpass', 900, .8, o); }, boing(t, o) { const [g, e] = env(ac, t, .24, .3, .003, .06); g.connect(o); const q = osc(ac, 'triangle', 150, t, e, g); q.frequency.exponentialRampToValueAtTime(700, t + .2); },
    stomp(t, o) { const [g, e] = env(ac, t, .06, .34, .002, .04); g.connect(o); const q = osc(ac, .5, 520, t, e, g); q.frequency.exponentialRampToValueAtTime(180, t + .1); hiss(ac, t, .03, .2, 'highpass', 2000, 1, o); }, dash(t, o) { hiss(ac, t, .09, .5, 'bandpass', 1800, .7, o); hiss(ac, t + .03, .08, .3, 'highpass', 3600, .7, o); }, swap(t, o) { V.pluck(ac, o, t, .05, 79, .8); V.pluck(ac, o, t + .06, .05, 86, .8); },
    swipe(t, o) { hiss(ac, t, .1, .3, 'bandpass', 1200, .6, o); }, move(t, o) { V.pluck(ac, o, t, .03, 76, .7); }, ok(t, o) { V.pluck(ac, o, t, .05, 79, .9); V.pluck(ac, o, t + .06, .05, 84, .9); V.bell(ac, o, t + .06, .1, 91, .4); }, no(t, o) { V.brass(ac, o, t, .1, 53, .7); V.brass(ac, o, t + .12, .18, 50, .7); },
    good(t, o, k = 0) { V.bell(ac, o, t, .15, 84 + k, .7); V.pluck(ac, o, t, .05, 72 + k, .7); }, great(t, o) { [79, 84, 88].forEach((m, i) => V.bell(ac, o, t + i * .05, .2, m, .7)); }, bell(t, o) { V.bell(ac, o, t, .1, 95, .7); V.bell(ac, o, t + .13, .1, 95, .7); }, coo(t, o) { hiss(ac, t, .05, .25, 'bandpass', 1500, 2, o); hiss(ac, t + .07, .05, .2, 'bandpass', 1700, 2, o); },
    steam(t, o) { hiss(ac, t, .16, .4, 'highpass', 2200, .5, o); }, cash(t, o) { V.bell(ac, o, t, .1, 91, .7); V.bell(ac, o, t + .07, .3, 96, .7); hiss(ac, t, .03, .3, 'highpass', 5000, 1, o); }, cut(t, o) { hiss(ac, t, .03, .5, 'highpass', 3000, 1, o); V.pluck(ac, o, t, .03, 60, 1); }, tick(t, o) { V.rim(ac, o, t, .1, null, .5); }, boom(t, o, v = 1) { const [g, e] = env(ac, t, .12, .5 * v, .002, .14); g.connect(o); const q = osc(ac, 'sine', 120, t, e, g); q.frequency.exponentialRampToValueAtTime(38, t + .25); hiss(ac, t, .16, .3 * v, 'lowpass', 1100, .5, o); hiss(ac, t + .12, .3, .1 * v, 'highpass', 4000, .5, o); },
    launch(t, o) { const [g, e] = env(ac, t, .4, .08, .02, .06); g.connect(o); const q = osc(ac, 'sine', 500, t, e, g); q.frequency.exponentialRampToValueAtTime(1600, t + .5); }, thud(t, o) { V.kick(ac, o, t, .1, null, .8); hiss(ac, t, .04, .3, 'lowpass', 500, 1, o); }, doors(t, o) { V.bell(ac, o, t, .3, 80, .8); V.bell(ac, o, t + .32, .4, 76, .8); }, star(t, o, k = 0) { V.bell(ac, o, t, .3, 79 + k * 5, .9); V.brass(ac, o, t, .12, 67 + k * 5, .5); },
  };
  Sound.fx = (name, k) => { if (!ac || ac.state !== 'running' || muted) return; try { FX[name](ac.currentTime + .005, fxBus, k); } catch { } };
}
