// Stage 1: ten blocks to the subway, before the 7:45 train
{
const R = W.R, INK = '#1a1030', G = 188;
const BLOCK = ('park brown0 deli brown1 books pizza brown2 brick diner flower deli brown0 stage brown1 pizza park park books brick brick site site diner flower brown2 deli stage brown0 pizza brick books brown1 site site site diner deli brown2 flower pizza brick stage park park park park').split(' ');
const make = () => {
  const L = { w: 5180, floor: G, start: [60, G], surf: [], blocks: [], items: [], foes: [], vents: [], gaps: [], fronts: [], props: [] };
  let x = 0; for (const b of BLOCK) { const kind = b.replace(/\d/, ''), v = +(b.match(/\d/)?.[0] || 0); L.fronts.push([x, kind, v]); const s = (a, b2, y, o) => L.surf.push({ x0: x + a, x1: x + b2, y, ...o });
    if (kind === 'brown') { s(0, 92, 66); s(52, 88, 157); } if (kind === 'deli') { s(1, 115, 118, { bounce: 420 }); s(30, 82, 66); s(30, 82, 100); s(0, 116, 24); } if (kind === 'pizza') s(0, 84, 54); if (kind === 'brick') { s(20, 68, 50); s(20, 68, 84); s(20, 68, 118); s(0, 96, 12); } if (kind === 'stage') { s(2, 118, 94); s(6, 114, 18); } if (kind === 'diner') s(0, 104, 84); if (kind === 'books') s(0, 102, 44); if (kind === 'flower') s(0, 88, 58); x += W.FRONTW[kind]; }
  const apple = (x, y) => L.items.push({ kind: 'apple', x, y }), row = (x, n, y, d = 22) => { for (let i = 0; i < n; i++) apple(x + i * d, y); }, arc = (x, h = 46, n = 5, d = 20) => { for (let i = 0; i < n; i++) apple(x + (i - (n - 1) / 2) * d, G - 34 - Math.sin((i + .5) / n * 3.14) * h); }, item = (kind, x, y, n) => L.items.push({ kind, x, y, n });
  const foe = (kind, x, o = {}) => L.foes.push({ kind, x, x0: x, y: G, y0: o.y ?? G, ...o }), hyd = x => { L.blocks.push({ x0: x - 6, x1: x + 6, y: G - 18, y1: G }); L.surf.push({ x0: x - 5, x1: x + 5, y: G - 18 }); L.props.push(['hydrant', x]); }, crate = (x, n = 1) => { for (let i = 0; i < n; i++) L.props.push(['crate', x, i]); L.blocks.push({ x0: x - 16, x1: x + 16, y: G - n * 26, y1: G }); L.surf.push({ x0: x - 16, x1: x + 16, y: G - n * 26 }); }, bags = x => { L.props.push(['bags', x]); L.blocks.push({ x0: x - 19, x1: x + 19, y: G - 21, y1: G }); L.surf.push({ x0: x - 18, x1: x + 18, y: G - 21 }); }, cab = x => { L.props.push(['cab', x]); L.blocks.push({ x0: x - 42, x1: x + 42, y: G - 21, y1: G }); L.surf.push({ x0: x - 42, x1: x + 42, y: G - 21 }, { x0: x - 26, x1: x + 24, y: G - 34 }); }, gap = (a, b) => { L.gaps.push([a, b]); L.props.push(['gap', a, b - a]); }, vent = (x, up) => { L.vents.push({ x, y: G, up }); L.props.push(['vent', x]); }, hoist = (x, y, ax, ay, T, ph) => { L.surf.push({ x0: x, x1: x + 56, y, one: true, hoist: 1, move: { x, y, ax, ay, T, ph } }); };
  // first steps
  row(170, 4, 150); hyd(330); arc(330); crate(420); row(404, 2, 132, 32); gap(500, 542); arc(521, 40);
  // up the fire escape for the first golden apple
  foe('rat', 640, { a: 590, b: 680 }); row(752, 2, 98, 26); row(752, 2, 64, 26); item('gold', 872, 54, 0); foe('pigeon', 846); foe('pigeon', 880); row(836, 4, 150, 20); vent(966); for (let i = 0; i < 4; i++) apple(966, 140 - i * 26);
  // the hatch by the deli, and the first courier
  gap(1046, 1096); row(1048, 3, 82, 22); foe('courier', 0, { at: 1130 }); vent(1208); row(1246, 5, 76, 22); hyd(1300); foe('jet', 1410); foe('jet', 1500, { ph: 1.3 }); row(1440, 3, 150);
  // the park: birds
  item('slice', 1556, 132); for (const x of [1600, 1622, 1650]) foe('pigeon', x); gap(1706, 1758); arc(1732, 44); foe('flyer', 1960, { y: 142 }); foe('rat', 1850, { a: 1780, b: 1880 }); crate(1900); row(1932, 2, 98, 26); row(1932, 2, 64, 26); row(2030, 2, 98, 26); item('gold', 2048, -16, 1); foe('flyer', 2160, { y: 120, amp: 20 });
  // the building site: no floor, but a hoist
  gap(2132, 2272); hoist(2174, 176, 40, 0, 3.6, 0); row(2162, 4, 132, 26); gap(2318, 2420); hoist(2341, 156, 0, 26, 3.2, .2); for (let i = 0; i < 3; i++) apple(2369, 118 - i * 22);
  item('coffee', 2462, 148); foe('courier', 0, { at: 2500 }); bags(2590); arc(2590, 44); foe('rat', 2660, { a: 2622, b: 2690 }); crate(2714); foe('courier', 0, { at: 2740 });
  // over the awning to the theater, or under it
  row(2750, 4, 90, 24); row(2862, 5, 76, 22); row(2984, 3, 48, 26); row(3074, 3, 36, 24); foe('jet', 3012); foe('jet', 3104, { ph: 1.2 }); foe('pigeon', 3180); foe('pigeon', 3204); foe('flyer', 3420, { y: 60, amp: 8 }); row(3160, 3, 150); row(3260, 4, 26, 22); hyd(3290);
  // scaffolding
  vent(3436); L.props.push(['shed', 3460, 490]); L.surf.push({ x0: 3460, x1: 3950, y: 98 }); gap(3530, 3582); gap(3672, 3730); gap(3826, 3882); row(3494, 3, 80, 22); row(3620, 4, 80, 22); row(3770, 4, 80, 22); arc(3556, 30, 3); arc(3701, 30, 3); arc(3854, 30, 3); foe('flyer', 3900, { y: 76, amp: 5 }); foe('flyer', 4060, { y: 74, amp: 5 }); foe('rat', 3630, { a: 3596, b: 3658 }); foe('rat', 3780, { a: 3745, b: 3812 }); item('gold', 3938, 34, 2);
  // the last two blocks
  item('slice', 4010, 140); row(4066, 4, 90, 26); foe('courier', 0, { at: 4020 }); cab(4226); arc(4226, 60); gap(4300, 4352); arc(4326, 44); foe('flyer', 4560, { y: 144 }); foe('flyer', 4640, { y: 118 }); vent(4440); row(4560, 5, 76, 22); foe('jet', 4590, { ph: .4 }); foe('courier', 0, { at: 4520 }); foe('pigeon', 4720); foe('pigeon', 4742); row(4700, 6, 150, 22);
  return L; };
const HINTS = Game.touch ? [[180, 300, 'TAP JUMP. HOLD IT TO GO HIGHER'], [548, 700, 'SWAP CHANGES WHO LEADS'], [1010, 1170, 'BIKE! JUMP IT, OR HOP ON TOP']] : [[180, 300, 'SPACE TO JUMP. HOLD IT TO GO HIGHER'], [548, 700, 'X SWAPS WHO LEADS'], [1010, 1170, 'BIKE! JUMP IT, OR HOP ON TOP']];
Game.Streets = class {
  constructor() { this.pausable = true; this.touch = 'run'; this.song = 'streets'; this.key = 'streets'; }
  enter() { Game.run.mins = 0; this.L = make(); this.r = new Game.Run(this.L); this.done = 0; this.out = 0; }
  start() { Sound.play('streets'); }
  step(dt) { const r = this.r; if (this.out) { this.out += dt; if (this.out > 2.6 && !this.left) { this.left = 1; Game.failed('streets', 'THE 7:45 LEFT', 'WITHOUT YOU'); } return; }
    if (this.done) { this.done += dt; r.auto = 1; if (r.p.x > 4888) { r.auto = 0; r.p.sink = (r.p.sink || 0) + dt; } r.step(dt); if (this.done > 2.4 && !this.left) { this.left = 1; const m = Game.run.mins; Game.cleared('streets', [['CAUGHT THE 7:45', true], ['BY 7:32', m <= 32], ['3 GOLDEN APPLES', r.golds.length === 3]], Math.round(Math.max(0, 45 - m)) * 100); } return; }
    Game.run.mins += dt * .5; r.step(dt); if (r.p.x > 4850) { this.done = .01; Sound.play('clear'); r.p.inv = 9; r.foes.length = 0; } else if (Game.run.mins >= 45) { Game.run.mins = 45; this.out = .01; Sound.play('late'); Game.quake(.4); } }
  draw(c) { const r = this.r, X = Math.round(r.camX), Y = Math.round(r.camY), t = r.t; W.sky(c, 'dusk', 216); W.wrap(c, W.skyline('df', 520, 150, 5, W.TONE.duskFar, .3, 34, 78, [['deco', 150], ['crown', 330]]), X * .12 + 60, 12 - Y * .2); W.wrap(c, W.skyline('dn', 640, 130, 11, W.TONE.duskNear, .4, 40, 86, [], .5), X * .32, 42 - Y * .4);
    if (Y < 0) R(c, '#43256e', 0, 172 - Y * .4, 384, 60);
    for (const [x, kind, v] of this.L.fronts) if (x - X < 384 && x - X > -190) c.drawImage(W.front(kind, v), x - X - 8, -Y); W.wrap(c, W.pave(), X, 172 - Y);
    const P = this.L.props, back = k => k === 'shed'; for (const [k, x, a] of P) if (back(k) && x - X < 384 && x + a > X) c.drawImage(W.shed(a), x - X, 98 - Y);
    for (let i = 0; i < 22; i++) { const x = 70 + i * 236 - X; if (x > -50 && x < 390) { W.halo(c, x + 27, 60 - Y, 34, '#ffd98a', .7); c.drawImage(W.lamp(), x, 34 - Y); } }
    c.drawImage(W.metro(), 4830 - X, 98 - Y);
    for (const [k, x, a] of P) { const s = x - X; if (s < -160 || s > 440) continue; if (k === 'gap') c.drawImage(W.hatch(a), s - 18, 159 - Y); else if (k === 'hydrant') c.drawImage(W.hydrant(), s - 7, 169 - Y); else if (k === 'crate') c.drawImage(W.crate(), s - 17, 162 - a * 26 - Y); else if (k === 'bags') c.drawImage(W.bags(), s - 22, 163 - Y); else if (k === 'cab') c.drawImage(W.cab(0), s - 46, 149 - Y); else if (k === 'vent') { c.drawImage(W.grate(), s - 20, 183 - Y); for (let i = 0; i < 10; i++) { const u = (t * 1.3 + i / 10) % 1, q = 3 + u * 9; c.globalAlpha = (1 - u) * .65; R(c, '#f0e6fa', s + Math.sin(i * 2.4 + t * 3) * 7 * u - q / 2, 184 - Y - u * 78, q, q * .8); } c.globalAlpha = 1; } }
    for (const s of r.surf) if (s.hoist) { const x = Math.round(s.x0 - X); if (x > -60 && x < 390) { R(c, INK, x + 6, 26, 1, s.y - Y - 26); R(c, INK, x + 49, 26, 1, s.y - Y - 26); c.drawImage(W.hoist(), x, Math.round(s.y - Y) - 5); } } else if (s.boing > 0) s.boing -= 1 / 60;
    r.drawItems(c); r.drawFoes(c); if (this.done && r.p.sink) { c.save(); c.beginPath(); c.rect(0, 0, 384, 188 - Y); c.clip(); const d = Math.min(80, r.p.sink * 60); c.translate(0, d); r.drawParty(c); c.restore(); } else r.drawParty(c); Game.drawBits(c, X, Y);
    if (r.warn && Math.floor(t * 6) % 2) { R(c, INK, 354, 140, 24, 26); R(c, '#ff6b6b', 355, 141, 22, 24); Game.text(c, '!', 362, 145, '#ffffff', 2); }
    const m = Game.run.mins; Game.hud(c, { lead: 1, golds: r.golds, order: r.order, flash: r.flash, clockCol: m > 38 ? '#ff8a7a' : null, mid: '' });
    R(c, INK, 210, 9, 92, 7); R(c, '#3a2f7c', 211, 10, 90, 5); R(c, '#ffc83d', 211, 10, 90 * Math.min(1, r.p.x / 4850), 5); R(c, '#ff6b6b', 211 + 88 * Math.min(1, m / 45), 8, 2, 9);
    if (r.swapT) { const w = r.who, a = Math.min(1, r.swapT * 4); c.globalAlpha = a; Game.text(c, Game.NAME[w] + ': ' + Game.SKILL[w], 192, 36, Game.COL[w], 1, 'center', 1); c.globalAlpha = 1; }
    else for (const [a, b, s] of HINTS) if (r.p.x > a && r.p.x < b) { W.band(c, 34, 16, 1, '#ffc83d'); Game.text(c, s, 192, 38, '#fff7e6', 1, 'center'); }
    if (this.done) { W.band(c, 76, 34, Math.min(1, this.done * 5), '#ffc83d'); Game.text(c, 'MADE THE TRAIN!', 192, 85, '#ffc83d', 2, 'center'); } if (this.out) { W.band(c, 76, 34, Math.min(1, this.out * 5)); Game.text(c, 'TOO LATE!', 192, 85, '#ff8a7a', 2, 'center'); } }
};
}
