/* Build rig: a 3D job that assembles as you scroll. Each mockup supplies the scene, the camera path, the words and its own look. */
(() => {
'use strict';
const clamp = v => Math.max(0, Math.min(1, v));
const ease = t => 1 - Math.pow(1 - t, 3);
const soft = t => t * t * (3 - 2 * t);
const OFF = { drop: [0, 4, 0], rise: [0, -3, 0], left: [-4, 0, 0], right: [4, 0, 0], front: [0, 0, 4], back: [0, 0, -4] };

function api(ctx, sc) {
  const world = new THREE.Group(); sc.add(world);
  const parts = [], geo = new Map();
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - .5;
  const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .75, ...o });
  /* o.in [a,b]: arrives. o.out [a,b]: leaves. */
  function part(obj, o = {}) {
    if (!o.in && !o.out) return obj;
    const fly = o.from === 'fly';
    parts.push({ obj, in: o.in, out: o.out, from: o.from || 'drop', p: obj.position.clone(), r: obj.rotation.clone(), s: obj.scale.clone(),
      off: Array.isArray(o.from) ? o.from : fly ? [rnd() * 9, 3 + rnd() * 5, rnd() * 9] : OFF[o.from || 'drop'] || [0, 0, 0],
      spin: fly ? [rnd() * 4, rnd() * 4, rnd() * 4] : null,
      to: o.to || [0, 5, 0], toSpin: o.to ? [rnd() * 2, rnd() * 2, rnd() * 2] : null });
    return obj;
  }
  function mesh(g, mat, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(g, mat); m.position.set(x, y, z);
    if (o.rot) m.rotation.set(...o.rot);
    m.castShadow = o.cast !== false; m.receiveShadow = true; (o.parent || world).add(m);
    return part(m, o);
  }
  const cached = (k, f) => geo.get(k) || (geo.set(k, f()), geo.get(k));
  const box = (w, h, d, mat, x, y, z, o) => mesh(cached(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d)), mat, x, y, z, o);
  const round = (w, h, d, rad, mat, x, y, z, o) => mesh(cached(`r${w},${h},${d},${rad}`, () => new RoundedBoxGeometry(w, h, d, 3, rad)), mat, x, y, z, o);
  const cyl = (rt, rb, h, mat, x, y, z, o) => mesh(cached(`c${rt},${rb},${h}`, () => new THREE.CylinderGeometry(rt, rb, h, 24)), mat, x, y, z, o);
  function group(x = 0, y = 0, z = 0, o = {}) { const g = new THREE.Group(); g.position.set(x, y, z); (o.parent || world).add(g); return part(g, o); }
  function update(p) {
    for (const q of parts) {
      const t = q.in ? clamp((p - q.in[0]) / (q.in[1] - q.in[0])) : 1;
      const u = q.out ? clamp((p - q.out[0]) / (q.out[1] - q.out[0])) : 0;
      const e = ease(t), v = soft(u), m = q.obj, k = 1 - e;
      m.visible = t > 0 && u < 1;
      if (!m.visible) continue;
      m.position.set(q.p.x + q.off[0] * k + q.to[0] * v, q.p.y + q.off[1] * k + q.to[1] * v, q.p.z + q.off[2] * k + q.to[2] * v);
      if (q.spin || q.toSpin) m.rotation.set(q.r.x + (q.spin ? q.spin[0] * k : 0) + (q.toSpin ? q.toSpin[0] * v : 0), q.r.y + (q.spin ? q.spin[1] * k : 0) + (q.toSpin ? q.toSpin[1] * v : 0), q.r.z + (q.spin ? q.spin[2] * k : 0) + (q.toSpin ? q.toSpin[2] * v : 0));
      let sx = q.s.x, sy = q.s.y, sz = q.s.z;
      if (q.from === 'pop') { const b = t < 1 ? e * (1 + Math.sin(t * Math.PI) * .18) : 1; sx *= b; sy *= b; sz *= b; }
      else if (q.from === 'growY') sy *= e; else if (q.from === 'growX') sx *= e; else if (q.from === 'growZ') sz *= e;
      const gone = 1 - v; m.scale.set(Math.max(.001, sx * gone), Math.max(.001, sy * gone), Math.max(.001, sz * gone));
    }
  }
  return { ctx, sc, world, M, part, mesh, box, round, cyl, group, update, tex: (n, x, y) => ctx.tex(n, x, y), rnd };
}

