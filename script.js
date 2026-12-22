/* ---------- YAHAN SE BADAL SAKTE HAIN ---------- */
const OPEN_AT = new Date('2027-01-01T00:00:00+05:00'); // Pakistan time, raat 12 baje
window.SONG = '';  // apna gaana: file media folder mein daalein aur likhein 'media/song.mp3'
/* Pehle se check karne ke liye link ke aakhir mein ?dekho likhein */
/* ----------------------------------------------- */
const $ = id => document.getElementById(id), root = document.documentElement;
const preview = new URLSearchParams(location.search).has('dekho'), ready = () => preview || Date.now() >= OPEN_AT;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => x * x * (3 - 2 * x), step = (a, b, x) => ease(clamp((x - a) / (b - a)));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
history.scrollRestoration = 'manual';

/* ---------- gallery ---------- */
const PICS = ['9', '1.jpeg', '6', '4.jpeg', '8', '5', '2.jpeg', '11', '7', '3.jpeg', '10', '12', '13'], car = $('carousel');
PICS.forEach((p, i) => {
  const vid = !p.includes('.'), e = document.createElement('button'), m = new Image();
  e.setAttribute('aria-label', `Open ${vid ? 'video' : 'photo'} ${i + 1}`); e.style.setProperty('--a', i * 360 / PICS.length + 'deg');
  m.loading = 'lazy'; m.decoding = 'async'; m.alt = ''; m.src = vid ? `media/${p}.jpg` : 'media/' + p; e.append(m); e.onclick = () => view(p, vid); car.append(e);
});
let wasOn = false, radius = 300;
function view(p, vid) {
  let m; wasOn = vid && Music.on; if (wasOn) Music.play(false);
  if (vid) m = Object.assign(document.createElement('video'), { src: `media/${p}.mp4`, poster: `media/${p}.jpg`, loop: true, controls: true, playsInline: true }); else { m = new Image(); m.alt = 'Mehak'; m.src = 'media/' + p; }
  $('stage').replaceChildren(m); $('viewer').showModal(); if (vid) m.play().catch(() => {});
}
$('closeViewer').onclick = () => $('viewer').close();
$('viewer').onclick = e => { if (e.target === $('viewer')) $('viewer').close(); };
$('viewer').onclose = () => { $('stage').replaceChildren(); if (wasOn) Music.play(true); };

/* ---------- candles ---------- */
const FL = [[70.9,.4],[70.1,2.4],[62,4.1],[49,4.7],[36.4,3.9],[29.3,2.1],[29.6,.1],[35.8,-1.4],[45.4,-2.2],[56.1,-2.2],[65.5,-1.2],[60.6,.9],[54.6,2.4],[43.5,2.2],[39.5,.6],[45.9,-.7],[55.9,-.6],[50,.8]];
const flames = FL.sort((a, b) => a[1] - b[1]).map(([x, y]) => { const e = document.createElement('s'); e.style.left = x + '%'; e.style.top = y + '%'; $('cakeBox').append(e); return { e, x }; }).sort((a, b) => a.x - b.x).map(f => f.e);

/* ---------- har hissa scroll ke saath kaise hilta hai ----------
   P = hissay ke andar kahan tak pohanche, e = andar aane ka safar (0 se 1) */
