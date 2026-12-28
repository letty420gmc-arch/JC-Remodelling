/* 4. Walk through: a 3D hallway where every doorway is a finished job. */
JC.mock(4, { title:'Walk the House', blurb:'Scroll to walk a 3D hallway hung with real projects.', color:'#3b2a20', cover:'sunroom', mount(ctx) {
const ROOMS = [
 ['blue2','The blue shower','Glazed tile, brass rail, built-in bench.','Bathroom'],
 ['kit3','The kitchen','Marble tile backsplash and granite counters.','Kitchen'],
 ['dark2','The floors','Dark plank through the whole house.','Flooring'],
 ['fire','The fireplace wall','Stacked stone between custom built-ins.','Carpentry'],
 ['vanity1','The vanity','Backlit mirror, sconces and statement wallpaper.','Bathroom'],
 ['closet','The closet','Reconfigured into a true walk-in.','Carpentry'],
 ['p_room','The new room','Our newest service, porch and room additions.','Porch or room addition'],
];
const GAP = 9, END = ROOMS.length * GAP;
ctx.root.innerHTML = `<style>
.m4{background:#122b28;color:#fff}
.m4 .track{height:${(ROOMS.length + 1) * 95}vh}
.m4 .view{position:sticky;top:0;height:100svh;overflow:hidden}
.m4 .gl{position:absolute;inset:0}
.m4 nav.top{position:absolute;z-index:3;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:calc(14px + var(--st)) 20px}
.m4 nav.top img{width:auto;height:34px}.m4 nav.top .btn{min-height:40px}
.m4 .intro{position:absolute;z-index:2;inset:0;display:grid;place-content:center;text-align:center;padding:20px;pointer-events:none;background:radial-gradient(closest-side,rgba(30,18,10,.72),transparent)}
.m4 .intro h1{font-size:clamp(46px,10vw,150px);font-weight:900}.m4 .intro p{font-size:18px;margin-top:12px}
.m4 .label{position:absolute;z-index:3;left:50%;translate:-50% 0;bottom:calc(78px + var(--sb));width:min(520px,calc(100% - 24px));background:rgba(255,255,255,.96);color:#122b28;border-radius:22px;padding:16px 20px;display:flex;align-items:center;gap:16px;opacity:0}
.m4 .label h2{font-size:clamp(20px,3vw,28px)}.m4 .label p{font-size:14px}.m4 .label .btn{margin-left:auto;flex:none;min-height:44px}
.m4 .prog{position:absolute;z-index:3;left:0;top:0;height:4px;background:var(--red);width:0}
.m4 .fallback{display:none}.m4 .no-gl{background:url(assets/img/sunroom.webp) center/cover}
</style>
<div class="track"><div class="view"><div class="gl" aria-label="3D hallway of finished projects"></div><div class="prog"></div>
<nav class="top"><img src="assets/img/logo-white.png" alt="JC Remodeling"><button class="btn" data-book>Free estimate</button></nav>
<div class="intro"><h1>Come on in.</h1><p>Scroll to walk through our work.</p></div>
<div class="label" aria-live="polite"><div><h2></h2><p></p></div><button class="btn">Quote it</button></div></div></div>
${JC.contact({ bg:'#122b28', title:'Now picture your own hallway.' })}`;
ctx.smooth();
let prog = 0, cur = -1;
const s = ctx.stage(ctx.$('.gl'), { fov: 62 });
if (s) {
  const sc = s.scene; sc.background = new THREE.Color('#122b28'); sc.fog = new THREE.Fog('#122b28', 14, 36);
  sc.add(new THREE.HemisphereLight('#fff6e8', '#6b4a33', 2.1));
  const L = END + 30, wall = new THREE.MeshStandardMaterial({ color: '#1f4a45', roughness: .9 }), trim = new THREE.MeshStandardMaterial({ color: '#fdfaf4' }), red = new THREE.MeshStandardMaterial({ color: '#b5261f', roughness: .6 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, L), new THREE.MeshStandardMaterial({ map: ctx.tex('t_oak', 4, L / 2.5), roughness: .45 })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, -2.6, -L / 2 + 12); sc.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(10, L), new THREE.MeshStandardMaterial({ color: '#f7f2e9' })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 3.4, -L / 2 + 12); sc.add(ceil);
  for (const d of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(L, 6), wall); w.rotation.y = -d * Math.PI / 2; w.position.set(d * 5, .4, -L / 2 + 12); sc.add(w);
    const base = new THREE.Mesh(new THREE.BoxGeometry(.12, .4, L), trim); base.position.set(d * 4.94, -2.4, -L / 2 + 12); sc.add(base); }
  const clickable = [];
  const runner = new THREE.Mesh(new THREE.PlaneGeometry(2.6, L), red); runner.rotation.x = -Math.PI / 2; runner.position.set(0, -2.58, -L / 2 + 12); sc.add(runner);
  for (const d of [-1, 1]) { const rail = new THREE.Mesh(new THREE.BoxGeometry(.1, .14, L), trim); rail.position.set(d * 4.95, -.9, -L / 2 + 12); sc.add(rail); }
  ROOMS.forEach(([key], i) => {
    const d = i % 2 ? 1 : -1, z = -(i + 1) * GAP, last = i === ROOMS.length - 1;
    const g = new THREE.Group();
    const w = last ? 6.8 : 3.9, h = last ? 5 : 5;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + .3, h + .3, .12), last ? red : trim);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ toneMapped: false, fog: true }));
    new THREE.TextureLoader().load(JC.img(key), t => { t.colorSpace = THREE.SRGBColorSpace; const ia = t.image.width / t.image.height, a = w / h; ia > a ? (t.repeat.x = a / ia, t.offset.x = (1 - a / ia) / 2) : (t.repeat.y = ia / a, t.offset.y = (1 - ia / a) / 2); pic.material.map = t; pic.material.needsUpdate = true; });
    pic.position.z = .07; g.add(frame, pic); pic.userData.i = i; clickable.push(pic);
    if (last) g.position.set(0, .3, z - 4); else { g.position.set(d * 3.05, .15, z); g.rotation.y = -d * .55; }
    sc.add(g);
    const lamp = new THREE.PointLight('#ffd9a8', 14, 11); lamp.position.set(d * 1.5, 3, z + 2); sc.add(lamp);
    if (!last) { const zz = z - GAP / 2; for (const dx of [-4.75, 4.75]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.5, 6, .5), trim); p.position.set(dx, .4, zz); sc.add(p); } const beam = new THREE.Mesh(new THREE.BoxGeometry(10, .45, .5), trim); beam.position.set(0, 3.2, zz); sc.add(beam); }
  });
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2(); let mx = 0;
  ctx.on(ctx.$('.gl'), 'click', e => { const r = e.currentTarget.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(pt, s.camera); const hit = ray.intersectObjects(clickable)[0]; if (hit) { const room = ROOMS[hit.object.userData.i]; JC.book({ service: room[3], notes: `Like ${room[1].toLowerCase()} on your site` }); } });
  ctx.on(window, 'pointermove', e => mx = e.clientX / innerWidth - .5);
  s.frame = (t) => {
    const narrow = s.camera.aspect < .8; s.camera.fov = narrow ? 82 : 62; s.camera.updateProjectionMatrix();
    const z = 4 - prog * (END - 1.2);
    const i = Math.round((-z + (narrow ? 8.2 : 6.5)) / GAP) - 1, on = i >= 0 && i < ROOMS.length;
    const look = on && i < ROOMS.length - 1 ? (i % 2 ? 1 : -1) : 0;
    s.camera.position.set(mx * .5 - look * (narrow ? .2 : .5), .2 + (ctx.reduced ? 0 : Math.sin(z * 1.4) * .05), z);
    s.camera.rotation.y += (-look * (narrow ? .3 : .18) - mx * .15 - s.camera.rotation.y) * .07;
  };
}
ScrollTrigger.create({ trigger: ctx.$('.track'), start: 'top top', end: 'bottom bottom', onUpdate: st => {
  prog = st.progress; ctx.$('.prog').style.width = prog * 100 + '%';
  ctx.$('.intro').style.opacity = Math.max(0, 1 - prog * 16);
  const i = Math.min(ROOMS.length - 1, Math.floor(prog * ROOMS.length)), show = prog > .04;
  gsap.to(ctx.$('.label'), { opacity: show ? 1 : 0, duration: .3, overwrite: true }); ctx.$('.label').style.pointerEvents = show ? 'auto' : 'none';
  if (i !== cur) { cur = i; ctx.$('.label h2').textContent = ROOMS[i][1]; ctx.$('.label p').textContent = ROOMS[i][2]; }
} });
ctx.on(ctx.$('.label .btn'), 'click', () => { const r = ROOMS[Math.max(0, cur)]; JC.book({ service: r[3], notes: `Like ${r[1].toLowerCase()} on your site` }); });
ctx.$('.label').style.pointerEvents = 'none';
}});
