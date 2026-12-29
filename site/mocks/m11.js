/* 11. Tile by Tile: a shower goes from open studs to brass and glass. */
JC.mock(11, { title:'Tile by Tile', blurb:'Scroll and watch a shower go up, one tile at a time.', color:'#0d3b66', cover:'blue1', mount(ctx) {
const TILES = [['Blue glazed','url(assets/tex/t_blue.webp)','t_blue'],['White marble','url(assets/tex/t_marble.webp)','t_marble'],['Subway white','url(assets/tex/t_subway.webp)','t_subway'],['Deep navy','url(assets/tex/t_navy.webp)','t_navy']];
let wall = [], maps = [];
const rig = JC.build(ctx, {
  service:'Bathroom', alt:'3D illustration of a walk-in shower being built. Drag to turn it.', title:'Every tile has a place.',
  css:`.m11 .view{background:radial-gradient(120% 90% at 70% 40%,#1c6fb4,#072a4a 75%);color:#eaf5ff}
  .m11 .stage{background:rgba(3,20,38,.72);border-radius:24px;padding:14px;backdrop-filter:blur(10px)}
  .m11 nav.top .btn{--accent:#eaf5ff;--on-accent:#072a4a}
  .m11 .after,.m11 .contact{background:#072a4a;color:#eaf5ff}`,
  stages:[[0,'Open studs','The old surround is gone. Plumbing gets checked while the wall is open.','blue3'],[.17,'Backer board','A solid, flat base made for wet areas goes over the framing.','shower3'],[.33,'Waterproofing','Seams and surface get sealed before a single tile goes up.','subway'],[.48,'Tile, row by row','Level lines first, then tile from the bottom up. Try another tile with the dots.','blue2'],[.74,'Fixtures','Rain head, valve and bench go in.','blue1'],[.88,'Glass and done','A glass slider and a clean finish.','marble2']],
  cams:[[0,[9,6,13],[0,2.4,0]],[.45,[5,4.5,12],[0,2.4,0]],[.75,[-6,5,11],[0,2.3,0]],[1,[2,4,13],[0,2.4,0]]],
  tools: JC.swatches(TILES,'tile'),
  build(A) {
    const { box, cyl, M, tex } = A;
    const wood = M('#d9a866'), board = M('#8d98a0'), seal = M('#1fa596', { roughness:.4 }), grout = M('#dfe4e6'), brass = M('#d9aa45', { metalness:.85, roughness:.28 }), white = M('#f4f4f1', { roughness:.35 });
    maps = TILES.map(t => tex(t[2], 1, 1));
    box(7, .3, 5.6, M('#b9c2c8'), 0, -.15, .4);
    for (let x = -3; x <= 3.01; x += .75) box(.12, 5, .2, wood, x, 2.5, -2.2);
    for (let z = -1.6; z <= 2; z += .75) box(.2, 5, .12, wood, -3.1, 2.5, z);
    box(6.2, .14, .24, wood, 0, 5.05, -2.2); box(.24, .14, 4.4, wood, -3.1, 5.05, -.2);
    box(.08, 1.9, .08, brass, 1.2, 3.6, -2.2);
    for (let i = 0; i < 4; i++) box(1.5, 5, .08, board, -2.25 + i * 1.5, 2.5, -2.06, { in:[.17 + i * .025, .21 + i * .025], from:'front' });
    for (let i = 0; i < 3; i++) box(.08, 5, 1.4, board, -2.98, 2.5, -1.4 + i * 1.42, { in:[.22 + i * .025, .26 + i * .025], from:'right' });
    box(6, 5, .02, seal, 0, 2.5, -2.01, { in:[.33, .43], from:'growY' }); box(.02, 5, 4.2, seal, -2.93, 2.5, .06, { in:[.37, .47], from:'growY' });
    const tile = M('#ffffff', { map:maps[0], roughness:.18, metalness:.08 }); wall = [tile];
    const cols = 9, rows = 9, w = 6 / cols, h = 5 / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) { const a = .48 + (r * cols + c) * .0016; box(w - .035, h - .035, .06, tile, -3 + w * (c + .5), h * (r + .5), -1.96, { in:[a, a + .035], from:'pop' }); }
      for (let c = 0; c < 6; c++) { const a = .50 + (r * 6 + c) * .0023; box(.06, h - .035, .665, tile, -2.89, h * (r + .5), -1.93 + .7 * (c + .5), { in:[a, a + .035], from:'pop' }); }
    }
    const floor = M('#e9ecec', { roughness:.3 }), dot = M('#24507a');
    for (let i = 0; i < 10; i++) for (let j = 0; j < 7; j++) { const a = .66 + (i + j * 10) * .001; box(.56, .05, .56, (i + j) % 2 ? floor : dot, -2.62 + i * .6, .03, -1.66 + j * .6, { in:[a, a + .03], from:'pop' }); }
    box(2.2, .9, 1.1, tile, 1.8, .45, -1.4, { in:[.74, .79], from:'rise' }); box(2.3, .12, 1.2, white, 1.8, .96, -1.4, { in:[.77, .81] });
    cyl(.05, .05, 1.1, brass, -.4, 4.5, -1.45, { rot:[Math.PI / 2, 0, 0], in:[.76, .81], from:'front' });
    cyl(.55, .55, .09, brass, -.4, 4.42, -.95, { in:[.79, .84] });
    cyl(.2, .2, .1, brass, -.4, 2.3, -1.88, { rot:[Math.PI / 2, 0, 0], in:[.8, .85], from:'pop' });
    box(.1, .45, .08, brass, -.4, 2.05, -1.8, { in:[.82, .86], from:'pop' });
    const glass = M('#bfe6ff', { transparent:true, opacity:.2, roughness:.05, metalness:.3, depthWrite:false });
    box(5.9, .09, .09, brass, 0, 4.55, 2.35, { in:[.88, .92] });
    box(3, 4.45, .06, glass, -1.4, 2.25, 2.35, { in:[.9, .95], from:'left', cast:false }); box(3, 4.45, .06, glass, 1.45, 2.25, 2.45, { in:[.92, .98], from:'right', cast:false });
    box(.08, 1.1, .12, brass, .15, 2.3, 2.55, { in:[.95, .99], from:'pop' });
  },
  after:`<section class="after"><h2>The same craft, in real bathrooms.</h2>${['blue2','marble1','subway','tub'].map(k => `<figure><img src="${JC.img(k)}" alt="Bathroom by JC Remodeling" loading="lazy"></figure>`).join('')}<button class="btn" data-book="Bathroom">Plan my shower</button></section>`,
  contact: JC.contact({ bg:'#11609c', accent:'#fff', onAccent:'#072a4a', title:'Ready for a better morning?' }),
});
JC.onSwatch(ctx, i => wall.forEach(m => { m.map = maps[i]; m.needsUpdate = true; }));
}});
