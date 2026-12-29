{
// New York: skies, skylines, the river, a bridge, small signs
window.W ||= {};
const R = W.R, INK = '#1a1030';
W.SKY = {
  dusk: ['#231a5c', '#3a2478', '#6a2f8c', '#a83c8a', '#e0567a', '#f98a62', '#ffc068', '#ffe09a'],
  late: ['#140f3c', '#231a5c', '#3c2674', '#6a3284', '#a8407e', '#e0686c'],
  night: ['#090a2a', '#0f1240', '#1a1a58', '#2a2470', '#46307e', '#6a3f86'],
  deep: ['#070822', '#0c0e34', '#141848', '#1f225e'],
};
W.sky = (c, kind, h = W.LH) => c.drawImage(W.pic('sky' + kind + h, W.LW, h, g => W.ramp(g, 0, 0, W.LW, h, W.SKY[kind])), 0, 0);
W.stars = (c, t, n = 60, h = 110, seed = 3) => { const r = W.rnd(seed); for (let i = 0; i < n; i++) { const x = r() * W.LW, y = r() * h, p = r() * 6.28, k = r(); const b = Math.sin(t * (1 + k * 1.5) + p); R(c, b > .5 ? '#ffffff' : b > -.4 ? '#a9a6e6' : '#5a56a0', x, y, 1, 1); if (k > .93 && b > .5) { R(c, '#a9a6e6', x - 1, y, 3, 1); R(c, '#a9a6e6', x, y - 1, 1, 3); R(c, '#ffffff', x, y, 1, 1); } } };
// one tower block; pal: [body, light side, shade, window lit, window lit 2, window dark]
const tower = (g, r, x, w, h, H, pal, lit, o = {}) => {
  const y = H - h; R(g, pal[0], x, y, w, h); R(g, pal[1], x, y, Math.max(1, w * .16 | 0), h); R(g, pal[2], x + w - Math.max(1, w * .22 | 0), y, Math.max(1, w * .22 | 0), h); R(g, pal[1], x, y, w, 1);
  const st = o.st || (r() < .3 ? 2 : r() < .5 ? 4 : 3), ww = st > 2 ? 2 : 1, fy = r() < .5 ? 4 : 5; for (let j = y + 4; j < H - 3; j += fy) for (let i = x + 2; i < x + w - 2; i += st) { const v = r(); R(g, v < lit * .7 ? pal[3] : v < lit ? pal[4] : pal[5], i, j, Math.min(ww, st - 1), fy - 3 + (r() < .3 ? 0 : 0)); }
};
const tank = (g, x, y, a, b) => { R(g, b, x, y + 6, 1, 4); R(g, b, x + 6, y + 6, 1, 4); R(g, b, x + 3, y + 6, 1, 4); R(g, a, x, y, 7, 6); R(g, b, x + 5, y, 2, 6); R(g, b, x, y + 2, 7, 1); R(g, a, x + 1, y - 1, 5, 1); R(g, a, x + 2, y - 2, 3, 1); R(g, a, x + 3, y - 3, 1, 1); };
W.tank = tank;
const spire = {   // tall ones people know by outline
  deco(g, r, x, H, pal, lit) { const h = 128; tower(g, r, x, 34, h * .42, H, pal, lit); tower(g, r, x + 4, 26, h * .62, H, pal, lit); tower(g, r, x + 8, 18, h * .82, H, pal, lit, { st: 3 }); const y = H - h * .82; R(g, pal[1], x + 11, y - 5, 12, 5); R(g, pal[0], x + 13, y - 10, 8, 5); R(g, pal[3], x + 14, y - 9, 1, 3); R(g, pal[3], x + 16, y - 9, 2, 3); R(g, pal[3], x + 19, y - 9, 1, 3); R(g, pal[1], x + 15, y - 14, 4, 4); R(g, pal[0], x + 16, y - 24, 2, 10); R(g, pal[1], x + 16, y - 30, 1, 6); },
  crown(g, r, x, H, pal, lit) { const h = 106; tower(g, r, x, 26, h * .5, H, pal, lit); tower(g, r, x + 4, 18, h * .78, H, pal, lit, { st: 3 }); let y = Math.round(H - h * .78); for (let i = 0; i < 8; i++) { const w = 18 - i * 2.2; R(g, i % 2 ? pal[1] : pal[0], x + 13 - w / 2, y - i * 3 - 3, w, 3); if (i < 6) { R(g, pal[3], x + 13 - w / 2 + 2, y - i * 3 - 2, 1, 2); R(g, pal[3], x + 13, y - i * 3 - 2, 1, 2); R(g, pal[3], x + 13 + w / 2 - 3, y - i * 3 - 2, 1, 2); } } R(g, pal[1], x + 13, y - 38, 1, 14); },
  slant(g, r, x, H, pal, lit) { const h = 92; tower(g, r, x, 24, h, H, pal, lit, { st: 3 }); for (let i = 0; i < 24; i++) R(g, i < 3 ? pal[1] : pal[0], x + i, H - h - (24 - i) * .8, 1, (24 - i) * .8 + 1); },
  prism(g, r, x, H, pal, lit) { const h = 118; for (let j = 0; j < h; j++) { const w = 26 - j / h * 9; R(g, pal[0], x + 13 - w / 2, H - j, w, 1); R(g, pal[1], x + 13 - w / 2 + j / h * w * .5, H - j, 2, 1); R(g, pal[2], x + 13 + w / 2 - 4 + j / h * 2, H - j, 4 - j / h * 2, 1); if (j % 4 === 1 && j < h - 6) for (let i = 2; i < w - 2; i += 3) if (r() < lit) R(g, r() < .7 ? pal[3] : pal[4], x + 13 - w / 2 + i, H - j, 2, 1); } R(g, pal[1], x + 13, H - h - 22, 1, 22); },
};
// a strip of skyline that wraps; marks: [[name, x], …]
W.skyline = (name, w, H, seed, pal, lit, lo, hi, marks = [], tanks = 0) => W.pic('sl' + name, w, H, g => {
  const r = W.rnd(seed); for (let pass = 0; pass < 2; pass++) for (let x = -4; x < w;) { const bw = 12 + r() * 20 | 0, bh = lo + r() * (hi - lo) * (pass ? .7 : 1) | 0, p = pass ? pal : [W.mix(pal[0], pal[1], .35), pal[1], pal[0], pal[3], pal[4], pal[5]];
    if (x + bw > w) break; tower(g, r, x, bw, bh, H, p, lit); if (r() < .35) tower(g, r, x + 3, Math.max(5, bw - 7), bh + 5 + r() * 9, H, p, lit); if (pass && tanks && r() < tanks) tank(g, x + 3 + r() * (bw - 11), H - bh - 10, p[1], p[2]); if (r() < .22) R(g, p[1], x + bw / 2, H - bh - 8 - r() * 8, 1, 14); x += bw + (r() < .4 ? 2 : 0) + (pass ? r() * 14 : 0); }
  for (const [m, x] of marks) spire[m](g, r, x, H, pal, lit * 1.15);
  const base = mark => mark; for (let x = 0; x < w;) { const bw = 10 + r() * 16 | 0, bh = lo * .5 + r() * lo * .45 | 0; tower(g, r, x, Math.min(bw, w - x), bh, H, [pal[2], pal[0], W.mix(pal[2], INK, .3), pal[3], pal[4], pal[5]], lit * .8); x += bw; }
});
W.TONE = {
  duskFar: ['#8a3f8a', '#b8568c', '#6f3480', '#ffd487', '#ffb27a', '#9c4a8c'],
  duskNear: ['#43256e', '#7a3a80', '#2f1c56', '#ffdf8a', '#ff9f6a', '#542f7c'],
  nightFar: ['#2b2a72', '#4a3f92', '#201f5c', '#ffd98a', '#8fb8ff', '#383488'],
  nightNear: ['#1a1846', '#332c70', '#110f34', '#ffd98a', '#ff9f7a', '#252258'],
};
// the river, with the sky broken up on it
W.water = (c, t, y, h, cols, off = 0, glints = '#ffe09a') => {
  c.drawImage(W.pic('water' + cols.join('') + h, W.LW, h, g => W.ramp(g, 0, 0, W.LW, h, cols)), 0, Math.round(y)); const r = W.rnd(21);
  for (let i = 0; i < h * 3; i++) { const d = r(), yy = y + 1 + d * d * (h - 2), sp = 6 + d * 26, len = 3 + d * 12 * r(), x = ((r() * 460 - off * (.3 + d) + Math.sin(t * 1.4 + i) * (2 + d * 3) + t * sp * .15) % 440 + 440) % 440 - 30, on = Math.sin(t * 2.1 + i * 1.7); if (on > -.2) R(c, on > .55 ? glints : W.mix(cols[0], glints, .35), x, yy, len, 1); }
};
// a suspension bridge with stone towers and pointed arches
W.bridge = () => W.pic('bridge', 420, 120, g => {
  const deck = 84, A = '#5a2f62', B = '#8c4a74', D = '#38204e', K = '#2a183e'; const span = [[-110, 96], [96, 312], [312, 520]];
  for (const [a, b] of span) for (let x = Math.max(0, a); x < Math.min(420, b); x++) { const u = (x - a) / (b - a) * 2 - 1, y = 14 + (1 - u * u) * 62; R(g, B, x, y, 1, 2); if (x % 6 === 0) R(g, D, x, y + 2, 1, deck - y - 2); }
  for (const [a, b] of span) for (const s of [96, 312]) { }
  for (const s of [96, 312]) for (let i = 1; i < 11; i++) for (const d of [-1, 1]) { const n = 60; for (let k = 0; k < n; k++) R(g, D, s + d * i * 9 * k / n, 16 + (deck - 16) * k / n, 1, 1); }
  for (const s of [96, 312]) { R(g, A, s - 14, 10, 28, 110); R(g, B, s - 14, 10, 4, 110); R(g, D, s + 9, 10, 5, 110); R(g, B, s - 17, 8, 34, 4); R(g, D, s - 17, 12, 34, 1); R(g, A, s - 15, 5, 30, 3);
    for (const x of [s - 8, s + 2]) { for (let j = 0; j < 7; j++) R(g, K, x + 3 - j * .5, 26 + j, j + 1, 1); R(g, K, x, 32, 7, deck - 34); R(g, K, x, deck + 6, 7, 30); } }
  R(g, K, 0, deck + 5, 420, 2); R(g, A, 0, deck, 420, 5); R(g, B, 0, deck, 420, 1); for (let x = 2; x < 420; x += 10) R(g, '#ffd98a', x, deck - 2, 1, 2);
});
// small sign letters, three and five wide
const F5 = { A: '01110100011111110001 10001', D: '1111010001100011000111110', E: '1111110000111101000011111', L: '1000010000100001000011111', I: '0111000100001000010001110', P: '1111010001111101000010000', Z: '1111100010001000100011111', J: '0011100010000101001001100', O: '0111010001100011000101110', H: '1000110001111111000110001', T: '1111100100001000010000100', C: '0111110000100001000001111', S: '0111110000011100000111110', N: '1000111001101011001110001', Y: '1000101010001000010000100', M: '1000111011101011000110001', B: '1111010001111101000111110', R: '1111010001111101001010001', F: '1111110000111101000010000', K: '1000110010111001001010001', W: '1000110001101011101110001', U: '1000110001100011000101110', G: '0111110000100111000101111', V: '1000110001010100101000100', '4': '1001010010111110001000010', '3': '1111000001011100000111110', '2': '1111000001011101000011111', ' ': '' };
W.sign = (g, s, x, y, col, k = 1) => { [...s].forEach((ch, i) => { const b = (F5[ch] || '').replace(/ /g, ''); for (let j = 0; j < b.length; j++) if (b[j] === '1') R(g, col, x + (i * 6 + j % 5) * k, y + (j / 5 | 0) * k, k, k); }); };
// the panel along the top: three small heads
W.hud = c => { R(c, '#120c2e', 0, 0, 384, 25); R(c, '#ffc83d', 0, 25, 384, 1); R(c, '#7a4a1e', 0, 26, 384, 1); c.drawImage(W.pic('hudheads', 90, 25, g => { ['john', 'etienne', 'mk'].forEach((w, i) => { R(g, '#3a2f7c', i * 28, 2, 25, 21); R(g, '#5a4cae', i * 28, 2, 25, 1); g.save(); g.beginPath(); g.rect(i * 28 + 1, 3, 23, 20); g.clip(); g.drawImage(W.head(w, 'f'), i * 28 + 1, 0); g.restore(); }); }), 16, 0); };
// the dark strip a stage's name rides in on; k 0 to 1
W.band = (c, y, h, k, col = '#ff6b6b') => { const w = Math.round(384 * k); if (w < 1) return; R(c, '#120c2e', 0, y, w, h); R(c, col, 0, y, w, 1); R(c, col, 0, y + h - 1, w, 1); R(c, '#ffffff', w - 2, y, 2, h); if (k >= 1) R(c, '#120c2e', 382, y + 1, 2, h - 2); };
}