const set = (el, o, t) => { if (o !== null) el.style.opacity = o.toFixed(3); if (t) el.style.transform = t; };
function assemble(s, P, e) {
  const a = clamp(e * .8 + P * .9 - .1), k = 1 - ease(clamp(a));
  s.bits.forEach((b, i) => set(b, step(.1, .5, a) * (1 - step(.8, 1, a)), `scale(${1 + k * (i ? .7 : 1.5)}) rotate(${k * (i ? -16 : 22)}deg)`));
  set(s.full, step(.5, .95, a), `scale(${.9 + .1 * ease(a)})`);
}
let mended = false, cheered = false;
const FX = {
  gate(s, P) { const k = ease(clamp(P / .75)); set($('lid'), 1 - step(.55, 1, k), `translate(${k * 42}%,${-k * 170}%) rotate(${k * 38}deg)`); set($('burst'), step(0, .35, k), `scale(${.3 + k * 1.5})`); set($('box'), 1 - step(.75, 1, k), `translateY(${k * 14}%)`); set($('gateTop'), 1 - step(0, .4, k)); },
  eighteen: assemble, face: assemble, name: assemble,
  card(s, P, e) { const k = 1 - ease(clamp(e)); set($('idcard'), null, `translateY(${k * -70}%) rotateZ(${k * -24}deg) rotateY(${(P / s.W - .5) * -34}deg) rotateX(${(P / s.W - .5) * 12}deg)`); set(s.foil, null, `translateX(${(P / s.W - .5) * 70}%)`); },
  ring(s, P, e) { car.style.transform = `translateZ(${-radius * .92}px) rotateX(-7deg) rotateY(${50 - (P / s.W + e * .12) * 390}deg)`; },
  heart(s, P) {
    const m = ease(clamp((P - 3.15) / .95)), k = 1 - m;
    set(s.half[0], .62 + .38 * m, `translate(${-k * 9}%,${k * 3}%) rotate(${-k * 8}deg)`); set(s.half[1], .62 + .38 * m, `translate(${k * 9}%,${-k * 2}%) rotate(${k * 8}deg)`);
    const now = m > .985; if (now !== mended) { mended = now; s.el.classList.toggle('whole', now); s.mood = now ? 'a' : 'b'; if (live === s) sky(s.mood); if (now && live === s) { hearts(36, .5, .36); buzz([30, 80, 120]); } }
  },
  cake(s, P) { const n = Math.round(clamp((P - .25) / 1.35) * 18); if (n !== s.n) { s.n = n; flames.forEach((f, i) => f.classList.toggle('off', i < n)); if (n === 18 && live === s) hearts(30, .5, .4); } },
  care: films, nazar: films, wish: films,
  end(s, P, e) { if (e > .8 && !cheered) { cheered = true; fireworks(7); } if (e < .2) cheered = false; }
};
function films(s, P, e) {
  const n = s.vids.length, u = P / s.W * n, i = Math.min(n - 1, u | 0), f = u - i;
  s.vids.forEach((v, j) => {
    let o = j === i ? 1 : 0; if (n > 1) { if (j === i && i < n - 1) o = 1; if (j === i + 1) o = step(.82, 1, f); } // agli video pichli ke upar aati hai
    if (o && !v.src && e > .05) v.src = `media/${v.dataset.n}.mp4`;
    if (v._o !== o) { v._o = o; v.style.opacity = o; }
    const go = o > 0 && e > .3 && s.out < .8; if (go && v.paused) v.play().catch(() => {}); else if (!go && !v.paused) v.pause();
  });
  const next = s.vids[i + 1]; if (next && !next.src && f > .3) { next.preload = 'auto'; next.src = `media/${next.dataset.n}.mp4`; }
}

