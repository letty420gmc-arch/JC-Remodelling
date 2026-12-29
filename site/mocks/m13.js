/* 13. Layer by Layer: the house comes apart to show every trade, then closes back up. */
JC.mock(13, { title:'Layer by Layer', blurb:'Scroll to lift the roof off a house and see every trade inside.', color:'#1e3a8a', cover:'porch_ext', mount(ctx) {
JC.build(ctx, {
  service:'Porch or room addition', alt:'3D illustration of a house separating into layers. Drag to turn it.', title:'See what you are paying for.', darkLogo:true,
  css:`.m13 .view{background:linear-gradient(#cfe4ff,#f4f9ff 70%);color:#0f1f4a}
  .m13 .stage{background:#1e3a8a;color:#fff;border-radius:24px;padding:14px;box-shadow:0 24px 50px rgba(30,58,138,.3)}
  .m13 nav.top img{background:#fff;border-radius:12px;padding:4px 8px;box-sizing:content-box;height:28px}
  .m13 .after,.m13 .contact{background:#1e3a8a;color:#fff}`,
  shift:[[.1,0],[0,.06]], maxFar:2.3,
  stages:[[0,'One house','From outside you see siding and a roof. Most of the work sits underneath.','porch_ext'],[.16,'Roof off','Trusses, decking and weather protection.','p_frame'],[.34,'Walls open','Studs, wiring and plumbing, the parts you never see again.','p_inside'],[.54,'Rooms','Bathroom, kitchen and living space each get their own plan.','living'],[.72,'Floor','Level subfloor first, then the finish you walk on.','dark2'],[.86,'Back together','Closed up, trimmed and painted.','p_sided']],
  cams:[[0,[13,9,15],[0,2,0]],[.2,[15,13,18],[0,4,0]],[.5,[10,18,17],[0,4,0]],[.72,[14,10,19],[0,2.5,0]],[1,[12,8,15],[0,2,0]]],
  labels:[['Roof',[3.4,9.6,0],.2,.84],['Ceiling framing',[4.3,6.4,1],.24,.84],['Walls and windows',[4.6,3.6,3],.36,.84],['Rooms and fixtures',[3,1.6,2.6],.54,.84],['Flooring',[4.6,-.6,2],.72,.84],['Foundation',[4.6,-2.6,2],.72,.84]],
  build(A) {
    const { box, round, M, tex, mesh, group } = A;
    const lift = (y, a, b) => { const g = group(0, 0, 0); layers.push({ g, y, a, b }); return g; };
    const layers = (A.layers = []);
    const wood = M('#d9a866'), siding = M('#f3f1ea'), roof = M('#2b3550'), glass = M('#6fb6ee', { metalness:.5, roughness:.1 }), trim = M('#ffffff'), red = M('#d32f2f');
    box(30, .2, 30, M('#8fbc74'), 0, -1.5, 0, { cast:false });
    const found = lift(-1.1, .72, .8); box(8.4, .5, 6.4, M('#9aa3ad'), 0, -.45, 0, { parent:found });
    const floor = lift(0, .72, .8); box(8, .25, 6, M('#ffffff', { map:tex('t_oak', 4, 3), roughness:.45 }), 0, -.05, 0, { parent:floor });
    const rooms = lift(1.1, .54, .64);
    round(1.8, .7, 1.1, .2, trim, -2.6, .55, -1.8, { parent:rooms }); box(.9, 1.6, .2, glass, -1.5, 1, -1.9, { parent:rooms });
    box(2.6, .9, .8, M('#4a2a1c'), 1.8, .5, -2.3, { parent:rooms }); box(2.7, .1, .9, M('#ffffff', { map:tex('t_granite') }), 1.8, 1, -2.3, { parent:rooms });
    round(2.4, .55, 1.1, .2, M('#1f6f78'), 1.6, .45, 1.3, { parent:rooms }); round(2.4, .8, .35, .15, M('#1f6f78'), 1.6, .9, 1.85, { parent:rooms }); box(1.1, .45, .7, wood, 1.6, .35, -.1, { parent:rooms });
    box(.14, 1.9, 3, trim, -.7, 1, -1.5, { parent:rooms }); box(3, 1.9, .14, trim, -2.5, 1, .2, { parent:rooms });
    const walls = lift(2.6, .34, .46);
    for (const [x, z, w, d] of [[0, -3, 8, .2], [-4, 0, .2, 6], [4, 0, .2, 6], [0, 3, 8, .2]]) {
      const along = w > d, len = along ? w : d;
      for (let k = -len / 2 + .1; k <= len / 2; k += .78) box(.12, 2.4, .12, wood, along ? k : x, 1.3, along ? z : k, { parent:walls });
      box(w, .14, d, wood, x, 2.55, z, { parent:walls }); box(w, .14, d, wood, x, .14, z, { parent:walls });
    }
    for (const x of [-2.4, 2.4]) { box(1.5, 1.2, .26, trim, x, 1.55, 3, { parent:walls }); box(1.3, 1, .3, glass, x, 1.55, 3, { parent:walls }); }
    box(1.2, 2.1, .28, red, 0, 1.15, 3, { parent:walls });
    const skin = lift(2.6, .34, .46);
    for (const [x, z, ry, len] of [[0, -3.12, 0, 8], [-4.12, 0, Math.PI / 2, 6]]) for (let r = 0; r < 10; r++) box(len, .23, .07, siding, x, .2 + r * .25, z, { parent:skin, rot:[0, ry, 0] });
    const ceil = lift(4.6, .22, .34);
    for (let x = -3.9; x <= 3.95; x += .78) box(.12, .18, 6.2, wood, x, 2.72, 0, { parent:ceil });
    const top = lift(7, .16, .28);
    const rise = 2, half = 4.5, len = Math.hypot(half, rise), ang = Math.atan2(rise, half);
    for (const d of [-1, 1]) { box(len, .1, 6.6, wood, d * half / 2, 2.82 + rise / 2, 0, { parent:top, rot:[0, 0, -d * ang] }); box(len + .1, .1, 6.8, roof, d * half / 2, 2.96 + rise / 2, 0, { parent:top, rot:[0, 0, -d * ang] }); }
    for (const z of [-3.05, 3.05]) { const sh = new THREE.Shape([new THREE.Vector2(-4, 0), new THREE.Vector2(4, 0), new THREE.Vector2(0, rise - .25)]); mesh(new THREE.ExtrudeGeometry(sh, { depth:.1, bevelEnabled:false }), siding, 0, 2.8, z - .05, { parent:top }); }
  },
  onFrame(A, p) {
    const s = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
    const close = s((p - .86) / .1);
    for (const l of A.layers) l.g.position.y = l.y * s((p - l.a) / (l.b - l.a)) * (1 - close);
  },
  after:`<section class="after"><h2>One crew for all the layers.</h2><p>Carpentry, roofing, electrical, flooring and finishes came together on the porch addition shown here.</p>${['p_frame','p_wrap','p_sided','p_room'].map(k => `<figure><img src="${JC.img(k)}" alt="Porch addition stage" loading="lazy"></figure>`).join('')}<button class="btn" data-book="Porch or room addition">Talk about my house</button></section>`,
  contact: JC.contact({ bg:'#d32f2f', accent:'#fff', onAccent:'#b71c1c', title:'Which layer needs work?' }),
});
}});
