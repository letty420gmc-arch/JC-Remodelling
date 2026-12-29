/* 15. Raise the Fireplace: stone stacks up, the flame lights and the room goes to evening. */
JC.mock(15, { title:'Raise the Fireplace', blurb:'Stack a stone feature wall, then light it.', color:'#7c1d0f', cover:'fire', mount(ctx) {
const FLAME = [['Ember','#ff6a1a'],['Blue flame','#2f8dff'],['Candle white','#ffe6b0']];
let flame, glow, core;
JC.build(ctx, {
  service:'Carpentry', alt:'3D illustration of a fireplace wall being built. Drag to turn it.', title:'From blank wall to best wall.',
  css:`.m15 .view{background:#170c0a;color:#fff1ea;--hot:#ff6a1a}
  .m15 .sky{background:radial-gradient(70% 60% at 65% 55%,#8a2b12,#170c0a 75%)}
  .m15 .stage{background:rgba(255,241,234,.1);border-radius:22px;padding:14px;backdrop-filter:blur(12px)}
  .m15 nav.top .btn{--accent:#ff6a1a;--on-accent:#170c0a}
  .m15 .after,.m15 .contact{background:#170c0a;color:#fff1ea}`,
  stages:[[0,'Blank wall','A plain wall and a lot of potential.','living'],[.14,'Framing','A bump-out is framed to hold the firebox, the TV and the wiring.','p_inside'],[.3,'Stone, row by row','Stacked stone goes up from the floor.','fire'],[.58,'Built-ins','Cabinets and shelves on both sides.','closet'],[.76,'Screen and firebox','TV wiring hidden, linear fireplace set.','fire'],[.88,'Light it','Evening mode. Pick your flame with the dots.','fire']],
  cams:[[0,[9,5,13],[0,2.7,0]],[.35,[-6,3,10],[0,2,0]],[.65,[5,4,12],[0,2.8,0]],[1,[0,3.2,12.5],[0,2.7,0]]],
  tools: JC.swatches(FLAME,'flame'),
  build(A) {
    const { box, M, tex, rnd } = A;
    const wall = M('#d9d5ce'), wood = M('#d9a866'), white = M('#f4f2ee', { roughness:.4 }), black = M('#0d0d0f', { roughness:.2 });
    box(12, .3, 7, M('#ffffff', { map:tex('t_dark', 4, 3), roughness:.4 }), 0, -.15, 1);
    box(12, 6, .2, wall, 0, 3, -1.3);
    for (let x = -1.9; x <= 1.91; x += .76) box(.12, 5.6, .5, wood, x, 2.8, -.95, { in:[.14 + (x + 2) * .02, .2 + (x + 2) * .02], from:'front' });
    for (const y of [.07, 1.9, 3.1, 5.55]) box(4, .14, .55, wood, 0, y, -.95, { in:[.22 + y * .008, .28 + y * .008], from:'left' });
    const stones = ['#8f9096', '#b6b5b3', '#77787f', '#a6a19a'].map(c => M(c, { roughness:.95, flatShading:true }));
    let n = 0;
    for (let r = 0; r < 20; r++) {
      let x = -2.05; const h = .28;
      while (x < 2.04) {
        const w = Math.min(.55 + (rnd() + .5) * .6, 2.05 - x), y = .15 + r * h, hole = y > .9 && y < 1.9 && x + w > -1.5 && x < 1.5;
        if (!hole) { const a = .3 + r * .0125 + n % 5 * .002; box(w - .025, h - .025, .2 + (rnd() + .5) * .08, stones[n % 4], x + w / 2, y, -.62, { in:[a, a + .04], from:'drop' }); }
        x += w; n++;
      }
    }
    for (const d of [-1, 1]) { const x = d * 3.45;
      box(2.4, 1.3, .9, white, x, .65, -.8, { in:[.58, .64], from:d < 0 ? 'left' : 'right' }); box(2.5, .1, 1, wood, x, 1.34, -.78, { in:[.62, .66] });
      for (const dx of [-.55, .55]) { box(1.02, 1.05, .06, white, x + dx, .63, -.32, { in:[.64, .68], from:'front' }); box(.06, .3, .06, black, x + dx - Math.sign(dx) * .35, .7, -.26, { in:[.66, .69], from:'pop' }); }
      for (const dx of [-1.17, 1.17]) box(.1, 4.1, .6, white, x + dx, 3.4, -.95, { in:[.66, .72], from:'growY' });
      [2.4, 3.55, 4.7, 5.4].forEach((y, i) => box(2.4, .1, .65, white, x, y, -.93, { in:[.68 + i * .015, .72 + i * .015], from:'front' }));
      [['#d32f2f', -.6, 2.4, .7], ['#1f6f78', .5, 3.55, .5], ['#d9a441', .1, 4.7, .45], ['#22314f', -.3, 3.55, .8]].forEach(([c, dx, y, hh], i) => box(.35, hh, .35, M(c), x + dx * d, y + .05 + hh / 2, -.9, { in:[.74 + i * .012, .79 + i * .012], from:'pop' }));
    }
    box(3.2, 1, .14, black, 0, 1.4, -.55, { in:[.8, .85], from:'front' });
    box(3, 1.7, .1, black, 0, 3.55, -.42, { in:[.76, .82], from:'front' }); box(2.85, 1.55, .02, M('#3d6b8f', { emissive:'#2a5a7d', emissiveIntensity:.7, map:tex('sunroom') }), 0, 3.55, -.36, { in:[.83, .87], from:'growX' });
    box(4.3, .22, .7, M('#6b4526'), 0, 2.33, -.45, { in:[.82, .87], from:'left' });
    flame = M('#000000', { emissive:FLAME[0][1], emissiveIntensity:2 });
    A.tongues = Array.from({ length:22 }, (_, i) => { const m = A.mesh(new THREE.ConeGeometry(.075, .45, 8), flame, -1.3 + i * .125, 1.22, -.43, { cast:false }); m.visible = false; return m; });
    core = box(2.8, .08, .14, flame, 0, 1.02, -.44, { in:[.88, .91], from:'growX', cast:false });
    glow = new THREE.PointLight(FLAME[0][1], 0, 12, 1.3); glow.position.set(0, 1.4, .8); A.world.add(glow);
  },
  onFrame(A, p, t) {
    const n = Math.max(0, Math.min(1, (p - .88) / .08));
    A.tongues.forEach((m, i) => { m.visible = n > 0; m.scale.set(1, n * (.55 + .45 * Math.abs(Math.sin(t * 6 + i * 1.7) * Math.sin(t * 3.1 + i))), .4); m.position.y = 1.02 + .225 * m.scale.y; });
    glow.intensity = n * (22 + Math.sin(t * 9) * 3); A.sun.intensity = 2.2 - n * 1.6; A.hemi.intensity = 1.6 - n * .95;
  },
  after:`<section class="after"><h2>The real wall that inspired it.</h2>${['fire','living','sunroom'].map(k => `<figure><img src="${JC.img(k)}" alt="Living space by JC Remodeling" loading="lazy"></figure>`).join('')}<button class="btn" data-book="Carpentry" data-notes="Fireplace feature wall">Design my wall</button></section>`,
  contact: JC.contact({ bg:'#c24e12', accent:'#fff', onAccent:'#5c1f02', title:'Want one by winter?' }),
});
JC.onSwatch(ctx, i => { flame?.emissive.set(FLAME[i][1]); glow?.color.set(FLAME[i][1]); });
}});