/* ---------- scroll ---------- */
const secs = [...document.querySelectorAll('.sec')].map(el => {
  const caps = [...el.querySelectorAll('.cap')].map(c => ({ el: c, w: +(c.dataset.w || 1) })); let at = 0; caps.forEach(c => { c.at = at; at += c.w; });
  const W = el.dataset.w !== undefined ? +el.dataset.w : at, flow = el.classList.contains('flow');
  if (!flow) el.style.height = `calc(var(--vh) * ${100 + W * 72})`;
  return { el, id: el.id, caps, W: W || 1, flow, mood: el.dataset.mood || 'a', song: el.dataset.song || 'soft', bits: [...el.querySelectorAll('.bit')], full: el.querySelector('.full'), half: el.querySelectorAll('.half'), foil: el.querySelector('.foil'), vids: [...el.querySelectorAll('video')] };
});
let vh = 1, y = 0, raf = 0, last = 0, live = null, width = 0;
function measure() {
  vh = $('gate').firstElementChild.offsetHeight; secs.forEach(s => { s.top = s.el.offsetTop; s.h = s.el.offsetHeight; });
  radius = car.offsetWidth * 1.16 / (2 * Math.tan(Math.PI / PICS.length)); car.style.setProperty('--r', radius + 'px');
}
const sky = m => document.querySelectorAll('#sky i').forEach(i => i.classList.toggle('on', i.classList.contains(m)));
function draw() {
  let now = secs[0];
  for (const s of secs) {
    if (!s.h) continue;
    if (y + vh * .5 >= s.top) now = s;
    const near = y + vh * 1.4 > s.top && y < s.top + s.h + vh * .4;
    if (near !== s.near) { s.near = near; s.el.classList.toggle('near', near); if (!near) s.vids.forEach(v => v.pause()); }
    if (!near || s.flow) continue;
    const run = s.h - vh, P = run > 1 ? clamp((y - s.top) / run) * s.W : 0, e = clamp((y - s.top + vh) / vh); s.out = clamp((y - s.top - run) / vh);
    s.caps.forEach((c, i) => {
      const a = i ? clamp((P - c.at) / .2) : 1, z = i < s.caps.length - 1 ? clamp((c.at + c.w - P) / .2) : 1, o = Math.min(a, z);
      if (o === c.o) return; c.o = o; set(c.el, o, `translateY(${(1 - a) * 28 - (1 - z) * 28}px)`);
    });
    FX[s.id]?.(s, P, e);
  }
  if (now !== live) { live = now; sky(live.mood); Music.mode(live.song); if (secs.indexOf(live) > 1) $('music').classList.add('used'); }
}
function frame(t) {
  const to = window.scrollY, dt = Math.min(64, t - last || 16); last = t;
  y += (to - y) * (calm ? 1 : 1 - Math.exp(-dt / 55)); if (Math.abs(to - y) < .4) y = to;
  draw(); raf = y === to ? 0 : requestAnimationFrame(frame);
}
const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
let idle; const hint = $('hint');
function rest() { clearTimeout(idle); hint.classList.remove('on'); idle = setTimeout(() => { if (ready() && live && live.id !== 'last' && live.id !== 'letter') hint.classList.add('on'); }, window.scrollY < 20 ? 900 : 2600); }
addEventListener('scroll', () => { wake(); rest(); }, { passive: true });
function refit() { measure(); wake(); }
addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; refit(); } });
/* saari tasveerein aaram se pehle tayar, taake scroll mein jhatka na lage */
async function warm() { for (const i of document.querySelectorAll('main img')) { i.loading = 'eager'; try { await i.decode(); } catch {} await new Promise(r => setTimeout(r, 30)); } }
addEventListener('load', () => { refit(); setTimeout(warm, 400); }); document.fonts?.ready.then(refit); new ResizeObserver(refit).observe($('letter'));

/* ---------- shuruaat ---------- */
function tick() {
  if (ready()) {
    clearInterval(clock); root.classList.remove('locked'); $('count').hidden = true; $('gateTop').textContent = 'Open it, Mehakkkk'; $('gateMsg').textContent = ''; $('music').hidden = false; refit(); rest(); return;
  }
  const n = Math.ceil((OPEN_AT - Date.now()) / 1000), put = (id, v) => $(id).textContent = String(v).padStart(2, '0');
  put('cd', n / 86400 | 0); put('ch', (n / 3600 | 0) % 24); put('cm', (n / 60 | 0) % 60); put('cs', n % 60);
}
root.classList.add('locked'); width = innerWidth; scrollTo(0, 0); measure(); draw(); const clock = setInterval(tick, 1000); tick();
$('gift').onclick = () => { if (!ready()) { $('gateMsg').textContent = 'Not yet! It opens at midnight 😌'; return; } scrollTo({ top: secs[1].top, behavior: 'smooth' }); };
$('surprise').onclick = () => { hearts(30, .5, .5); view('meme', true); };
$('again').onclick = () => scrollTo({ top: 0, behavior: 'auto' });

