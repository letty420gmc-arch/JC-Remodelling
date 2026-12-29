/* 14. Plank by Plank: a floor clicks together under a low camera. */
JC.mock(14, { title:'Plank by Plank', blurb:'Scroll to lay a floor, board by board. Switch the wood as you go.', color:'#14532d', cover:'dark2', mount(ctx) {
const WOOD = [['Dark plank','url(assets/tex/t_dark.webp)','t_dark'],['Natural oak','url(assets/tex/t_oak.webp)','t_oak']];
let mats = [], maps = [], starts = [];
const rig = JC.build(ctx, {
  service:'Flooring', alt:'3D illustration of floor planks being laid. Drag to turn it.',
  over:`<p class="count" aria-hidden="true"><b>0</b><span>planks in this room</span></p>`,
  css:`.m14 .view{background:linear-gradient(#1f6b45,#0b2a1b);color:#eefbf2}
  .m14 .stage{background:#eefbf2;color:#0b2a1b;border-radius:22px;padding:14px}
  .m14 nav.top .btn{--accent:#eefbf2;--on-accent:#0b2a1b}
  .m14 .count{position:absolute;z-index:2;right:clamp(14px,4vw,56px);top:calc(74px + var(--st));text-align:right;pointer-events:none}
  .m14 .count b{display:block;font:900 clamp(48px,min(9vw,16vh),150px)/1 var(--head)}.m14 .count span{font:700 14px var(--head)}
  .m14 .rail{top:58%}
  .m14 .after,.m14 .contact{background:#0b2a1b;color:#eefbf2}
  @media(max-width:820px){.m14 .rail{top:auto}.m14 .count{top:auto;bottom:calc(266px + var(--sb))}.m14 .count b{font-size:40px}.m14 .count span{font-size:11px}}`,
  stages:[[0,'Old floor out','Carpet and tired boards come up. The subfloor gets checked and leveled.','ba_base_b'],[.14,'Underlayment','A quiet layer that protects the new floor.','oak1'],[.28,'First rows','The first row sets the line for the whole room.','oak2'],[.5,'Across the room','Joints are staggered so it reads like one surface.','dark3'],[.78,'Trim and baseboards','White trim frames the floor.','dark2'],[.9,'Move back in','Furniture returns to a new floor.','dark1']],
  cams:[[0,[10,9,12],[0,0,0]],[.3,[-7,3.6,10],[-1,0,0]],[.6,[1,5,11],[0,0,0]],[1,[9,7,12],[0,.6,0]]],
  tools: JC.swatches(WOOD,'wood'),
  build(A) {
    const { box, round, cyl, M, tex } = A;
    maps = WOOD.map(w => tex(w[2], 1, 1));
    box(9.4, .3, 8.4, M('#a88a64', { roughness:1 }), 0, -.2, 0);
    for (let i = 0; i < 6; i++) box(1.48, .02, 8, M(i % 2 ? '#2f7fc4' : '#3b8fd4'), -3.75 + i * 1.5, -.03, 0, { in:[.14 + i * .018, .19 + i * .018], from:'growZ' });
    mats = ['#ffffff', '#dcd4ca', '#f2ede6', '#c9bfb4'].map(c => M(c, { map:maps[0], roughness:.4 }));
    const rows = 14, depth = 8 / rows;
    starts = [];
    for (let r = 0; r < rows; r++) {
      let x = -4.5, c = 0;
      while (x < 4.49) {
        const w = Math.min(c === 0 ? 1.1 + ((r * 3) % 5) * .42 : 2.6, 4.5 - x), a = .28 + r * .032 + c * .012;
        box(w - .02, .09, depth - .015, mats[(r * 3 + c) % 4], x + w / 2, .04, -4 + depth * (r + .5), { in:[a, a + .04], from:[5, 1.2, 0] });
        starts.push(a + .03); x += w; c++;
      }
    }
    const white = M('#f6f6f2'), wall = M('#8f9a94');
    box(9.4, 3.4, .25, wall, 0, 1.7, -4.2, { in:[.76, .82], from:'rise' }); box(.25, 3.4, 8.4, wall, -4.7, 1.7, 0, { in:[.77, .83], from:'rise' });
    box(9, .35, .1, white, 0, .26, -4.02, { in:[.82, .86], from:'growX' }); box(.1, .35, 8, white, -4.53, .26, 0, { in:[.84, .88], from:'growZ' });
    const sofa = A.group(-.6, 0, -2.6, { in:[.9, .95] }); const fab = M('#c0392b', { roughness:.9 });
    round(3.6, .55, 1.3, .2, fab, 0, .55, 0, { parent:sofa }); round(3.6, .9, .4, .18, fab, 0, 1.15, -.55, { parent:sofa });
    for (const x of [-1.75, 1.75]) round(.4, .8, 1.3, .15, fab, x, .75, 0, { parent:sofa });
    const tbl = A.group(.2, 0, -.4, { in:[.93, .98] }); cyl(.85, .85, .1, M('#1c1c1f'), 0, .7, 0, { parent:tbl }); cyl(.08, .3, .65, M('#1c1c1f'), 0, .35, 0, { parent:tbl });
    const plant = A.group(3.4, 0, -3, { in:[.94, .99] }); cyl(.4, .3, .7, white, 0, .4, 0, { parent:plant });
    for (const [x, y, z] of [[0, 1.6, 0], [.3, 1.2, .1], [-.25, 1.25, -.1]]) A.mesh(new THREE.IcosahedronGeometry(.45, 1), M('#3fa35b', { flatShading:true }), x, y, z, { parent:plant });
  },
  onFrame(A, p) { const n = starts.reduce((k, a) => k + (p >= a), 0), el = ctx.$('.count b'); if (el.textContent !== String(n)) el.textContent = n; },
  after:`<section class="after"><h2>Floors we have put down.</h2>${['dark1','dark2','dark3','oak2'].map(k => `<figure><img src="${JC.img(k)}" alt="Flooring by JC Remodeling" loading="lazy"></figure>`).join('')}<button class="btn" data-book="Flooring">Quote my floors</button></section>`,
  contact: JC.contact({ bg:'#14532d', accent:'#fff', onAccent:'#0b2a1b', title:'How many rooms are we doing?' }),
});
JC.onSwatch(ctx, i => mats.forEach(m => { m.map = maps[i]; m.needsUpdate = true; }));
}});
