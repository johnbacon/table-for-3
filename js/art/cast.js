{
// the three heroes, as sprites
window.W ||= {};
const INK = '#1a1030';
const SKIN = { S: '#f2b48e', s: '#d38a68', t: '#a8604c', h: '#ffd4b4', l: '#ffdcc4', W: '#ffffff', E: '#2c3a5c', M: '#a83c40', m: '#7c2a34' };
const PAL = {
  john: { ...SKIN, H: '#80553a', D: '#4c3022', L: '#b08056', G: '#2b1716', B: '#c96c2e', b: '#8e441f', c: '#e8954c' },
  etienne: { ...SKIN, S: '#eeaa82', H: '#6d4a32', D: '#3d281e', L: '#a87a4c', B: '#86593a', b: '#5c3b28', G: '#000000' },
  mk: { ...SKIN, S: '#f6bc9c', s: '#d8937a', H: '#6f5540', D: '#3d2c24', L: '#a08a6e', g: '#d8cebe', G: '#1d3270', c: '#ee9a88', M: '#c4505c', m: '#d38a78' },
};
const HEAD = {
  john: { q: [
    '.........LLLL...........',
    '......HHHLLLLLHH........',
    '....HHHHLLLLLLLHHH......',
    '...HHHHLLLHHHLLLHHHH....',
    '..DHHHLLHHHHHHHHLHHHH...',
    '..DHHHLHHHHHHHHHHHHHH...',
    '..DHHHHHHDDDHHHHHHHHHD..',
    '.DHHHHHDDsSSSDDHHHHHHD..',
    '.DHHHHDDsSShhSSSDDHHHD..',
    '.DHHHDDsSSShhhSSSSSDD...',
    '.DDHHDDsSSSSSSSSSSSS....',
    '.DDHDDsSSbbbbSSSbbbS....',
    '..DDDGGGGGGGGGSGGGGGG...',
    '..DSsSGllWWElGGGllWEG...',
    '..sSsSGllWWElGSGllWEG...',
    '..sSSsGGllllGSSGGlllG...',
    '...sSsSGGGGGSSShGGGG....',
    '....sbSSSSSSSShhSSSS....',
    '....bBbSSSsSSSsssSSb....',
    '....bBBbSBBBBBBBBBSb....',
    '....bBBBBBcMMMMMcBBb....',
    '.....bBBBBBBmmmBBBB.....',
    '.....bbBBBBccccBBBb.....',
    '......bbBBBBBBBBBb......',
    '........bbbbbbbb........'],
  f: [
    '.......LLLL...........',
    '.....HHLLLLLHHH.......',
    '...HHHLLLHHLLLHHH.....',
    '..HHHLLHHHHHLLHHHHH...',
    '..DHHLHHHHHHHHHHHHHD..',
    '.DHHHHHHHHHHHHHHHHHD..',
    '.DHHHHDDDSSSDDHHHHHD..',
    '.DHHDDSSSSSSSSSDDHHD..',
    '.DHHDSSSShhhSSSSSDHD..',
    '.DDDSSSSShhhSSSSSDDD..',
    '..DDSbbbbSSSSbbbbSDD..',
    '..DGGGGGGGSSGGGGGGGD..',
    '..SGllWElGGGGlEWllGS..',
    '..SGllWElGSSGlEWllGS..',
    '..sGGllllGSSGllllGGs..',
    '...sGGGGGShhSGGGGGs...',
    '...bSSSSSShhSSSSSSb...',
    '...bBSSSSsssSSSSSBb...',
    '...bBBSBBBBBBBBSBBb...',
    '...bBBBBcMMMMcBBBBb...',
    '....bBBBBBmmBBBBBb....',
    '....bbBBBccccBBBbb....',
    '.....bbBBBBBBBBbb.....',
    '.......bbbbbbbb.......'] },
  etienne: { q: [
    '........L...LL..........',
    '.....HHHLLHLLLHH........',
    '...HHLLHHHHLLLHHH.......',
    '..HHLHHHHHHHHHLLHHH.....',
    '..DHHLHDDsSSSSDDHHHD....',
    '.DHHLHDsSSSSSSSSSDHHD...',
    '.DHLHHDsSSShhhhSSSDH....',
    'DHHHHDsSSSShhhhhSSSD....',
    '.DHHLDsSSSSShhhSSSSS....',
    'DHLHHDsSSSSSSSSSSSSS....',
    'DHHLHDsSSDDDDSSSDDDS....',
    '.DHHDDsSDSSSSSSSSSSD....',
    'DHDDSSsSSSWEESSSSWEE....',
    '.DDsSSsSSSWEESSSSWEE....',
    '...sSSsSSSssSSSShSSS....',
    '....sSsSSSSSSSShhhSS....',
    '....sbsSSSSSSSSsssSS....',
    '....bBbSSBBBBBBBBBBS....',
    '....bbBSBmWWWWWWWWmB....',
    '.....bBSBmWWWWWWWWmB....',
    '.....bBBSBmWWWWWWmB.....',
    '.....bbBBSBmmmmmmBb.....',
    '......bbBBBSSSSBBBb.....',
    '.......bbBBBBBBBbb......',
    '.........bbbbbbb........'],
  f: [
    '......L...LL..........',
    '....HHLLHHLLLHHH......',
    '..HHLLHHHHHHLLHHHH....',
    '.HHLHHHHSSSSHHHLHHH...',
    '.DHHLDSSSSSSSSDHHHHD..',
    'DHLHDSSSShhhSSSDHHLHD.',
    '.DHHDSSShhhhhSSSDHHD..',
    'DHHLDSSShhhhhSSSDHLHD.',
    'DHLHDSSSSSSSSSSSDHHHD.',
    '.DHHSSSSSSSSSSSSSHHD..',
    'DHHDSDDDDSSSSDDDDDHHD.',
    '.DHDDSSSSSSSSSSSSDDD..',
    '..DSSSWEESSSSEEWSSSD..',
    '..SSSSWEESSSSEEWSSSS..',
    '..sSSSSsSSSSSSsSSSSs..',
    '...sSSSSSShhSSSSSSs...',
    '...bSSSSSShhSSSSSSb...',
    '...bBSSSBsssBBSSSBb...',
    '...bBSBBBBBBBBBBSBb...',
    '...bBSBmWWWWWWmBSBb...',
    '....bBSBmWWWWmBSBb....',
    '....bbBSBmmmmBSBbb....',
    '.....bbBBBSSBBBbb.....',
    '.......bbbbbbbb.......'] },
  mk: { q: [
    '........DDDDDD..........',
    '.....DDHHLLgLLHD........',
    '....DHLLggLLLgLLHD......',
    '...DHLLggLLHLLgLLHD.....',
    '..DHLLggLHHHHLLgLHHD....',
    '..DHLggLHHHHHHLLgLHHD...',
    '.DHLLgLHHDDsSSDDHLgHD...',
    '.DHLLLHHDsSShhSSDHLHD...',
    '.DHHLHHDsSShhhhSSDHHD...',
    '.DHHLHHDsSSSSSSSSSDHD...',
    'DHHHLHDsSSDDDSSSDDSHD...',
    'DHHLHGGGGGGGGGSGGGGGG...',
    'DHHLHDsGllWElGGGllWEG...',
    'DHHHHDsGllWElGSGllWEG...',
    'DHLHHDsGGlllGSSGGlllG...',
    'DHLgHDsSGGGGSSShGGGGD...',
    'DHLgHDsSSSSSSSShhSSHD...',
    '.DHLHHsSccSSSSSssSSHD...',
    '.DHHLHDsccSSSSSSSSSHD...',
    'DHHHLHDsSSSMMMMMMSHHD...',
    'DHLHHHDDsSSSmmmSSDHHD...',
    'DHLgHHHDDsSSSSSSSDHLD...',
    '.DHHLHHHDDsssssDDHHLHD..',
    '.DHHHLHHHDttttDDHHLHHD..',
    'DHHLHHHHDDtSSDDHHHLHD...',
    'DHLLHDHHD.tSSD.DHLHHD...',
    '.DHHD.DHHD......DHHD....',
    '..DD...DD........DD.....'],
  f: [
    '.......DDDDDDD........',
    '.....DDLLggLLLDD......',
    '...DDLLgLLLggLLLDD....',
    '..DHLLgLLHHLLgLLHHD...',
    '..DHLgLHHHHHHLLgLHD...',
    '.DHLLLHDDSSSDDHLLLHD..',
    '.DHLLHDSSShhSSDHLLHD..',
    '.DHLHDSSShhhhSSDHLHD..',
    'DHLHHDSSSSSSSSSSDHLHD.',
    'DHLHDSSSSSSSSSSSDHLHD.',
    'DHHHDSDDDSSSSDDDSDHHD.',
    'DHHHGGGGGGSSGGGGGGHHD.',
    'DHLHGllWEGGGGEWllGHLHD',
    'DHLHGllWEGSSGEWllGHLHD',
    '.DHHGGlllGSSGlllGGHHD.',
    '.DHHDGGGGShhSGGGGDHHD.',
    'DHLHDSSSSShhSSSSSDHLHD',
    'DHLHDccSSSssSSSccDHLHD',
    'DHHHDcSSSSSSSSSScDHHHD',
    '.DHHHDSSMMMMMMSSDHHHD.',
    '.DHLHDSSSmmmmSSSDHLHD.',
    'DHLHHHDSSSSSSSSDHHHLHD',
    'DHLHHHHDsSSSSsDHHHHLHD',
    'DHHHHHHDDttttDDHHHHHHD',
    '.DHLHHHD.SSSS.DHHHLHD.',
    '.DHHLHD..SSSS..DHLHHD.',
    '..DHHD..........DHHD..',
    '...DD............DD...'] },
};
for (const [who, h] of Object.entries(HEAD)) h.b = h.f.map((r, j) => [...r].map((ch, i) => { if (ch === '.' ) return who === 'mk' && j > 23 && i > 4 && i < 17 ? 'H' : ch; if ('HDLg'.includes(ch)) return ch;
  if (who !== 'mk' && j > 16) return i > 6 && i < 15 && j < 22 ? (j === 17 ? 'D' : 's') : '.'; return (i * 3 + j * 2) % 7 === 0 ? 'L' : (i + j * 3) % 9 === 0 ? 'D' : 'H'; }).join(''));
W.HEAD = HEAD; W.PAL = PAL;
W.head = (who, view, blink) => W.pic('head' + who + view + (blink ? 'b' : ''), 26, 30, g => { const rows = HEAD[who][view]; const p = { ...PAL[who] };
  if (blink) { const lens = who === 'etienne' ? p.S : p.l; p.W = lens; p.E = p.s; } W.rows(g, rows, p, 1, 1); });
const FIT = {
  john: { top: '#34508a', dark: '#22345f', lite: '#5677b4', leg: '#3c3f5a', legD: '#282a40', shoe: '#6a3f28', w: 19 },
  etienne: { top: '#e6e2d6', dark: '#b3aea6', lite: '#ffffff', leg: '#3f66a0', legD: '#2b4877', shoe: '#f4f0e6', w: 19, bare: 1 },
  mk: { top: '#8a5a38', dark: '#613c26', lite: '#ad774c', leg: '#2e2a3e', legD: '#1e1b2c', shoe: '#7a3b2e', w: 17 },
};
const CW = W.CW = 80, CH = W.CH = 96, GX = 38, GY = 90;   // a sprite's cell; its feet stand at GX, GY
W.GX = GX; W.GY = GY;
const at = (x, y, a, l) => [x + Math.sin(a) * l, y + Math.cos(a) * l];
const P = l => 'M' + l.map(p => p.map(v => v.toFixed(2)).join(' ')).join('L');
const limb = (pts, col, dark, w) => new W.Pix(CW, CH).line(P(pts), col, w).line(P(pts.map(([x, y]) => [x - 1.4, y + .6])), dark, 1.6, { atop: 1 }).edge(INK);
// one frame of a hero: angles run from straight down, forward positive
W.figure = (who, o) => {
  const F = FIT[who], K = PAL[who], out = new W.Pix(CW, CH), hx = GX + (o.x || 0), hy = GY - 31 + (o.y || 0), lean = o.lean || 0;
  const sh = [hx + Math.sin(lean) * 19, hy - Math.cos(lean) * 19];
  const leg = (a, far) => { const col = far ? F.legD : F.leg, k = at(hx + (far ? 1.5 : -1.5), hy, a[0], 14), f = at(...k, a[0] - a[1], 13), toe = a[2] ?? Math.max(-.2, Math.min(.9, a[1] * .55 - .1));
    const s = new W.Pix(CW, CH); const tx = Math.cos(toe) * 5, ty = Math.sin(toe) * 5; s.line(P([[f[0] - 1, f[1] + 1.6], [f[0] + tx, f[1] + 1.6 + ty]]), far ? W.mix(F.shoe, INK, .35) : F.shoe, 4.2).edge(INK); out.put(s);
    out.put(limb([[hx + (far ? 1.5 : -1.5), hy], k, f], col, W.mix(col, INK, .4), 6.6)); };
  const flat = o.view === 'f' || o.view === 'b';
  const arm = (a, far) => { const s0 = [sh[0] + (flat ? (far ? 1 : -1) * (F.w / 2 - .5) : far ? 5 : -5), sh[1] + 2.5]; if (flat) far = 0; const e = at(...s0, a[0], 10), h = at(...e, a[0] + a[1], 9.5), top = far ? W.mix(F.top, INK, .3) : F.top, dk = far ? W.mix(F.dark, INK, .3) : F.dark, sk = far ? K.s : K.S;
    const p = new W.Pix(CW, CH); p.line(P([e, h]), F.bare ? sk : top, F.bare ? 4 : 5.2);
    if (who === 'mk') p.line(P([at(...e, a[0] + a[1], 5), h]), sk, 3.6);
    p.oval(h[0], h[1], 2.7, 2.7, sk); if (who === 'john') p.line(P([at(...e, a[0] + a[1], 6.6), at(...e, a[0] + a[1], 7.2)]), '#e8eefc', 4.6);
    if (F.bare) p.line(P([s0, at(...s0, a[0], 6.5)]), top, 7.4).line(P([[s0[0] + 1.6, s0[1]], [at(...s0, a[0], 7)[0] + 1.6, at(...s0, a[0], 7)[1]]]), '#9fb4d8', 1, { atop: 1 }).line(P([[s0[0] - 1, s0[1]], [at(...s0, a[0], 7)[0] - 1, at(...s0, a[0], 7)[1]]]), dk, 1, { atop: 1 }); else p.line(P([s0, e]), top, 6.2).line(P([s0, e].map(([x, y]) => [x - 1.6, y + 1])), dk, 1.6, { atop: 1 });
    p.edge(INK); out.put(p); return h; };
  let hands = {};
  if (o.back) out.put(o.back);
  hands.far = arm(o.armF || [.2, .3], 1); leg(o.legF || [.08, .02], 1); leg(o.legN || [-.08, .02], 0);
  // the body
  const T = new W.Pix(CW, CH), w = F.w / 2, dx = sh[0] - hx, q = (x, y) => [hx + x + dx * (1 - y), hy + 3 - 23 * (1 - y)];   // y 0 at the shoulders, 1 at the hem
  const poly = l => P(l.map(([x, y]) => q(x, y))) + 'Z';
  T.fill(poly([[-w + 1.5, 0], [-3, -.05], [4, -.05], [w - 1, .02], [w, .2], [w - 1.5, .6], [w - 1, 1.02], [-w + 1, 1.02], [-w + .5, .6], [-w, .2]]), F.top);
  T.fill(poly([[-w, 0], [-w + 3.5, 0], [-w + 4, .5], [-w + 3, 1.1], [-w, 1.1]]), F.dark, { atop: 1 });
  if (o.view === 'b') { if (who === 'etienne') for (const [x, c] of [[-6, '#9fb4d8'], [-3, '#c9ab82'], [0, '#9fb4d8'], [3, '#c9ab82'], [6, '#9fb4d8']]) T.line(P([q(x, 0), q(x, 1.05)]), c, .9, { atop: 1 }); else T.line(P([q(0, .1), q(0, 1.05)]), F.dark, .8, { atop: 1 });
    if (who === 'john') { for (const x of [-4, 4]) T.line(P([q(x, 0), q(x, 1)]), F.lite, .9, { atop: 1, dith: 1 }); for (const y of [.25, .5, .75]) T.line(P([q(-w, y), q(w, y)]), F.lite, .9, { atop: 1, dith: 1 }); }
  } else if (o.view === 'f') {
    if (who === 'john') { for (const x of [-6, 6]) T.line(P([q(x, 0), q(x, 1)]), F.lite, .9, { atop: 1, dith: 1 }); for (const y of [.25, .5, .75]) T.line(P([q(-w, y), q(w, y)]), F.lite, .9, { atop: 1, dith: 1 });
      T.fill(poly([[-5, -.1], [5, -.1], [3, .5], [3.4, 1.1], [-3.4, 1.1], [-3, .5]]), '#eef3ff', { atop: 1 }); for (const x of [-1.6, .6, 2.6]) T.line(P([q(x, 0), q(x, 1.05)]), '#93b0e4', .8, { atop: 1 }); T.line(P([q(-5.4, 0), q(-3, .5), q(-3.6, 1.05)]), INK, .8, { atop: 1 }).line(P([q(5.4, 0), q(3, .5), q(3.6, 1.05)]), INK, .8, { atop: 1 }); }
    else if (who === 'etienne') for (const [x, c] of [[-7, '#9fb4d8'], [-4.6, '#c9ab82'], [-2.2, '#9fb4d8'], [2.2, '#c9ab82'], [4.6, '#9fb4d8'], [7, '#c9ab82']]) T.line(P([q(x, 0), q(x, 1.05)]), c, .9, { atop: 1 });
    else T.line(P([q(5, .4), q(2.6, .42)]), F.dark, .8, { atop: 1 }).line(P([q(-3, .2), q(-3.4, .9)]), F.lite, 1, { atop: 1 });
    T.fill(poly([[-3.6, -.1], [3.6, -.1], [0, .2]]), K.S, { atop: 1 }); if (who !== 'john') T.line(P([q(0, .2), q(0, 1.05)]), F.dark, .8, { atop: 1 }); if (who === 'mk') { const n = q(0, .05); T.dots([[Math.round(n[0]), Math.round(n[1])]], '#ffd34d'); }
  } else if (who === 'john') {
    for (const x of [-4, 0, 4, 8]) T.line(P([q(x, 0), q(x, 1)]), F.lite, .9, { atop: 1, dith: 1 }); for (const y of [.25, .5, .75]) T.line(P([q(-w, y), q(w, y)]), F.lite, .9, { atop: 1, dith: 1 });
    T.fill(poly([[0, -.1], [7, -.1], [6, .4], [5, 1.1], [2.5, 1.1], [2, .45]]), '#eef3ff', { atop: 1 }); T.line(P([q(3, 0), q(3.6, 1)]), '#93b0e4', .8, { atop: 1 }); T.line(P([q(5.2, 0), q(5, .7)]), '#93b0e4', .8, { atop: 1 });
    T.line(P([q(-1, -.05), q(1.6, .5), q(2, 1.05)]), INK, .8, { atop: 1 }); T.line(P([q(7.4, 0), q(6, .5), q(5.4, 1.05)]), INK, .8, { atop: 1 }); T.fill(poly([[1.5, -.1], [6, -.1], [3.8, .1]]), K.S, { atop: 1 });
  } else if (who === 'etienne') {
    for (const [x, c] of [[-6, '#9fb4d8'], [-3.4, '#c9ab82'], [-1, '#9fb4d8'], [1.4, '#c9ab82'], [3.8, '#9fb4d8'], [6.2, '#c9ab82'], [8.4, '#9fb4d8']]) T.line(P([q(x, 0), q(x, 1.05)]), c, .9, { atop: 1 });
    T.fill(poly([[.5, -.1], [7, -.1], [4.2, .24]]), K.S, { atop: 1 }); T.line(P([q(4.2, .24), q(4.4, 1)]), F.dark, .8, { atop: 1 });
  } else {
    T.fill(poly([[1, -.1], [6.5, -.1], [4.2, .2]]), K.S, { atop: 1 }); T.line(P([q(4.2, .2), q(4.4, 1.05)]), F.dark, .8, { atop: 1 }); T.line(P([q(-1, .45), q(2.5, .5)]), F.dark, .8, { atop: 1 }); T.line(P([q(6, .1), q(6.4, .8)]), F.lite, 1, { atop: 1 });
    const n = q(4, .06); T.dots([[Math.round(n[0]), Math.round(n[1])]], '#ffd34d');
  }
  T.edge(INK); out.put(T);
  const view = o.view || 'q', hd = W.head(who, view, o.blink), hw = view === 'q' ? 10 : 11, headY = who === 'mk' ? 24 : 25;
  const H = new W.Pix(CW, CH); H.g.drawImage(hd, Math.round(sh[0] - hw + 1 + (o.hx || 0)) - 1, Math.round(sh[1] - headY + 2 + (o.hy || 0)) - 1); H.edge(INK); out.put(H);
  if (o.mid) out.put(o.mid(hands, sh));
  hands.near = arm(o.armN || [-.2, .3], 0);
  if (o.top) out.put(o.top(hands, sh)); o.hands = hands; return out.g.canvas;
};
// named moves
const S = Math.sin, C = Math.cos, TAU = Math.PI * 2;
const MOVES = {
  idle: k => { const b = [0, 0, 1, 1][k % 4]; return { y: b * .5, armN: [-.12, .3], armF: [.2, .3], legN: [-.12, .02 + b * .03], legF: [.14, .04 + b * .03] }; },
  walk: k => { const p = k / 8 * TAU; return { y: -Math.abs(C(p)) * 1.4 + .6, lean: .04, legN: [.5 * S(p), .08 + .7 * Math.max(0, C(p))], legF: [-.5 * S(p), .08 + .7 * Math.max(0, -C(p))], armN: [-.5 * S(p), .35], armF: [.5 * S(p), .35] }; },
  run: k => { const p = k / 8 * TAU; return { y: -Math.abs(C(p)) * 3 + 1, lean: .2, legN: [.95 * S(p) + .1, .25 + 1.35 * Math.max(0, C(p))], legF: [-.95 * S(p) + .1, .25 + 1.35 * Math.max(0, -C(p))], armN: [-1.05 * S(p), 1.35], armF: [1.05 * S(p), 1.35], hx: 1 }; },
  jump: () => ({ y: -2, lean: .1, legN: [1.05, 1.5], legF: [-.35, .9], armN: [-1.2, .5], armF: [2.4, .3] }),
  cheer: k => ({ y: k % 2 ? -1 : 0, legN: [-.2, .05], legF: [.22, .05], armN: [-2.5 - (k % 2) * .15, -.25], armF: [2.5 + (k % 2) * .15, .25], view: 'f' }),
  front: k => ({ y: (k % 4 > 1) * .5, view: 'f', legN: [-.1, 0], legF: [.12, 0], armN: [-.18, .1], armF: [.18, -.1] }),
  hold: k => ({ y: (k % 4 > 1) * .5, armN: [-.1, .25], armF: [2.1, .55], legN: [-.2, .05], legF: [.24, .08] }),
  skate: k => { const p = k / 8 * TAU; return { y: 1 - Math.abs(S(p)), lean: .24, legN: [.55 * S(p), .3 + .3 * Math.max(0, C(p)), 0], legF: [-.55 * S(p), .3 + .3 * Math.max(0, -C(p)), 0], armN: [-.9 * S(p) - .2, .4], armF: [.9 * S(p) + .4, .4] }; },
  toast: k => ({ y: (k % 4 > 1) * .5, armN: [1.5, .9], armF: [.15, .4], legN: [-.14, .03], legF: [.16, .03] }),
  eat: k => ({ y: (k % 4 > 1) * .5, armN: [.7 + (k % 2) * .1, 1.75], armF: [.2, .4], legN: [-.14, .03], legF: [.16, .03] }),
  sing: k => ({ y: (k % 2), lean: -.06, armN: [.5, 1.75], armF: [k % 2 ? 1.9 : 1.6, .5], legN: [-.3, .1], legF: [.35, .15] }),
  dance: k => [{ y: 0, armN: [-2.1, -.5], armF: [2.2, .5], legN: [-.25, .1], legF: [.3, .1], view: 'f' }, { y: 1.5, hx: -1, armN: [-1.1, 1.2], armF: [1.9, -1.2], legN: [-.4, -.4], legF: [.35, .4], view: 'f' }][k % 2],
  slice: k => ({ y: (k % 4 > 1) * .5, armN: [k % 4 > 1 ? 1.15 : 1.0, .95], armF: [.2, .4], legN: [-.14, .03], legF: [.16, .03] }),
  wave: k => ({ y: (k % 4 > 1) * .5, view: 'f', legN: [-.1, 0], legF: [.12, 0], armN: [-.18, .1], armF: [2.3 + (k % 2) * .25, .3 + (k % 2) * .2] }),
  point: () => ({ armN: [1.75, -.1], armF: [.1, .3], legN: [-.2, .05], legF: [.2, .05] }),
};
W.MOVES = MOVES;
W.hero = (who, move, k = 0, extra) => W.pic('hero' + who + move + k + (extra ? extra.key : ''), CW, CH, g => { const o = { ...MOVES[move](k), ...(extra?.o || {}) }; g.drawImage(W.figure(who, o), 0, 0); });
// feet at x, y
W.drawHero = (c, who, move, k, x, y, flip, extra) => { const p = W.hero(who, move, k, extra); W.flip(c, p, x - (flip ? CW - GX : GX), y - GY - 1, flip); };
}
