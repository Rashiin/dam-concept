/* شالیزار تا سفره: یک بوم دوبعدی بدون کتابخانه که با اسکرول جلو می‌رود */
{
const cv = document.getElementById('scene'), c = cv.getContext('2d');
const journey = document.getElementById('journey');
const caps = [...document.querySelectorAll('.cap')], stalk = document.getElementById('stalk');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let W, H, D, hor, word, clumps = [], grains = [], hills = [], motes = [];
let p = 0, target = 0, mx = -1, wind = 0, visible = true;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const rgb = (a, o = 1) => `rgba(${a.map(Math.round)},${o})`;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// سپیده، روز، غروب
const SKY = [
  ['#12312f', '#4f8580', '#f3bf8e'],
  ['#2f7f86', '#8fc4b6', '#eef0cf'],
  ['#8a3b1c', '#dd8a35', '#ffdc86']
].map(r => r.map(hex));
const HILL = ['#6f9c94', '#5d9a78', '#b0682f'].map(hex), HILLF = ['#1b4a44', '#1f5a3a', '#4c2f16'].map(hex);
const LEAF = ['#2f6b3c', '#4f9a2c', '#d79a22'].map(hex), LEAFD = ['#12382c', '#1f5a24', '#8a5312'].map(hex);
const LEAFL = ['#7fb25a', '#a5d146', '#ffd75e'].map(hex);

const three = (arr, a, b) => b > 0 ? mix(arr[1], arr[2], b) : mix(arr[0], arr[1], a);

function sprite(fill, edge) {
  const s = document.createElement('canvas'); s.width = 44; s.height = 16;
  const x = s.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 16);
  g.addColorStop(0, fill); g.addColorStop(.55, fill); g.addColorStop(1, edge);
  x.fillStyle = g; x.beginPath(); x.moveTo(1, 8); x.bezierCurveTo(8, -1, 34, 0, 43, 8); x.bezierCurveTo(34, 16, 8, 17, 1, 8); x.fill();
  return s;
}
const HUSK = sprite('#f1b93a', '#a8651a'), PALE = sprite('#f3dc9c', '#b98f45');
const WHITE = [sprite('#ffffff', '#d5d2bd'), sprite('#f7f4e6', '#bdb9a0'), sprite('#e2decb', '#98957f')];
const SAFF = sprite('#ffc21f', '#d06f0a');
const PUFF = (() => { const s = document.createElement('canvas'); s.width = s.height = 128; const x = s.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return s; })();

// خوشه یک بار برای هر مرحله از خم شدن کشیده می‌شود، نه دانه به دانه در هر فریم
const EARS = {};
function ear(droop) {
  const n = Math.max(1, Math.round(droop * 10)); if (EARS[n]) return EARS[n];
  const s = document.createElement('canvas'); s.width = s.height = 200; const x = s.getContext('2d'); x.scale(2, 2); x.translate(20, 30);
  for (let i = 0; i < 11; i++) { const k = i / 10, b = n / 10; x.save(); x.translate(k * (30 + 14 * b), -Math.sin(k * 2) * 12 + k * k * 48 * b - k * 12 * (1 - b)); x.rotate(-.5 + k * 1.7 * b + (i % 2 ? .45 : -.35)); x.drawImage(HUSK, -5.5, -2, 11, 4); x.restore(); }
  return EARS[n] = s;
}

