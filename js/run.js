// running and jumping: one leader, two friends who follow in the leader's footsteps
{
const R = W.R, INK = '#1a1030', GRAV = 920, JUMP = 332, MAX = 122;
class Run {
  // o: { w, floor, surf, blocks, items, foes, start, clockRate, minX, maxX }
  constructor(o) { Object.assign(this, { surf: [], blocks: [], items: [], foes: [], gaps: [], vents: [], w: 384, minX: 10 }, o); this.maxX ??= this.w - 10; this.t = 0; this.apples = 0; this.stomps = 0; this.hurts = 0; this.golds = [];
    this.order = Game.run.order.slice(); this.p = { x: o.start[0], y: o.start[1], vx: 0, vy: 0, face: 1, on: true, coy: 0, buf: 0, used: false, dash: 0, inv: 0, stun: 0, zip: 0, shield: 0, glide: false, dist: 0, sq: 0 };
    this.hist = Array.from({ length: 40 }, (_, i) => ({ x: o.start[0] - i * 1.7, y: o.start[1], a: 'idle', k: 0, f: 1 })); this.safe = [...o.start]; this.camX = Math.max(0, Math.min(this.w - 384, this.p.x - 140)); this.camY = o.camY || 0; this.swapT = 0; this.warn = 0; this.lost = 0; }
  get who() { return this.order[0]; }
  floorAt(x) { return !this.gaps.some(([a, b]) => x > a + 3 && x < b - 3); }
  swap() { this.order.push(this.order.shift()); Game.run.order = this.order.slice(); this.swapT = 1.3; this.p.used = false; Game.puff(this.p.x, this.p.y - 20, 8, Game.COL[this.who]); Sound.fx('swap'); }
  lose(mins, why) { Game.run.mins += mins; this.lost += mins; this.hurts++; Game.pop('-' + mins + ' MIN', this.p.x, this.p.y - 84, '#ff8a7a'); this.flash = 1; }
  hurt(dir) { const p = this.p; if (p.inv > 0 || p.dash > 0) return; if (p.shield) { p.shield = 0; p.inv = 1.2; Sound.fx('stomp'); Game.pop('PHEW!', p.x, p.y - 80, '#ffd34d'); Game.burst(p.x, p.y - 34, 10, ['#ffc83a', '#d83a30']); return; }
    this.lose(2); p.inv = 1.6; p.stun = .36; p.vx = (dir || -p.face) * 110; p.vy = -190; p.on = false; Sound.fx('hurt'); Game.quake(.2); }
  fell() { const p = this.p; this.lose(3); Sound.fx('hurt'); Game.quake(.3); [p.x, p.y] = this.safe; const g = this.gaps.find(([a, b]) => this.pit > a - 12 && this.pit < b + 12); if (g) { p.x = g[0] - 30; p.y = this.floor; p.face = 1; } p.vx = p.vy = 0; p.on = true; p.inv = 2; p.dash = 0; p.stun = .25; this.hist.forEach((h, i) => { h.x = p.x - i * .6 * p.face; h.y = p.y; h.a = 'idle'; }); Game.puff(p.x, p.y, 10); }
  step(dt) {
    const p = this.p, H = Game.held, hit = Game.hit; this.t += dt; this.swapT = Math.max(0, this.swapT - dt); this.flash = Math.max(0, (this.flash || 0) - dt); this.warn = Math.max(0, this.warn - dt);
    for (const s of this.surf) if (s.move) { const m = s.move, u = Math.sin((this.t / m.T + (m.ph || 0)) * 6.283), ox = s.x0, oy = s.y; const w = s.x1 - s.x0; s.x0 = m.x + m.ax * u; s.x1 = s.x0 + w; s.y = m.y + m.ay * u; s.dx = s.x0 - ox; s.dy = s.y - oy; }
    if (p.on && p.surf?.move) { p.x += p.surf.dx; p.y = p.surf.y; }
    for (const k of ['inv', 'stun', 'zip', 'coy', 'buf', 'sq']) p[k] = Math.max(0, p[k] - dt);
    if (hit('swap')) this.swap(); if (hit('jump')) p.buf = .13;
    let dir = this.auto ?? ((H.right ? 1 : 0) - (H.left ? 1 : 0)); if (p.stun) dir = 0; if (dir) p.face = dir;
    // across
    const top = MAX * (p.zip ? 1.42 : 1);
    if (p.dash > 0) { p.dash -= dt; p.vx = p.face * 300; p.vy = 0; if (Math.floor(this.t * 60) % 3 === 0) Game.parts.push({ x: p.x - p.face * 10, y: p.y - 14 - Math.random() * 40, vx: -p.face * 30, vy: 0, l: .25, L: .25, c: '#ff9ac0', g: 0, s: 3 }); if (p.dash <= 0) p.vx = p.face * top; }
    else if (!p.stun) { const a = (dir ? (p.on ? 900 : 700) : p.on ? 1000 : 380) * dt, v = dir * top; p.vx += Math.max(-a, Math.min(a, v - p.vx)); }
    // jumping
    const who = this.who; p.glide = false;
    if (p.buf > 0 && !p.stun) { if (p.on || p.coy > 0) { p.vy = -JUMP; p.on = false; p.coy = p.buf = 0; p.used = false; p.held = true; Sound.fx('jump'); Game.puff(p.x, p.y, 4); }
      else if (hit('jump') && !p.used && who === 'etienne') { p.vy = -JUMP * .94; p.used = p.held = true; p.buf = 0; Sound.fx('jump2'); Game.burst(p.x, p.y, 8, ['#ffd98a', '#ffffff'], 60, .3, 0); }
      else if (hit('jump') && !p.used && who === 'mk') { p.dash = .2; p.used = true; p.buf = 0; Sound.fx('dash'); } }
    if (p.held && !H.jump) { p.held = false; if (p.vy < -120) p.vy = -120; } if (p.vy >= 0) p.held = false;
    if (!p.on && p.dash <= 0) { p.vy += GRAV * (p.vy > 0 ? 1.12 : 1) * dt; if (who === 'john' && H.jump && p.vy > 20 && !p.stun) { p.glide = true; p.vy = Math.min(p.vy, 48); } p.vy = Math.min(p.vy, 420); }
    const oy = p.y, ox = p.x; p.x += p.vx * dt; p.y += p.vy * dt; p.dist += Math.abs(p.vx) * dt;
    if (p.x < this.minX) { p.x = this.minX; p.vx = 0; } if (p.x > this.maxX) { p.x = this.maxX; p.vx = 0; }
    // walls of the low things
    for (const b of this.blocks) if (p.x + 7 > b.x0 && p.x - 7 < b.x1 && p.y > b.y + 5 && p.y - 46 < b.y1) { if (ox <= b.x0 + 2) p.x = b.x0 - 7; else if (ox >= b.x1 - 2) p.x = b.x1 + 7; else p.x += (p.x < (b.x0 + b.x1) / 2 ? -1 : 1) * 2; if (p.dash <= 0) p.vx = 0; }
    // landing
    const was = p.on; let land = null; if (p.vy >= 0) { const drop = H.down && p.on && p.surf && p.surf.one !== false && p.surf.y < this.floor - 4; if (!drop) for (const s of this.near(p.x)) if (p.x > s.x0 - 6 && p.x < s.x1 + 6 && oy <= s.y + 4 && p.y >= s.y - .5 && (!land || s.y < land.y)) land = s; if (!land && oy <= this.floor + 3 && p.y >= this.floor - .01 && this.floorAt(p.x)) land = { y: this.floor, ground: true, one: false }; if (drop) p.y += 5; }
    p.on = !!land; p.surf = land;
    if (land) { if (land.bounce) { p.y = land.y; p.vy = -land.bounce; p.on = false; p.used = false; p.surf = null; land.boing = .3; Sound.fx('boing'); Game.puff(p.x, p.y, 5, '#fff2c0'); } else { if (!was && p.vy > 160) { Sound.fx('land'); Game.puff(p.x, land.y, 4); p.sq = .1; } p.y = land.y; p.vy = 0; p.used = false; if (land.ground && !p.inv && !this.gaps.some(([a, b]) => p.x > a - 26 && p.x < b + 26)) this.safe = [p.x, p.y]; else if (this.tall && !land.move) this.safe = [p.x, p.y]; } }
    else if (was && p.vy >= 0) p.coy = .1;
    for (const v of this.vents) if (Math.abs(p.x - v.x) < 19 && p.y > v.y - 8 && p.y < v.y + 4 && p.vy >= -20) { p.vy = -(v.up || 440); p.on = false; p.used = false; p.held = false; Sound.fx('steam'); }
    if (p.y > this.floor + 58) { this.pit = p.x; this.fell(); }
    this.stepItems(); this.stepFoes(dt);
    // the footprints
    const up = a => a === 'jump' || a === 'fall' || a === 'glide' || a === 'dash' || a === 'ouch'; if (Math.abs(p.x - this.hist[0].x) + Math.abs(p.y - this.hist[0].y) > .3 || (p.on && (up(this.hist[13].a) || up(this.hist[26].a)))) { this.hist.unshift({ x: p.x, y: p.y, ...this.look() }); this.hist.length = 40; } else { for (const i of [13, 26]) { const h = this.hist[i]; if (h.a === 'run' || h.a === 'walk') { h.a = 'idle'; } } }
    this.still = p.on && Math.abs(p.vx) < 6 ? Math.min(1, (this.still || 0) + dt * 2.6) : 0;
    // the view
    const tx = Math.max(0, Math.min(this.w - 384, p.x - 150 + p.face * 26)); this.camX += (tx - this.camX) * Math.min(1, dt * 6); if (Math.abs(this.camX - p.x + 192) > 150) this.camX = Math.max(0, Math.min(this.w - 384, p.x - 192 + Math.sign(this.camX - p.x + 192) * 150));
    const ty = this.tall ? Math.max(this.camTop, Math.min(this.camFloor, p.y - 138)) : Math.max(-64, Math.min(0, p.y - 126)); this.camY += (ty - this.camY) * Math.min(1, dt * (this.tall ? 5 : 4));
  }
  near(x) { return this.surf.filter(s => s.x0 - 8 < x && s.x1 + 8 > x); }
  look() { const p = this.p, f = p.face; if (p.stun) return { a: 'ouch', k: 0, f }; if (p.dash > 0) return { a: 'dash', k: 0, f }; if (!p.on) return p.glide ? { a: 'glide', k: Math.floor(this.t * 8) % 2, f } : p.vy < 30 ? { a: 'jump', k: 0, f } : { a: 'fall', k: Math.floor(this.t * 10) % 2, f }; const v = Math.abs(p.vx); return v > 60 ? { a: 'run', k: Math.floor(p.dist / 8.2) % 8, f } : v > 8 ? { a: 'walk', k: Math.floor(p.dist / 5) % 8, f } : { a: 'idle', k: Math.floor(this.t * 4) % 4, f }; }
  stepItems() { const p = this.p; for (const i of this.items) { if (i.got || Math.abs(i.x - p.x) > 22 || i.y > p.y + 6 || i.y < p.y - 74) continue; i.got = this.t; const cx = i.x, cy = i.y;
      if (i.kind === 'apple') { this.apples++; Game.run.apples++; Game.run.score += 50; this.row = this.t - (this.lastA ?? -9) < .8 ? Math.min(12, (this.row || 0) + 1) : 0; this.lastA = this.t; Sound.fx('apple', [0, 2, 4, 5, 7, 9, 11, 12][this.row % 8] - 4); Game.burst(cx, cy, 5, ['#ffd34d', '#fff7e6'], 50, .3, 0); }
      else if (i.kind === 'gold') { this.golds.push(i.n); Game.run.golds++; Game.run.score += 1000; Sound.fx('gold'); Game.burst(cx, cy, 18, ['#ffc83d', '#fff7c8', '#ff9f3f'], 90, .7, 60); Game.pop('GOLDEN APPLE!', cx, cy - 16, '#ffd34d'); }
      else if (i.kind === 'coffee') { p.zip = 6; Sound.fx('great'); Game.pop('COFFEE! ZOOM!', cx, cy - 12, '#6fd8ff'); Game.burst(cx, cy, 10, ['#6fd8ff', '#ffffff']); }
      else if (i.kind === 'slice') { p.shield = 1; Sound.fx('great'); Game.pop('SLICE SHIELD!', cx, cy - 12, '#ffc83a'); Game.burst(cx, cy, 10, ['#ffc83a', '#d83a30']); } } }
  stepFoes(dt) { const p = this.p; for (const f of this.foes) { if (f.gone) continue; f.t = (f.t || 0) + dt; if (f.dead) { f.dead += dt; f.x += (f.kx || 50) * dt; f.y += f.ky * dt; f.ky += (f.fly ? -240 : 500) * dt; if (f.dead > 1.2) f.gone = true; continue; }
      const d = f.x - p.x; let b = null;   // [left, top, right, bottom]
      if (f.kind === 'rat') { if (Math.abs(d) > 420) continue; f.x += (f.v ??= -46) * dt; if (f.x < f.a) f.v = 46; if (f.x > f.b) f.v = -46; b = [f.x - 13, f.y - 12, f.x + 13, f.y]; }
      else if (f.kind === 'pigeon') { if (!f.up && d < 112 && d > -30) { f.up = 1; f.t = 0; Sound.fx('coo'); } if (f.up) { f.x -= 74 * dt; f.y = f.y0 - Math.min(40, f.t * 70) + Math.sin(f.t * 5) * 3; if (d < -260) f.gone = true; } b = [f.x - 7, f.y - 11, f.x + 7, f.y - 1]; }
      else if (f.kind === 'flyer') { if (!f.up) { if (Math.abs(d) < 300 && (!this.tall || Math.abs(f.y - p.y) < 150)) f.up = 1; else continue; } f.x += (f.v || -62) * dt; f.y = f.y0 + Math.sin(f.t * 3 + (f.ph || 0)) * (f.amp ?? 12); if (this.tall) { if (f.x < -20) f.x = 404; if (f.x > 404) f.x = -20; } else if (d < -280) f.gone = true; b = [f.x - 8, f.y - 11, f.x + 8, f.y - 1]; }
      else if (f.kind === 'courier') { if (!f.up) { if (p.x > f.at) { f.up = 1; f.wait = .95; Sound.fx('bell'); } else continue; } if (f.wait > 0) { f.wait -= dt; this.warn = .1; f.x = this.camX + 420; continue; } f.x -= 178 * dt; if (d < -300) f.gone = true; b = [f.x - 21, f.y - 38, f.x + 22, f.y]; }
      else if (f.kind === 'jet') { const u = (this.t + (f.ph || 0)) % 2.6; f.on = u > 1.3; f.soon = u > .9 && u <= 1.3; if (!f.on || Math.abs(d) > 100) continue; b = [f.x - 24, f.y - 40, f.x - 3, f.y]; if (p.x + 6 > b[0] && p.x - 6 < b[2] && p.y > b[1] && p.y - 46 < b[3]) this.hurt(-1); continue; }
      if (!b || p.x + 7 < b[0] || p.x - 7 > b[2] || p.y < b[1] - 1 || p.y - 48 > b[3]) continue;
      const dodge = p.dash > 0; if (dodge || (p.vy > 40 && p.y < b[1] + (f.kind === 'courier' ? 22 : 13))) { if (f.kind === 'courier') { if (!dodge) { p.vy = -JUMP * .95; p.used = false; Sound.fx('stomp'); if (!f.hopped) { f.hopped = 1; Game.run.score += 300; Game.pop('NICE HOP! 300', p.x, p.y - 60, '#6fe0c0'); } } continue; }
        f.dead = .01; f.fly = f.kind !== 'rat'; f.ky = f.fly ? -60 : -170; f.kx = (p.face || 1) * 70; this.stomps++; Game.run.score += 200; Game.pop('200', f.x, f.y - 18, '#ffd34d'); Game.burst(f.x, f.y - 6, 8, ['#c4c8e0', '#ffffff'], 60, .4, 80); Sound.fx('stomp'); if (!dodge) { p.vy = -(Game.held.jump ? JUMP : 240); p.held = Game.held.jump; p.used = false; } }
      else this.hurt(d > 0 ? -1 : 1); } }
  // ---- pictures
  drawItems(c) { const X = this.camX, Y = this.camY; for (const i of this.items) { const x = Math.round(i.x - X), y = Math.round(i.y - Y); if (i.got || x < -20 || x > 404 || y < -20 || y > 230) continue; const bob = Math.round(Math.sin(this.t * 3 + i.x * .05) * 1.5); if (i.kind === 'apple') c.drawImage(W.apple(Math.floor(this.t * 8 + i.x * .04) % 4), x - 7, y - 7 + bob); else if (i.kind === 'gold') { W.halo(c, x, y, 20, '#ffd34d', .7); c.drawImage(W.goldApple(Math.floor(this.t * 7) % 4), x - 10, y - 10 + bob); if (Math.sin(this.t * 4) > .6) W.sparkle(c, x + 7, y - 8, 3); } else c.drawImage(i.kind === 'coffee' ? W.coffee() : W.wedge(), x - 8, y - 9 + bob); } }
  drawFoes(c) { const X = this.camX, Y = this.camY; for (const f of this.foes) { if (f.gone || (f.kind === 'courier' && !(f.up && f.wait <= 0))) continue; const x = Math.round(f.x - X), y = Math.round(f.y - Y); if (x < -70 || x > 450) continue; const k = Math.floor(this.t * 11 + f.x0) % 2;
      if (f.kind === 'rat') { if (f.dead) c.drawImage(W.ratrun(0), x - 18, y - 15); else W.flip(c, W.ratrun(k), x - 18, y - 15, f.v < 0); } else if (f.kind === 'pigeon' || f.kind === 'flyer') W.flip(c, W.pigeon(f.up || f.dead ? k : Math.floor(this.t * 3 + f.x0) % 2, f.up || f.dead ? 1 : 0), x - 10, y - 15, !(f.v > 0) && !f.dead); else if (f.kind === 'courier') c.drawImage(W.pic('courL' + (Math.floor(this.t * 14) % 2), 64, 58, g => { g.translate(64, 0); g.scale(-1, 1); g.drawImage(W.courier(Math.floor(this.t * 14) % 2), 0, 0); }), x - 32, y - 57);
      else if (f.kind === 'jet') { c.drawImage(W.hydrant(), x - 6, y - 19); if (f.on) c.drawImage(W.jet(Math.floor(this.t * 14) % 3), x - 29, y - 44); else if (f.soon) for (let i = 0; i < 3; i++) R(c, '#a8d8ff', x - 9 - (this.t * 30 + i * 4) % 9, y - 14 + i * 2, 2, 2); } } }
  drawHero(c, who, h, lead) { const x = h.x - this.camX, y = h.y - this.camY; if (h.a === 'glide' && who === 'john') { const k = Math.floor(this.t * 9) % 2; c.drawImage(W.pic('cape' + k, 44, 30, g => { const p = new W.Pix(44, 30); p.fill(k ? 'M34 4L4 2L0 16L10 14L14 24L24 18L36 24Z' : 'M34 4L6 6L2 20L12 16L15 27L24 19L36 24Z', '#34508a').line('M8 8L32 10M8 14L32 16M14 4L16 20M24 4L25 18', '#5677b4', 1, { atop: 1, dith: 1 }); p.edge(INK); g.drawImage(p.g.canvas, 0, 0); }), Math.round(x - (h.f > 0 ? 34 : 10)), Math.round(y - 58)); }
    W.drawHero(c, who, h.a, h.k, x, y, h.f < 0); }
  drawParty(c) { const p = this.p, L = this.look(); for (const i of [2, 1]) { let h = this.hist[i * 13]; const want = 20 * i, off = Math.abs(h.x - p.x);
      if (this.still && Math.abs(h.y - p.y) < 2 && off < want) { const x = p.x - p.face * (off + (want - off) * this.still), s = p.surf; if (s && (s.ground ? this.floorAt(x) : x > s.x0 && x < s.x1)) h = { ...h, x, a: this.still < 1 ? 'walk' : 'idle', k: this.still < 1 ? Math.floor(this.t * 12) % 8 : Math.floor(this.t * 4 + i) % 4 }; }   // friends spread out when everyone stops
      if (Math.hypot(h.x - p.x, h.y - p.y) < 5 && p.on) continue; this.drawHero(c, this.order[i], h); }
    if (p.inv > 0 && !p.stun && Math.floor(this.t * 10) % 2) return; if (p.shield) { const a = this.t * 3; for (let i = 0; i < 3; i++) c.drawImage(W.wedge(), Math.round(p.x - this.camX + Math.cos(a + i * 2.1) * 24 - 10), Math.round(p.y - this.camY - 36 + Math.sin(a + i * 2.1) * 14 - 8)); }
    if (p.zip) for (let i = 1; i < 4; i++) { const h = this.hist[i * 3]; c.globalAlpha = .28 - i * .06; this.drawHero(c, this.who, h); c.globalAlpha = 1; }
    if (p.on) { c.globalAlpha = .35; R(c, INK, p.x - this.camX - 13, p.y - this.camY - 1, 27, 3); c.globalAlpha = 1; } this.drawHero(c, this.who, { x: p.x, y: p.y + (p.sq ? 1 : 0), ...L }, true); }
}
Game.Run = Run;
// the strip along the top, the same in every stage
Game.hud = (c, o = {}) => { R(c, '#120c2e', 0, 0, 384, 25); R(c, '#ffc83d', 0, 25, 384, 1); R(c, '#7a4a1e', 0, 26, 384, 1); const ord = o.order || Game.run.order; ord.forEach((w, i) => { const x = 8 + i * 27 + (i ? 3 : 0); R(c, i === 0 && o.lead ? '#ffc83d' : '#3a2f7c', x - 1, 1, 26, 23); R(c, i === 0 && o.lead ? '#6a4ac0' : '#2a2160', x, 2, 24, 21); c.save(); c.beginPath(); c.rect(x, 2, 24, 21); c.clip(); c.drawImage(W.head(w, 'f'), x, 0); c.restore(); });
  c.drawImage(W.apple(0), 96, 5); Game.text(c, 'x' + Game.run.apples, 112, 9, '#ffc83d'); if (o.golds) for (let i = 0; i < 3; i++) { if (o.golds.includes(i)) c.drawImage(W.goldApple(0), 152 + i * 17, 2); else { R(c, '#3a2f7c', 158 + i * 17, 9, 8, 8); R(c, '#120c2e', 160 + i * 17, 11, 4, 4); } }
  if (o.mid) Game.text(c, o.mid, 236, 9, o.midCol || '#fff7e6', 1, 'center'); Game.text(c, Game.clock(o.mins ?? Game.run.mins), 376, 9, o.flash > 0 && Math.floor(o.flash * 6) % 2 ? '#ff8a7a' : o.clockCol || '#fff7e6', 1, 'right'); };
}
