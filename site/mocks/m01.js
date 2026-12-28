/* 1. Project Worlds: every finished job is its own colour world you swipe through. */
JC.mock(1, { title:'Project Worlds', blurb:'Swipe between finished jobs. The whole world changes colour.', color:'#8f1620', cover:'p_room', mount(ctx) {
const P = JC.PROJECTS, img = JC.img, STAGES = [['p_patio','Patio'],['p_frame','Framing'],['p_wrap','Weatherproof'],['p_inside','Wiring'],['p_sided','Siding'],['p_room','Finished']];
ctx.root.innerHTML = `<style>
.m1{--w-bg:${P[0].bg};--w-deep:${P[0].deep};--w-fg:${P[0].fg}}
.m1 .hero{position:relative;height:100svh;min-height:640px;overflow:hidden;background:radial-gradient(52% 58% at 50% 46%,color-mix(in srgb,var(--w-bg) 62%,#ffb27a),transparent 75%),radial-gradient(120% 90% at 50% 45%,var(--w-bg),var(--w-deep));color:var(--w-fg);touch-action:pan-y}
.m1 .wipe{position:absolute;inset:0;pointer-events:none;clip-path:circle(0% at 50% 90%)}
.m1 nav.top{position:absolute;left:0;right:0;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;padding:calc(14px + var(--st)) clamp(14px,3vw,40px);font:600 14px var(--head)}
.m1 nav.top img{height:34px;width:auto}
.m1 nav.top .links{display:flex;gap:28px}.m1 nav.top .links button{color:inherit;opacity:.85}
.m1 nav.top .btn{--accent:var(--w-fg);--on-accent:var(--w-deep);min-height:40px}
.m1 .word{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);font:900 min(27vw,52vh)/.8 var(--head);letter-spacing:-.05em;opacity:.13;white-space:nowrap;pointer-events:none}
.m1 .word.line{z-index:2;opacity:.3;color:transparent;-webkit-text-stroke:1.5px var(--w-fg)}
.m1 .product::after{content:'';position:absolute;left:4%;right:4%;bottom:-44px;height:44px;border-radius:50%;background:rgba(0,0,0,.45);filter:blur(18px);z-index:-1}
.m1 .copy{position:absolute;z-index:4;left:clamp(16px,4vw,64px);top:50%;transform:translateY(-55%);width:min(350px,27vw)}
.m1 .copy h1{font-size:clamp(34px,4.4vw,70px);font-weight:800}
.m1 .copy p{margin:14px 0 18px;font-size:clamp(15px,1.3vw,18px)}
.m1 .inc{display:flex;flex-wrap:wrap;gap:6px;list-style:none}.m1 .inc li{border:1px solid color-mix(in srgb,currentColor 40%,transparent);border-radius:999px;padding:4px 11px;font-size:12.5px}
.m1 .product{position:absolute;z-index:2;left:50%;top:48%;width:min(31vw,54vh,520px);aspect-ratio:4/5;translate:-50% -50%;perspective:1200px}
.m1 .arch{position:absolute;inset:0;border-radius:999px 999px 28px 28px;overflow:hidden;box-shadow:0 50px 90px -20px rgba(0,0,0,.55),0 0 0 8px color-mix(in srgb,var(--w-fg) 18%,transparent);background:var(--w-deep);transform-style:preserve-3d}
.m1 .arch img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.m1 .stages{position:absolute;left:50%;translate:-50% 0;bottom:-18px;display:flex;gap:2px;background:var(--w-fg);color:var(--w-deep);padding:4px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.3);white-space:nowrap}
.m1 .stages button{color:inherit;flex:none;font:700 12px var(--head);padding:8px 11px;min-height:36px;border-radius:999px}
.m1 .stages button[aria-pressed=true]{background:var(--w-deep);color:var(--w-fg)}
.m1 .gl{position:absolute;inset:0;z-index:3;pointer-events:none}
.m1 .panel{position:absolute;z-index:4;right:clamp(14px,3vw,48px);top:50%;transform:translateY(-52%);width:min(300px,23vw);padding:20px;border-radius:22px;background:color-mix(in srgb,var(--w-deep) 62%,transparent);backdrop-filter:blur(14px)}
.m1 .panel h3{font-size:22px}.m1 .panel h4{font:600 12.5px var(--body);opacity:.8;margin:14px 0 6px}
.m1 .seg{display:flex;flex-wrap:wrap;gap:6px}.m1 .seg button{color:inherit;border:1px solid color-mix(in srgb,currentColor 35%,transparent);border-radius:10px;padding:8px 10px;font-size:13px;min-height:38px}
.m1 .seg button[aria-pressed=true]{background:var(--w-fg);color:var(--w-deep);font-weight:700}
.m1 .panel .btn{--accent:var(--w-fg);--on-accent:var(--w-deep);width:100%;margin-top:16px}
.m1 .dots{position:absolute;z-index:5;left:50%;translate:-50% 0;bottom:calc(20px + var(--sb));display:flex;align-items:center;gap:10px}
.m1 .dots button{width:54px;height:54px;border-radius:50%;overflow:hidden;border:2px solid transparent;transition:.3s;flex:none}
.m1 .dots button img{width:100%;height:100%;object-fit:cover}
.m1 .dots button[aria-current=true]{border-color:var(--w-fg);transform:scale(1.18)}
.m1 .dots .arr{color:inherit;width:44px;height:44px;border:1px solid color-mix(in srgb,currentColor 40%,transparent);font-size:22px}
.m1 .mob{display:none}
@media(min-width:901px) and (max-height:760px){.m1 .panel{top:calc(78px + var(--st));transform:none;padding:14px 16px}.m1 .panel h3{font-size:19px}.m1 .panel h4{margin:8px 0 4px}.m1 .seg button{min-height:32px;padding:5px 9px}.m1 .panel .btn{margin-top:10px;min-height:40px}}
@media(max-width:900px){
 .m1 .hero{min-height:680px}
 .m1 nav.top .links,.m1 .panel{display:none}
 .m1 .copy{left:16px;right:16px;width:auto;top:calc(72px + var(--st));transform:none;text-align:center}
 .m1 .copy h1{font-size:clamp(30px,8vw,56px)}.m1 .copy p{margin:8px auto 0;max-width:34ch;font-size:15px}.m1 .inc{display:none}
 .m1 .product{top:auto;bottom:calc(218px + var(--sb));translate:-50% 0;width:min(70vw,calc((100svh - 452px)*.8),440px)}
 .m1 .word{top:52%;font-size:38vw}
 .m1 .mob{display:inline-flex;position:absolute;z-index:5;left:50%;translate:-50% 0;bottom:calc(134px + var(--sb));--accent:var(--w-fg);--on-accent:var(--w-deep);white-space:nowrap;min-height:44px}
 .m1 .dots{bottom:calc(72px + var(--sb));gap:6px}.m1 .dots .arr{display:none}.m1 .dots button{width:44px;height:44px}
}
@media(max-width:430px){.m1 .stages button{padding:6px 6px;font-size:11px}}
@media(max-width:360px){.m1 .stages button{padding:6px 4px;font-size:10px}.m1 .dots button{width:40px;height:40px}}
.m1 .drip{display:block;width:100%;height:clamp(60px,9vw,130px);fill:var(--w-deep);margin-bottom:-1px}
.m1 .board{background:#fff;padding:0 clamp(16px,4vw,56px) 100px}
.m1 .board h2,.m1 .goes h2{font-size:clamp(48px,11vw,168px);font-weight:900;line-height:.86;text-transform:uppercase;padding:40px 0}
.m1 .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:18px}
.m1 .pc{border-radius:24px;padding:18px;color:var(--fg);background:var(--bg);overflow:hidden;position:relative;display:flex;flex-direction:column}
.m1 .pc .ghost-w{position:absolute;top:8px;left:12px;font:900 68px var(--head);opacity:.18;letter-spacing:-.04em}
.m1 .pc figure{margin:34px auto 16px;width:72%;aspect-ratio:3/4;border-radius:999px 999px 18px 18px;overflow:hidden;box-shadow:0 30px 40px -18px rgba(0,0,0,.55)}
.m1 .pc figure img{width:100%;height:100%;object-fit:cover;transition:transform .7s}.m1 .pc:hover img{transform:scale(1.1)}
.m1 .pc h3{font-size:26px}.m1 .pc p{font-size:14.5px;opacity:.9;margin:6px 0 16px}
.m1 .pc .row{display:flex;gap:8px;margin-top:auto}.m1 .pc .btn{flex:1;min-height:44px;padding:.5em 1em;--accent:var(--fg);--on-accent:var(--bg)}
.m1 .goes{background:#141016;color:#fff;padding:40px clamp(16px,4vw,56px) 90px}
.m1 .mats{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,45%),1fr));gap:14px}
.m1 .mat{aspect-ratio:1;border-radius:20px;background-size:cover;position:relative;overflow:hidden;box-shadow:inset 0 -90px 70px -20px rgba(0,0,0,.8)}
.m1 .mat b{position:absolute;left:16px;right:16px;bottom:14px;font:700 clamp(15px,2vw,20px) var(--head)}
.m1 .mq{overflow:hidden;white-space:nowrap;background:#141016;color:#ff4d5e;font:900 clamp(56px,10vw,150px)/1.1 var(--head);text-transform:uppercase;padding-bottom:30px}
.m1 .mq span{display:inline-block}.m1 .mq i{font-style:normal;-webkit-text-stroke:2px #ff4d5e;color:transparent}
.m1 .contact .drips{margin-top:40px;width:100%;height:auto;display:block}
</style>
<header class="hero" aria-roledescription="carousel" aria-label="Finished projects">
 <div class="wipe"></div>
 <nav class="top"><img src="assets/img/logo-white.png" alt="JC Remodeling"><div class="links"><button data-to=".board">Projects</button><button data-to=".goes">What goes in</button><button data-to="#contact">Visit</button></div><button class="btn" data-book>Free estimate</button></nav>
 <div class="word" aria-hidden="true"></div>
 <div class="copy" aria-live="polite"><h1></h1><p></p><ul class="inc"></ul></div>
 <div class="product"><div class="arch"></div><div class="stages" role="group" aria-label="Build stages"></div></div>
 <div class="gl"></div>
 <div class="word line" aria-hidden="true"></div>
 <aside class="panel"><h3>Build yours</h3><h4>Size of the space</h4><div class="seg" data-g="size"><button aria-pressed="true">One room</button><button>Several</button><button>Whole home</button></div><h4>Finish</h4><div class="seg" data-g="finish"><button aria-pressed="true">Warm</button><button>Cool</button><button>Bold</button></div><h4>Start</h4><div class="seg" data-g="start"><button aria-pressed="true">Soon</button><button>1 to 3 months</button><button>Planning</button></div><button class="btn quote">Send my build</button></aside>
 <button class="btn mob quote">Build yours</button>
 <div class="dots"><button class="arr" data-s="-1" aria-label="Previous project">‹</button>${P.map((p, i) => `<button data-i="${i}" aria-label="${p.title}"><img src="${img(p.thumb)}" alt=""></button>`).join('')}<button class="arr" data-s="1" aria-label="Next project">›</button></div>
</header>
<svg class="drip" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1200V22c-20 0-24 8-26 30-2 20-26 20-28 0s-8-30-40-28-30 60-52 60-16-50-44-52-40 20-70 18-24-24-52-22-18 68-44 68-14-62-46-64-38 30-70 28-28-26-56-22-16 48-40 48-14-44-44-46-40 26-74 22-26-18-54-14-20 74-46 74-12-66-46-68-34 24-68 22-30-24-58-20-18 44-40 44-12-40-42-42-38 18-66 16-28-20-56-16-14 40-36 40-18-42-46-44H0Z"/></svg>
<section class="board"><h2>On the<br>board</h2><div class="cards">${P.map((p, i) => `<article class="pc" style="--bg:${p.bg};--fg:${p.fg}"><span class="ghost-w">${p.word}</span><figure><img src="${img(p.photo)}" alt="${p.title}" loading="lazy"></figure><h3>${p.title}</h3><p>${p.line}</p><div class="row"><button class="btn ghost" data-show="${i}">See the world</button><button class="btn" data-book="${p.service}" data-notes="Like your ${p.title} project">Quote this</button></div></article>`).join('')}</div></section>
<section class="goes"><h2>What<br>goes in.</h2><div class="mats">${[['t_oak','Wide plank oak'],['t_blue','Glazed blue tile'],['t_marble','Marble look porcelain'],['t_granite','Granite counters'],['t_subway','Subway tile'],['t_dark','Dark plank floors'],['t_navy','Navy wall tile'],['t_stone','Stacked stone']].map(([t, n]) => `<div class="mat" style="background-image:url(assets/tex/${t}.webp)"><b>${n}</b></div>`).join('')}</div></section>
<div class="mq" aria-hidden="true"><span>${'Porches <i>Bathrooms</i> Kitchens <i>Floors</i> '.repeat(3)}</span></div>
${JC.contact({ bg:'#141016', title:'Your room is next.' })}`;

const hero = ctx.$('.hero'), arch = ctx.$('.arch'), word = ctx.$('.word'), outline = ctx.$('.word.line'), stages = ctx.$('.stages'), wipe = ctx.$('.wipe');
ctx.smooth();
/* floating material samples in real 3D, textured from the jobs themselves */
const st = ctx.stage(ctx.$('.gl'), { fov: 35, z: 14 }), bits = [];
if (st) {
  st.scene.add(new THREE.HemisphereLight('#ffffff', '#40302a', 2.2));
  const d = new THREE.DirectionalLight('#fff4e0', 2); d.position.set(-4, 6, 8); st.scene.add(d);
  const spots = [[-.6,.66,1.3],[.52,.7,1.1],[-.66,-.6,1.45],[.6,-.56,1.35],[-.42,.05,.75],[.45,.12,.9],[-.95,.1,1],[.96,.0,.8],[.3,-.82,.7]];
  spots.forEach(([x, y, s], i) => {
    const photo = i === 2 || i === 3, side = photo ? new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .5 }) : null;
    const face = new THREE.MeshStandardMaterial({ roughness: .3 });
    const m = photo ? new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, .08), [side, side, side, side, face, side])
      : new THREE.Mesh(new RoundedBoxGeometry(1.25, 1.25, .2, 4, .09), face);
    m.userData.photo = photo ? (i === 2 ? 0 : 1) : null;
    m.scale.setScalar(s * .8); m.rotation.set(Math.random(), Math.random(), Math.random());
    m.userData = { photo: m.userData.photo, x, y, s: s * .8, z: (i % 3 - 1) * 1.2, ph: i * 1.7 }; st.scene.add(m); bits.push(m);
  });
  let mx = 0, my = 0;
  ctx.on(hero, 'pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  st.frame = t => {
    const hh = Math.tan(st.camera.fov * Math.PI / 360) * 14, hw = hh * st.camera.aspect, small = st.w < 900;
    bits.forEach((m, i) => { const u = m.userData, sp = ctx.reduced ? 0 : t;
      const x = small ? Math.sign(u.x) * (.82 + Math.abs(u.x) * .12) : u.x, y = small ? u.y * .5 - .06 : u.y;
      m.position.set(x * hw + mx * u.s, y * hh + Math.sin(sp * .7 + u.ph) * .28 - my * u.s, u.z);
      m.rotation.set(Math.sin(sp * .5 + u.ph) * .35, Math.sin(sp * .4 + u.ph * 2) * .55 - u.x * .35, u.x * .35 + Math.sin(sp * .3 + i) * .15);
      m.scale.setScalar(u.s * (small ? .45 : 1) * (u.pop ?? 1));
    });
  };
}
const textures = {};
const tex = n => textures[n] ||= ctx.tex(n);