function build() {
  const r = cv.getBoundingClientRect();
  W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.5);
  cv.width = W * D; cv.height = H * D; hor = H * .6; seed = 7;

  // کلمه‌ی «دم» که در آب ایستاده
  const fs = Math.min(H * .74, W * (W < 700 ? .86 : .5));
  word = document.createElement('canvas'); word.width = fs * 1.5 * D; word.height = fs * 1.5 * D;
  const w = word.getContext('2d'); w.scale(D, D); w.font = `${fs}px Lalezar, Vazirmatn, sans-serif`; w.textAlign = 'center'; w.textBaseline = 'alphabetic'; w.direction = 'rtl';
  const g = w.createLinearGradient(0, fs * .2, 0, fs * 1.15); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#ffd9a4');
  w.fillStyle = g; w.fillText('دم', fs * .75, fs * .95);
  word.fs = fs;

  hills = [0, 1, 2, 3].map(i => { const a = rnd() * 9, b = rnd() * 9; return x => hor - H * ((.25 - i * .06) * (.55 + .28 * Math.sin(x * (2.1 + i * .7) + a) + .17 * Math.sin(x * (5.3 + i) + b))); });

  clumps = [];
  const rows = W < 700 ? 12 : 15;
  for (let r = 0; r < rows; r++) {
    const z = (r + .6) / (rows - .4), s = .1 + .9 * Math.pow(z, 1.5), y = hor + (H * 1.07 - hor) * Math.pow(z, 1.75);
    const gap = Math.max(18, H * .15 * s), n = Math.ceil(W / gap) + 2, row = { z, s, y, list: [] };
    for (let i = 0; i < n; i++) {
      const blades = [], k = 5 + Math.floor(rnd() * 4);
      for (let j = 0; j < k; j++) blades.push({ l: (j / (k - 1) - .5) * 1.05 + (rnd() - .5) * .25, h: .65 + rnd() * .45, t: rnd() < .3 ? 2 : rnd() < .55 ? 1 : 0 });
      row.list.push({ x: (i - .7 + rnd() * .45 + (r % 2) * .5) * gap, ph: rnd() * 6, blades });
    }
    clumps.push(row);
  }

  const R = Math.min(W * .37, H * .4), cx = W / 2, cy = H * .78, dome = R * .62;
  grains = []; grains.R = R; grains.cx = cx; grains.cy = cy; grains.dome = dome;
  const n = W < 700 ? 1700 : 3000;
  for (let i = 0; i < n; i++) {
    const v = Math.pow(rnd(), .8), u = (rnd() * 2 - 1), e = Math.pow(1 - u * u, .62);
    const x = cx + u * R * .8, y = cy + (1 - v) * Math.sqrt(1 - u * u) * R * .15 - v * e * dome;
    const h = v * e, saff = h > .66 && rnd() < .8;
    grains.push({ x, y, h, a: (rnd() - .5) * 2.6, a0: rnd() * 6.3, sx: rnd() * W, sy: H * (.36 + rnd() * .5), sw: rnd() * 6.3, arc: .15 + rnd() * .6, d: h * .7 + rnd() * .3, sp: saff ? SAFF : WHITE[u < -.2 + rnd() * .7 ? 0 : (u > .3 + rnd() * .6 || h < rnd() * .16) ? 2 : 1], len: R * .062 * (.85 + rnd() * .3) });
  }
  grains.sort((a, b) => a.h - b.h);
  motes = Array.from({ length: 34 }, () => ({ x: rnd(), y: rnd(), r: 1 + rnd() * 2, v: .2 + rnd() }));
}

function drawWord(t, a) {
  if (a <= 0) return;
  const fs = word.fs, ww = fs * 1.5, x = (W < 700 ? W * .5 : W * .31) - ww / 2;
  const base = fs * (W < 700 ? .97 : .97), y = hor + H * .035 - base, k = word.height / ww;
  c.globalAlpha = a; c.drawImage(word, 0, 0, word.width, base * k, x, y, ww, base);
  // بازتاب موج‌دار
  const h = 4;
  for (let i = 0; i < H * .4; i += h) {
    const sy = base - i * 1.25 - h; if (sy < 0) break;
    c.globalAlpha = a * .42 * (1 - i / (H * .4));
    c.drawImage(word, 0, sy * k, word.width, h * 1.25 * k, x + Math.sin(i * .09 + t * 1.5) * (1 + i * .035), y + base + i, ww, h);
  }
  c.globalAlpha = 1;
}

