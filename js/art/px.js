{
// pixel tools: a 384 by 216 picture, drawn in whole pixels and shown larger
window.W ||= {};
const LW = W.LW = 384, LH = W.LH = 216;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = false; return g; };
W.mkc = mk;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const store = W.pxStore ||= new Map();
// a picture painted once and kept
W.pic = (name, w, h, draw) => { let g = store.get(name); if (!g) { g = mk(w, h); store.set(name, g); draw(g, w, h); } return g.canvas; };
W.rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
W.mix = (a, b, k) => { const p = W.rgb(a), q = W.rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
W.rnd = seed => { let s = seed >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const R = W.R = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
// a vertical ramp of colours, dithered from one to the next
W.ramp = (c, x, y, w, h, cols, soft = 1) => {
  const im = c.createImageData(w, h), n = cols.length - 1, C = cols.map(W.rgb);
  for (let j = 0; j < h; j++) { const v = j / Math.max(1, h - 1) * n, i = Math.min(n - 1, Math.floor(v)); let f = v - i; f = Math.min(1, Math.max(0, (f - .5) / soft + .5));
    for (let k = 0; k < w; k++) { const q = f > (BAYER[(j & 3) * 4 + (k & 3)] + .5) / 16 ? C[i + 1] : C[i], o = (j * w + k) * 4; im.data[o] = q[0]; im.data[o + 1] = q[1]; im.data[o + 2] = q[2]; im.data[o + 3] = 255; } }
  const t = mk(w, h); t.putImageData(im, 0, 0); c.drawImage(t.canvas, Math.round(x), Math.round(y));
};
// a soft round light, as dithered rings
W.halo = (c, cx, cy, r, col, a = .6) => {
  const key = 'halo' + r + col + a, p = W.pic(key, r * 2, r * 2, g => { const im = g.createImageData(r * 2, r * 2), q = W.rgb(col);
    for (let j = 0; j < r * 2; j++) for (let k = 0; k < r * 2; k++) { const d = 1 - Math.hypot(k + .5 - r, j + .5 - r) / r; if (d > 0 && d * d * a * 1.3 > (BAYER[(j & 3) * 4 + (k & 3)] + .5) / 16) { const o = (j * r * 2 + k) * 4; im.data[o] = q[0]; im.data[o + 1] = q[1]; im.data[o + 2] = q[2]; im.data[o + 3] = 120; } }
    g.putImageData(im, 0, 0); });
  c.drawImage(p, Math.round(cx - r), Math.round(cy - r));
};
// shapes with hard edges: any path, snapped to whole pixels
class Pix {
  constructor(w, h) { this.w = w; this.h = h; this.g = mk(w, h); this.t = mk(w, h); }
  _lay(draw, col, o = {}) {
    const t = this.t; t.setTransform(1, 0, 0, 1, 0, 0); t.clearRect(0, 0, this.w, this.h); t.fillStyle = t.strokeStyle = '#000'; t.lineJoin = t.lineCap = o.cap || 'round';
    if (this.k) t.scale(this.k, this.k);
    draw(t);
    const im = t.getImageData(0, 0, this.w, this.h), d = im.data, q = W.rgb(col), cut = o.cut ?? 128;
    for (let i = 0, n = this.w * this.h; i < n; i++) { const x = i % this.w, y = (i / this.w) | 0, on = d[i * 4 + 3] >= cut && (!o.dith || (o.dith === 1 ? (x + y) & 1 : o.dith === 2 ? !(x & 1) && !(y & 1) : (x + y) % o.dith === 0)); d[i * 4] = q[0]; d[i * 4 + 1] = q[1]; d[i * 4 + 2] = q[2]; d[i * 4 + 3] = on ? 255 : 0; }
    t.setTransform(1, 0, 0, 1, 0, 0); t.putImageData(im, 0, 0);
    this.g.globalCompositeOperation = o.atop ? 'source-atop' : o.under ? 'destination-over' : 'source-over'; this.g.drawImage(t.canvas, 0, 0); this.g.globalCompositeOperation = 'source-over'; return this;
  }
  fill(p, col, o) { return this._lay(t => t.fill(new Path2D(p)), col, o); }
  line(p, col, w = 1, o) { return this._lay(t => { t.lineWidth = w; t.stroke(new Path2D(p)); }, col, { cut: 110, ...o }); }
  oval(x, y, rx, ry, col, o) { return this._lay(t => { t.beginPath(); t.ellipse(x, y, rx, ry, o?.turn || 0, 0, Math.PI * 2); t.fill(); }, col, o); }
  rect(x, y, w, h, col) { const k = this.k || 1; R(this.g, col, x * k, y * k, Math.max(1, w * k), Math.max(1, h * k)); return this; }
  dots(list, col) { const k = this.k || 1; for (const [x, y, w = 1, h = 1] of list) R(this.g, col, x * k, y * k, w, h); return this; }
  put(pix, x = 0, y = 0) { this.g.drawImage(pix.g ? pix.g.canvas : pix, x, y); return this; }
  // a line of one dark pixel round everything
  edge(col) { const s = mk(this.w, this.h); s.drawImage(this.g.canvas, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = col; s.fillRect(0, 0, this.w, this.h);
    this.g.globalCompositeOperation = 'destination-over'; for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) this.g.drawImage(s.canvas, x, y); this.g.globalCompositeOperation = 'source-over'; return this; }
}
W.Pix = Pix;
// a sprite from rows of letters
W.rows = (g, rows, pal, x, y, flip) => { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const col = pal[r[i]]; if (col) R(g, col, x + (flip ? r.length - 1 - i : i), y + j, 1, 1); } }); };
W.flip = (c, pic, x, y, flip) => { x = Math.round(x); y = Math.round(y); if (!flip) return c.drawImage(pic, x, y); c.save(); c.translate(x + pic.width, y); c.scale(-1, 1); c.drawImage(pic, 0, 0); c.restore(); };
// layers that wrap, for a view that scrolls
W.wrap = (c, pic, off, y) => { const w = pic.width; let x = -(((Math.round(off) % w) + w) % w); for (; x < LW; x += w) c.drawImage(pic, x, Math.round(y)); };
}
