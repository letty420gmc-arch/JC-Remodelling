/* 2. Watch it rise: scroll builds the porch addition in 3D, stage by stage, beside the real footage. */
JC.mock(2, { title:'Watch It Rise', blurb:'Scroll to build the porch addition in 3D, board by board.', color:'#2e4d73', cover:'p_frame', mount(ctx) {
const STAGES = [
 ['p_patio','It started as a patio','A slab, two chairs and a sliding door. Plenty of house, not enough room.'],
 ['p_frame','Framing','Posts and studs go up square and level, then the roof structure ties into the house.'],
 ['p_wrap','Roof and weather wrap','Decking on the rafters and a tight wrap on the walls before any finish goes on.'],
 ['p_inside','Windows, doors, wiring','Openings are set and electrical runs while the walls are still open.'],
 ['p_sided','Siding','Lap siding and trim so the new room looks like it was always there.'],
 ['p_light','Move in','Floors, paint and the chandelier. Dinner is served where the patio was.'],
];
ctx.root.innerHTML = `<style>
.m2{background:#0f1b2d;color:#fff}
.m2 .track{height:640vh;position:relative}
.m2 .view{position:sticky;top:0;height:100svh;overflow:hidden;background:linear-gradient(#5b9bdc,#cfe6fb 70%)}
.m2 .dusk{position:absolute;inset:0;background:linear-gradient(#0c1634,#46315c 60%,#e58a55);opacity:0}
.m2 .gl{position:absolute;inset:0;cursor:grab;touch-action:pan-y}.m2 .gl:active{cursor:grabbing}
.m2 nav.top{position:absolute;z-index:3;top:0;left:0;right:0;display:flex;justify-content:space-between;padding:calc(14px + var(--st)) 20px}
.m2 nav.top img{height:34px;width:auto;background:#fff;padding:5px 10px;border-radius:999px;box-sizing:content-box;height:24px}
.m2 nav.top .btn{min-height:40px}
.m2 .card{position:absolute;z-index:3;left:clamp(12px,3vw,48px);bottom:calc(84px + var(--sb));width:min(400px,calc(100% - 24px));background:#fff;color:#14213a;border-radius:24px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.3)}
.m2 .card .ph{position:relative;aspect-ratio:16/11}.m2 .card .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.m2 .card .ph span{position:absolute;left:12px;top:12px;background:var(--red);color:#fff;font:700 12px var(--head);padding:5px 12px;border-radius:999px}
.m2 .card .tx{padding:16px 20px 20px}.m2 .card h2{font-size:28px}.m2 .card p{font-size:15px;margin-top:6px}
.m2 .rail{position:absolute;z-index:3;right:clamp(10px,2vw,32px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:6px;align-items:flex-end}
.m2 .rail button{display:flex;align-items:center;gap:10px;color:#fff;font:700 13px var(--head);min-height:36px;padding:0 10px;border-radius:999px;background:rgba(12,22,42,.72)}@media(max-width:820px){.m2 .rail button{background:none;padding:0}}
.m2 .rail i{width:12px;height:12px;border-radius:4px;background:rgba(255,255,255,.55);transition:.3s}
.m2 .rail [aria-current=true] i{background:var(--red);width:34px}
.m2 h1{position:absolute;z-index:1;left:clamp(16px,3vw,48px);top:calc(72px + var(--st));font-size:clamp(34px,6.4vw,104px);font-weight:900;max-width:11ch;color:#fff;text-shadow:0 4px 30px rgba(10,30,70,.45);pointer-events:none}
.m2 .hint{position:absolute;z-index:2;right:20px;bottom:calc(80px + var(--sb));font:600 13px var(--head);text-shadow:0 1px 6px #000}
@media(max-width:820px){.m2 .rail span{display:none}.m2 .rail{top:34%}.m2 h1{font-size:34px;max-width:12ch}.m2 .hint{display:none}
 .m2 .card{display:grid;grid-template-columns:38% 1fr;bottom:calc(74px + var(--sb))}.m2 .card .ph{aspect-ratio:auto;min-height:150px}.m2 .card .tx{padding:12px 14px}.m2 .card h2{font-size:19px}.m2 .card p{font-size:13px}}
@media(min-width:821px) and (max-height:920px){.m2 h1{left:calc(clamp(12px,3vw,48px) + min(400px,100% - 24px) + 28px);top:calc(84px + var(--st));font-size:clamp(34px,7vh,64px);max-width:13ch}
 .m2 .card .ph{aspect-ratio:16/10}}
.m2 .film{padding:90px clamp(16px,5vw,72px);display:grid;grid-template-columns:1fr minmax(0,360px);gap:48px;align-items:center}
.m2 .film h2{font-size:clamp(40px,7vw,96px);font-weight:900}.m2 .film p{max-width:46ch;margin:18px 0 26px;font-size:18px;opacity:.85}
.m2 .film video{width:100%;border-radius:28px;aspect-ratio:9/16;object-fit:cover;box-shadow:0 40px 80px rgba(0,0,0,.45)}
@media(max-width:760px){.m2 .film{grid-template-columns:1fr}.m2 .film video{max-width:360px;margin:auto}}
.m2 .no-gl{background:url(assets/img/p_frame.webp) center/cover}
</style>
<div class="track"><div class="view"><div class="dusk"></div><div class="gl" aria-label="3D model of the porch addition. Drag to turn it."></div>
 <nav class="top"><img src="assets/img/logo.png" alt="JC Remodeling"><button class="btn" data-book="Porch or room addition">Plan my porch</button></nav>
 <h1>Watch a room grow out of a patio.</h1>
 <article class="card" aria-live="polite"><div class="ph">${STAGES.map(([k, n], i) => `<img src="${JC.img(k)}" alt="${n}" style="opacity:${i ? 0 : 1}">`).join('')}<span>From our job site</span></div><div class="tx"><h2></h2><p></p></div></article>
 <div class="rail">${STAGES.map(([, n]) => `<button><span>${n}</span><i></i></button>`).join('')}</div>
 <div class="hint">Scroll to build. Drag to look around.</div>
</div></div>
<section class="film"><div><h2>The real one, start to finish.</h2><p>Carpentry, roofing, electrical, flooring and finishes, handled by one crew. This is the addition behind the model above.</p><button class="btn" data-book="Porch or room addition" data-notes="Saw the porch-to-room project">Get my free estimate</button></div><video src="assets/vid/porch.mp4" poster="${JC.img('p_patio')}" controls playsinline preload="none"></video></section>
${JC.contact({ bg:'#D32F2F', accent:'#fff', onAccent:'#B71C1C', title:'What could your patio become?' })}`;
ctx.smooth();
let prog = 0, shown = -1;
const s = ctx.stage(ctx.$('.gl'), { fov: 38, z: 20, shadows: true });
const parts = [];           // each part appears between a..b of scroll progress
if (s) {
  const sc = s.scene, M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .8, ...o });
  const wood = M('#d7a86a'), dark = M('#2c2f35'), white = M('#eeece6'), trim = M('#ffffff'), roof = M('#33373f'), brick = M('#d8d3c9'), glass = M('#8fc4e8', { metalness: .6, roughness: .12 }), steel = M('#3a3f47');
  const world = new THREE.Group(); sc.add(world);
  const box = (w, h, d, mat, x, y, z, a, b, from = 'drop', rz = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.z = rz; m.castShadow = m.receiveShadow = true; world.add(m);
    if (a != null) parts.push({ m, a, b, y, x, z, from }); return m; };
  const hemi = new THREE.HemisphereLight('#e8f4ff', '#7a6a55', 1.7); sc.add(hemi);
  const sun = new THREE.DirectionalLight('#fff1d6', 2.4); sun.position.set(8, 14, 10); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); sc.add(sun);
  const ground = box(60, .2, 60, M('#7f9b5c'), 0, -.35, 0); ground.castShadow = false;
  box(8.6, .25, 7, M('#c7c2b8'), 0, -.12, .6);
  /* yard: fence and trees like the job site */
  const fence = M('#a47b52'), leaf = M('#3f6b3a', { flatShading: true }), bark = M('#6b4a34');
  for (let x = -18; x <= 18; x += .62) box(.52, 1.7 + Math.sin(x * 9) * .04, .1, fence, x, .6, -8.5);
  for (const [x, z, r] of [[-11, -7, 2.4], [10.5, -6.5, 2], [-13, 1, 1.6], [14, -2, 2.6], [-7, -10, 3]]) {
    box(.4, 2.6, .4, bark, x, 1, z);
    for (const [dx, dy, k] of [[0, 0, 1], [.9, -.4, .7], [-.8, -.2, .75], [.1, .9, .65]]) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r * k, 1), leaf); m.position.set(x + dx * r * .7, 3 + r * .5 + dy * r * .6, z); m.castShadow = true; world.add(m); }
  }
  /* existing house behind */
  box(16, 4.4, .4, brick, 0, 2.2, -3.2); box(16.8, .25, 3, roof, 0, 4.9, -4.2);
  box(2.6, 3, .08, glass, -1, 1.5, -2.96); for (const x of [-2.35, -1, .35]) box(.08, 3.05, .1, trim, x, 1.5, -2.94);
  box(1.5, 1.3, .08, glass, 6, 2.3, -2.96);
  /* patio furniture leaves when work starts */
  const chairs = new THREE.Group(); world.add(chairs);
  for (const x of [-1.6, 1.6]) { const c = new THREE.Group(); const seat = new THREE.Mesh(new RoundedBoxGeometry(1.1, .25, 1.1, 2, .06), M('#1c8a86')); seat.position.y = .55; const back = new THREE.Mesh(new RoundedBoxGeometry(1.1, 1.1, .22, 2, .06), seat.material); back.position.set(0, 1.1, -.5); c.add(seat, back); c.position.set(x, 0, .6); c.rotation.y = -x * .3; chairs.add(c); }
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2.8), steel); pole.position.set(0, 1.4, .6); const shade = new THREE.Mesh(new THREE.ConeGeometry(1.5, .6, 10), M('#D32F2F')); shade.position.set(0, 2.9, .6); chairs.add(pole, shade);
  parts.push({ chairs });
  /* floor frame and studs */
  const W = 6.6, D = 5, F = 2.4, zc = -3 + D / 2;
  box(W, .22, D, M('#ffffff', { map: ctx.tex('t_oak', 3, 2), roughness: .5 }), 0, .11, zc, .08, .13);
  let i = 0; const stud = (x, z, h = 3.2) => { const a = .13 + (i++) * .004; box(.14, h, .14, wood, x, .22 + h / 2, z, a, a + .05); };
  for (let x = -W / 2 + .07; x <= W / 2; x += .816) stud(x, F - .1);
  for (let z = -2.5; z < F - .2; z += .8) { stud(-W / 2 + .07, z); stud(W / 2 - .07, z); }
  box(W, .16, .2, wood, 0, 3.5, F - .1, .24, .27);
  for (const x of [-W / 2 + .07, W / 2 - .07]) box(.2, .16, D, wood, x, 3.5, zc, .25, .28);
  /* gable roof */
  const rise = 1.35, half = W / 2 + .35, len = Math.hypot(half, rise), ang = Math.atan2(rise, half);
  for (let k = 0; k < 7; k++) { const z = -2.9 + k * .83, a = .27 + k * .008;
    for (const d of [-1, 1]) box(len, .14, .1, wood, d * half / 2, 3.55 + rise / 2, z, a, a + .04, 'drop', -d * ang); }
  for (const d of [-1, 1]) { box(len, .1, D + .5, wood, d * half / 2, 3.68 + rise / 2, zc + .1, .35, .40, 'drop', -d * ang); box(len + .1, .08, D + .6, roof, d * half / 2, 3.78 + rise / 2, zc + .1, .40, .46, 'drop', -d * ang); }
  const gable = (mat, z, a, b) => { const sh = new THREE.Shape([new THREE.Vector2(-W / 2, 0), new THREE.Vector2(W / 2, 0), new THREE.Vector2(0, rise - .06)]); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), mat); m.position.set(0, 3.55, z); world.add(m); parts.push({ m, a, b, x: 0, y: 3.55, z, from: 'grow' }); };
  gable(dark, F - .04, .44, .48);
  /* wrapped walls with real openings: door in the middle, two windows */
  const front = (mat, z, a, t) => { box(.85, 3.3, t, mat, -2.875, 1.87, z, a, a + .05, 'grow'); box(.5, 3.3, t, mat, -.95, 1.87, z, a + .01, a + .06, 'grow'); box(.5, 3.3, t, mat, .95, 1.87, z, a + .02, a + .07, 'grow'); box(.85, 3.3, t, mat, 2.875, 1.87, z, a + .03, a + .08, 'grow');
    for (const x of [-1.825, 1.825]) { box(1.25, .9, t, mat, x, .67, z, a, a + .05, 'grow'); box(1.25, .6, t, mat, x, 3.22, z, a, a + .05, 'grow'); } box(1.4, .45, t, mat, 0, 3.3, z, a, a + .05, 'grow'); };
  front(dark, F - .02, .46, .08);
  for (const d of [-1, 1]) box(.08, 3.3, D, dark, d * (W / 2), 1.87, zc, .48, .54, 'grow');
  /* windows and door */
  for (const x of [-1.825, 1.825]) { box(1.25, 1.8, .06, glass, x, 2.02, F, .58, .63); for (const dy of [-.9, 0, .9]) box(1.35, .08, .1, trim, x, 2.02 + dy, F + .08, .60, .65); for (const dx of [-.64, .64]) box(.08, 1.88, .1, trim, x + dx, 2.02, F + .08, .60, .65); }
  box(1.4, 2.8, .1, trim, 0, 1.62, F, .62, .67); for (const x of [-.3, .3]) for (const y of [2, 2.6]) box(.45, .45, .05, glass, x, y, F + .08, .65, .68); box(.09, .09, .12, steel, .5, 1.4, F + .1, .66, .69);
  /* lap siding */
  for (let k = 0; k < 14; k++) { const y = .34 + k * .234, a = .69 + k * .006;
    const rows = y > 1.05 && y < 2.98 ? [[-2.9, .8], [-.95, .5], [.95, .5], [2.9, .8]] : y >= 2.98 ? [[0, W + .1]] : [[-2.18, 2.25], [2.18, 2.25]];
    rows.forEach(([x, w]) => box(w, .22, .06, white, x, y, F + .06, a, a + .03, 'side'));
    for (const d of [-1, 1]) box(.06, .22, D, white, d * (W / 2 + .07), y, zc, a, a + .03, 'side'); }
  gable(white, F + .1, .76, .8);
  for (const d of [-1, 1]) box(len + .15, .16, .08, trim, d * half / 2, 3.72 + rise / 2, F + .43, .76, .8, 'drop', -d * ang);
  /* warm light inside */
  const bulb = new THREE.PointLight('#ffc36b', 0, 14, 1.4); bulb.position.set(0, 2.8, zc); world.add(bulb);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(.5, .35, .35, 24), new THREE.MeshBasicMaterial({ color: '#ffd795' })); lamp.position.set(0, 3, 1.2); world.add(lamp); parts.push({ m: lamp, a: .86, b: .9, x: 0, y: 3, z: 1.2, from: 'grow' });
  const glow = M('#ffd58a', { emissive: '#ffab3d', emissiveIntensity: 0, roughness: .3 });
  world.children.filter(o => o.material === glass && o.position.z > 0).forEach(o => o.material = glow);
  let drag = 0, dragTo = 0, px = null;
  const el = ctx.$('.gl');
  ctx.on(el, 'pointerdown', e => px = e.clientX);
  ctx.on(window, 'pointermove', e => { if (px !== null) { dragTo += (e.clientX - px) * .006; px = e.clientX; } });
  ctx.on(window, 'pointerup', () => px = null); ctx.on(window, 'pointercancel', () => px = null);
  const ease = t => 1 - Math.pow(1 - t, 3), clamp = v => Math.max(0, Math.min(1, v));
  let smooth = 0;
  s.frame = () => {
    smooth += (prog - smooth) * (ctx.reduced ? 1 : .12); drag += (dragTo - drag) * .12;
    for (const q of parts) {
      if (q.chairs) { const t = clamp((smooth - .03) / .07); q.chairs.scale.setScalar(Math.max(.001, 1 - t)); q.chairs.position.y = t * 2; continue; }
      const t = ease(clamp((smooth - q.a) / (q.b - q.a))); q.m.visible = t > 0;
      if (q.from === 'drop') q.m.position.y = q.y + (1 - t) * 4;
      else if (q.from === 'side') q.m.position.x = q.x + (1 - t) * (q.x < 0 ? -3 : 3);
      else q.m.scale.y = Math.max(.001, t);
    }
    const night = clamp((smooth - .84) / .12);
    bulb.intensity = night * 40; glow.emissiveIntensity = night * 1.1; sun.intensity = 2.4 - night * 1.7; hemi.intensity = 1.7 - night * .9;
    ctx.$('.dusk').style.opacity = night;
    const narrow = s.camera.aspect < 1, r = narrow ? 30 : 19, a = .62 - smooth * 1.05 + drag;
    s.camera.position.set(Math.sin(a) * r, 7.5 - smooth * 2.5, Math.cos(a) * r);
    s.camera.lookAt(narrow ? 0 : -1.2, narrow ? .6 : 2, 0);
  };
}
const photos = ctx.$$('.card .ph img'), rail = ctx.$$('.rail button');
function show(i) { if (i === shown) return; shown = i; photos.forEach((p, k) => gsap.to(p, { opacity: k === i ? 1 : 0, duration: .5, overwrite: true })); ctx.$('.card h2').textContent = STAGES[i][1]; ctx.$('.card p').textContent = STAGES[i][2]; rail.forEach((b, k) => b.setAttribute('aria-current', k === i)); }
show(0);
const AT = [0, .2, .4, .62, .78, .93];
const trigger = ScrollTrigger.create({ trigger: ctx.$('.track'), start: 'top top', end: 'bottom bottom', onUpdate: st => { prog = st.progress; show(prog < .1 ? 0 : prog < .33 ? 1 : prog < .56 ? 2 : prog < .69 ? 3 : prog < .84 ? 4 : 5); ctx.$('.m2 h1, h1').style.opacity = Math.max(0, 1 - prog * 14); } });
rail.forEach((b, i) => ctx.on(b, 'click', () => { const y = trigger.start + (trigger.end - trigger.start) * AT[i]; ctx.lenis ? ctx.lenis.scrollTo(y, { duration: 1.6 }) : scrollTo(0, y); }));
}});