function field(t) {
  const day = seg(p, .04, .3), gold = seg(p, .3, .5), sky = [0, 1, 2].map(i => mix(mix(SKY[0][i], SKY[1][i], day), SKY[2][i], gold));
  let g = c.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, rgb(sky[0])); g.addColorStop(.55, rgb(sky[1])); g.addColorStop(1, rgb(sky[2]));
  c.fillStyle = g; c.fillRect(0, 0, W, hor + 2);

  // خورشید
  const sx = W * lerp(.6, .3, gold * .8 + day * .2), sy = hor - H * (.05 + .34 * day - .22 * gold), sr = H * .065;
  g = c.createRadialGradient(sx, sy, 0, sx, sy, H * .55); g.addColorStop(0, 'rgba(255,240,200,.75)'); g.addColorStop(1, 'rgba(255,220,160,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, hor); c.fillStyle = '#fff6dc'; c.beginPath(); c.arc(sx, sy, sr, 0, 7); c.fill();

  const far = mix(three(HILL, day, gold), sky[2], .25), near = three(HILLF, day, gold);
  hills.forEach((f, i) => {
    const col = mix(far, near, i / 3);
    g = c.createLinearGradient(0, hor - H * .24, 0, hor); g.addColorStop(0, rgb(col)); g.addColorStop(1, rgb(mix(col, sky[2], .55 - .1 * i)));
    c.fillStyle = g; c.beginPath(); c.moveTo(0, hor + 2);
    for (let x = 0; x <= W + 12; x += 12) c.lineTo(x, f(x / Math.max(W, 700) * 2));
    c.lineTo(W, hor + 2); c.fill();
  });

  // آب
  g = c.createLinearGradient(0, hor, 0, H); g.addColorStop(0, rgb(mix(sky[2], sky[1], .25))); g.addColorStop(.35, rgb(mix(sky[1], near, .25))); g.addColorStop(1, rgb(mix(sky[0], near, .6)));
  c.fillStyle = g; c.fillRect(0, hor, W, H - hor);
  c.fillStyle = 'rgba(255,240,205,.5)';
  for (let i = 0; i < 26; i++) { const y = hor + 3 + i * i * H * .0006, w = (sr * 1.5 + i * 2) * (.5 + .5 * Math.sin(i * 2.3 + t * 1.4)); c.globalAlpha = .6 - i * .02; c.fillRect(sx - w / 2 + Math.sin(i * 1.7 + t) * 5, y, w, 1 + i * .09); }
  c.globalAlpha = 1;

  drawWord(t, 1 - seg(p, .1, .24));

  // مه
  const mist = (1 - day * .8) * (1 - gold);
  if (mist > .02) for (let i = 0; i < 7; i++) { const w = W * .6 + 200; c.globalAlpha = mist * .42; c.drawImage(PUFF, ((i * W * .27 + t * (6 + i * 2)) % (W + w)) - w, hor - H * (.1 - (i % 3) * .035), w, H * .16); }
  c.globalAlpha = 1;

  // شالی
  const grow = lerp(.3, 1, seg(p, .16, .39)), droop = seg(p, .3, .48), empty = seg(p, .54, .6);
  const tone = [LEAFD, LEAF, LEAFL].map(k => three(k, seg(p, .02, .22), seg(p, .28, .46)));
  for (const r of clumps) {
    const paths = [[], [], []], full = H * .43 * r.s * grow, ears = [];
    for (const q of r.list) {
      const near = mx < 0 ? 0 : Math.exp(-(((q.x - mx) / (W * .13)) ** 2)) * wind;
      const sway = Math.sin(t * 1.15 + q.ph * .25 + q.x * .006 + r.z * 3) * .07 + Math.sin(t * 2.7 + q.ph) * .02 + near * .5;
      q.blades.forEach((b, j) => {
        const h = full * b.h, w = Math.max(.7, 5.2 * r.s * (.7 + grow * .4)), tx = q.x + (b.l * .55 + sway + droop * b.l * .35) * h, ty = r.y - h * (1 - Math.abs(b.l) * .3 - droop * .06), kx = q.x + b.l * h * .12, ky = r.y - h * .68, P = new Path2D; paths[b.t].push(P);
        const bx = q.x + b.l * w * 2, by = r.y + b.t * w * .5; P.moveTo(bx, by); P.quadraticCurveTo(kx - w * .95, ky, tx, ty); P.quadraticCurveTo(kx + w * .95, ky, bx, by);
        if (droop > .05 && r.z > .25 && j % 3 === 1) ears.push([tx, ty, b.l + sway < 0 ? -1 : 1, h]);
      });
    }
    paths.forEach((P, i) => { c.fillStyle = rgb(mix(sky[2], tone[i], clamp(.3 + r.z * 1.1))); for (const q of P) c.fill(q); });
    if (ears.length && empty < 1) {
      c.globalAlpha = (1 - empty) * clamp(droop * 3);
      const im = ear(droop), z = full / 200;
      for (const [x, y, s] of ears) { c.setTransform(D * s * z, 0, 0, D * z, x * D, y * D); c.drawImage(im, -20, -30, 100, 100); }
      c.setTransform(D, 0, 0, D, 0, 0);
      c.globalAlpha = 1;
    }
  }
  c.fillStyle = '#fff3c4';
  for (const m of motes) { c.globalAlpha = .25 + .35 * Math.sin(t * m.v + m.x * 9) ** 2; c.beginPath(); c.arc((m.x * W + t * 14 * m.v) % W, H * (.25 + m.y * .6) + Math.sin(t * m.v + m.y * 9) * 14, m.r, 0, 7); c.fill(); }
  c.globalAlpha = 1;
}

