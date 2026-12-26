{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const fa = n => Number(n).toLocaleString('fa-IR'), toman = n => fa(n) + ' تومان';

// اطلاعات نمونه؛ در سایت اصلی از پنل مدیریت می‌آید
const RICE = [
  { id: 'hashemi', name: 'طارم هاشمی', from: 'گیلان', c: '#2f7a3a', fg: '#ffffff', per: 210000, sizes: [5, 10, 20], bars: { 'عطر': 90, 'قد کشیدن': 88, 'نرمی': 70 }, cook: 'دو ساعت خیساندن، آبکش' },
  { id: 'domsiah', name: 'صدری دم‌سیاه', from: 'آستانه اشرفیه، گیلان', c: '#12312f', fg: '#ffffff', per: 260000, sizes: [5, 10, 20], bars: { 'عطر': 98, 'قد کشیدن': 92, 'نرمی': 66 }, cook: 'سه ساعت خیساندن، آبکش' },
  { id: 'mahalli', name: 'طارم محلی', from: 'مازندران', c: '#f2b632', fg: '#2b1c02', per: 230000, sizes: [5, 10, 20], bars: { 'عطر': 94, 'قد کشیدن': 72, 'نرمی': 90 }, cook: 'یک ساعت خیساندن، کته' },
  { id: 'shiroodi', name: 'برنج شیرودی', from: 'مازندران', c: '#127077', fg: '#ffffff', per: 130000, sizes: [5, 10, 20], bars: { 'عطر': 45, 'قد کشیدن': 84, 'نرمی': 58 }, cook: 'دو ساعت خیساندن، آبکش' }
];
const TEA = [
  { id: 'sabz', name: 'چای سبز', from: 'لاهیجان', c: '#5c7a1c', fg: '#ffffff', per: 900000, sizes: [0.1, 0.25, 0.5], bars: { 'عطر': 60, 'رنگ': 18, 'گسی': 62 }, cook: 'سه دقیقه، آب ۸۰ درجه', mins: 3 },
  { id: 'ghalam', name: 'چای قلم', from: 'لاهیجان', c: '#d9861c', fg: '#2b1002', per: 800000, sizes: [0.1, 0.25, 0.5], bars: { 'عطر': 88, 'رنگ': 48, 'گسی': 30 }, cook: 'پانزده دقیقه، حرارت کم', mins: 15 },
  { id: 'sargol', name: 'چای سرگل', from: 'لنگرود', c: '#a8431a', fg: '#ffffff', per: 950000, sizes: [0.1, 0.25, 0.5], bars: { 'عطر': 92, 'رنگ': 74, 'گسی': 48 }, cook: 'دوازده دقیقه، حرارت کم', mins: 12 },
  { id: 'shekaste', name: 'چای شکسته', from: 'فومن', c: '#5e160d', fg: '#ffffff', per: 600000, sizes: [0.1, 0.25, 0.5], bars: { 'عطر': 66, 'رنگ': 96, 'گسی': 78 }, cook: 'هشت دقیقه، حرارت کم', mins: 8 }
];
const ALL = [...RICE, ...TEA], by = id => ALL.find(p => p.id === id);
const size = s => s < 1 ? fa(s * 1000) + ' گرم' : fa(s) + ' کیلو';
const FONT = 'font-family="Lalezar,Vazirmatn,sans-serif" text-anchor="middle"';

function sack(p, label) {
  const [a, b] = p.name.split(' ');
  const ear = [-34, 0, 34].map((r, i) => { const x = 130 + (i - 1) * 17; return `<ellipse cx="${x}" cy="${i === 1 ? 109 : 116}" rx="5" ry="16" transform="rotate(${r} ${x} 116)"/>`; }).join('');
  return `<svg viewBox="0 0 260 380" aria-hidden="true">
  <ellipse cx="130" cy="366" rx="112" ry="12" fill="#000" opacity=".2"/>
  <path d="M44 62C26 120 10 220 22 340Q26 366 60 367L202 367Q236 366 239 340C250 220 234 120 216 62Z" fill="#efe6c8"/>
  <path d="M176 62C206 150 210 270 186 367L202 367Q236 366 239 340C250 220 234 120 216 62Z" fill="#cbbd90"/>
  <path d="M60 80C46 160 40 250 48 340M204 80C216 160 222 250 214 340" stroke="#b9a978" stroke-width="2" fill="none" stroke-dasharray="6 6"/>
  <path d="M44 62Q34 34 52 14Q92 26 130 14T208 14Q226 34 216 62Q130 84 44 62Z" fill="#e0d4ac"/>
  <path d="M42 58Q130 82 218 58" stroke="${p.c}" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M29 150Q130 172 232 150Q240 222 238 282Q130 304 21 282Q20 214 29 150Z" fill="${p.c}"/>
  <path d="M198 157Q206 225 198 291Q222 288 238 282Q240 222 232 150Z" fill="#000" opacity=".16"/>
  <g fill="${p.fg}" ${FONT}><text x="128" y="206" font-size="36">${a}</text><text x="128" y="263" font-size="56">${b}</text></g>
  <text x="128" y="338" font-size="28" fill="#4b3f1c" ${FONT}>${label}</text>
  <g fill="${p.c}">${ear}</g></svg>`;
}
function tin(p, label) {
  const [a, b] = p.name.split(' ');
  return `<svg viewBox="0 0 230 340" aria-hidden="true">
  <ellipse cx="115" cy="322" rx="104" ry="13" fill="#000" opacity=".22"/>
  <path d="M20 66V306Q115 336 210 306V66Z" fill="#f6ecd0"/>
  <path d="M20 132Q115 158 210 132V250Q115 276 20 250Z" fill="${p.c}"/>
  <path d="M20 120Q115 146 210 120M20 262Q115 288 210 262" fill="none" stroke="${p.c}" stroke-width="5"/>
  <path d="M160 66V319Q190 314 210 306V66Z" fill="#000" opacity=".13"/>
  <path d="M14 34V70Q115 98 216 70V34Z" fill="#f2b632"/><path d="M168 34V84Q198 78 216 70V34Z" fill="#000" opacity=".2"/>
  <ellipse cx="115" cy="34" rx="101" ry="21" fill="#ffd676"/><ellipse cx="115" cy="33" rx="76" ry="13" fill="#e9a71f"/>
  <g fill="${p.fg}" ${FONT}><text x="115" y="184" font-size="28">${a}</text><text x="115" y="238" font-size="52">${b}</text></g>
  <text x="115" y="308" font-size="23" fill="#4b3f1c" ${FONT}>${label}</text></svg>`;
}
const art = (p, s) => (RICE.includes(p) ? sack : tin)(p, size(s));

// سبد
let cart = {};
try { cart = JSON.parse(localStorage.getItem('damCart')) || {}; } catch { cart = {}; }
let timer;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => t.classList.remove('on'), 2200); }
const priceOf = (p, s) => Math.round(p.per * s / 1000) * 1000;
function renderCart() {
  const rows = [];
  for (const [k, q] of Object.entries(cart)) { const [id, s] = k.split('|'), p = by(id); if (p && p.sizes.includes(+s) && q > 0) rows.push({ k, q: +q, p, s: +s }); }
  $('#cartCount').textContent = fa(rows.reduce((a, r) => a + r.q, 0));
  $('#cartItems').innerHTML = rows.length ? rows.map(r => `<div class="line"><div><b>${r.p.name}</b><small>${size(r.s)}، ${toman(priceOf(r.p, r.s) * r.q)}</small></div><div class="qty"><button type="button" data-q="${r.k}" data-d="1" aria-label="یکی بیشتر">+</button><span>${fa(r.q)}</span><button type="button" data-q="${r.k}" data-d="-1" aria-label="یکی کمتر">−</button></div></div>`).join('') : '<p>هنوز چیزی برنداشته‌اید. از «امشب چی می‌پزید؟» شروع کنید.</p>';
  $('#cartSum').textContent = toman(rows.reduce((a, r) => a + priceOf(r.p, r.s) * r.q, 0));
  $('#pay').disabled = !rows.length;
  try { localStorage.setItem('damCart', JSON.stringify(cart)); } catch {}
}
function add(p, s, n = 1) { const k = p.id + '|' + s; cart[k] = (cart[k] || 0) + n; renderCart(); toast(`${p.name}، ${size(s)} به سبد رفت`); }
const box = $('#cart');
$('#openCart').onclick = () => box.showModal();
$('#closeCart').onclick = () => box.close();
box.onclick = e => {
  if (e.target === box && e.clientX > box.getBoundingClientRect().right) return box.close();
  const b = e.target.closest('[data-q]'); if (!b) return;
  const { q, d } = b.dataset; cart[q] += +d; if (cart[q] <= 0) delete cart[q]; renderCart();
  (box.querySelector(`[data-q="${q}"][data-d="${d}"]`) || $('#closeCart')).focus();
};
$('#again').onclick = () => { cart = { 'hashemi|10': 1, 'sargol|0.5': 1 }; renderCart(); };
$('#pay').onclick = () => { box.close(); toast('در سایت اصلی از اینجا به درگاه پرداخت می‌رود'); };