let cur = -1, stage = 5, auto = null, busy = false;
function setStage(i) { stage = i; const imgs = [...arch.children];
  imgs.forEach((im, k) => gsap.to(im, { opacity: k === i ? 1 : 0, duration: .5, overwrite: true }));
  [...stages.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); }
function fill(p) {
  word.textContent = outline.textContent = p.word;
  ctx.$('.copy h1').textContent = p.title; ctx.$('.copy p').textContent = p.line;
  ctx.$('.inc').innerHTML = p.includes.map(x => `<li>${x}</li>`).join('');
  const porch = p.id === 'porch';
  const shots = porch ? STAGES : [[p.photo, p.title]];
  arch.innerHTML = shots.map(([k, n], i) => `<img src="${img(k)}" alt="${p.title}${porch ? ', ' + n : ''}" style="opacity:${i === shots.length - 1 ? 1 : 0}">`).join('');
  stages.style.display = porch ? '' : 'none';
  stages.innerHTML = porch ? STAGES.map(([, n], i) => `<button aria-pressed="${i === 5}">${i === 2 ? 'Wrap' : n}</button>`).join('') : '';
  const floats = p.id === 'porch' ? ['p_patio', 'p_frame'] : p.photos.filter(k => k !== p.photo);
  bits.forEach(m => { const k = m.userData.photo, face = k === null ? m.material : m.material[4]; face.map = tex(k === null ? p.tex : floats[k % floats.length]); face.needsUpdate = true; });
  clearInterval(auto); stage = 5;
  if (porch && !ctx.reduced) { let hold = 2; auto = setInterval(() => { if (hold) return hold--; setStage((stage + 1) % 6); if (stage === 5) hold = 2; }, 1800); }
}
const theme = p => { hero.parentElement.style.setProperty('--w-bg', p.bg); hero.parentElement.style.setProperty('--w-deep', p.deep); hero.parentElement.style.setProperty('--w-fg', p.fg); };
function go(i, dir) {
  i = (i + P.length) % P.length; if (i === cur || busy) return;
  dir ??= i > cur ? 1 : -1; const p = P[i], first = cur < 0; cur = i;
  ctx.$$('.dots [data-i]').forEach((b, k) => b.setAttribute('aria-current', k === i));
  if (first || ctx.reduced) { theme(p); fill(p); return; }
  busy = true;
  wipe.style.background = `radial-gradient(52% 58% at 50% 46%,color-mix(in srgb,${p.bg} 62%,#ffb27a),transparent 75%),radial-gradient(120% 90% at 50% 45%,${p.bg},${p.deep})`;
  gsap.timeline({ onComplete: () => busy = false })
    .fromTo(wipe, { clipPath: 'circle(0% at 50% 92%)' }, { clipPath: 'circle(130% at 50% 92%)', duration: .9, ease: 'power3.inOut' }, 0)
    .to(arch, { xPercent: -70 * dir, rotateY: 55 * dir, rotateZ: -8 * dir, opacity: 0, duration: .4, ease: 'power2.in' }, 0)
    .to([word, outline, '.copy'], { opacity: 0, x: -80 * dir, duration: .3 }, 0)
    .to(bits.map(b => b.userData), { pop: 0, duration: .35, stagger: .02 }, 0)
    .add(() => { theme(p); fill(p); wipe.style.clipPath = 'circle(0% at 50% 92%)'; }, .9)
    .fromTo(arch, { xPercent: 70 * dir, rotateY: -55 * dir, rotateZ: 8 * dir, opacity: 0 }, { xPercent: 0, rotateY: 0, rotateZ: 0, opacity: 1, duration: .8, ease: 'back.out(1.3)', immediateRender: false }, .92)
    .fromTo(word, { opacity: 0, x: 160 * dir }, { opacity: .13, x: 0, duration: .8, immediateRender: false }, .92)
    .fromTo(outline, { opacity: 0, x: 160 * dir }, { opacity: .3, x: 0, duration: .8, immediateRender: false }, .92)
    .fromTo('.copy', { opacity: 0, x: 60 * dir }, { opacity: 1, x: 0, duration: .6, immediateRender: false }, .98)
    .to(bits.map(b => b.userData), { pop: 1, duration: .8, stagger: .05, ease: 'back.out(2)' }, .92);
}
go(0);
ctx.cleanup(() => clearInterval(auto));
ctx.on(ctx.$('.dots'), 'click', e => { const b = e.target.closest('button'); if (!b) return; b.dataset.s ? go(cur + +b.dataset.s, +b.dataset.s) : go(+b.dataset.i); });
ctx.on(stages, 'click', e => { const b = e.target.closest('button'); if (b) { clearInterval(auto); setStage([...stages.children].indexOf(b)); } });
let sx = null, sy = 0;
ctx.on(hero, 'pointerdown', e => { if (!e.target.closest('button')) { sx = e.clientX; sy = e.clientY; } });
ctx.on(window, 'pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - sy)) go(cur - Math.sign(dx), -Math.sign(dx)); sx = null; });
ctx.on(window, 'keydown', e => { if (e.key === 'ArrowRight') go(cur + 1, 1); if (e.key === 'ArrowLeft') go(cur - 1, -1); });
ctx.on(ctx.$('.panel'), 'click', e => { const b = e.target.closest('.seg button'); if (b) [...b.parentElement.children].forEach(x => x.setAttribute('aria-pressed', x === b)); });
ctx.$$('.quote').forEach(b => ctx.on(b, 'click', () => { const pick = g => ctx.$(`[data-g=${g}] [aria-pressed=true]`).textContent; JC.book({ service: P[cur].service, notes: `Like your ${P[cur].title} project. Size: ${pick('size')}. Finish: ${pick('finish')}. Start: ${pick('start')}.` }); }));
ctx.$$('[data-show]').forEach(b => ctx.on(b, 'click', () => { ctx.to(hero); go(+b.dataset.show); }));
gsap.from(arch, { yPercent: 40, opacity: 0, duration: 1.2, ease: 'expo.out' });
gsap.from('.copy > *, .panel', { y: 40, opacity: 0, duration: .9, stagger: .08, delay: .2 });
if (!ctx.reduced) {
  gsap.utils.toArray('.pc, .mat').forEach(el => gsap.from(el, { y: 90, rotate: 3, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
  gsap.to('.mq span', { xPercent: -40, ease: 'none', scrollTrigger: { trigger: '.mq', start: 'top bottom', end: 'bottom top', scrub: true } });
}
}});
