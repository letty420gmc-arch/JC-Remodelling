/* 8. Stories: the Instagram feel your customers already know, as a website. */
JC.mock(8, { title:'Stories', blurb:'Tap through our jobs like Instagram. Built for phones first.', color:'#c2263a', cover:'p_light', mount(ctx) {
const S = [
 ['Porch build', 'p_room', [['v','porch','From bare patio to dining room.']], 'Porch or room addition'],
 ['Blue shower', 'blue1', [['i','blue1','Blue tile, gold fixtures.'],['i','blue2','A bench right under the window.'],['i','blue3','Glass slider on a brass rail.']], 'Bathroom'],
 ['Kitchen', 'kit3', [['i','kit1','The detail that changes the whole kitchen.'],['i','kit2','Clean grout lines, every inch.']], 'Kitchen'],
 ['Floors', 'dark1', [['i','dark1','Stairs included.'],['i','dark2','Dark floors, clean lines.'],['i','oak1','Or go light and wide.']], 'Flooring'],
 ['Before & after', 'ba_floor_a', [['i','ba_base_b','Before'],['i','ba_base_a','After'],['i','ba_bath_b','Before'],['i','ba_bath_a','After']], 'Something else'],
];
ctx.root.innerHTML = `<style>
.m8{background:#fff}
.m8 .hero{height:100svh;min-height:620px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:clamp(16px,3vw,56px);padding:calc(16px + var(--st)) clamp(14px,4vw,64px) calc(76px + var(--sb));background:linear-gradient(140deg,#e2383f,#b3173f 55%,#5d1246);color:#fff;overflow:hidden}
.m8 h1{font-size:clamp(38px,5vw,80px);font-weight:900}.m8 .hero img.logo{height:36px;width:auto;margin-bottom:30px}
.m8 .left p{margin:16px 0 24px;font-size:18px;max-width:32ch}
.m8 .phone{position:relative;height:100%;max-height:820px;aspect-ratio:9/17;background:#000;border-radius:38px;overflow:hidden;border:8px solid #16040c;box-shadow:0 50px 90px rgba(30,0,15,.55);user-select:none;touch-action:pan-y}
.m8 .media{position:absolute;inset:0}.m8 .media img,.m8 .media video{width:100%;height:100%;object-fit:cover}
.m8 .bars{position:absolute;z-index:3;top:10px;left:12px;right:12px;display:flex;gap:4px}
.m8 .bars i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.35);overflow:hidden}.m8 .bars b{display:block;height:100%;width:0;background:#fff}
.m8 .who{position:absolute;z-index:3;top:22px;left:12px;right:56px;display:flex;gap:8px;align-items:center;font:700 13px var(--head);text-shadow:0 1px 6px #000}
.m8 .who .av{width:32px;height:32px;font-size:11px}
.m8 .pause{position:absolute;z-index:4;top:18px;right:8px;width:40px;height:40px;color:#fff;font-size:15px;text-shadow:0 1px 6px #000}
.m8 .cap{position:absolute;z-index:3;left:0;right:0;bottom:0;padding:60px 16px 18px;background:linear-gradient(transparent,rgba(0,0,0,.8));pointer-events:none}
.m8 .cap p{font:700 22px var(--head);margin-bottom:12px}.m8 .cap .btn{width:100%;pointer-events:auto;--accent:#fff;--on-accent:#111}
.m8 .rings{display:flex;flex-direction:column;gap:14px;align-items:flex-start}
.m8 .rings button{display:flex;align-items:center;gap:14px;color:#fff;font:700 17px var(--head);opacity:.7;text-align:left}
.m8 .rings span.r{width:68px;height:68px;border-radius:50%;padding:3px;background:conic-gradient(#ffd36a,#ff7a59,#fff,#ffd36a);flex:none}
.m8 .rings img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:3px solid #a3153f}
.m8 .rings [aria-current=true]{opacity:1}
@media(max-width:900px){
 .m8 .hero{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);padding:calc(8px + var(--st)) 8px calc(70px + var(--sb));gap:8px;justify-items:center}
 .m8 .left{display:none}
 .m8 .rings{flex-direction:row;overflow-x:auto;max-width:100%;gap:10px;order:-1;scrollbar-width:none}
 .m8 .rings button{flex-direction:column;gap:3px;font-size:11px;text-align:center;width:72px;flex:none}.m8 .rings span.r{width:58px;height:58px}
 .m8 .phone{aspect-ratio:auto;width:min(100%,480px);border-width:0;border-radius:22px}}
.m8 .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;max-width:1100px;margin:auto}
.m8 .grid img{width:100%;aspect-ratio:4/5;object-fit:cover}
.m8 .gh{text-align:center;padding:64px 16px 32px}.m8 .gh h2{font-size:clamp(32px,5vw,64px);font-weight:900}
</style>
<section class="hero"><div class="left"><img class="logo" src="assets/img/logo-white.png" alt="JC Remodeling"><h1>Tap through real jobs.</h1><p>Kitchens, bathrooms, floors and porches across Savannah. Hold to pause. Like one? Book it from the story.</p><button class="btn" style="--accent:#fff;--on-accent:#9c1238" data-book>Book a free estimate</button></div>
<div class="phone" aria-roledescription="story viewer"><div class="media"></div><div class="bars"></div><div class="who"><span class="av">JC</span><span></span></div><button class="pause" aria-label="Pause">❚❚</button><div class="cap"><p aria-live="polite"></p><button class="btn go">I want this</button></div></div>
<div class="rings">${S.map(([n, k]) => `<button><span class="r"><img src="${JC.img(k)}" alt=""></span>${n}</button>`).join('')}</div></section>
<div class="gh"><h2>The whole feed</h2><p><a href="https://www.instagram.com/jcremodelingh/" target="_blank" rel="noopener">@jcremodelingh on Instagram</a></p></div>
<div class="grid">${['p_sided','blue2','kit1','dark2','marble2','fire','vanity1','tub','p_room'].map(k => `<img src="${JC.img(k)}" alt="JC Remodeling project" loading="lazy">`).join('')}</div>
${JC.contact({ bg:'#5d1246', accent:'#fff', onAccent:'#5d1246', title:'Your house could be next on the feed.' })}`;
const phone = ctx.$('.phone'), media = ctx.$('.media'), bars = ctx.$('.bars'), rings = ctx.$$('.rings button'), pauseBtn = ctx.$('.pause');
let s = 0, f = 0, t = 0, held = false, paused = ctx.reduced, video = null;
function show(ns, nf = 0) {
  s = (ns + S.length) % S.length; const frames = S[s][2]; f = nf < 0 ? frames.length - 1 : nf; t = 0;
  const [type, src, text] = frames[f];
  if (video) { video.pause(); video = null; }
  if (type === 'v') { media.innerHTML = `<video muted playsinline preload="auto" poster="${JC.img('p_patio')}" src="assets/vid/${src}.mp4"></video>`; video = media.firstChild; video.onended = () => next(); if (!paused) video.play().catch(() => {}); }
  else { media.innerHTML = `<img alt="${text}" src="${JC.img(src)}">`; if (!ctx.reduced) gsap.fromTo(media.firstChild, { scale: 1.14 }, { scale: 1, duration: 4.5, ease: 'none' }); }
  bars.innerHTML = frames.map((_, i) => `<i><b style="width:${i < f ? 100 : 0}%"></b></i>`).join('');
  ctx.$('.who span:last-child').textContent = S[s][0]; ctx.$('.cap p').textContent = text;
  rings.forEach((r, i) => r.setAttribute('aria-current', i === s));
}
const next = () => f + 1 < S[s][2].length ? show(s, f + 1) : show(s + 1);
const prev = () => f ? show(s, f - 1) : show(s - 1, -1);
ctx.tick((_, dt) => {
  if (held || paused || document.querySelector('.sheet') || document.hidden) { video?.pause(); return; }
  const b = bars.children[f]?.firstChild; if (!b) return;
  if (video) { if (video.paused && !video.ended) video.play().catch(() => {}); b.style.width = (video.currentTime / (video.duration || 1) * 100) + '%'; }
  else { t += dt; b.style.width = Math.min(100, t / 4.5 * 100) + '%'; if (t >= 4.5) next(); }
});
const setPause = v => { paused = v; pauseBtn.textContent = v ? '▶' : '❚❚'; pauseBtn.setAttribute('aria-label', v ? 'Play' : 'Pause'); };
ctx.on(pauseBtn, 'click', () => setPause(!paused));
let downAt = 0, sx = 0, sy = 0, live = false;
ctx.on(phone, 'pointerdown', e => { if (e.target.closest('button')) return; live = true; held = true; downAt = performance.now(); sx = e.clientX; sy = e.clientY; });
ctx.on(window, 'pointercancel', () => { live = false; held = false; });
ctx.on(window, 'pointerup', e => { if (!live) return; live = false; held = false;
  const dx = e.clientX - sx, dy = e.clientY - sy;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) return show(s - Math.sign(dx));
  if (performance.now() - downAt < 300 && Math.abs(dy) < 12) { const r = phone.getBoundingClientRect(); (e.clientX - r.left) < r.width * .33 ? prev() : next(); } });
ctx.on(window, 'keydown', e => { if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); });
rings.forEach((r, i) => ctx.on(r, 'click', () => show(i)));
ctx.on(ctx.$('.go'), 'click', () => JC.book({ service: S[s][3], notes: `Saw the ${S[s][0]} story` }));
ctx.cleanup(() => video?.pause());
show(0); if (paused) setPause(true);
gsap.from(phone, { y: 120, rotate: 4, opacity: 0, duration: 1, ease: 'expo.out' });
gsap.from('.left > *, .rings button', { opacity: 0, x: -30, stagger: .06 });
}});