// کدام برنج؟
const DISH = [
  { n: 'چلوکباب', r: 'hashemi', w: 'دانه‌ی بلند و جدا می‌خواهد که زیر کباب له نشود.' },
  { n: 'پلوی مهمانی', r: 'domsiah', w: 'عطرش قبل از خودش به مهمان‌ها می‌رسد.' },
  { n: 'کته', r: 'mahalli', w: 'نرم است و عطرش با آب خودش در قابلمه می‌ماند.' },
  { n: 'ته‌چین', r: 'hashemi', w: 'قد می‌کشد و لای زعفران و ماست وا نمی‌رود.' },
  { n: 'لوبیاپلو', r: 'shiroodi', w: 'طعم اصلی با خود غذاست، پس برنج اقتصادی‌تر کافی است.' }
];
const st = { dish: 0, people: 4, times: 3 }; let pick;
$('#dishes').innerHTML = DISH.map((d, i) => `<button type="button" role="radio" data-i="${i}">${d.n}</button>`).join('');
function renderPick() {
  $$('#dishes button').forEach((b, i) => { b.setAttribute('aria-checked', i === st.dish); b.tabIndex = i === st.dish ? 0 : -1; });
  $('#people').textContent = fa(st.people) + ' نفر'; $('#times').textContent = fa(st.times) + ' وعده';
  const d = DISH[st.dish], p = by(d.r), kg = st.people * st.times * 0.1 * 4.3, s = kg <= 5.4 ? 5 : kg <= 10.4 ? 10 : 20, n = Math.max(1, Math.round(kg / 20 + 0.2));
  pick = { p, s, n: s === 20 ? n : 1 };
  const an = $('.answer'); an.style.setProperty('--c', p.c); an.style.setProperty('--fg', p.fg);
  $('#sack').innerHTML = sack(p, size(s)); $('#sack svg').style.scale = s === 5 ? 0.74 : s === 10 ? 0.87 : 1;
  $('#vName').textContent = p.name; $('#vWhy').textContent = d.w;
  $('#vCalc').textContent = `ماهی حدود ${fa(Math.max(1, Math.round(kg)))} کیلو لازم دارید، با حساب ۱۰۰ گرم برای هر نفر.`;
  const t = `${pick.n > 1 ? fa(pick.n) + ' کیسه‌ی ' : ''}${size(s)}، ${toman(priceOf(p, s) * pick.n)}`;
  $('#vAdd').textContent = 'خرید ' + t; $('#vAdd').setAttribute('aria-label', `افزودن به سبد: ${p.name} ${t}`);
}
$('#dishes').onclick = e => { const b = e.target.closest('button'); if (b) { st.dish = +b.dataset.i; renderPick(); } };
$('#dishes').onkeydown = e => {
  const m = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 }[e.key]; if (!m) return;
  e.preventDefault(); st.dish = (st.dish + m + DISH.length) % DISH.length; renderPick(); $$('#dishes button')[st.dish].focus();
};
$$('.step button').forEach(b => { b.onclick = () => { const k = b.dataset.k; st[k] = Math.min(k === 'people' ? 12 : 14, Math.max(1, st[k] + +b.dataset.d)); renderPick(); }; });
$('#vAdd').onclick = () => add(pick.p, pick.s, pick.n);

