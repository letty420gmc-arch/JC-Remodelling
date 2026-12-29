/* 17. Climb: the staircase builds itself one step ahead of the camera. */
JC.mock(17, { title:'Step Up', blurb:'Climb a staircase that builds itself one tread ahead of you.', color:'#0f5e63', cover:'stairs', mount(ctx) {
const RAIL = [['Black rail','#17191c'],['Warm wood','#a9672f'],['Brushed gold','#d2a247']];
let rail;
JC.build(ctx, {
  service:'Flooring', alt:'3D illustration of a staircase being built. Drag to turn it.', title:'Take it one step at a time.',
  css:`.m17 .view{background:linear-gradient(#17808a,#06363a);color:#eafdff;--hot:#ffb02e}
  .m17 .stage{left:auto;right:clamp(12px,4vw,56px);background:#eafdff;color:#06363a;border-radius:22px;padding:14px;bottom:calc(150px + var(--sb))}
  .m17 .rail{right:auto;left:clamp(10px,2vw,32px);top:62%;align-items:flex-start}.m17 .rail button{flex-direction:row-reverse}
  .m17 nav.top .btn{--accent:#ffb02e;--on-accent:#06363a}
  .m17 .after,.m17 .contact{background:#06363a;color:#eafdff}
  @media(max-width:820px){.m17 .stage{left:12px;right:12px;margin:0 auto;bottom:calc(96px + var(--sb))}.m17 .rail{left:12px;top:auto;align-items:center}}`,
  shift:[[-.06,.04],[0,.1]], maxFar:2.5, screens:700,
  stages:[[0,'Stringers','The two sawtooth supports set the rise and run of every step.','p_inside'],[.16,'Risers','Each upright face goes on square.','stairs'],[.34,'Treads','Plank treads with a clean nose on each one.','dark1'],[.56,'Skirt and trim','White trim finishes the sides.','stairs'],[.72,'Posts and balusters','Set plumb and evenly spaced.','dark1'],[.88,'Handrail','Pick a rail finish with the dots.','stairs']],
  cams:[[0,[11,8,15],[0,3,0]],[.25,[6,5,13],[-2,2,0]],[.55,[9,8,13],[0,3.4,0]],[.8,[11,10,14],[1,4.2,0]],[1,[10,9,19],[0,4,0]]],
  tools: JC.swatches(RAIL,'rail'),
  build(A) {
    const { box, cyl, M, tex } = A;
    const wood = M('#d9a866'), white = M('#f5f5f0', { roughness:.4 }), tread = M('#ffffff', { map:tex('t_dark', 1.5, .5), roughness:.4 }), N = 14, run = .72, rise = .42, x0 = -N * run / 2;
    rail = M(RAIL[0][1], { metalness:.55, roughness:.35 });
    box(16, .3, 8, M('#ffffff', { map:tex('t_oak', 5, 3), roughness:.45 }), 0, -.15, 0);
    box(16, 9, .2, M('#8fa9ad'), 0, 4.5, -1.8);
    const len = Math.hypot(N * run, N * rise), ang = Math.atan2(rise, run);
    for (const z of [-1.3, 1.3]) box(len, .45, .14, wood, 0, N * rise / 2 - .2, z, { rot:[0, 0, ang] });
    for (let i = 0; i < N; i++) {
      const x = x0 + i * run, y = i * rise;
      for (const z of [-1.3, 1.3]) box(run, rise, .14, wood, x + run / 2, y + rise / 2, z, { in:[.04 + i * .006, .08 + i * .006], from:'pop' });
      box(.08, rise, 2.8, white, x + .04, y + rise / 2, 0, { in:[.16 + i * .012, .2 + i * .012], from:'front' });
      box(run + .12, .1, 2.9, tread, x + run / 2 - .06, y + rise + .04, 0, { in:[.34 + i * .0155, .38 + i * .0155], from:[0, 2.5, 3] });
      box(run + .02, rise + .25, .08, white, x + run / 2, y + rise / 2, -1.49, { in:[.56 + i * .009, .6 + i * .009], from:'back' });
      for (const dx of [.18, .54]) cyl(.035, .035, 1.5, white, x + dx, y + rise + .8, 1.3, { in:[.74 + i * .008 + dx * .005, .78 + i * .008 + dx * .005], from:'drop' });
    }
    for (const [x, y] of [[x0 - .1, 0], [-x0 + .1, N * rise]]) box(.24, 2.2, .24, rail, x, y + 1.1, 1.3, { in:[.72, .77], from:'rise' });
    box(len + .3, .16, .2, rail, 0, N * rise / 2 + 1.82, 1.3, { rot:[0, 0, ang], in:[.88, .96], from:'right' });
    box(2.6, .2, 3, tread, -x0 + 1.3, N * rise - .06, 0, { in:[.6, .66], from:'right' });
    box(.14, 2.6, 1.6, M('#b3261e'), 6.9, N * rise + 1.3, -.4, { in:[.92, .97], from:'drop' });
  },
  after:`<section class="after"><h2>Stairs and floors by our crew.</h2>${['stairs','dark1','dark3'].map(k => `<figure><img src="${JC.img(k)}" alt="Stairs and flooring by JC Remodeling" loading="lazy"></figure>`).join('')}<button class="btn" data-book="Flooring" data-notes="Stair treads and railing">Redo my stairs</button></section>`,
  contact: JC.contact({ bg:'#0f5e63', accent:'#ffb02e', onAccent:'#06363a', title:'What is at the top of yours?' }),
});
JC.onSwatch(ctx, i => rail?.color.set(RAIL[i][1]));
}});
