/* 18. Paint Day: rollers cross the room and the whole page takes the color. */
JC.mock(18, { title:'Paint Day', blurb:'Pick a color, then scroll to roll it onto the room.', color:'#9d174d', cover:'sunroom', mount(ctx) {
const PAINT = [['Harbor blue','#1d5f8f'],['Magnolia pink','#b3315f'],['Marsh green','#3f7a4a'],['Sunset orange','#c65a17'],['Porch plum','#5b3a78']];
let coat, roller;
const tint = c => ctx.root.style.setProperty('--paint', c);
const rig = JC.build(ctx, {
  service:'Painting', alt:'3D illustration of a room being painted. Drag to turn it.', title:'Pick it. Roll it.',
  css:`.m18{--paint:${PAINT[0][1]}}
  .m18 .view{background:var(--paint);color:#fff;transition:background .5s;--hot:#111}
  .m18 .sky{background:linear-gradient(rgba(255,255,255,.12),rgba(0,0,0,.45))}
  .m18 .stage{background:#fff;color:#17171c;border-radius:22px;padding:14px}
  .m18 nav.top .btn{--accent:#fff;--on-accent:#17171c}
  .m18 .tools{left:50%;right:auto;translate:-50% 0;flex-wrap:nowrap;gap:14px;background:#fff;padding:12px 18px;border-radius:999px;box-shadow:0 14px 36px rgba(0,0,0,.3)}
  .m18 .contact{background:var(--paint);transition:background .5s}
  .m18 .after{background:#17171c;color:#fff}
  @media(min-width:821px) and (max-width:1250px){.m18 .tools{left:auto;right:16px;translate:none}}
  @media(max-width:820px){.m18 .tools{top:calc(150px + var(--st));flex-direction:row;padding:8px 12px;gap:10px;right:auto}}`,
  shift:[[.12,-.02],[0,.06]],
  stages:[[0,'Cover and prep','Floors covered, holes filled, edges taped.','ba_base_b'],[.16,'Primer','An even base so the color reads true.','ba_floor_b'],[.36,'First coat','Rolled wall by wall. Change the color any time.','sunroom'],[.6,'Second coat','The second pass gives full, even color.','living'],[.78,'Trim','Crisp white on baseboards and frames.','dark3'],[.9,'Room back','Furniture in, tape gone.','living']],
  cams:[[0,[10,7,12],[0,2,0]],[.4,[5,4,11],[-.5,2.4,-.5]],[.7,[8,5,9],[-.5,2.4,-.5]],[1,[10,7,12],[0,1.8,0]]],
  tools: JC.swatches(PAINT,'paint'),
  build(A) {
    const { box, round, cyl, M, tex, group } = A;
    const raw = M('#b9b2a4'), primer = M('#f2f0ea'), white = M('#ffffff', { roughness:.4 }), wood = M('#a9672f');
    coat = M(PAINT[0][1], { roughness:.9 });
    box(9, .3, 8, M('#ffffff', { map:tex('t_oak', 3, 3), roughness:.45 }), 0, -.15, 0);
    box(9, .02, 8, M('#dcd3c0'), 0, .02, 0, { out:[.82, .88], to:[9, 0, 0] });
    box(9, 5.2, .2, raw, 0, 2.6, -4.1); box(.2, 5.2, 8, raw, -4.6, 2.6, 0);
    const strips = (mat, depth, a, b) => {
      for (let i = 0; i < 8; i++) { const s = a + (b - a) * i / 14; box(1.14, 5.2, .02, mat, -3.94 + i * 1.125, 2.6, -4 + depth, { in:[s, s + (b - a) * .45], from:[0, 0, 0] }).userData.strip = true; }
      for (let i = 0; i < 7; i++) { const s = a + (b - a) * (i + 7) / 14; box(.02, 5.2, 1.16, mat, -4.5 + depth, 2.6, 3.42 - i * 1.145, { in:[s, s + (b - a) * .45], from:[0, 0, 0] }); }
    };
    strips(primer, .01, .16, .32); strips(M('#8c8c8c', { transparent:true, opacity:0 }), 0, .9, .91); strips(coat, .03, .36, .58); strips(coat, .045, .6, .74);
    box(9, .32, .08, white, 0, .18, -3.9, { in:[.78, .82], from:'growX' }); box(.08, .32, 8, white, -4.42, .18, 0, { in:[.8, .84], from:'growZ' });
    const win = group(1.6, 2.9, -3.9, { in:[.81, .86], from:'pop' }); box(2.6, 2.2, .1, white, 0, 0, 0, { parent:win }); box(2.3, 1.9, .14, M('#a9dcff', { emissive:'#6bbcff', emissiveIntensity:.3 }), 0, 0, 0, { parent:win }); box(.08, 1.9, .18, white, 0, 0, 0, { parent:win });
    for (const [i, y] of [3.5, 2.5].entries()) box(.08, .8, 1.1, M(i ? '#f2c14e' : '#f4f4f4'), -4.4, y, -.4 - i * 1.3, { in:[.92 + i * .02, .96 + i * .02], from:'pop' });
    const sofa = group(-1, 0, -2.6, { in:[.9, .95] }); const fab = M('#f1ede4', { roughness:.95 });
    round(3.6, .55, 1.3, .2, fab, 0, .55, 0, { parent:sofa }); round(3.6, .9, .4, .18, fab, 0, 1.15, -.55, { parent:sofa }); for (const x of [-1.75, 1.75]) round(.4, .8, 1.3, .15, fab, x, .75, 0, { parent:sofa });
    round(.8, .8, .3, .14, coat, -.9, 1.2, -.2, { parent:sofa }); round(.8, .8, .3, .14, M('#f2c14e'), .9, 1.2, -.2, { parent:sofa });
    const lamp = group(3, 0, -2.6, { in:[.93, .98] }); cyl(.04, .04, 2.8, wood, 0, 1.4, 0, { parent:lamp }); cyl(.35, .6, .6, M('#ffe3a8', { emissive:'#ffbf55', emissiveIntensity:.7 }), 0, 2.9, 0, { parent:lamp });
    roller = group(0, 0, -3.6);
    cyl(.17, .17, 1.1, coat, 0, 0, 0, { parent:roller, rot:[0, 0, Math.PI / 2] }); cyl(.035, .035, 2.6, M('#c9ced3', { metalness:.8, roughness:.3 }), 0, -1.2, .5, { parent:roller, rot:[-.4, 0, 0] });
  },
  onFrame(A, p) {
    const run = p > .16 && p < .32 ? (p - .16) / .16 : p >= .36 && p < .58 ? (p - .36) / .22 : p >= .6 && p < .74 ? (p - .6) / .14 : -1;
    roller.visible = run >= 0;
    if (run >= 0) roller.position.set(-3.7 + Math.min(1, run * 1.6) * 7.4, 2.7 + Math.sin(run * 44) * 1.7, -3.7);
  },
  after:`<section class="after"><h2>Fresh walls on real jobs.</h2>${['dark3','living','ba_floor_a','ba_base_a'].map(k => `<figure><img src="${JC.img(k)}" alt="Painted room by JC Remodeling" loading="lazy"></figure>`).join('')}<button class="btn" data-book="Painting">Quote my painting</button></section>`,
  contact: JC.contact({ bg:PAINT[0][1], accent:'#fff', onAccent:'#17171c', title:'What color is your weekend?' }),
});
ctx.$('.contact').style.setProperty('--c-bg', 'var(--paint)');
JC.onSwatch(ctx, i => { coat?.color.set(PAINT[i][1]); tint(PAINT[i][1]); ctx.$$('.stage')[0].dataset.color = PAINT[i][0]; ctx.$$('[data-book="Painting"]').forEach(b => b.dataset.notes = `Color I liked: ${PAINT[i][0]}`); });
}});
