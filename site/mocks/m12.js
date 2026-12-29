/* 12. Kitchen Drop-In: cabinets, stone and tile fly into place. */
JC.mock(12, { title:'Kitchen Drop-In', blurb:'Cabinets, counters and backsplash fly in and lock together.', color:'#a8430f', cover:'kit3', mount(ctx) {
const CAB = [['Espresso','#3a1f17'],['Bright white','#f1f1ee'],['Harbor blue','#1f4f73'],['Sage green','#5d7f62']];
let cab, door;
JC.build(ctx, {
  service:'Kitchen', alt:'3D illustration of a kitchen assembling. Drag to turn it.',
  over:`<h1 class="ttl">Drop in a new kitchen</h1>`,
  css:`.m12 .view{background:linear-gradient(#d9621c,#8a2f07);color:#fff}
  .m12 .ttl{left:0;right:0;margin:auto;max-width:none;text-align:center;font-size:clamp(34px,min(7.4vw,13vh),128px);text-transform:uppercase}
  .m12 .stage{background:#fff;color:#2a1206;border-radius:22px;padding:14px}
  .m12 nav.top .btn{--accent:#fff;--on-accent:#8a2f07}
  .m12 .after,.m12 .contact{background:#2a1206;color:#fff}
  @media(max-width:820px){.m12 .ttl{font-size:clamp(28px,9vw,56px);padding:0 14px}}`,
  shift:[[.1,-.05],[0,.02]], maxFar:2.4,
  stages:[[0,'Empty room','Walls prepped, floor down, plumbing and power where the new layout needs them.','kit3'],[.14,'Base cabinets','Boxes go in level and get tied together.','kit3'],[.34,'Upper cabinets','Hung on a straight line across the wall. Pick a cabinet color with the dots.','kit1'],[.5,'Granite counters','Stone is set on the base run.','kit1'],[.64,'Marble backsplash','Tile by tile, with clean grout lines.','kit2'],[.8,'Appliances and light','Range, fridge, microwave and pendants finish it off.','kit3']],
  cams:[[0,[11,8,13],[0,2.2,-.5]],[.45,[2,6,14],[0,2.2,-.5]],[.72,[-4,4,9],[-.6,2.3,-1.5]],[1,[6,6,14],[0,2.2,-.3]]],
  tools: JC.swatches(CAB,'cab'),
  build(A) {
    const { box, round, cyl, M, tex } = A;
    cab = M(CAB[0][1], { roughness:.45 }); door = M(CAB[0][1], { roughness:.35 });
    const steel = M('#c9ced3', { metalness:.85, roughness:.3 }), black = M('#15171a', { roughness:.25 }), stone = M('#ffffff', { map:tex('t_granite', 2, 1), roughness:.2 }), white = M('#f2efe8');
    box(10, .3, 8, M('#ffffff', { map:tex('t_oak', 3, 3), roughness:.45 }), 0, -.15, 0);
    box(10, 5.6, .2, white, 0, 2.8, -3.1); box(.2, 5.6, 6, white, -4.9, 2.8, -.1);
    let n = 0;
    const unit = (x, y, z, w, h, d, a, side) => {
      const g = A.group(x, y, z, { in:[a, a + .07], from:'fly' });
      box(w - .04, h, d, cab, 0, 0, 0, { parent:g });
      if (side) { box(.06, h - .16, w - .18, door, d / 2 + .02, 0, 0, { parent:g }); box(.05, .34, .05, steel, d / 2 + .08, 0, .2, { parent:g }); }
      else { box(w - .18, h - .16, .06, door, 0, 0, d / 2 + .02, { parent:g }); box(.05, .34, .05, steel, n++ % 2 ? -w / 2 + .22 : w / 2 - .22, 0, d / 2 + .08, { parent:g }); }
    };
    [-4.05, -2.95, -1.85, 1.15, 2.25, 3.35].forEach((x, i) => unit(x, .75, -2.35, 1.1, 1.5, 1.3, .14 + i * .025));
    [-1.2, -.1, 1].forEach((z, i) => unit(-4.15, .75, z, 1.1, 1.5, 1.3, .24 + i * .025, true));
    [-4.05, -2.95, -1.85, 1.15, 2.25, 3.35].forEach((x, i) => unit(x, 3.9, -2.6, 1.1, 1.7, .8, .34 + i * .02));
    round(3.45, .14, 1.45, .05, stone, -2.95, 1.57, -2.3, { in:[.5, .56] }); round(3.45, .14, 1.45, .05, stone, 2.25, 1.57, -2.3, { in:[.53, .59] }); round(1.45, .14, 3.4, .05, stone, -4.12, 1.57, .0, { in:[.56, .62] });
    const mt = M('#ffffff', { map:tex('t_marble'), roughness:.2 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 13; c++) { const x = -4.5 + c * .66 + (r % 2) * .33, a = .64 + (r * 13 + c) * .0024; box(.63, .33, .05, mt, x, 1.85 + r * .355, -2.97, { in:[a, a + .04], from:'pop' }); }
    const range = A.group(-.35, 0, -2.3, { in:[.8, .86], from:'front' });
    box(1.75, 1.55, 1.35, steel, 0, .78, 0, { parent:range }); box(1.4, .8, .05, black, 0, .7, .7, { parent:range }); box(1.6, .06, 1.2, black, 0, 1.6, 0, { parent:range }); box(1.2, .07, .08, steel, 0, 1.22, .76, { parent:range });
    box(1.7, .8, .9, steel, -.35, 3.5, -2.55, { in:[.83, .89] }); box(1.15, .55, .05, black, -.5, 3.5, -2.08, { in:[.85, .9], from:'front' });
    const fr = A.group(4.5, 0, -2.25, { in:[.84, .92], from:'right' });
    box(1.15, 3.9, 1.4, steel, 0, 1.95, 0, { parent:fr }); box(.07, 1.3, .07, black, -.4, 2.5, .76, { parent:fr });
    for (const [i, x] of [-1, 1.2].entries()) { const a = .88 + i * .03;
      cyl(.02, .02, 1.6, black, x, 5.2, .2, { in:[a, a + .05] }); cyl(.18, .46, .42, M('#ffcf7a', { emissive:'#ffad33', emissiveIntensity:.9 }), x, 4.25, .2, { in:[a, a + .06] }); }
    round(3.2, 1.5, 1.4, .08, cab, .4, .75, 1.4, { in:[.9, .96], from:'rise' }); round(3.6, .14, 1.7, .05, stone, .4, 1.57, 1.4, { in:[.93, .99] });
  },
  after:`<section class="after"><h2>Kitchens we have worked in.</h2>${['kit1','kit2','kit3'].map(k => `<figure><img src="${JC.img(k)}" alt="Kitchen by JC Remodeling" loading="lazy"></figure>`).join('')}<button class="btn" data-book="Kitchen">Price my kitchen</button></section>`,
  contact: JC.contact({ bg:'#d9621c', accent:'#fff', onAccent:'#8a2f07', title:'What would you cook in it?' }),
});
JC.onSwatch(ctx, i => { for (const m of [cab, door]) m?.color.set(CAB[i][1]); });
}});