// رنگ چای
const STOPS = [[236, 199, 90], [217, 138, 31], [168, 67, 26], [94, 22, 13]], BG = [[72, 66, 16], [92, 47, 8], [58, 19, 11], [30, 8, 8]];
const WHY = ['سبک و علفی است، برای وقتی که چای پررنگ نمی‌خواهید.', 'خوش‌عطر و کم‌گس است، برای عصرهای طولانی.', 'عطر و رنگ را با هم دارد، برای چای هرروزه.', 'زود رنگ می‌دهد و پررنگ است، برای صبحانه و کنار قند.'];
let tp;
function at(a, v) { const x = v / 100 * 3, i = Math.min(2, Math.floor(x)); return 'rgb(' + a[i].map((k, j) => Math.round(k + (a[i + 1][j] - k) * (x - i))).join() + ')'; }
function renderTea() {
  const v = +$('#strength').value, i = Math.min(3, Math.floor(v / 25)), sec = $('#tea');
  sec.style.setProperty('--brew', at(STOPS, v)); sec.style.setProperty('--brewbg', at(BG, v));
  if (tp === TEA[i]) return;
  tp = TEA[i]; $('#strength').setAttribute('aria-valuetext', tp.name);
  $('#tName').textContent = tp.name; $('#tWhy').textContent = WHY[i]; $('#tTime').textContent = fa(tp.mins) + ' دقیقه دم بکشد.';
  const t = `${size(0.25)}، ${toman(priceOf(tp, 0.25))}`; $('#tAdd').textContent = 'خرید ' + t; $('#tAdd').setAttribute('aria-label', `افزودن به سبد: ${tp.name} ${t}`);
}
$('#strength').oninput = renderTea; $('#tAdd').onclick = () => add(tp, 0.25);

