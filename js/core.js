// the machine: screen, letters, input, sound switch, saved scores, scenes
window.W ||= {};
const Game = window.Game = {
  c: null, scene: null, t: 0, shake: 0, parts: [], pops: [], fade: 0, fadeTo: null, paused: false,
  touch: matchMedia('(pointer: coarse)').matches, calm: matchMedia('(prefers-reduced-motion: reduce)').matches,
  HEROES: ['john', 'etienne', 'mk'], NAME: { john: 'JOHN', etienne: 'ETIENNE', mk: 'MK' }, COL: { john: '#6fa8ff', etienne: '#ffb84a', mk: '#ff7ab0' },
  SKILL: { john: 'GLIDE', etienne: 'DOUBLE JUMP', mk: 'AIR DASH' },
};
{
  const R = W.R, INK = '#1a1030';
  Game.INK = INK;
  // ---- letters: one 8 by 8 picture each, cut hard so that they never blur
  let base = null; const tints = new Map();
  Game.bakeLetters = () => { const g = W.mkc(96 * 8, 8); g.font = '8px "Press Start 2P", monospace'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; for (let i = 0; i < 95; i++) { g.save(); g.beginPath(); g.rect(i * 8, 0, 8, 8); g.clip(); g.fillText(String.fromCharCode(32 + i), i * 8, 8); g.restore(); }
    const im = g.getImageData(0, 0, 768, 8); for (let i = 3; i < im.data.length; i += 4) im.data[i] = im.data[i] > 110 ? 255 : 0; g.putImageData(im, 0, 0); base = g.canvas; tints.clear(); };
  const tint = col => { let t = tints.get(col); if (!t) { const g = W.mkc(768, 8); g.drawImage(base, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, 768, 8); t = g.canvas; tints.set(col, t); } return t; };
  Game.text = (c, s, x, y, col = '#fff7e6', k = 1, align = 'left', edge = 0) => { s = String(s); const w = s.length * 8 * k; x = Math.round(align === 'center' ? x - (w - k) / 2 : align === 'right' ? x - w + k : x); y = Math.round(y);
    if (edge) { const e = edge === 1 ? INK : edge; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1]]) Game.text(c, s, x + a * (k > 1 ? 2 : 1), y + b * (k > 1 ? 2 : 1), e, k); }
    const t = tint(col); for (let i = 0; i < s.length; i++) { const n = s.charCodeAt(i) - 32; if (n > 0 && n < 95) c.drawImage(t, n * 8, 0, 8, 8, x + i * 8 * k, y, 8 * k, 8 * k); } return w; };
  Game.box = (c, x, y, w, h, line = '#ffc83d', fill = '#1b1242') => { R(c, INK, x - 2, y - 2, w + 4, h + 4); R(c, line, x - 1, y - 1, w + 2, h + 2); R(c, INK, x, y, w, h); R(c, fill, x + 1, y + 1, w - 2, h - 2); };
  Game.logo = (c, y, k = 5) => { const bands = ['#fff7e6', '#fff7e6', '#ffe08a', '#ffc83d', '#ff9f3f', '#ff6b6b', '#ff6b6b', '#ff6b6b']; const p = W.pic('logo' + k, 48 * k, 20 * k, g => { const a = W.mkc(48 * k, 20 * k); [['TABLE', 1], ['FOR 3', 10]].forEach(([s, r]) => { for (let b = 0; b < 8; b++) { a.save(); a.beginPath(); a.rect(0, (r + b) * k, 48 * k, k); a.clip(); Game.text(a, s, 4 * k, r * k, bands[b], k); a.restore(); } });
      const s = W.mkc(48 * k, 20 * k); s.drawImage(a.canvas, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = INK; s.fillRect(0, 0, 999, 999); const u = W.mkc(48 * k, 20 * k); u.drawImage(s.canvas, 0, 0); u.globalCompositeOperation = 'source-in'; u.fillStyle = '#7a2a6a'; u.fillRect(0, 0, 999, 999);
      for (const [x, y] of [[-2, 4], [0, 4], [2, 4]]) g.drawImage(u.canvas, x, y); for (const [x, y] of [[-2, 0], [2, 0], [0, -2], [0, 2], [-2, -2], [2, -2], [-2, 2], [2, 2]]) g.drawImage(s.canvas, x, y); g.drawImage(a.canvas, 0, 0); }); c.drawImage(p, Math.round(192 - 24 * k + k / 2), Math.round(y)); };

  // ---- input: keys, a pad, and the buttons under the thumbs
  const down = {}, was = {}, held = Game.held = {};
  const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down', ArrowUp: 'up', KeyW: 'up', Space: 'jump', KeyZ: 'jump', KeyK: 'jump', KeyX: 'swap', ShiftLeft: 'swap', ShiftRight: 'swap', KeyC: 'swap', KeyL: 'swap', Enter: 'start', Escape: 'pause', KeyP: 'pause', KeyM: 'mute', KeyR: 'retry' };
  const src = { key: {}, pad: {}, tap: {} };
  Game.times = {};   // when each button last went down, on the page's clock, for the song
  const press = (from, b, on) => { if (on && !src[from][b]) { Game.times[b] = performance.now(); Game.queue.push(b); } src[from][b] = on; };
  Game.queue = []; Game.press = press;
  addEventListener('keydown', e => { const b = KEYS[e.code]; if (!b || e.metaKey || e.ctrlKey || e.altKey) return; if (e.target.closest?.('button,a,input') && (e.code === 'Enter' || e.code === 'Space')) return; e.preventDefault(); if (e.repeat) return; Sound.wake(); press('key', b, true); });
  addEventListener('keyup', e => { const b = KEYS[e.code]; if (b) press('key', b, false); });
  const letGo = () => { for (const s of Object.values(src)) for (const k in s) s[k] = false; };
  addEventListener('blur', () => { letGo(); if (Game.scene?.pausable && !Game.paused) Game.pause(true); });
  document.addEventListener('visibilitychange', () => { Sound.freeze('hidden', document.hidden); if (document.hidden) { letGo(); if (Game.scene?.pausable && !Game.paused) Game.pause(true); } });
  const pads = () => { let q = null; try { q = [...(navigator.getGamepads?.() || [])].find(p => p?.connected); } catch { } if (!q) return; const b = i => !!q.buttons[i]?.pressed, ax = q.axes[0] || 0, ay = q.axes[1] || 0;
    const m = { left: b(14) || ax < -.4, right: b(15) || ax > .4, up: b(12) || ay < -.5, down: b(13) || ay > .5, jump: b(0), swap: b(2) || b(1) || b(3) || b(4) || b(5), start: b(9), pause: b(8) }; for (const k in m) press('pad', k, m[k]); };
  Game.readInput = () => { pads(); for (const b of ['left', 'right', 'up', 'down', 'jump', 'swap', 'start', 'pause', 'mute', 'retry']) { was[b] = down[b]; down[b] = held[b] = !!(src.key[b] || src.pad[b] || src.tap[b]); } Game.hits = new Set(Game.queue); Game.queue.length = 0; };
  Game.hits = new Set(); Game.hit = b => Game.hits.has(b);
  Game.eat = () => Game.hits.clear();
  Game.ok = () => Game.hit('jump') || Game.hit('start') || Game.tapped;
  Game.tapped = null;    // a tap on the picture, in its own pixels

  // ---- saved
  let store = {}; try { store = JSON.parse(localStorage.getItem('table-for-3') || '{}') || {}; } catch { }
  Game.save = store; Game.keep = () => { try { localStorage.setItem('table-for-3', JSON.stringify(store)); } catch { } };
  store.scores = Array.isArray(store.scores) ? store.scores : []; store.open = store.open | 0;

  // ---- small things that fly about
  Game.burst = (x, y, n = 8, cols = ['#ffd34d', '#fff7e6'], sp = 70, life = .5, grav = 120) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random() * .5, v = sp * (.5 + Math.random() * .6); Game.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: life, L: life, c: cols[i % cols.length], g: grav, s: 2 }); } };
  Game.puff = (x, y, n = 6, col = '#e8dcf0') => { for (let i = 0; i < n; i++) Game.parts.push({ x: x + (Math.random() - .5) * 14, y: y - Math.random() * 4, vx: (Math.random() - .5) * 50, vy: -10 - Math.random() * 25, l: .35, L: .35, c: col, g: 0, s: 3 }); };
  Game.pop = (s, x, y, col = '#fff7e6', k = 1) => Game.pops.push({ s, x, y, col, k, l: .95 });
  Game.stepBits = dt => { for (const a of [Game.parts, Game.pops]) for (let i = a.length - 1; i >= 0; i--) if ((a[i].l -= dt) <= 0) a.splice(i, 1); for (const p of Game.parts) { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; } for (const p of Game.pops) p.y -= 26 * dt; Game.shake = Math.max(0, Game.shake - dt); };
  Game.drawBits = (c, ox = 0, oy = 0) => { for (const p of Game.parts) { const s = p.l / p.L > .4 ? p.s : 1; R(c, p.c, p.x - ox, p.y - oy, s, s); } for (const p of Game.pops) Game.text(c, p.s, p.x - ox, p.y - oy, p.col, p.k, 'center', 1); };
  Game.clock = m => { const v = Math.floor(m) + 19 * 60, h = Math.floor(v / 60) % 24; return ((h + 11) % 12 + 1) + ':' + String(v % 60).padStart(2, '0') + (h < 12 ? ' AM' : ' PM'); };   // m: minutes after seven

  // ---- scenes, with a round shutter between them
  Game.go = (make, quick) => { if (Game.fadeTo) return; Game.fadeTo = make; Game.fade = quick ? .001 : .32; if (!quick) Sound.fx('swipe'); };
  Game.set = s => { Game.scene?.leave?.(); Game.parts.length = Game.pops.length = 0; Game.shake = 0; Game.scene = s; Game.scene.t = 0; Game.eat?.(); s.enter?.(); s.start?.(); Game.layout(); };
  Game.pause = on => { if (on && !Game.scene?.pausable) return; Game.paused = on; Game.pick = 0; Sound.duck(on); Sound.freeze('pause', on && Game.scene.song === 'sing'); Game.layout(); };
  Game.quake = (s = .25) => { if (!Game.calm) Game.shake = s; };
}