/* cfg: { css, over, stages:[[at,name,text,photo]], cams:[[p,[pos],[look]]], build(api), tools, after, contact, screens, shift, manual, onFrame, labels } */
JC.build = (ctx, cfg) => {
  const manual = !!cfg.manual;
  /* a website job page can show its own photos on the build */
  const own = ctx.photos, words = ctx.words;
  const S = cfg.stages.map((s, i) => [s[0], words?.[i]?.[0] || s[1], words?.[i]?.[1] || s[2], own ? own[Math.floor(i * own.length / cfg.stages.length)] : s[3]]);
  ctx.root.innerHTML = `<style>
.rg .track{height:${manual ? 100 : cfg.screens || 620}svh;position:relative}
.rg .view{position:sticky;top:0;height:100svh;min-height:520px;overflow:hidden}
.rg .gl{position:absolute;inset:0;touch-action:pan-y;cursor:grab}.rg .gl:active{cursor:grabbing}
.rg nav.top{position:absolute;z-index:4;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:calc(14px + var(--st)) clamp(14px,3vw,40px)}
.rg nav.top img{height:36px;width:auto}
.rg nav.top .btn{min-height:42px}
.rg .ttl{position:absolute;z-index:2;pointer-events:none;font:900 clamp(36px,min(6vw,10vh),96px)/.98 var(--head);letter-spacing:-.03em;left:clamp(16px,4vw,56px);top:calc(80px + var(--st));max-width:11ch;text-wrap:balance}
.rg .stage{position:absolute;z-index:3;left:clamp(12px,4vw,56px);bottom:calc(84px + var(--sb));width:min(370px,calc(100% - 24px))}
.rg .stage h2{font-size:clamp(22px,2.4vw,32px)}.rg .stage p{margin-top:6px;font-size:15px}
.rg .shot{position:relative;width:100%;aspect-ratio:16/10;border-radius:16px;overflow:hidden;margin-bottom:12px}
.rg .shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.rg .shot span{position:absolute;left:10px;bottom:10px;font:700 12px var(--head);padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.68);color:#fff}
.rg .rail{position:absolute;z-index:3;right:clamp(10px,2vw,32px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.rg .rail button{display:flex;align-items:center;gap:10px;font:700 13px var(--head);min-height:36px;padding:0 12px;border-radius:999px;background:rgba(10,14,22,.66);color:#fff}
.rg .rail i{width:10px;height:10px;border-radius:3px;background:rgba(255,255,255,.45);transition:.3s}
.rg .rail [aria-current=true] i{width:28px;background:var(--hot,var(--red))}
.rg .tools{position:absolute;z-index:4;right:clamp(12px,2vw,32px);bottom:calc(80px + var(--sb));display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;max-width:min(440px,calc(100% - 24px))}
.rg .sw{width:44px;height:44px;border-radius:50%;background-size:cover;box-shadow:0 0 0 2px #fff,0 6px 18px rgba(0,0,0,.3)}
.rg .sw[aria-pressed=true]{box-shadow:0 0 0 3px #fff,0 0 0 6px var(--hot,var(--red))}
.rg .lbl{position:absolute;z-index:2;left:0;top:0;pointer-events:none;font:700 13px var(--head);background:#111827;color:#fff;padding:6px 12px;border-radius:999px;white-space:nowrap;opacity:0;transition:opacity .3s}
.rg .after{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:14px;padding:clamp(48px,7vw,100px) clamp(16px,5vw,72px)}
.rg .after h2{grid-column:1/-1;font-size:clamp(34px,6vw,84px);font-weight:900;max-width:16ch}
.rg .after figure{border-radius:22px;overflow:hidden;aspect-ratio:3/4}.rg .after img{width:100%;height:100%;object-fit:cover;transition:transform .8s}.rg .after figure:hover img{transform:scale(1.06)}
.rg .after p{grid-column:1/-1;font-size:18px;max-width:52ch}.rg .after .btn{justify-self:start;grid-column:1/-1}
@media(max-width:820px){
 .rg .ttl{font-size:clamp(30px,9vw,54px);top:calc(72px + var(--st));max-width:13ch}
 .rg .rail{top:auto;transform:none;right:12px;left:12px;bottom:calc(68px + var(--sb));flex-direction:row;justify-content:center;gap:2px}
 .rg .rail button{background:none;padding:0 4px;min-height:24px}.rg .rail span{display:none}.rg .rail i{background:rgba(127,127,127,.6)}
 .rg .stage{bottom:calc(96px + var(--sb));left:12px;right:12px;margin:0 auto;width:auto;max-width:600px;display:grid;grid-template-columns:min(34%,150px) 1fr;column-gap:12px;align-items:center}
 .rg .stage .shot{margin:0;aspect-ratio:1;grid-row:span 2}.rg .stage .shot span{display:none}
 .rg .stage h2{font-size:18px;align-self:end}.rg .stage p{font-size:13px;align-self:start;margin-top:2px}
 .rg .tools{bottom:auto;top:calc(172px + var(--st));right:10px;flex-direction:column;align-items:flex-end}
 .rg .sw{width:34px;height:34px}
}
@media(min-width:821px) and (max-height:720px){.rg .shot{aspect-ratio:21/9}.rg .ttl{font-size:clamp(34px,8vh,60px)}}
${cfg.css || ''}
</style>
<div class="track"><div class="view"><div class="sky" style="position:absolute;inset:0"></div><div class="gl" role="img" aria-label="${JC.esc(cfg.alt)}"></div>
 <nav class="top"><img src="assets/img/${cfg.darkLogo ? 'logo.png' : 'logo-white.png'}" alt="JC Remodeling"><button class="btn" data-book="${cfg.service}">${cfg.cta || 'Free estimate'}</button></nav>
 ${cfg.title ? `<h1 class="ttl">${cfg.title}</h1>` : ''}${cfg.over || ''}
 <article class="stage" aria-live="polite"><div class="shot">${S.map(([, n, , k], i) => `<img src="${JC.img(k)}" alt="Photo from JC Remodeling work" style="opacity:${i ? 0 : 1}">`).join('')}<span>${own ? 'From this job' : 'From our work'}</span></div><h2></h2><p></p></article>
 ${manual ? '' : `<div class="rail">${S.map(([, n]) => `<button aria-label="${JC.esc(n)}"><span>${n}</span><i></i></button>`).join('')}</div>`}
 ${cfg.tools ? `<div class="tools">${cfg.tools}</div>` : ''}
</div></div>
${cfg.after || ''}${cfg.contact}`;
  ctx.root.classList.add('rg');
  ctx.smooth();
  const state = { p: 0, smooth: 0, drag: 0, dragTo: 0, i: -1, look: new THREE.Vector3() };
  const photos = ctx.$$('.stage .shot img'), rail = ctx.$$('.rail button'), ttl = ctx.$('.ttl');
  function show(i) {
    if (i === state.i) return; state.i = i;
    photos.forEach((e, k) => gsap.to(e, { opacity: k === i ? 1 : 0, duration: .5, overwrite: true }));
    ctx.$('.stage h2').textContent = S[i][1]; ctx.$('.stage p').textContent = S[i][2];
    rail.forEach((b, k) => b.setAttribute('aria-current', k === i));
    cfg.onStage && cfg.onStage(ctx, i);
  }
  const indexAt = p => S.reduce((n, s, i) => p >= s[0] - .001 ? i : n, 0);
  state.go = p => { state.p = p; show(indexAt(p)); };
  show(0);
  const s = ctx.stage(ctx.$('.gl'), { fov: cfg.fov || 36, z: 20, shadows: true });
  let A = null, labels = [];
  if (s) {
    A = api(ctx, s.scene);
    const hemi = new THREE.HemisphereLight('#f2f7ff', '#8a7560', 1.6), sun = new THREE.DirectionalLight('#fff1dc', 2.2);
    sun.position.set(7, 13, 9); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 }); s.scene.add(hemi, sun);
    A.hemi = hemi; A.sun = sun;
    cfg.build(A, ctx);
    labels = (cfg.labels || []).map(([text, pos, a, b]) => { const e = JC.h('div', { class: 'lbl' }); e.textContent = text; ctx.$('.view').appendChild(e); return { e, v: new THREE.Vector3(...pos), a, b }; });
    const cams = cfg.cams.map(([p, a, b]) => ({ p, a: new THREE.Vector3(...a), b: new THREE.Vector3(...b) }));
    const pos = new THREE.Vector3(), tmp = new THREE.Vector3();
    s.resized = (w, h) => {
      const phone = w < 821, [dx, dy] = cfg.shift ? cfg.shift[phone ? 1 : 0] : phone ? [0, .08] : [.13, 0];
      s.camera.setViewOffset(w, h, -w * dx, h * dy, w, h);
    };
    s.resized(s.w, s.h);
    let px = null;
    ctx.on(ctx.$('.gl'), 'pointerdown', e => px = e.clientX);
    ctx.on(window, 'pointermove', e => { if (px !== null) { state.dragTo = Math.max(-1.2, Math.min(1.2, state.dragTo + (e.clientX - px) * .005)); px = e.clientX; } });
    ctx.on(window, 'pointerup', () => px = null); ctx.on(window, 'pointercancel', () => px = null);
    s.frame = (t, dt) => {
      state.smooth += (state.p - state.smooth) * (ctx.reduced ? 1 : manual ? .045 : .11);
      state.drag += (state.dragTo - state.drag) * .12;
      const p = state.smooth;
      A.update(p);
      let i = 0; while (i < cams.length - 2 && p > cams[i + 1].p) i++;
      const c0 = cams[i], c1 = cams[i + 1], k = soft(clamp((p - c0.p) / (c1.p - c0.p || 1)));
      pos.lerpVectors(c0.a, c1.a, k); state.look.lerpVectors(c0.b, c1.b, k);
      const aspect = s.camera.aspect, far = aspect < 1.25 ? Math.min(cfg.maxFar || 2.1, 1.25 / aspect) : 1;
      tmp.subVectors(pos, state.look).multiplyScalar(far).applyAxisAngle(THREE.Object3D.DEFAULT_UP, state.drag);
      s.camera.position.copy(state.look).add(tmp); s.camera.lookAt(state.look);
      cfg.onFrame && cfg.onFrame(A, p, t, ctx);
      for (const l of labels) {
        const on = p >= l.a && p <= l.b; l.e.style.opacity = on ? 1 : 0;
        if (!on) continue;
        tmp.copy(l.v).project(s.camera);
        l.e.style.transform = `translate(${Math.max(6, Math.min(s.w - l.e.offsetWidth - 6, (tmp.x + 1) / 2 * s.w))}px,${(1 - tmp.y) / 2 * s.h - 14}px)`;
      }
    };
  } else ctx.$('.gl').style.background = `url(${JC.img(S[S.length - 1][3])}) center/cover`;
  if (!manual) {
    const trigger = ScrollTrigger.create({ trigger: ctx.$('.track'), start: 'top top', end: 'bottom bottom', onUpdate: st => {
      state.p = st.progress; show(indexAt(st.progress)); if (ttl && !cfg.keepTitle) ttl.style.opacity = Math.max(0, 1 - st.progress * 12);
    } });
    rail.forEach((b, i) => ctx.on(b, 'click', () => {
      const end = i + 1 < S.length ? S[i + 1][0] : 1, at = i ? S[i][0] + (end - S[i][0]) * .7 : 0;
      const y = trigger.start + (trigger.end - trigger.start) * at; ctx.lenis ? ctx.lenis.scrollTo(y, { duration: 1.5 }) : scrollTo(0, y);
    }));
  }
  state.A = A;
  return state;
};
/* swatch buttons: [[label, css background, value]] */
JC.swatches = (list, group) => list.map(([n, bg], i) => `<button class="sw" data-sw="${group}" data-i="${i}" aria-pressed="${!i}" aria-label="${n}" title="${n}" style="background:${bg};background-size:cover"></button>`).join('');
JC.onSwatch = (ctx, fn) => ctx.$$('[data-sw]').forEach(b => ctx.on(b, 'click', () => {
  ctx.$$(`[data-sw="${b.dataset.sw}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); fn(+b.dataset.i, b.dataset.sw);
}));
})();
