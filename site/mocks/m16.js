/* 16. Knock It Through: the wall between kitchen and living room comes down. */
JC.mock(16, { title:'Knock It Through', blurb:'Scroll to take down a wall and open two rooms into one.', color:'#8a6300', cover:'living', mount(ctx) {
const rig = JC.build(ctx, {
  service:'Drywall', alt:'3D illustration of a wall between two rooms being removed. Drag to turn it.', title:'Knock it through.', darkLogo:true, keepTitle:true,
  css:`.m16 .view{background:#ffcb1f;color:#14110a;--hot:#d32f2f}
  .m16 nav.top img{background:#fff;border-radius:12px;padding:4px 8px;box-sizing:content-box;height:28px}
  .m16 .ttl{text-transform:uppercase;max-width:8ch}
  .m16 .stage{background:#14110a;color:#fff;border-radius:22px;padding:14px}
  .m16 nav.top .btn{--accent:#14110a;--on-accent:#ffcb1f}
  .m16 .tools button{min-height:44px;padding:0 18px;border-radius:999px;background:#fff;font:700 14px var(--head);box-shadow:0 6px 18px rgba(0,0,0,.18)}
  .m16 .after,.m16 .contact{background:#14110a;color:#fff}
  @media(max-width:820px){.m16 .tools{flex-direction:row;top:calc(84px + var(--st) + 2.1 * clamp(30px,9vw,54px));left:12px;right:12px;justify-content:center}}`,
  shift:[[.12,-.03],[0,.02]],
  stages:[[0,'Two small rooms','Kitchen on one side, living room on the other, and a wall in between.','kit3'],[.14,'Check the wall first','Before anything comes down we find out what it holds and what runs inside it.','p_inside'],[.3,'Drywall off','Panels come away and show the studs.','ba_base_b'],[.48,'Beam in, studs out','Where a wall carries weight, a properly sized header takes over.','p_frame'],[.7,'One floor','The gap in the flooring is closed so it runs straight through.','dark2'],[.86,'One big room','Light from both sides.','living']],
  cams:[[0,[2,9,15],[0,1.8,0]],[.3,[8,6,12],[0,2,0]],[.6,[-7,7,13],[0,2,0]],[1,[9,9,13],[0,1.2,0]]],
  tools:`<button data-jump="0">Before</button><button data-jump="1">After</button>`,
  build(A) {
    const { box, round, cyl, M, tex } = A;
    const floor = M('#ffffff', { map:tex('t_oak', 2, 3), roughness:.45 }), paint = M('#f4f1ea'), wood = M('#c98f4e'), white = M('#ffffff'), navy = M('#22314f'), teal = M('#14808a');
    for (const x of [-3.15, 3.15]) box(6, .3, 7, floor, x, -.15, 0);
    box(.3, .24, 7, M('#8d8577'), 0, -.2, 0); box(.3, .3, 7, floor, 0, -.15, 0, { in:[.7, .78], from:'growZ' });
    box(12.3, 4.4, .2, paint, 0, 2.2, -3.6);
    for (const x of [-4.2, 3.4]) { box(2.1, 1.7, .08, white, x, 2.5, -3.47); box(1.9, 1.5, .1, M('#a9dcff', { emissive:'#6bbcff', emissiveIntensity:.35 }), x, 2.5, -3.47); }
    let n = 0;
    for (const side of [-1, 1]) for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const a = .3 + (n++) * .006; box(.07, 1.28, 1.6, paint, side * .2, .66 + r * 1.3, -2.64 + c * 1.62, { out:[a, a + .06], to:[side * 3.5, 2 + r, 1 + c * .3] }); }
    for (let i = 0; i < 9; i++) { const a = .55 + i * .014; box(.22, 3.8, .14, wood, 0, 1.92, -3.3 + i * .8, { out:[a, a + .05], to:[0, 6, 0] }); }
    box(.3, .14, 7, wood, 0, 3.9, 0, { out:[.62, .68], to:[0, 6, 0] });
    for (const z of [-3.4, 3.35]) box(.34, 3.85, .34, wood, 0, 1.92, z, { in:[.48, .53], from:'growY' });
    box(.42, .55, 7.1, M('#e4b267'), 0, 4.05, 0, { in:[.5, .56] });
    box(.5, .62, 7.14, paint, 0, 4.05, 0, { in:[.8, .85], from:'growZ' });
    box(3.6, 1.4, 1.1, navy, -3.9, .7, -2.9); box(3.7, .14, 1.2, M('#ffffff', { map:tex('t_granite') }), -3.9, 1.47, -2.9);
    box(.9, 2.9, 1.1, M('#c9ced3', { metalness:.8, roughness:.3 }), -1.5, 1.45, -2.9);
    box(2.6, 1.4, 1.2, navy, -1.9, .7, .6, { in:[.86, .92], from:'rise' }); box(2.9, .14, 1.5, M('#ffffff', { map:tex('t_marble') }), -1.9, 1.47, .6, { in:[.89, .94] });
    for (const x of [-2.6, -1.2]) cyl(.3, .25, 1, wood, x, .5, 1.7, { in:[.93, .98], from:'pop' });
    round(3, .6, 1.3, .2, teal, 3.4, .5, .9); round(3, .9, .4, .18, teal, 3.4, 1.1, 1.5); box(1.4, .45, .8, wood, 3.4, .25, -.8);
    box(3.2, .03, 2.6, M('#d32f2f'), 3.4, .02, .1, { in:[.9, .96], from:'growX' });
    for (const x of [-1.9, 2.4]) { cyl(.015, .015, 1.4, navy, x, 4.4, .6, { in:[.9, .95] }); cyl(.16, .4, .36, M('#ffd27a', { emissive:'#ffb02e', emissiveIntensity:.8 }), x, 3.55, .6, { in:[.91, .97] }); }
  },
  after:`<section class="after"><h2>Open rooms, real floors.</h2>${['living','dark2','ba_floor_a','dark3'].map(k => `<figure><img src="${JC.img(k)}" alt="Open living space by JC Remodeling" loading="lazy"></figure>`).join('')}<button class="btn" data-book="Drywall" data-notes="Interested in opening up a wall">Ask about my wall</button></section>`,
  contact: JC.contact({ bg:'#ffcb1f', accent:'#14110a', onAccent:'#ffcb1f', fg:'#14110a', title:'Which wall is in your way?' }),
});
ctx.$$('[data-jump]').forEach(b => ctx.on(b, 'click', () => {
  const track = ctx.$('.track'), y = track.getBoundingClientRect().top + scrollY + (+b.dataset.jump ? track.offsetHeight - innerHeight : 0); ctx.lenis ? ctx.lenis.scrollTo(y, { duration:2.6 }) : scrollTo(0, y);
}));
}});