// فروشگاه
const sel = {}; ALL.forEach(p => { sel[p.id] = p.sizes[1]; });
let world = 'rice', openId = null;
function card(p) {
  const s = sel[p.id], o = openId === p.id, rice = world === 'rice';
  const bars = Object.entries(p.bars).map(([k, v]) => `<div><dt>${k}</dt><dd><i style="--v:${v}%" role="img" aria-label="${fa(v)} از ۱۰۰"></i></dd></div>`).join('');
  const face = o ? `<dl class="idcard"><div><dt>برداشت</dt><dd>${rice ? 'شهریور ۱۴۰۵' : 'بهار ۱۴۰۵'}</dd></div>${bars}<div><dt>پخت</dt><dd>${p.cook}</dd></div></dl>` : art(p, s);
  const sizes = p.sizes.map(x => `<button type="button" data-s="${x}" aria-pressed="${x === s}">${size(x)}</button>`).join('');
  return `<article class="item" style="--c:${p.c};--fg:${p.fg}" data-id="${p.id}"><div class="pic">${face}</div>
    <h3>${p.name}</h3><p class="from">${p.from}</p>
    <button type="button" class="idBtn" aria-expanded="${o}">${o ? 'بستن شناسنامه' : 'شناسنامه‌ی محصول'}</button>
    <div class="sizes" role="group" aria-label="وزن">${sizes}</div>
    <button type="button" class="buy" aria-label="افزودن ${p.name} به سبد، ${toman(priceOf(p, s))}">خرید، ${toman(priceOf(p, s))}</button></article>`;
}
function renderShop() {
  $('#shop').className = world; $('#shopTitle').textContent = world === 'rice' ? 'برنج، کیسه به کیسه' : 'چای، قوطی به قوطی';
  $$('.worlds button').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === world));
  $('#products').innerHTML = (world === 'rice' ? RICE : TEA).map(card).join('');
}
$('.worlds').onclick = e => { const b = e.target.closest('button'); if (b) { world = b.dataset.w; openId = null; renderShop(); } };
$('#products').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const p = by(b.closest('.item').dataset.id);
  if (b.matches('.buy')) return add(p, sel[p.id]);
  const f = b.dataset.s ? `[data-s="${b.dataset.s}"]` : '.idBtn';
  if (b.dataset.s) sel[p.id] = +b.dataset.s; else openId = openId === p.id ? null : p.id;
  renderShop(); $(`[data-id="${p.id}"] ${f}`).focus();
};

const navCheck = () => $('#nav').classList.toggle('over', $('#journey').getBoundingClientRect().bottom > 70);
addEventListener('scroll', navCheck, { passive: true });
renderCart(); renderPick(); renderTea(); renderShop(); navCheck();
}