/* music: pehla tap kahin bhi ho, chal parta hai */
let muted = false;
$('music').onclick = e => { e.stopPropagation(); muted = Music.on; Music.play(!Music.on); };
addEventListener('click', () => { if (ready() && !Music.on && !muted && !$('viewer').open) Music.play(true); });
let resume = false;
document.addEventListener('visibilitychange', () => { if (document.hidden) { resume = Music.on; if (resume) Music.play(false); } else if (resume) Music.play(true); });

/* ---------- dil aur aatishbazi ---------- */
function buzz(ms) { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); }
const cv = $('fx'), g = cv.getContext('2d'), COL = ['#ff4f9e', '#ff9cc8', '#ffe3ef', '#ffc98a', '#ff7ab6'], any = a => a[Math.random() * a.length | 0]; let bits = [], on = false, fxT = 0;
function kick() { if (on || calm) return; on = true; cv.width = innerWidth; cv.height = innerHeight; cv.style.display = 'block'; fxT = performance.now(); requestAnimationFrame(paint); }
function hearts(n, x, py) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 9; bits.push({ k: 'h', x: innerWidth * x, y: innerHeight * py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, g: .1, f: .975, s: 7 + Math.random() * 14, r: Math.random() - .5, vr: (Math.random() - .5) * .06, c: any(COL), l: 1, d: .008 + Math.random() * .006 }); } kick(); }
async function fireworks(n) { for (let i = 0; i < n && live?.id === 'end' || i === 0; i++) { bits.push({ k: 'r', x: innerWidth * (.15 + Math.random() * .7), y: innerHeight, vx: 0, vy: -Math.sqrt(.32 * innerHeight * (.55 + Math.random() * .3)), g: .16, f: 1, c: '#ffe3ef', l: 1, d: 0, s: 2.4 }); kick(); await new Promise(r => setTimeout(r, 700 + Math.random() * 500)); } }
function pop(x, py) { const c = any(COL), c2 = any(COL), z = .9 + Math.random() * .4; for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283, q = Math.sin(a); bits.push({ k: 's', x, y: py, vx: 16 * q * q * q * .27 * z, vy: -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * .27 * z, g: .025, f: .967, c: i % 3 ? c : c2, l: 1, d: .012 + Math.random() * .007, s: 2 + Math.random() }); } }
function paint(t) {
  const k = Math.min(3, (t - fxT) / 16.7 || 1); fxT = t; g.clearRect(0, 0, cv.width, cv.height); const keep = [];
  for (const p of bits.splice(0)) {
    p.vy += p.g * k; const f = Math.pow(p.f, k); p.vx *= f; p.vy *= f; p.x += p.vx * k; p.y += p.vy * k; p.l -= p.d * k;
    if (p.k === 'r' && p.vy > -1) { pop(p.x, p.y); continue; } if (p.l <= 0 || p.y > cv.height + 60) continue; keep.push(p);
    g.globalAlpha = Math.min(1, p.l * 1.6); g.fillStyle = g.strokeStyle = p.c;
    if (p.k === 'h') { const z = p.s; p.r += p.vr * k; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.beginPath(); g.moveTo(0, z * .6); g.bezierCurveTo(-z, -z * .1, -z * .5, -z * .8, 0, -z * .25); g.bezierCurveTo(z * .5, -z * .8, z, -z * .1, 0, z * .6); g.fill(); g.restore(); }
    else { g.lineWidth = p.s; g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x - p.vx * 3, p.y - p.vy * 3); g.lineTo(p.x, p.y); g.stroke(); }
  }
  g.globalAlpha = 1; bits = keep.concat(bits); if (bits.length) requestAnimationFrame(paint); else { on = false; cv.style.display = 'none'; }
}
