/* 6. Shower studio: design a walk-in in 3D with the finishes JC has installed, then send it. */
JC.mock(6, { title:'Shower Studio', blurb:'Design your walk-in shower in 3D and send it to us.', color:'#24554f', cover:'marble2', mount(ctx) {
const OPT = {
 wall: [['t_blue','Glazed blue','blue2'],['t_marble','Marble look','marble2'],['t_subway','White subway','subway'],['t_navy','Navy brick','tub']],
 floor: [['#cfcac0','Light mosaic'],['#55585c','Slate mosaic'],['t_oak','Wood look']],
 metal: [['#d8a443','Brass'],['#1c1d20','Matte black'],['#dfe3e8','Chrome']],
};
const pick = { wall: 0, floor: 0, metal: 0, bench: 0 };
ctx.root.innerHTML = `<style>
.m6{background:#eef1f0}
.m6 .studio{height:100svh;min-height:640px;display:grid;grid-template-columns:minmax(0,1fr) 400px}
.m6 .view{position:relative;background:radial-gradient(90% 80% at 50% 40%,#3b7a72,#12302c);overflow:hidden}
.m6 .gl{position:absolute;inset:0;cursor:grab;touch-action:pan-y}
.m6 .view img.logo{position:absolute;left:18px;top:calc(16px + var(--st));height:32px;width:auto}
.m6 .view .hint{position:absolute;left:0;right:0;bottom:12px;text-align:center;color:#fff;font-size:13px;opacity:.8;pointer-events:none}
.m6 .side{overflow:auto;padding:calc(26px + var(--st)) 26px calc(90px + var(--sb));background:#fff}
.m6 h1{font-size:clamp(30px,3.4vw,46px);font-weight:900}
.m6 h4{margin:20px 0 10px;font-size:14px}
.m6 .sw{display:flex;gap:10px;flex-wrap:wrap}
.m6 .sw button{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;width:76px}
.m6 .sw i{width:58px;height:58px;border-radius:16px;background-size:cover;box-shadow:0 0 0 1px #ccd;transition:.25s}
.m6 .sw [aria-pressed=true] i{box-shadow:0 0 0 3px #fff,0 0 0 6px var(--red);transform:scale(1.04)}
.m6 .sw [aria-pressed=true]{font-weight:700}
.m6 .real{margin-top:24px;display:flex;gap:14px;align-items:center;background:#f3f5f5;border-radius:18px;padding:10px}
.m6 .real img{width:96px;height:120px;object-fit:cover;border-radius:12px;flex:none}.m6 .real p{font-size:14px}
.m6 .send{width:100%;margin-top:18px}
@media(max-width:860px){.m6 .studio{height:auto;grid-template-columns:1fr}.m6 .view{height:58svh;position:sticky;top:0;z-index:2}.m6 .side{overflow:visible;padding:20px 16px 40px;border-radius:24px 24px 0 0}
 .m6 .sw{flex-wrap:nowrap;overflow-x:auto;padding:8px;margin:-8px}.m6 .sw button{flex:none}}
.m6 .strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:4px}.m6 .strip img{width:100%;aspect-ratio:3/4;object-fit:cover}
</style>
<section class="studio"><div class="view"><div class="gl" aria-label="3D shower preview. Drag to turn."></div><img class="logo" src="assets/img/logo-white.png" alt="JC Remodeling"><p class="hint">Drag to turn the shower</p></div>
<div class="side"><h1>Design your walk-in.</h1>${[['wall','Wall tile'],['floor','Floor'],['metal','Fixtures']].map(([g, n]) => `<h4 id="h-${g}">${n}</h4><div class="sw" data-g="${g}" role="group" aria-labelledby="h-${g}">${OPT[g].map(([v, l], i) => `<button aria-pressed="${!i}"><i style="${v[0] === '#' ? (g === 'floor' ? `background:radial-gradient(circle,${v} 58%,#fff 62%) 0 0/12px 12px` : `background:linear-gradient(135deg,${v},#fff 50%,${v} 75%)`) : `background-image:url(assets/tex/${v}.webp)`}"></i>${l}</button>`).join('')}</div>`).join('')}
<h4 id="h-bench">Built-in bench</h4><div class="sw chips" data-g="bench" role="group" aria-labelledby="h-bench"><button class="chip" aria-pressed="true">Yes</button><button class="chip" aria-pressed="false">No</button></div>
<div class="real"><img alt="A shower JC Remodeling built with this tile" src="${JC.img('blue2')}"><p>One we built with this tile. Yours gets measured and drawn at the free visit.</p></div>
<button class="btn send">Send my design on WhatsApp</button></div></section>
<div class="strip">${['blue1','marble1','subway','tub'].map(k => `<img src="${JC.img(k)}" alt="Bathroom by JC Remodeling" loading="lazy">`).join('')}</div>
${JC.contact({ bg:'#12302c', title:'Love it in 3D? Get it in tile.' })}`;
const s = ctx.stage(ctx.$('.gl'), { fov: 36, z: 15, shadows: true });
let apply = () => {};
if (s) {
  const room = new THREE.Group(); s.scene.add(room);
  s.scene.add(new THREE.HemisphereLight('#ffffff', '#7d8a86', 1.9));
  const d = new THREE.DirectionalLight('#fff2dc', 1.8); d.position.set(5, 9, 8); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); d.shadow.bias = -.0004; d.shadow.normalBias = .04; s.scene.add(d);
  const wallM = new THREE.MeshStandardMaterial({ roughness: .22 }), sideM = wallM.clone(), floorM = new THREE.MeshStandardMaterial({ roughness: .6 }), metal = new THREE.MeshStandardMaterial({ metalness: .8, roughness: .25 }), white = new THREE.MeshStandardMaterial({ color: '#f7f6f2', roughness: .35 }), dark = new THREE.MeshStandardMaterial({ color: '#4b4d50' });
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = m.receiveShadow = true; room.add(m); return m; };
  const B = (w, h, dd, mat, x, y, z) => add(new THREE.BoxGeometry(w, h, dd), mat, x, y, z);
  const Cy = (r, l, mat, x, y, z, rx, ry, rz) => add(new THREE.CylinderGeometry(r, r, l, 24), mat, x, y, z, rx, ry, rz);
  B(6, 6.4, .2, wallM, 0, 0, -2.1); B(.2, 6.4, 4.2, sideM, -3, 0, 0); B(.2, 6.4, 4.2, sideM, 3, 0, 0);
  B(6.3, .3, 4.5, floorM, 0, -3.3, .05); B(6.2, .3, .25, white, 0, -3.1, 2.2);
  B(1.8, 1.1, .06, dark, -1, .2, -1.98); B(1.9, .08, .2, metal, -1, -.38, -1.92);
  for (const [x, c] of [[-1.5, '#e8ded0'], [-1.1, '#2f5d53'], [-.55, '#c98a5b']]) Cy(.13, .55, new THREE.MeshStandardMaterial({ color: c }), x, -.05, -1.86);
  const bench = add(new RoundedBoxGeometry(1.5, 1.1, 4, 3, .06), sideM, 2.15, -2.6, 0); const seat = B(1.56, .1, 4, white, 2.14, -2.0, 0);
  Cy(.07, 1.6, metal, 1, 2.5, -1.2, Math.PI / 2); Cy(.62, .1, metal, 1, 2.4, -.5);
  Cy(.06, 2.6, metal, -2.55, 0, -1.6); Cy(.11, .4, metal, -2.5, 1.35, -1.45, .9); Cy(.22, .08, metal, 1, -.3, -1.96, Math.PI / 2); B(.5, .09, .09, metal, 1.2, -.3, -1.88);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.3, 5.4, .05), new THREE.MeshStandardMaterial({ color: '#cfeeea', transparent: true, opacity: .16, roughness: .05, depthWrite: false })); glass.position.set(-1.8, -.35, 2.15); room.add(glass);
  B(6.1, .1, .1, metal, 0, 2.45, 2.15); B(.08, 1, .08, metal, -.8, -.3, 2.24);
  const drops = 220, pos = new Float32Array(drops * 6);
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: '#e6fbff', transparent: true, opacity: .55 })); room.add(rain);
  const seeds = Array.from({ length: drops }, () => [Math.sqrt(Math.random()) * .58, Math.random() * 6.28, Math.random()]);
  let yaw = -.28, yawTo = -.28, px = null, touched = false;
  const el = ctx.$('.gl');
  ctx.on(el, 'pointerdown', e => { px = e.clientX; touched = true; });
  ctx.on(window, 'pointermove', e => { if (px !== null) { yawTo = Math.max(-.85, Math.min(.85, yawTo + (e.clientX - px) * .008)); px = e.clientX; } });
  ctx.on(window, 'pointerup', () => px = null); ctx.on(window, 'pointercancel', () => px = null);
  s.frame = t => {
    if (!touched && !ctx.reduced) yawTo = Math.sin(t * .35) * .34;
    yaw += (yawTo - yaw) * .08; room.rotation.y = yaw;
    s.camera.position.set(0, 2.2, s.camera.aspect < 1 ? 14 / Math.max(.62, s.camera.aspect) : 15.5); s.camera.lookAt(0, -.15, 0);
    seeds.forEach(([r, a, ph], i) => { const y = 2.3 - ((ph + t * 1.5) % 1) * 5.3, x = 1 + Math.cos(a) * r, z = -.5 + Math.sin(a) * r; pos.set([x, y, z, x, y - .16, z], i * 6); });
    rg.attributes.position.needsUpdate = true; rain.visible = !ctx.reduced;
  };
  const cache = {}, tx = (n, x, y) => cache[n + x] ||= n === 't_oak' ? ctx.tex(n, x, y) : tile(n, x, y);
  const tile = (n, rx, ry) => {
    const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = cv.height = 512;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const [w, hh, base, grout, vary, brick] = { t_blue: [64, 170.67, [58, 98, 134], '#c9d3da', 26, false], t_marble: [256, 512, [236, 234, 230], '#bdb9b2', 4, false], t_subway: [128, 64, [240, 240, 236], '#8d8d8a', 6, true], t_navy: [170.67, 51.2, [30, 44, 68], '#aab0ba', 9, true] }[n];
    g.fillStyle = grout; g.fillRect(0, 0, 512, 512);
    for (let r = 0; r * hh < 511; r++) for (let c = -1; c * w < 512; c++) {
      const x = c * w + (brick && r % 2 ? w / 2 : 0), y = r * hh, v = (rnd() - .5) * vary;
      const wrapped = x < 0 ? x + 512 : x; let shade = v; if (brick && r % 2) { seed = 1 + ((r * 97 + Math.round(wrapped)) * 7919) % 2147483000; shade = (rnd() - .5) * vary; }
      const fill = g.createLinearGradient(x, y, x + w, y + hh);
      fill.addColorStop(0, `rgb(${base.map(k => k + shade + vary * .5)})`); fill.addColorStop(1, `rgb(${base.map(k => k + shade - vary * .5)})`);
      g.fillStyle = fill; g.fillRect(x + 2, y + 2, w - 4, hh - 4);
    }
    if (n === 't_marble') { g.lineCap = 'round'; for (let k = 0; k < 7; k++) { let x = rnd() * 512, y = rnd() * 200; g.strokeStyle = `rgba(110,112,120,${.18 + rnd() * .35})`; g.lineWidth = .6 + rnd() * 2.6; g.beginPath(); g.moveTo(x, y); for (let q = 0; q < 8; q++) { x += rnd() * 60 - 14; y += rnd() * 70; g.lineTo(x, y); } g.stroke(); } }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
  };
  const mosaic = c => { const k = 'm' + c; if (!cache[k]) { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#eceae4'; g.fillRect(0, 0, 128, 128); g.fillStyle = c; for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { g.beginPath(); g.arc(x * 21.3 + (y % 2 ? 16 : 6), y * 21.3 + 10, 9.6, 0, 6.3); g.fill(); }
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 3); cache[k] = t; } return cache[k]; };
  apply = () => {
    const w = OPT.wall[pick.wall][0], f = OPT.floor[pick.floor][0];
    wallM.map = tx(w, 2, 2); sideM.map = tx(w, 1.3, 2); floorM.map = f[0] === '#' ? mosaic(f) : tx(f, 2, 1.5);
    metal.color.set(OPT.metal[pick.metal][0]); metal.roughness = pick.metal === 1 ? .55 : .2; metal.metalness = pick.metal === 1 ? .35 : .75;
    wallM.needsUpdate = sideM.needsUpdate = floorM.needsUpdate = true; bench.visible = seat.visible = pick.bench === 0;
    gsap.fromTo(room.scale, { x: .94, y: .94, z: .94 }, { x: 1, y: 1, z: 1, duration: .7, ease: 'elastic.out(1,.5)' });
  };
  apply();
}
ctx.$$('[data-g]').forEach(g => ctx.on(g, 'click', e => {
  const b = e.target.closest('button'); if (!b) return; const k = g.dataset.g; pick[k] = [...g.children].indexOf(b);
  [...g.children].forEach(x => x.setAttribute('aria-pressed', x === b)); apply();
  if (k === 'wall') gsap.fromTo(ctx.$('.real img'), { opacity: 0, rotate: -6 }, { opacity: 1, rotate: 0, duration: .6, onStart: () => ctx.$('.real img').src = JC.img(OPT.wall[pick.wall][2]) });
}));
ctx.on(ctx.$('.send'), 'click', () => JC.book({ service: 'Bathroom', notes: `My shower design: ${OPT.wall[pick.wall][1]} walls, ${OPT.floor[pick.floor][1].toLowerCase()} floor, ${OPT.metal[pick.metal][1].toLowerCase()} fixtures, ${pick.bench ? 'no bench' : 'with bench'}.` }));
gsap.from('.side > *', { x: 40, opacity: 0, stagger: .05, duration: .6 });
}});