function table(k, t) {
  const { R, cx, cy, dome } = grains;
  c.globalAlpha = k;
  const g = c.createRadialGradient(cx, cy - R * .4, R * .1, cx, cy, Math.max(W, H) * .75); g.addColorStop(0, '#2a6a63'); g.addColorStop(.5, '#17413f'); g.addColorStop(1, '#0c2524');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const up = seg(p, .6, .72), y = cy + (1 - up) * H * .3; c.globalAlpha = up;
  const el = (rx, ry, dy, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(cx, y + dy, rx, ry, 0, 0, 7); c.fill(); };
  el(R * 1.2, R * .3, R * .13, 'rgba(0,0,0,.35)'); el(R * 1.14, R * .275, R * .055, '#b9c4b4'); el(R * 1.14, R * .27, R * .02, '#f4f3e6');
  c.lineWidth = R * .045; c.strokeStyle = '#17868c'; c.setLineDash([R * .02, R * .05]); c.beginPath(); c.ellipse(cx, y + R * .02, R * 1.04, R * .238, 0, 0, 7); c.stroke();
  c.setLineDash([]); c.lineWidth = 2; c.beginPath(); c.ellipse(cx, y + R * .02, R * .96, R * .215, 0, 0, 7); c.stroke();
  el(R * .93, R * .2, R * .025, '#dcdcca');
  c.globalAlpha = 1;
}

function rice(t) {
  const { R, cx, cy, dome } = grains, on = seg(p, .52, .57), done = seg(p, .83, .92);
  if (done > 0) { // سایه‌ی زیر دانه‌ها تا تپه توخالی دیده نشود
    c.globalAlpha = done; c.fillStyle = '#c9c4ab'; c.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 20 - 1; c.lineTo(cx + u * R * .78, cy - Math.pow(Math.max(0, 1 - u * u), .62) * dome * .93); }
    c.ellipse(cx, cy, R * .78, R * .13, 0, 0, Math.PI); c.fill();
  }
  c.globalAlpha = on;
  for (const g of grains) {
    const q = clamp((p - .55 - g.d * .16) / .19), e = q * q * (3 - 2 * q), b = Math.sin(q * Math.PI);
    const top = Math.min(H * (.34 + .2 * g.arc * Math.abs(Math.sin(g.sw * 3))), g.y), x = lerp(g.sx, g.x, e) + Math.cos(g.sw + q * 5) * b * W * .16; let y = lerp(g.sy, g.y, e) - b * H * g.arc * .55 + (q < .02 ? Math.sin(t + g.sw) * 3 : 0); if (y < top) y = top + (top - y) * .6;
    const a = lerp(g.a0 + t * .2 * (1 - q), g.a, e), l = g.len * lerp(.75, 1, e) * D, co = Math.cos(a), si = Math.sin(a);
    c.setTransform(co, si, -si, co, x * D, y * D);
    c.drawImage(q < .34 ? HUSK : q < .56 ? PALE : g.sp, -l / 2, -l * .18, l, l * .36);
  }
  c.setTransform(D, 0, 0, D, 0, 0); c.globalAlpha = 1;
  const st = seg(p, .87, .95);
  if (st > 0) for (let i = 0; i < 16; i++) { const k = (t * .11 + i / 16) % 1, s = R * (.2 + k * .55); c.globalAlpha = st * .34 * Math.sin(k * Math.PI); c.drawImage(PUFF, cx + Math.sin(i * 2.4 + k * 4) * R * (.16 + k * .22) - s / 2, cy - dome * .95 - k * R * .95 - s / 2, s, s * 1.25); }
  c.globalAlpha = 1;
}

function draw(t) {
  c.setTransform(D, 0, 0, D, 0, 0);
  const k = seg(p, .57, .68);
  if (k < 1) field(t);
  if (k > 0) table(k, t);
  if (p > .52) rice(t);
  for (const e of caps) { const a = +e.dataset.from, b = +e.dataset.to, o = Math.min(seg(p, a, a + .04), 1 - seg(p, b - .04, b)); e.style.opacity = o; e.style.visibility = o < .02 ? 'hidden' : 'visible'; e.style.translate = still.matches ? '0' : `0 ${(p > (a + b) / 2 ? -1 : 1) * (1 - o) * 26}px`; }
  stalk.style.scale = `1 ${p}`;
}
const read = () => { const r = journey.getBoundingClientRect(); target = clamp(-r.top / (r.height - innerHeight)); visible = r.bottom > 0; };
let last = 0;
function loop(ms) {
  const dt = Math.min(200, ms - last); last = ms;
  if (visible) { const d = target - p; p = still.matches || Math.abs(d) < .0004 ? target : p + d * (1 - Math.exp(-dt / 130)); wind *= .97; draw(still.matches ? 2 : ms / 1000); }
  requestAnimationFrame(loop);
}
addEventListener('scroll', read, { passive: true });
addEventListener('pointermove', e => { wind = clamp(wind + Math.abs(e.movementX || 0) * .012); mx = e.clientX; }, { passive: true });
let lastW = 0; addEventListener('resize', () => { if (innerWidth === lastW && innerWidth < 700) return; lastW = innerWidth; build(); read(); });
lastW = innerWidth; build(); read(); p = target; requestAnimationFrame(loop);
document.fonts.load('200px Lalezar', 'دم').then(build, () => {});
}
